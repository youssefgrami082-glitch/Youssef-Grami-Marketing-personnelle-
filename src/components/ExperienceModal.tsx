import {useEffect} from 'react';
import {ArrowUpRight, X} from 'lucide-react';
import {ExperienceItem} from '../data/portfolioData';
import {ResilientImage} from './ResilientImage';
import {VentureLogo} from './VentureLogo';

interface ExperienceModalProps {
  experience: ExperienceItem | null;
  onClose: () => void;
}

export function ExperienceModal({experience, onClose}: ExperienceModalProps) {
  useEffect(() => {
    if (!experience) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [experience, onClose]);

  if (!experience) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/65 p-4 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-experience-title"
      onClick={onClose}
    >
      <div
        className="relative max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-neutral-200 bg-white p-6 sm:p-8 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 border-b border-neutral-200 pb-5">
          <div>
            <div className="flex flex-wrap items-center gap-2 text-xs text-neutral-500">
              <span className="font-mono tabular-nums text-[#111111] font-medium">{experience.index}</span>
              <span aria-hidden="true">·</span>
              <span>{experience.categoryLabel}</span>
              <span aria-hidden="true">·</span>
              <span>{experience.location}</span>
            </div>
            <div className="mt-2 flex items-center gap-3">
              <VentureLogo id={experience.id} size="md" />
              <div>
                <h3
                  id="modal-experience-title"
                  className="font-display text-2xl font-bold tracking-tight text-[#111111]"
                >
                  {experience.role}, {experience.organization}
                </h3>
                <p className="mt-0.5 text-sm text-neutral-600">{experience.subtitle}</p>
              </div>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Fermer les détails"
            className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-neutral-200 text-neutral-600 transition-colors hover:bg-neutral-100 hover:text-[#111111] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#111111]"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {experience.image && (
          <div className="mt-6 aspect-video overflow-hidden rounded-xl border border-neutral-200 bg-neutral-100">
            <ResilientImage
              src={experience.image}
              alt={experience.imageAlt ?? experience.organization}
              fallbackLabel={experience.organization}
            />
          </div>
        )}

        <div className="mt-6 space-y-4 text-[15px] leading-relaxed text-neutral-700">
          {experience.details.map((paragraph, idx) => (
            <p key={idx}>{paragraph}</p>
          ))}
        </div>

        <div className="mt-6 border-t border-neutral-200 pt-5">
          <p className="text-xs font-semibold tracking-wide text-neutral-500">Points clés</p>
          <ul className="mt-3 space-y-2">
            {experience.highlights.map((highlight) => (
              <li key={highlight} className="flex items-start gap-3 text-sm text-[#111111]">
                <span className="mt-2 h-1.5 w-1.5 shrink-0 bg-[#111111]" aria-hidden="true" />
                <span>{highlight}</span>
              </li>
            ))}
          </ul>

          {experience.clientUrl && experience.clientName && (
            <div className="mt-5 border-t border-neutral-200 pt-4 text-sm">
              <div className="flex items-center justify-between gap-4">
                <span className="font-medium text-neutral-500">
                  {experience.clientLabel ?? 'Le client le plus important'}
                </span>
                <a
                  href={experience.clientUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 font-semibold text-[#111111] underline-offset-4 hover:underline"
                >
                  <span>{experience.clientName}</span>
                  <ArrowUpRight className="h-4 w-4" />
                </a>
              </div>
              {experience.clientDescription && (
                <p className="mt-2 text-xs leading-relaxed text-neutral-600">
                  {experience.clientDescription}
                </p>
              )}
            </div>
          )}
        </div>

        <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-neutral-200 pt-5">
          <button
            type="button"
            onClick={onClose}
            className="rounded-lg border border-neutral-300 px-4 py-2 text-xs font-semibold text-neutral-700 transition-colors hover:bg-neutral-100 hover:text-[#111111]"
          >
            Fermer
          </button>

          {experience.url && (
            <a
              href={experience.url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-lg bg-[#111111] px-5 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-neutral-700"
            >
              <span>{experience.urlLabel ?? 'Accéder au site'}</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          )}
        </div>
      </div>
    </div>
  );
}
