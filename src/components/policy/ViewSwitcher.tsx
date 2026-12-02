'use client';

import { useT } from '@/i18n/context';

export type BrowserView = 'table' | 'cards' | 'timeline';

const views: BrowserView[] = ['table', 'cards', 'timeline'];

export function ViewSwitcher({
  view,
  onViewChange,
}: {
  view: BrowserView;
  onViewChange: (view: BrowserView) => void;
}) {
  const t = useT();
  return (
    <div role="group" aria-label={t.views.label} className="flex items-center gap-5 text-sm">
      {views.map((option) => {
        const isActive = view === option;
        return (
          <button
            key={option}
            type="button"
            aria-pressed={isActive}
            onClick={() => onViewChange(option)}
            className={`py-1 underline-offset-[6px] transition-colors duration-150 ease-out ${
              isActive
                ? 'text-foreground underline decoration-accent decoration-2'
                : 'text-muted-foreground hover:text-foreground'
            }`}
          >
            {t.views[option]}
          </button>
        );
      })}
    </div>
  );
}
