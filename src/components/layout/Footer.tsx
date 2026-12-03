import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { localizeHref } from '@/i18n/paths';
import { AFFILIATION_URL } from '@/lib/site';
import type { Dictionary } from '@/i18n/en';

const GITHUB_URL = 'https://github.com/RRMaximiliano/ed-policies';

// A server component: the root layout of each language passes its dictionary.
export function Footer({ t }: { t: Dictionary }) {
  const href = (path: string) => localizeHref(t.lang, path);
  return (
    <footer className="mt-24 border-t border-border">
      <div className="shell-wide grid gap-10 py-12 md:grid-cols-12 md:gap-8">
        <div className="md:col-span-6">
          <Link href={href('/')} className="font-display text-xl leading-none text-foreground">
            {t.site.brand}
          </Link>
          <p className="mt-3 max-w-[48ch] text-sm text-muted-foreground">{t.footer.description}</p>
          <p className="mt-3 max-w-[48ch] text-sm text-muted-foreground">
            {t.footer.affiliation.before}
            <a
              href={AFFILIATION_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="text-foreground underline decoration-border underline-offset-4 transition-colors duration-150 ease-out hover:text-accent hover:decoration-accent"
            >
              {t.footer.affiliation.link}
            </a>
            {t.footer.affiliation.after}
          </p>
          {t.footer.translation && (
            <p className="mt-3 max-w-[48ch] text-sm text-muted-foreground">
              {t.footer.translation.text}{' '}
              <Link
                href={href('/about#language')}
                className="text-foreground underline decoration-border underline-offset-4 transition-colors duration-150 ease-out hover:text-accent hover:decoration-accent"
              >
                {t.footer.translation.link}
              </Link>
            </p>
          )}
        </div>

        <FooterList title={t.footer.site} className="md:col-span-3">
          <FooterLink href={href('/')}>{t.footer.browse}</FooterLink>
          <FooterLink href={href('/about')}>{t.footer.about}</FooterLink>
          <FooterLink href={href('/contribute')}>{t.footer.contribute}</FooterLink>
          <FooterLink href={href('/colonial')}>{t.footer.colonial}</FooterLink>
          <FooterLink href={GITHUB_URL} external>
            {t.footer.github}
          </FooterLink>
        </FooterList>

        <FooterList title={t.footer.sourcesTitle} className="md:col-span-3">
          {t.footer.sources.map((source) => (
            <FooterLink key={source.href} href={source.href} external>
              {source.label}
            </FooterLink>
          ))}
        </FooterList>
      </div>

      <div className="shell-wide">
        <p className="meta flex flex-wrap gap-x-3 gap-y-1 border-t border-border py-5 text-muted-foreground">
          <span>{t.footer.license}</span>
          <span aria-hidden>·</span>
          <a
            href={`${GITHUB_URL}/blob/main/src/data/policies.json`}
            target="_blank"
            rel="noopener noreferrer"
            className="transition-colors duration-150 ease-out hover:text-foreground"
          >
            {t.footer.dataLink}
          </a>
        </p>
      </div>
    </footer>
  );
}

function FooterList({
  title,
  className,
  children,
}: {
  title: string;
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <div className={className}>
      <h2 className="mb-3 font-mono text-xs tracking-normal text-muted-foreground">{title}</h2>
      <ul className="space-y-2 text-sm">{children}</ul>
    </div>
  );
}

function FooterLink({
  href,
  external = false,
  children,
}: {
  href: string;
  external?: boolean;
  children: React.ReactNode;
}) {
  const className =
    'inline-flex items-center gap-0.5 text-foreground transition-colors duration-150 ease-out hover:text-accent';

  if (!external) {
    return (
      <li>
        <Link href={href} className={className}>
          {children}
        </Link>
      </li>
    );
  }

  return (
    <li>
      <a href={href} target="_blank" rel="noopener noreferrer" className={className}>
        {children}
        <ArrowUpRight className="h-3.5 w-3.5 text-muted-foreground" aria-hidden />
      </a>
    </li>
  );
}
