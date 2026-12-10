import { useState } from 'react';

interface PortraitSilhouetteProps {
  altText: string;
}

const HERO_PORTRAIT_SRC = '/src/assets/images/yuliya_hero_taupe_1796857931776.jpg';

export function PortraitSilhouette({ altText }: PortraitSilhouetteProps) {
  const [hasError, setHasError] = useState(false);

  return (
    <div
      data-testid="portrait-silhouette"
      className="pointer-events-none relative mx-auto flex h-[540px] w-full max-w-[460px] items-end justify-center overflow-hidden sm:h-[680px] sm:max-w-[580px] lg:h-[760px] lg:max-w-[660px]"
    >
      {!hasError ? (
        <div
          className="relative flex h-full w-full items-end justify-center"
          style={{
            WebkitMaskImage:
              'linear-gradient(to right, transparent 0%, #000 14%, #000 86%, transparent 100%), linear-gradient(to bottom, transparent 0%, #000 8%, #000 100%)',
            WebkitMaskComposite: 'source-in',
            maskImage:
              'linear-gradient(to right, transparent 0%, #000 14%, #000 86%, transparent 100%), linear-gradient(to bottom, transparent 0%, #000 8%, #000 100%)',
            maskComposite: 'intersect',
          }}
        >
          <img
            src={HERO_PORTRAIT_SRC}
            alt={altText}
            referrerPolicy="no-referrer"
            onError={() => setHasError(true)}
            className="h-full w-auto max-w-full object-contain object-bottom"
          />
        </div>
      ) : (
        <svg
          viewBox="0 0 420 460"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="relative h-full w-auto max-w-full"
          aria-hidden="true"
        >
          <path
            d="M210 48C164 48 138 78 140 132C141 168 152 204 166 226H254C268 204 279 168 280 132C282 78 256 48 210 48Z"
            fill="#1E1815"
          />
          <path
            d="M210 86C184 96 164 116 164 148C164 184 181 218 210 222C239 218 256 184 256 148C256 116 236 96 210 86Z"
            fill="#9A7E69"
          />
          <path
            d="M188 242C146 254 102 276 86 322C72 362 66 414 64 460H356C354 414 348 362 334 322C318 276 274 254 232 242L210 318L188 242Z"
            fill="#211A16"
          />
        </svg>
      )}
    </div>
  );
}
