import { Country } from '@/types/policy';

export interface CountryMeta {
  flag: string;
}

export const COUNTRY_META: Record<Country, CountryMeta> = {
  'antigua-and-barbuda': { flag: '🇦🇬' },
  argentina: { flag: '🇦🇷' },
  bahamas: { flag: '🇧🇸' },
  barbados: { flag: '🇧🇧' },
  belize: { flag: '🇧🇿' },
  bolivia: { flag: '🇧🇴' },
  brazil: { flag: '🇧🇷' },
  chile: { flag: '🇨🇱' },
  colombia: { flag: '🇨🇴' },
  'costa-rica': { flag: '🇨🇷' },
  cuba: { flag: '🇨🇺' },
  dominica: { flag: '🇩🇲' },
  'dominican-republic': { flag: '🇩🇴' },
  ecuador: { flag: '🇪🇨' },
  'el-salvador': { flag: '🇸🇻' },
  grenada: { flag: '🇬🇩' },
  guatemala: { flag: '🇬🇹' },
  guyana: { flag: '🇬🇾' },
  haiti: { flag: '🇭🇹' },
  honduras: { flag: '🇭🇳' },
  jamaica: { flag: '🇯🇲' },
  mexico: { flag: '🇲🇽' },
  nicaragua: { flag: '🇳🇮' },
  panama: { flag: '🇵🇦' },
  paraguay: { flag: '🇵🇾' },
  peru: { flag: '🇵🇪' },
  'saint-kitts-and-nevis': { flag: '🇰🇳' },
  'saint-lucia': { flag: '🇱🇨' },
  'saint-vincent-and-the-grenadines': { flag: '🇻🇨' },
  suriname: { flag: '🇸🇷' },
  'trinidad-and-tobago': { flag: '🇹🇹' },
  uruguay: { flag: '🇺🇾' },
  venezuela: { flag: '🇻🇪' },
};
