import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { ReadingHeader, ReadingSection } from '@/components/layout/ReadingSection';
import { CountsLine } from '@/components/layout/IndexHeader';
import { PolicyName } from '@/components/policy/PolicyName';
import { ColonialTarget } from '@/components/pages/ColonialTarget';
import { catalogFor } from '@/data/catalog';
import { colonialRowsFor, independenceFor, type ColonialRow } from '@/data/colonial';
import { COLONIAL_POWERS, type ColonialPolicyView } from '@/types/colonial';
import type { PolicyView, Source } from '@/types/policy';
import { distinctNameLocal, formatCount, formatDate, formatPlace, formatYears } from '@/lib/format';
import { REPO_URL } from '@/lib/site';
import { getDictionary, type FullDictionary } from '@/i18n/dictionaries';
import { absoluteUrl, alternates } from '@/i18n/metadata';
import { localizeHref, type Lang } from '@/i18n/paths';

// /colonial and /es/colonial: the pre-1800 entries of src/data/colonial.json
// and the catalog policies that started before their country's independence,
// oldest first and grouped by century. The list narrows by colonial power or
// present-day country with links to #power-<power> and #country-<country>:
// CSS on :target hides the other rows, so it works without JavaScript.

export function colonialMetadata(lang: Lang): Metadata {
  const t = getDictionary(lang);
  const c = t.colonialPage;
  return {
    title: t.meta.title(c.metaTitle, t.site.name),
    description: c.metaDescription,
    alternates: alternates(lang, '/colonial'),
    openGraph: {
      title: c.metaTitle,
      description: c.metaDescription,
      type: 'website',
      url: absoluteUrl(lang, '/colonial'),
      locale: t.ogLocale,
    },
  };
}

type Filter = { id: string; attr: 'power' | 'country'; value: string; label: string; count: number };

// One pair of rules per filter: hide the rows that do not match, and the
// centuries left without a matching row. Values are slugs from a fixed list.
function filterCss(filters: Filter[]) {
  const scope = '#colonial';
  const any = `${scope}:has(.colonial-filter:target)`;
  return [
    '[data-filter-note]{display:none}',
    `${any} [data-filter-note]{display:block}`,
    `${any} [data-century-count]{display:none}`,
    '.colonial-filter:target{color:var(--accent);text-decoration:underline;text-underline-offset:4px}',
    `${scope}:not(:has(.colonial-filter:target)) .colonial-all{color:var(--accent)}`,
    ...filters.flatMap(({ id, attr, value }) => {
      const on = `${scope}:has(#${id}:target)`;
      const match = `[data-${attr}="${value}"]`;
      return [`${on} [data-row]:not(${match}){display:none}`, `${on} [data-century]:not(:has(${match})){display:none}`];
    }),
  ].join('\n');
}

// "The Bahamas" sorts under B.
const sortKey = (label: string) => label.replace(/^The /, '');

const linkClass = 'text-accent underline-offset-4 hover:underline';

