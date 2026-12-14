interface VentureLogoProps {
  id: string;
  size?: 'sm' | 'md' | 'lg';
}

export function VentureLogo({id, size = 'md'}: VentureLogoProps) {
  const dimensions =
    size === 'lg' ? 'h-14 w-14' : size === 'sm' ? 'h-8 w-8' : 'h-12 w-12';

  if (id === 'choufli-cite') {
    return (
      <div
        className={`inline-flex shrink-0 items-center justify-center overflow-hidden rounded-xl border border-neutral-200 bg-white p-1 ${dimensions}`}
      >
        <img
          src="/assets/aistudio/Gemini_Generated_Image_q3npinq3npinq3np_95c47b6f.jpg"
          alt="Logo Choufli Cité"
          referrerPolicy="no-referrer"
          className="h-full w-full object-contain"
        />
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
