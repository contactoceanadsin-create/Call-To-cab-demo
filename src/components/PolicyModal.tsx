import { useEffect } from 'react';
import { CONTACT, POLICIES, PolicyType } from '../data/cabData';

interface PolicyModalProps {
  policy: PolicyType | null;
  onClose: () => void;
}

export function PolicyModal({ policy, onClose }: PolicyModalProps) {
  useEffect(() => {
    if (!policy) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [policy, onClose]);

  if (!policy) return null;
  const doc = POLICIES[policy];

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-premium-dark/75 backdrop-blur-xs p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="policy-modal-title"
      onClick={onClose}
    >
      <div
        className="w-full max-w-lg max-h-[85vh] overflow-y-auto rounded-xl bg-light-surface border border-light-outline shadow-2xl p-6 flex flex-col gap-5"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 border-b border-light-outline pb-4">
          <div>
            <h3
              id="policy-modal-title"
              className="font-headline text-headline-sm text-light-on-surface"
            >
              {doc.title}
            </h3>
            <p className="font-body text-label-sm text-light-on-surface-container mt-0.5">
              {doc.updated} · Call To Cab, Ahmedabad
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close policy dialog"
            className="w-9 h-9 rounded-full bg-light-surface-container text-light-on-surface flex items-center justify-center hover:bg-light-surface-variant shrink-0 cursor-pointer"
          >
            <span className="material-symbols-outlined text-title-md" aria-hidden="true">
              close
            </span>
          </button>
        </div>

        <div className="flex flex-col gap-4">
          {doc.sections.map((sec) => (
            <div key={sec.heading} className="flex flex-col gap-1">
              <h4 className="font-title text-title-md text-light-on-surface">
                {sec.heading}
              </h4>
              <p className="font-body text-body-md text-light-on-surface-container text-pretty">
                {sec.body}
              </p>
            </div>
          ))}
        </div>

        <div className="pt-3 border-t border-light-outline flex items-center justify-between gap-3">
          <a
            href={CONTACT.phoneHref}
            className="font-label text-label-sm text-light-primary hover:underline tabular-nums"
          >
            Support: {CONTACT.phoneDisplay}
          </a>
          <button
            type="button"
            onClick={onClose}
            className="rounded-full bg-light-primary text-light-on-primary px-5 py-2 font-label text-label-lg hover:bg-primary-30 transition-colors cursor-pointer"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
}
