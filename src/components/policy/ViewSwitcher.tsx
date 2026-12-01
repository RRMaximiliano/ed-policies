'use client';

export type BrowserView = 'table' | 'cards' | 'timeline';

const views: Array<{ key: BrowserView; label: string }> = [
  { key: 'table', label: 'Table' },
  { key: 'cards', label: 'Cards' },
  { key: 'timeline', label: 'Timeline' },
];

export function ViewSwitcher({
  view,
  onViewChange,
}: {
  view: BrowserView;
  onViewChange: (view: BrowserView) => void;
}) {
  return (
    <div role="group" aria-label="Result view" className="flex items-center gap-5 text-sm">
      {views.map((option) => {
        const isActive = view === option.key;
        return (
          <button
            key={option.key}
            type="button"
            aria-pressed={isActive}
            onClick={() => onViewChange(option.key)}
            className={`py-1 underline-offset-[6px] transition-colors duration-150 ease-out ${
              isActive
                ? 'text-foreground underline decoration-accent decoration-2'
                : 'text-muted-foreground hover:text-foreground'
            }`}
          >
            {option.label}
          </button>
        );
      })}
    </div>
  );
}
