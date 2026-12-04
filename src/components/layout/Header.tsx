'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { ArrowUpRight, Menu } from 'lucide-react';
import { Sheet, SheetContent, SheetTitle, SheetTrigger } from '@/components/ui/sheet';
import { useState } from 'react';
import { useT } from '@/i18n/context';
import { localizeHref, splitLang } from '@/i18n/paths';
import { LanguageSwitch } from '@/components/layout/LanguageSwitch';

const GITHUB_URL = 'https://github.com/RRMaximiliano/ed-policies';

// Catalog routes all belong to Browse. Paths are the English ones; the current
// pathname is compared without its language prefix.
const NAV = [
  { href: '/', label: 'browse', matches: ['/', '/policies', '/countries', '/topics', '/compare'] },
  { href: '/colonial', label: 'colonial', matches: ['/colonial'] },
  { href: '/about', label: 'about', matches: ['/about'] },
  { href: '/contribute', label: 'contribute', matches: ['/contribute'] },
] as const;

function isActive(path: string, matches: readonly string[]) {
  return matches.some((m) => (m === '/' ? path === '/' : path.startsWith(m)));
}

export function Header() {
  const [open, setOpen] = useState(false);
  const t = useT();
  const { path } = splitLang(usePathname() ?? '/');

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border bg-background/95 backdrop-blur-sm">
      <div className="shell-wide flex h-14 items-center justify-between gap-6">
        <Link href={localizeHref(t.lang, '/')} className="flex items-baseline gap-3">
          <span className="font-display text-xl leading-none tracking-[-0.01em] text-foreground">
            {t.site.brand}
          </span>
          <span className="meta hidden text-2xs text-muted-foreground sm:inline">
            {t.site.region}
          </span>
        </Link>

        <nav aria-label={t.nav.label} className="hidden items-center gap-7 text-sm md:flex">
          {NAV.map((item) => {
            const active = isActive(path, item.matches);
            return (
              <Link
                key={item.href}
                href={localizeHref(t.lang, item.href)}
                aria-current={active ? 'page' : undefined}
                className={`underline-offset-[6px] transition-colors duration-150 ease-out ${
                  active
                    ? 'text-foreground underline decoration-1'
                    : 'text-muted-foreground hover:text-foreground'
                }`}
              >
                {t.nav[item.label]}
              </Link>
            );
          })}
          <a
            href={GITHUB_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-0.5 text-muted-foreground transition-colors duration-150 ease-out hover:text-foreground"
          >
            {t.nav.github}
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden />
          </a>
          <LanguageSwitch className="text-muted-foreground transition-colors duration-150 ease-out hover:text-foreground" />
        </nav>

        <div className="flex items-center gap-4 md:hidden">
          <LanguageSwitch className="text-sm text-muted-foreground transition-colors duration-150 ease-out hover:text-foreground" />
          <Sheet open={open} onOpenChange={setOpen}>
            <SheetTrigger
              className="-mr-2 inline-flex h-10 w-10 items-center justify-center text-foreground"
              aria-label={t.nav.openMenu}
            >
              <Menu className="h-5 w-5" aria-hidden />
            </SheetTrigger>
            <SheetContent side="right" className="w-full max-w-sm gap-0 px-6">
              <SheetTitle className="meta flex h-14 items-center border-b border-border font-normal text-muted-foreground">
                {t.nav.menu}
              </SheetTitle>
              <nav aria-label={t.nav.label} className="flex flex-col">
                {NAV.map((item) => {
                  const active = isActive(path, item.matches);
                  return (
                    <Link
                      key={item.href}
                      href={localizeHref(t.lang, item.href)}
                      onClick={() => setOpen(false)}
                      aria-current={active ? 'page' : undefined}
                      className={`border-b border-border py-4 font-display text-2xl transition-colors duration-150 ease-out ${
                        active ? 'text-foreground' : 'text-muted-foreground hover:text-foreground'
                      }`}
                    >
                      {t.nav[item.label]}
                    </Link>
                  );
                })}
                <a
                  href={GITHUB_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 border-b border-border py-4 font-display text-2xl text-muted-foreground transition-colors duration-150 ease-out hover:text-foreground"
                >
                  {t.nav.github}
                  <ArrowUpRight className="h-5 w-5" aria-hidden />
                </a>
              </nav>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}
