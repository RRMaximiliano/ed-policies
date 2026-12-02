import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';

const GITHUB_URL = 'https://github.com/RRMaximiliano/ed-policies';

const SOURCES = [
  { label: 'IADB Publications', href: 'https://publications.iadb.org/' },
  { label: 'J-PAL Evaluations', href: 'https://www.povertyactionlab.org/' },
  { label: 'World Bank Documents', href: 'https://documents.worldbank.org/' },
  { label: 'VoxDev Research', href: 'https://voxdev.org/topic/education' },
];

export function Footer() {
  return (
    <footer className="mt-24 border-t border-border">
      <div className="shell-wide grid gap-10 py-12 md:grid-cols-12 md:gap-8">
        <div className="md:col-span-6">
          <Link href="/" className="font-display text-xl leading-none text-foreground">
            Ed Policies
          </Link>
          <p className="mt-3 max-w-[48ch] text-sm text-muted-foreground">
            A catalog of education policies implemented across Latin America and the Caribbean,
            with evaluation evidence where research exists.
          </p>
        </div>

        <FooterList title="Site" className="md:col-span-3">
          <FooterLink href="/">Browse policies</FooterLink>
          <FooterLink href="/about">About and methodology</FooterLink>
          <FooterLink href="/contribute">Contribute</FooterLink>
          <FooterLink href={GITHUB_URL} external>
            GitHub
          </FooterLink>
        </FooterList>

        <FooterList title="Sources" className="md:col-span-3">
          {SOURCES.map((source) => (
            <FooterLink key={source.href} href={source.href} external>
              {source.label}
            </FooterLink>
          ))}
        </FooterList>
      </div>

      <div className="shell-wide">
        <p className="meta flex flex-wrap gap-x-3 gap-y-1 border-t border-border py-5 text-muted-foreground">
          <span>Data CC BY 4.0, code MIT</span>
          <span aria-hidden>·</span>
          <a
            href={`${GITHUB_URL}/blob/main/src/data/policies.json`}
            target="_blank"
            rel="noopener noreferrer"
            className="transition-colors duration-150 ease-out hover:text-foreground"
          >
            Data: policies.json on GitHub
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