export function ColonialPage({ lang }: { lang: Lang }) {
  const t = getDictionary(lang);
  const c = t.colonialPage;
  const count = (n: number) => formatCount(n, t);

  const rows = colonialRowsFor(lang);
  const before1800 = rows.filter((row) => row.kind === 'colonial').length;
  const inCatalog = rows.length - before1800;
  const names = new Map(catalogFor(lang).map((policy) => [policy.id, policy.name]));

  const powers: Filter[] = COLONIAL_POWERS.map((power) => ({
    id: `power-${power}`,
    attr: 'power' as const,
    value: power,
    label: c.powers[power],
    count: rows.filter((row) => row.power === power).length,
  })).filter((f) => f.count > 0);

  const countries: Filter[] = [...new Set(rows.map((row) => row.country))]
    .map((country) => ({
      id: `country-${country}`,
      attr: 'country' as const,
      value: country,
      label: t.labels.country[country],
      count: rows.filter((row) => row.country === country).length,
    }))
    .sort((a, b) => sortKey(a.label).localeCompare(sortKey(b.label), t.locale));

  const centuries = new Map<number, ColonialRow[]>();
  for (const row of rows) {
    const century = Math.floor(row.yearStart / 100) + 1;
    centuries.set(century, [...(centuries.get(century) ?? []), row]);
  }

  const independence = [...independenceFor(lang)].sort((a, b) =>
    sortKey(t.labels.country[a.country]).localeCompare(sortKey(t.labels.country[b.country]), t.locale),
  );

  return (
    <div id="colonial" className="shell-article">
      <ColonialTarget />
      <style dangerouslySetInnerHTML={{ __html: filterCss([...powers, ...countries]) }} />
      <ReadingHeader title={c.title} lede={c.lede} />

      <div className="space-y-16">
        <ReadingSection title={c.aboutTitle}>
          {c.intro(count(before1800), count(inCatalog)).map((paragraph) => (
            <p key={paragraph} className="mb-4">
              {paragraph}
            </p>
          ))}
          <p>
            {c.checks.before}
            <Link href={localizeHref(lang, '/about#how-entries-are-checked')} className={linkClass}>
              {c.checks.link}
            </Link>
            {c.checks.after}
          </p>
          <CountsLine
            items={[
              [rows.length, c.counts.policies(rows.length)],
              [before1800, c.counts.before1800],
              [inCatalog, c.counts.inCatalog],
            ]}
          />
        </ReadingSection>

        <ReadingSection title={c.ruleTitle} id="independence">
          <p>{c.rule}</p>
          <details className="group mt-6 border-t border-border">
            <summary className="meta cursor-pointer py-3 text-foreground transition-colors duration-150 ease-out hover:text-accent">
              {c.independenceTitle}
            </summary>
            <ul className="border-t border-border">
              {independence.map((row) => (
                <li
                  key={row.country}
                  className="grid gap-x-6 gap-y-1 border-b border-border py-3 text-sm sm:grid-cols-[10rem_minmax(0,1fr)]"
                >
                  <p className="meta text-foreground">
                    {t.labels.country[row.country]} <span className="text-muted-foreground">{row.year}</span>
                  </p>
                  <div className="min-w-0 text-muted-foreground">
                    <p lang={row.untranslated ? 'en' : undefined}>{row.event}</p>
                    <SourceLink source={row.source} t={t} />
                  </div>
                </li>
              ))}
            </ul>
          </details>
        </ReadingSection>

        <section aria-labelledby="colonial-list-title">
          <h2 id="colonial-list-title" className="sr-only">
            {c.title}
          </h2>
          <nav aria-label={c.filters} className="space-y-3 border-t border-foreground pt-4">
            <FilterLine label={c.byPower} all={c.all} filters={powers} />
            <FilterLine label={c.byCountry} all={c.all} filters={countries} />
            <p data-filter-note className="text-sm text-muted-foreground">
              {c.filtered.before}
              <a href="#colonial-list" className={linkClass}>
                {c.filtered.link}
              </a>
              {c.filtered.after}
            </p>
          </nav>

          <div id="colonial-list" className="mt-10 scroll-mt-24 space-y-12">
            {[...centuries].map(([century, centuryRows]) => (
              <section key={century} data-century aria-labelledby={`century-${century}`}>
                <h3
                  id={`century-${century}`}
                  className="flex flex-wrap items-baseline justify-between gap-x-4 border-t border-foreground pt-3 text-[1.75rem] leading-tight text-foreground"
                >
                  {c.century(century)}
                  <span data-century-count className="meta text-[0.8125rem] text-muted-foreground">
                    {count(centuryRows.length)} {c.counts.policies(centuryRows.length).toLowerCase()}
                  </span>
                </h3>
                <ul className="mt-2">
                  {centuryRows.map((row) => (
                    <li
                      key={row.id}
                      data-row
                      data-power={row.power}
                      data-country={row.country}
                      className="border-b border-border py-6"
                    >
                      {row.kind === 'colonial' ? (
                        <ColonialEntry entry={row.entry} t={t} successorName={row.entry.successor && names.get(row.entry.successor)} />
                      ) : (
                        <CatalogEntry policy={row.policy} power={row.power} t={t} />
                      )}
                    </li>
                  ))}
                </ul>
              </section>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}

function FilterLine({ label, all, filters }: { label: string; all: string; filters: Filter[] }) {
  return (
    <p className="meta flex flex-wrap gap-x-4 gap-y-1.5 text-[0.8125rem]">
      <span className="w-full text-muted-foreground sm:w-auto">{label}</span>
      <a href="#colonial-list" className="colonial-all text-foreground transition-colors duration-150 ease-out hover:text-accent">
        {all}
      </a>
      {filters.map((filter) => (
        <a
          key={filter.id}
          id={filter.id}
          href={`#${filter.id}`}
          className="colonial-filter scroll-mt-24 whitespace-nowrap text-foreground transition-colors duration-150 ease-out hover:text-accent"
        >
          {filter.label} <span className="text-muted-foreground">{filter.count}</span>
        </a>
      ))}
    </p>
  );
}

function EntryHeading({ name, nameLocal, href }: { name: string; nameLocal?: string; href?: string }) {
  const title = <PolicyName name={name} />;
  return (
    <>
      <h4 className="font-display text-[1.375rem] leading-tight text-foreground">
        {href ? (
          <Link href={href} className="transition-colors duration-150 ease-out hover:text-accent">
            {title}
          </Link>
        ) : (
          title
        )}
      </h4>
      {nameLocal && <p className="mt-1 text-[0.9375rem] text-muted-foreground">{nameLocal}</p>}
    </>
  );
}

function Facts({ items }: { items: Array<string | false | undefined> }) {
  return (
    <p className="meta mt-3 flex flex-wrap gap-x-3 gap-y-1 text-muted-foreground">
      {items.filter(Boolean).map((item, index) => (
        <span key={`${item}-${index}`} className={index === 0 ? 'text-foreground' : undefined}>
          {item}
        </span>
      ))}
    </p>
  );
}

function ColonialEntry({
  entry,
  t,
  successorName,
}: {
  entry: ColonialPolicyView;
  t: FullDictionary;
  successorName?: string;
}) {
  const c = t.colonialPage;
  const english = entry.untranslated ? 'en' : undefined;
  const years = entry.yearEnd ? `${entry.yearStart}-${entry.yearEnd}` : String(entry.yearStart);
  return (
    <article>
      <div lang={english}>
        <EntryHeading name={entry.name} nameLocal={distinctNameLocal(entry)} />
      </div>
      <Facts
        items={[
          entry.territory,
          t.labels.country[entry.country],
          c.powers[entry.power],
          years,
          c.instruments[entry.instrument.type],
        ]}
      />
      <div lang={english} className="mt-3 max-w-[65ch] space-y-1">
        <p className="text-foreground">{entry.summaryShort}</p>
        <p className="text-sm text-muted-foreground">
          {c.issuedBy}
          {entry.issuer}
          {entry.instrument.reference && `. ${entry.instrument.reference}`}.
        </p>
        {entry.endNote && <p className="text-sm text-muted-foreground">{entry.endNote}</p>}
      </div>
      {entry.successor && (
        <p className="mt-1 max-w-[65ch] text-sm text-muted-foreground">
          {c.successor.before}
          <Link href={localizeHref(t.lang, `/policies/${entry.successor}`)} className={linkClass}>
            {successorName ?? entry.successor}
          </Link>
          {c.successor.after}
        </p>
      )}
      {entry.untranslated && t.record.untranslated && (
        <p className="mt-2 max-w-[65ch] text-sm text-muted-foreground">{t.record.untranslated}</p>
      )}
      <div className="mt-4 max-w-[65ch] text-sm">
        <p className="meta text-muted-foreground">{c.sources}</p>
        <ul className="mt-1 space-y-1">
          {entry.sources.map((source) => (
            <li key={source.url}>
              <SourceLink source={source} t={t} />
            </li>
          ))}
        </ul>
        <p className="mt-2 text-muted-foreground">
          {t.record.checked.before(formatDate(entry.lastChecked.date, t))}
          <a href={`${REPO_URL}/blob/main/${entry.lastChecked.log}`} className={linkClass}>
            {t.record.checked.link}
          </a>
          {t.record.checked.after}
        </p>
      </div>
    </article>
  );
}

function CatalogEntry({ policy, power, t }: { policy: PolicyView; power: ColonialRow['power']; t: FullDictionary }) {
  const c = t.colonialPage;
  const english = policy.untranslated ? 'en' : undefined;
  return (
    <article>
      <EntryHeading
        name={policy.name}
        nameLocal={distinctNameLocal(policy)}
        href={localizeHref(t.lang, `/policies/${policy.id}`)}
      />
      <Facts
        items={[
          formatPlace(t.labels.country[policy.country], policy.jurisdiction),
          c.powers[power],
          formatYears(policy, t),
          policy.instrument && t.labels.instrument[policy.instrument.type],
          c.inCatalog,
        ]}
      />
      <p lang={english} className="mt-3 max-w-[65ch] text-foreground">
        {policy.summaryShort}
      </p>
    </article>
  );
}

function SourceLink({ source, t }: { source: Source; t: FullDictionary }) {
  return (
    <span className="flex flex-wrap items-baseline gap-x-3">
      <a
        href={source.url}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex items-baseline gap-1 text-foreground underline decoration-border underline-offset-4 transition-colors duration-150 ease-out hover:text-accent hover:decoration-accent"
      >
        {source.label}
        <ArrowUpRight className="h-3.5 w-3.5 shrink-0 self-center text-muted-foreground" aria-hidden />
      </a>
      <span className="meta text-muted-foreground">{t.common.accessed(source.accessed)}</span>
    </span>
  );
}
