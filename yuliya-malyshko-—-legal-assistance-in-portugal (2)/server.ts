import 'dotenv/config';
import express from 'express';
import nodemailer from 'nodemailer';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { escapeHtml, parseContactPayload } from './src/utils/contactServer.ts';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const DEFAULT_RECIPIENT_EMAIL = 'tonyfinal99@gmail.com';
const RATE_LIMIT_WINDOW_MS = 15 * 60 * 1000;
const RATE_LIMIT_MAX_REQUESTS = 5;

const ipSubmissionTimestamps = new Map<string, number[]>();

function isRateLimited(ipKey: string, now: number): boolean {
  const cutoff = now - RATE_LIMIT_WINDOW_MS;
  const recent = (ipSubmissionTimestamps.get(ipKey) ?? []).filter((ts) => ts > cutoff);
  if (recent.length >= RATE_LIMIT_MAX_REQUESTS) {
    ipSubmissionTimestamps.set(ipKey, recent);
    return true;
  }
  recent.push(now);
  ipSubmissionTimestamps.set(ipKey, recent);

  // Periodically prune stale IP keys so memory stays bounded
  if (ipSubmissionTimestamps.size > 500) {
    for (const [key, timestamps] of ipSubmissionTimestamps.entries()) {
      const active = timestamps.filter((ts) => ts > cutoff);
      if (active.length === 0) {
        ipSubmissionTimestamps.delete(key);
      } else {
        ipSubmissionTimestamps.set(key, active);
      }
    }
  }

  return false;
}

async function startServer() {
  const app = express();
  const port = Number(process.env.PORT) || 3000;
  const isProduction = process.env.NODE_ENV === 'production';

  app.set('trust proxy', 1);
  app.use(express.json({ limit: '16kb' }));

  app.get('/api/maps-config', (_req, res) => {
    const apiKey = (
      process.env.VITE_GOOGLE_MAPS_API_KEY ||
      process.env.GOOGLE_MAPS_API_KEY ||
      ''
    ).trim();
    res.setHeader('Cache-Control', 'no-store');
    res.json({ apiKey });
  });

  app.post('/api/contact', async (req, res) => {
    const clientIp = req.ip || req.socket.remoteAddress || 'unknown';
    if (isRateLimited(clientIp, Date.now())) {
      res.status(429).json({
        ok: false,
        code: 'RATE_LIMITED',
        error: 'Too many inquiries sent recently. Please try again in a few minutes.',
      });
      return;
    }

    const parsed = parseContactPayload(req.body);
    if (!parsed.ok) {
      res.status(400).json({ ok: false, code: 'INVALID_INPUT', error: parsed.error });
      return;
    }

    if (parsed.isBot) {
      res.status(200).json({ ok: true });
      return;
    }

    const gmailUser = (process.env.GMAIL_USER || DEFAULT_RECIPIENT_EMAIL).trim();
    const gmailAppPassword = (process.env.GMAIL_APP_PASSWORD || '')
      .replace(/\s+/g, '')
      .trim();
    const recipientEmail = (process.env.CONTACT_TO_EMAIL || gmailUser).trim();

    if (!gmailAppPassword) {
      res.status(503).json({
        ok: false,
        code: 'EMAIL_NOT_CONFIGURED',
        error: 'Gmail SMTP credentials are not configured on the server.',
      });
      return;
    }

    const { name, email, subject, message } = parsed.data;

    try {
      const transporter = nodemailer.createTransport({
        host: 'smtp.gmail.com',
        port: 465,
        secure: true,
        auth: {
          user: gmailUser,
          pass: gmailAppPassword,
        },
      });

      const plainTextBody = [
        `New Website Inquiry — Yuliya Malyshko Legal Assistance`,
        ``,
        `Name: ${name}`,
        `Email: ${email}`,
        `Subject: ${subject}`,
        ``,
        `Message:`,
        message,
      ].join('\n');

      const htmlBody = `
        <div style="font-family: Georgia, serif; color: #231c17; max-width: 600px; line-height: 1.6;">
          <h2 style="margin: 0 0 16px; font-weight: normal; color: #231c17;">New Website Inquiry</h2>
          <p style="margin: 0 0 8px;"><strong>Name:</strong> ${escapeHtml(name)}</p>
          <p style="margin: 0 0 8px;"><strong>Email:</strong> ${escapeHtml(email)}</p>
          <p style="margin: 0 0 16px;"><strong>Subject:</strong> ${escapeHtml(subject)}</p>
          <div style="padding: 16px; background: #f6f3ee; border: 1px solid #d8cfc2; white-space: pre-wrap;">${escapeHtml(message)}</div>
        </div>
      `;

      await transporter.sendMail({
        from: `"Yuliya Malyshko Website" <${gmailUser}>`,
        to: recipientEmail,
        replyTo: `"${name.replace(/"/g, '')}" <${email}>`,
        subject: `[Website Inquiry] ${subject}`,
        text: plainTextBody,
        html: htmlBody,
      });

      res.status(200).json({ ok: true });
    } catch (error) {
      console.error('Failed to deliver contact inquiry via Gmail SMTP:', error instanceof Error ? error.message : 'Unknown error');
      res.status(502).json({
        ok: false,
        code: 'SMTP_DELIVERY_FAILED',
        error: 'Could not send the email right now. Please try again or email us directly.',
      });
    }
  });

  if (!isProduction) {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(__dirname, 'dist');
    const indexHtml = path.join(distDir, 'index.html');
    app.use(express.static(distDir));
    app.get('*', (_req, res) => {
      if (fs.existsSync(indexHtml)) {
        res.sendFile(indexHtml);
      } else {
        res.status(404).send('Build output not found.');
      }
    });
  }

  app.listen(port, '0.0.0.0', () => {
    console.log(`Server listening on http://0.0.0.0:${port}`);
  });
}

startServer().catch((err) => {
  console.error('Failed to start server:', err);
  process.exit(1);
});
