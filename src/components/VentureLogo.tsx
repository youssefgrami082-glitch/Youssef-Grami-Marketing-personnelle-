import {useState} from 'react';

interface VentureLogoProps {
  id: string;
  size?: 'sm' | 'md' | 'lg';
}

export function VentureLogo({id, size = 'md'}: VentureLogoProps) {
  const [imgError, setImgError] = useState(false);
  const dimensions =
    size === 'lg' ? 'h-14 w-14' : size === 'sm' ? 'h-8 w-8' : 'h-12 w-12';

  if (id === 'choufli-cite') {
    return (
      <div
        className={`inline-flex shrink-0 items-center justify-center overflow-hidden rounded-xl border border-neutral-200 bg-white p-1 ${dimensions}`}
      >
        {imgError ? (
          <svg
            viewBox="0 0 100 100"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className="h-full w-full"
            role="img"
            aria-label="Logo Choufli Cité"
          >
            <path
              d="M64 28.5C62.5 24 57 21 49 21C38.5 21 30.5 29 30.5 40C30.5 51 38.5 59 49 59C56.5 59 62 56 64 51.5H54.5C53.5 53.5 50.5 54.5 48.5 54.5C41.5 54.5 36.5 48 36.5 40C36.5 32 41.5 25.5 48.5 25.5C50.5 25.5 53.5 26.5 54.5 28.5H64Z"
              fill="#09090b"
            />
            <path
              d="M64 56.5C62 52 56.5 49 49 49C38.5 49 30.5 57 30.5 68C30.5 79 38.5 87 49 87C57 87 62.5 84 64 79.5H54.5C53.5 81.5 50.5 82.5 48.5 82.5C41.5 82.5 36.5 76 36.5 68C36.5 60 41.5 53.5 48.5 53.5C50.5 53.5 53.5 54.5 54.5 56.5H64Z"
              fill="#09090b"
            />
            <rect x="42" y="47" width="14" height="6.5" rx="1.5" fill="#09090b" />
          </svg>
        ) : (
          <img
            src="/assets/aistudio/Gemini_Generated_Image_q3npinq3npinq3np_95c47b6f.jpg"
            alt="Logo Choufli Cité"
            referrerPolicy="no-referrer"
            onError={() => setImgError(true)}
            className="h-full w-full object-contain"
          />
        )}
      </div>
    );
  }

  if (id === 'tap-tn') {
    return (
      <div
        className={`inline-flex shrink-0 items-center justify-center rounded-xl border border-neutral-200 bg-white p-1.5 text-[#111111] ${dimensions}`}
        aria-label="Logo tap.tn"
      >
        <svg
          viewBox="0 0 24 24"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="h-full w-full"
          aria-hidden="true"
        >
          <circle cx="12" cy="12" r="9.5" stroke="currentColor" strokeWidth="2" opacity="0.32" />
          <circle cx="12" cy="12" r="6" stroke="currentColor" strokeWidth="2" opacity="0.68" />
          <circle cx="12" cy="12" r="2.7" fill="currentColor" />
        </svg>
      </div>
    );
  }

  return null;
}
