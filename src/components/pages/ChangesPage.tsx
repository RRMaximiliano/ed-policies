import type { Metadata } from 'next';
import { ReadingHeader } from '@/components/layout/ReadingSection';
import { CHANGES } from '@/data/changes';
import { REPO_URL } from '@/lib/site';
import { formatDate } from '@/lib/format';
import { getDictionary } from '@/i18n/dictionaries';
import { alternates } from '@/i18n/metadata';
import type { Lang } from '@/i18n/paths';

// /changes and /es/changes: the dated list in src/data/changes.ts, newest first.

export function changesMetadata(lang: Lang): Metadata {
  const t = getDictionary(lang);
  return {
    title: t.meta.title(t.changes.metaTitle, t.site.name),
    description: t.changes.metaDescription,
    alternates: alternates(lang, '/changes'),
  };
}

export function ChangesPage({ lang }: { lang: Lang }) {
  const t = getDictionary(lang);
  const c = t.changes;
  return (
    <div className="shell-article">
      <ReadingHeader title={c.title} lede={c.lede} />

      <div className="space-y-12 pb-8">
        {CHANGES.map((group) => (
          <section key={group.pr} aria-labelledby={`pr-${group.pr}`}>
            <h2
              id={`pr-${group.pr}`}
              className="meta flex flex-wrap items-baseline justify-between gap-x-4 border-t border-foreground pt-3 text-foreground"
            >
              <time dateTime={group.date}>{formatDate(group.date, t)}</time>
              <a
                href={`${REPO_URL}/pull/${group.pr}`}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={c.pullRequest(group.pr)}
                className="text-muted-foreground underline-offset-4 transition-colors duration-150 ease-out hover:text-accent hover:underline"
              >
                #{group.pr}
              </a>
            </h2>
            <ul className="mt-2">
              {group.items.map((item) => (
                <li key={item.en} className="border-b border-border py-3 text-foreground">
                  {item[lang]}
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>
    </div>
  );
}
