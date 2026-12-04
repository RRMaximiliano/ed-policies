import type { Metadata } from 'next';
import Link from 'next/link';
import { EvidenceDisplay, PolicyLayer, PolicyType } from '@/types/policy';
import { ArrowUpRight, Download } from 'lucide-react';
import { EvidenceMeter } from '@/components/policy/EvidenceMeter';
import { ReadingHeader, ReadingSection } from '@/components/layout/ReadingSection';
import { allPolicies } from '@/data/catalog';
import {
  BASE_PATH,
  AFFILIATION_URL,
  CITATION_AUTHOR,
  CITATION_DOI,
  CITATION_VERSION,
  CITATION_YEAR,
  REPO_URL,
  SITE_NAME,
} from '@/lib/site';
import { formatCount } from '@/lib/format';
import { getDictionary } from '@/i18n/dictionaries';
import { alternates } from '@/i18n/metadata';
import { localizeHref, type Lang } from '@/i18n/paths';

// /about and /es/about. The prose lives in the dictionary (about.*).

const countryCount = new Set(allPolicies.map((policy) => policy.country)).size;

// Row counts at build time. scripts/export-data.mjs writes the files from the same
// policies.json before the build, one CSV row per policy and one per evaluation study.
const studyTotal = allPolicies.reduce(
  (total, policy) => total + (policy.entryType === 'documented' ? (policy.evaluations?.length ?? 0) : 0),
  0,
);

export function aboutMetadata(lang: Lang): Metadata {
  const t = getDictionary(lang);
  return {
    title: t.meta.title(t.about.metaTitle, t.site.name),
    description: t.about.metaDescription,
    alternates: alternates(lang, '/about'),
  };
}

