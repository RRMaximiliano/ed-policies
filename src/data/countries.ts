import { Country } from '@/types/policy';

export interface CountryMeta {
  flag: string;
}

export const COUNTRY_META: Record<Country, CountryMeta> = {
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
  'dominican-republic': { flag: '🇩🇴' },
  ecuador: { flag: '🇪🇨' },
  'el-salvador': { flag: '🇸🇻' },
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
  suriname: { flag: '🇸🇷' },
  'trinidad-and-tobago': { flag: '🇹🇹' },
  uruguay: { flag: '🇺🇾' },
  venezuela: { flag: '🇻🇪' },
};
