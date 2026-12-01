import { CountryMap } from '@/components/layout/CountryMap';
import { formatCount } from '@/lib/format';

interface HeroProps {
  totalPolicies: number;
  countryCounts: Map<string, number>;
  countryCount: number;
  activeCount: number;
  evaluatedCount: number;
}

export function Hero({
  totalPolicies,
  countryCounts,
  countryCount,
  activeCount,
  evaluatedCount,
}: HeroProps) {
  const counts = [
    { value: totalPolicies, label: 'Policies' },
    { value: countryCount, label: 'Countries' },
    { value: activeCount, label: 'Active' },
    { value: evaluatedCount, label: 'Evaluated' },
  ];

  return (
    <section className="shell-wide grid gap-10 pb-12 pt-14 md:pb-16 md:pt-24 lg:grid-cols-[minmax(0,1fr)_22rem] lg:items-end lg:gap-16">
      <div>
        <h1 className="max-w-[14ch] text-[clamp(2.75rem,7vw,4.5rem)] leading-[1.02] tracking-[-0.025em] text-foreground">
          Education policies of Latin America
        </h1>
        <p className="mt-6 max-w-[60ch] text-lg text-muted-foreground">
          A catalog of {formatCount(totalPolicies)} education policies from {countryCount} countries in Latin
          America and the Caribbean, evaluated or not. Where research exists, a policy has an
          evidence rating and a list of evaluation studies.
        </p>
        <p className="meta mt-8 grid grid-cols-2 gap-y-1 text-[0.8125rem] text-muted-foreground sm:flex sm:flex-wrap sm:gap-x-3">
          {counts.map((count, index) => (
            <span key={count.label} className="whitespace-nowrap">
              {index > 0 && (
                <span aria-hidden className="mr-3 hidden sm:inline">
                  ·
                </span>
              )}
              <span className="text-foreground">{formatCount(count.value)}</span> {count.label}
            </span>
          ))}
        </p>
      </div>
      <div className="w-full max-w-[22rem] justify-self-center lg:justify-self-end">
        <CountryMap countryCounts={countryCounts} />
      </div>
    </section>
  );
}
