import { createRoot } from 'react-dom/client';
import App from './App.tsx';
import './index.css';

const MAP_FALLBACK_ERRORS = [
  'RefererNotAllowedMapError',
  'InvalidKeyMapError',
  'ApiNotActivatedMapError',
  'ApiTargetBlockedMapError',
  'BillingNotEnabledMapError',
  'OverQuotaMapError',
  'QuotaExceededError',
];

// Tier 1 Google Maps Platform quota & auth failure listener
(window as unknown as { gm_authFailure?: () => void }).gm_authFailure = () => {
  window.dispatchEvent(new CustomEvent('gmp-quota-exceeded'));
  window.dispatchEvent(new CustomEvent('gmp-map-fallback'));
};

const origConsoleError = console.error;
console.error = (...args: unknown[]) => {
  origConsoleError.apply(console, args);
  const msg = args.map((arg) => String(arg)).join(' ');
  if (msg.includes('OverQuotaMapError') || msg.includes('QuotaExceededError')) {
    window.dispatchEvent(new CustomEvent('gmp-quota-exceeded'));
  }
  if (MAP_FALLBACK_ERRORS.some((code) => msg.includes(code))) {
    window.dispatchEvent(new CustomEvent('gmp-map-fallback'));
  }
};

createRoot(document.getElementById('root')!).render(<App />);