export function AboutPage({ lang }: { lang: Lang }) {
  const t = getDictionary(lang);
  const a = t.about;
  const count = (n: number) => formatCount(n, t);
  const otherLang: Lang = lang === 'en' ? 'es' : 'en';
  const downloads = [
    { label: a.downloads.policies, file: 'policies.csv', rows: a.rows(count(allPolicies.length)) },
    { label: a.downloads.studies, file: 'studies.csv', rows: a.rows(count(studyTotal)) },
    { label: a.downloads.catalog, file: 'policies.json', rows: a.records(count(allPolicies.length)) },
  ];

  return (
    <div className="shell-article">
      <ReadingHeader title={a.title} lede={a.lede(countryCount)} />

      <div className="space-y-16">
        <ReadingSection title={a.whoTitle}>
          <p>{a.whoBody}</p>
        </ReadingSection>

        <ReadingSection title={a.affiliationTitle}>
          <p>
            {a.affiliation.before}
            <a
              href={AFFILIATION_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="underline decoration-border underline-offset-4 transition-colors duration-150 ease-out hover:text-accent hover:decoration-accent"
            >
              {a.affiliation.link}
            </a>
            {a.affiliation.after}
          </p>
        </ReadingSection>

        <ReadingSection title={a.layersTitle} id="layers">
          {a.layersBody.map((paragraph) => (
            <p key={paragraph} className="mt-4 first:mt-0">
              {paragraph}
            </p>
          ))}
          <dl className="mt-6 border-t border-border">
            {(Object.keys(a.layerGlosses) as PolicyLayer[]).map((layer) => (
              <div
                key={layer}
                className="grid gap-x-6 gap-y-0.5 border-b border-border py-2.5 sm:grid-cols-[13rem_1fr]"
              >
                <dt>
                  <Link
                    href={localizeHref(lang, `/?layers=${layer}`)}
                    className="text-foreground transition-colors duration-150 ease-out hover:text-accent"
                  >
                    {t.labels.layer[layer]}
                  </Link>
                </dt>
                <dd className="text-sm text-muted-foreground sm:pt-0.5">{a.layerGlosses[layer]}</dd>
              </div>
            ))}
          </dl>
        </ReadingSection>

        <ReadingSection title={a.ratingsTitle}>
          <p>{a.ratingsBody}</p>
          <dl className="mt-6 border-t border-border">
            {(Object.keys(t.labels.evidence) as EvidenceDisplay[]).map((quality) => (
              <div
                key={quality}
                className="grid gap-x-6 gap-y-1 border-b border-border py-3 sm:grid-cols-[13rem_minmax(0,1fr)]"
              >
                <dt className="pt-0.5">
                  <EvidenceMeter quality={quality} t={t} wrap />
                </dt>
                <dd className="text-sm text-muted-foreground">{t.labels.evidenceDescription[quality]}</dd>
              </div>
            ))}
          </dl>
        </ReadingSection>

        <ReadingSection title={a.methodsTitle}>
          <p>{a.methodsBody}</p>
          <dl className="mt-6 border-t border-border">
            {a.methods.map((method) => (
              <div key={method.title} className="border-b border-border py-3">
                <dt className="font-medium text-foreground">
                  {method.title}
                  {method.acronym && (
                    <span className="meta ml-2 text-muted-foreground">{method.acronym}</span>
                  )}
                </dt>
                <dd className="mt-1 text-sm text-muted-foreground">{method.description}</dd>
              </div>
            ))}
          </dl>
        </ReadingSection>

        <ReadingSection title={a.categoriesTitle}>
          <p>{a.categoriesBody}</p>
          <dl className="mt-6 border-t border-border">
            {(Object.keys(a.categoryGlosses) as PolicyType[]).map((type) => (
              <div
                key={type}
                className="grid gap-x-6 gap-y-0.5 border-b border-border py-2.5 sm:grid-cols-[14rem_1fr]"
              >
                <dt>
                  <Link
                    href={localizeHref(lang, `/topics/${type}`)}
                    className="text-foreground transition-colors duration-150 ease-out hover:text-accent"
                  >
                    {t.labels.policyType[type]}
                  </Link>
                </dt>
                <dd className="text-sm text-muted-foreground sm:pt-0.5">{a.categoryGlosses[type]}</dd>
              </div>
            ))}
          </dl>
        </ReadingSection>

        <ReadingSection title={a.sourcesTitle}>
          <p>{a.sourcesBody[0]}</p>
          <p className="mt-4">{a.sourcesBody[1]}</p>
          <ul className="mt-6 border-t border-border">
            {a.sources.map((source) => (
              <li key={source.url} className="border-b border-border">
                <a
                  href={source.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between py-2.5 text-foreground transition-colors duration-150 ease-out hover:text-accent"
                >
                  {source.name}
                  <ArrowUpRight className="h-4 w-4 text-muted-foreground" aria-hidden />
                </a>
              </li>
            ))}
          </ul>
        </ReadingSection>

        <ReadingSection title={a.checksTitle} id="how-entries-are-checked">
          <p>{a.checksBody}</p>
          <ul className="mt-6 border-t border-border">
            {a.checks.map((check) => (
              <li key={check} className="border-b border-border py-3 text-sm text-muted-foreground">
                {check}
              </li>
            ))}
          </ul>
        </ReadingSection>

        <ReadingSection title={a.accuracyTitle} id="accuracy">
          <p>{a.accuracyBody}</p>
          <ul className="mt-6 border-t border-border">
            {a.accuracy.map((item) => (
              <li key={item} className="border-b border-border py-3 text-sm text-muted-foreground">
                {item}
              </li>
            ))}
          </ul>
        </ReadingSection>

        <ReadingSection title={a.languageTitle} id="language">
          <p>
            {a.languageBody.before}
            <Link
              href={localizeHref(otherLang, '/about')}
              hrefLang={otherLang}
              className="text-accent underline-offset-4 hover:underline"
            >
              {a.languageBody.link}
            </Link>
            {a.languageBody.after}
          </p>
        </ReadingSection>

        <ReadingSection title={a.downloadsTitle} id="downloads">
          <p>{a.downloadsBody}</p>
          <ul className="mt-6 border-t border-border">
            {downloads.map((item) => (
              <li key={item.file} className="border-b border-border">
                <a
                  href={`${BASE_PATH}/data/${item.file}`}
                  download
                  className="flex items-baseline justify-between gap-4 py-2.5 text-foreground transition-colors duration-150 ease-out hover:text-accent"
                >
                  <span>
                    {item.label}
                    <span className="meta ml-2 text-muted-foreground">{item.file}</span>
                  </span>
                  <span className="meta flex items-center gap-2 text-muted-foreground">
                    {item.rows}
                    <Download className="h-4 w-4" aria-hidden />
                  </span>
                </a>
              </li>
            ))}
          </ul>
          <p className="mt-6 text-sm text-muted-foreground">
            {a.downloadsNote}
            {a.downloadsLanguage && <> {a.downloadsLanguage}</>}
          </p>
          <p className="mt-4">{a.license}</p>
          <h3 className="mt-8 font-sans text-base font-medium tracking-normal text-foreground">
            {a.citeTitle}
          </h3>
          <p className="mt-2 text-foreground">
            {CITATION_AUTHOR}. {CITATION_YEAR}. <em>{SITE_NAME}</em>. {a.version} {CITATION_VERSION}. Zenodo.{' '}
            <a
              href={`https://doi.org/${CITATION_DOI}`}
              target="_blank"
              rel="noopener noreferrer"
              className="text-accent underline-offset-4 hover:underline"
            >
              https://doi.org/{CITATION_DOI}
            </a>
          </p>
          <p className="mt-4">
            {a.citeOne.before}
            <a
              href={REPO_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="text-accent underline-offset-4 hover:underline"
            >
              {a.citeOne.link}
            </a>
            {a.citeOne.after}
          </p>
        </ReadingSection>

        <ReadingSection title={a.colonialTitle} id="colonial">
          <p>
            {a.colonialBody.before}
            <Link href={localizeHref(lang, '/colonial')} className="text-accent underline-offset-4 hover:underline">
              {a.colonialBody.link}
            </Link>
            {a.colonialBody.after}
          </p>
        </ReadingSection>

        <ReadingSection title={a.limitsTitle}>
          <p>{a.limitsBody}</p>
        </ReadingSection>
      </div>
    </div>
  );
}
