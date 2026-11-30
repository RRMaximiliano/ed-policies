'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { ArrowUpRight, Menu } from 'lucide-react';
import { Sheet, SheetContent, SheetTitle, SheetTrigger } from '@/components/ui/sheet';
import { useState } from 'react';

const GITHUB_URL = 'https://github.com/RRMaximiliano/ed-policies';

// Catalog routes all belong to Browse.
const NAV = [
  { href: '/', label: 'Browse', matches: ['/', '/policies', '/countries', '/topics', '/compare'] },
  { href: '/about', label: 'About', matches: ['/about'] },
  { href: '/contribute', label: 'Contribute', matches: ['/contribute'] },
];

function isActive(pathname: string, matches: string[]) {
  return matches.some((m) => (m === '/' ? pathname === '/' : pathname.startsWith(m)));
}

export function Header() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname() ?? '/';

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border bg-background/95 backdrop-blur-sm">
      <div className="shell-wide flex h-14 items-center justify-between gap-6">
        <Link href="/" className="flex items-baseline gap-3">
          <span className="font-display text-xl leading-none tracking-[-0.01em] text-foreground">
            Ed Policies
          </span>
          <span className="meta hidden text-2xs text-muted-foreground sm:inline">
            Latin America and the Caribbean
          </span>
        </Link>

        <nav aria-label="Main" className="hidden items-center gap-7 text-sm md:flex">
          {NAV.map((item) => {
            const active = isActive(pathname, item.matches);
            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={active ? 'page' : undefined}
                className={`underline-offset-[6px] transition-colors duration-150 ease-out ${
                  active
                    ? 'text-foreground underline decoration-1'
                    : 'text-muted-foreground hover:text-foreground'
                }`}
              >
                {item.label}
              </Link>
            );
          })}
          <a
            href={GITHUB_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-0.5 text-muted-foreground transition-colors duration-150 ease-out hover:text-foreground"
          >
            GitHub
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden />
          </a>
        </nav>

        <Sheet open={open} onOpenChange={setOpen}>
          <SheetTrigger
            className="-mr-2 inline-flex h-10 w-10 items-center justify-center text-foreground md:hidden"
            aria-label="Open menu"
          >
            <Menu className="h-5 w-5" aria-hidden />
          </SheetTrigger>
          <SheetContent side="right" className="w-full max-w-sm gap-0 px-6">
            <SheetTitle className="meta flex h-14 items-center border-b border-border font-normal text-muted-foreground">
              Menu
            </SheetTitle>
            <nav aria-label="Main" className="flex flex-col">
              {NAV.map((item) => {
                const active = isActive(pathname, item.matches);
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={() => setOpen(false)}
                    aria-current={active ? 'page' : undefined}
                    className={`border-b border-border py-4 font-display text-2xl transition-colors duration-150 ease-out ${
                      active ? 'text-foreground' : 'text-muted-foreground hover:text-foreground'
                    }`}
                  >
                    {item.label}
                  </Link>
                );
              })}
              <a
                href={GITHUB_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 border-b border-border py-4 font-display text-2xl text-muted-foreground transition-colors duration-150 ease-out hover:text-foreground"
              >
                GitHub
                <ArrowUpRight className="h-5 w-5" aria-hidden />
              </a>
            </nav>
          </SheetContent>
        </Sheet>
      </div>
    </header>
  );
}
