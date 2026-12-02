// The dated list on /changes and /es/changes, newest first. One group per
// merged pull request that changed what a reader sees. Every count is taken
// from src/data/policies.json at that pull request's merge commit; the date is
// the merge date in US Eastern time. Facts only, in both languages. Spanish
// counts use the comma separator the site's es-419 number format shows.

export interface ChangeItem {
  en: string;
  es: string;
}

export interface ChangeGroup {
  /** Merge date, YYYY-MM-DD. */
  date: string;
  /** Pull request number on GitHub. */
  pr: number;
  items: ChangeItem[];
}

export const CHANGES: ChangeGroup[] = [
  {
    date: '2026-12-02',
    pr: 11,
    items: [
      {
        en: 'Addresses that end in a slash, such as /about/, open the page instead of "Page not found".',
        es: 'Las direcciones que terminan en barra, como /es/about/, abren la página en lugar de "Página no encontrada".',
      },
    ],
  },
  {
    date: '2026-12-02',
    pr: 10,
    items: [
      {
        en: 'The site is also in Spanish, under /es. All 1,262 entries have Spanish text.',
        es: 'El sitio está también en español, bajo /es. Las 1,262 entradas tienen texto en español.',
      },
      {
        en: 'Study titles, sources and authors stay in their original language. The CSV and JSON downloads stay in English.',
        es: 'Los títulos de los estudios, las fuentes y los autores se mantienen en su idioma original. Las descargas en CSV y JSON siguen en inglés.',
      },
      {
        en: 'The English text of 22 entries was corrected after the translation review flagged it.',
        es: 'Se corrigió el texto en inglés de 22 entradas que la revisión de la traducción señaló.',
      },
    ],
  },
  {
    date: '2026-12-02',
    pr: 8,
    items: [
      {
        en: 'The data is licensed CC BY 4.0. The code stays under the MIT license.',
        es: 'Los datos se publican con la licencia CC BY 4.0. El código sigue con la licencia MIT.',
      },
    ],
  },
  {
    date: '2026-12-02',
    pr: 7,
    items: [
      {
        en: 'The home page shows one of the 229 policies with evaluation studies, picked at random.',
        es: 'La página de inicio muestra una de las 229 políticas con estudios de evaluación, elegida al azar.',
      },
      {
        en: 'The counts under the title link to the country list, and to the table filtered to active policies or to policies with studies.',
        es: 'Los conteos bajo el título llevan a la lista de países y a la tabla filtrada por políticas vigentes o por políticas con estudios.',
      },
      {
        en: 'La Escuela es Nuestra (Mexico) had a low rating but no evaluation study. It now shows no evaluation found.',
        es: 'La Escuela es Nuestra (México) tenía una calificación baja sin ningún estudio de evaluación. Ahora indica que no se encontró evaluación.',
      },
    ],
  },
  {
    date: '2026-12-02',
    pr: 6,
    items: [
      {
        en: 'Searched the 140 listed policies not yet searched for evaluation studies. 7 now have studies and a rating, 125 show no evaluation found, 2 point to the policy that holds their evidence, and 6 cite a study that could not be found or opened.',
        es: 'Se buscaron estudios de evaluación para las 140 políticas listadas que faltaban. 7 tienen ahora estudios y una calificación, 125 indican que no se encontró evaluación, 2 remiten a la política que reúne su evidencia y 6 citan un estudio que no se pudo encontrar o abrir.',
      },
      {
        en: 'Added the World Bank Windward Islands project (P508559) for Grenada, Saint Lucia, and Saint Vincent and the Grenadines.',
        es: 'Se agregó el proyecto del Banco Mundial para las Islas de Barlovento (P508559) en Granada, Santa Lucía y San Vicente y las Granadinas.',
      },
      {
        en: 'The catalog has 1,262 policies from 33 countries: 242 documented and 1,020 listed.',
        es: 'El catálogo tiene 1,262 políticas de 33 países: 242 documentadas y 1,020 listadas.',
      },
    ],
  },
  {
    date: '2026-12-01',
    pr: 5,
    items: [
      {
        en: 'Added 68 policies from six Eastern Caribbean states: Antigua and Barbuda, Dominica, Grenada, Saint Kitts and Nevis, Saint Lucia, and Saint Vincent and the Grenadines.',
        es: 'Se agregaron 68 políticas de seis Estados del Caribe Oriental: Antigua y Barbuda, Dominica, Granada, San Cristóbal y Nieves, Santa Lucía, y San Vicente y las Granadinas.',
      },
      {
        en: 'Added 64 policies that had been held back until a source for their year or status was found.',
        es: 'Se agregaron 64 políticas que estaban en espera hasta encontrar una fuente para su año o su estado.',
      },
      {
        en: "Peru's Compromisos de Desempeño has its 2023 evaluation study and an emerging rating.",
        es: 'Compromisos de Desempeño (Perú) tiene su estudio de evaluación de 2023 y una calificación emergente.',
      },
      {
        en: 'A policy whose search found no study reads "No evaluation found" instead of "Not yet evaluated".',
        es: 'Una política cuya búsqueda no encontró estudios indica "No se encontró evaluación".',
      },
      {
        en: 'The About page explains how entries are checked.',
        es: 'La página Acerca de explica cómo se verifican las entradas.',
      },
    ],
  },
  {
    date: '2026-12-01',
    pr: 4,
    items: [
      {
        en: 'Searched 309 listed policies for evaluation studies. 42 now have studies and a rating, 259 show no evaluation found, 2 point to the policy that holds their evidence, and 6 cite a study that could not be opened.',
        es: 'Se buscaron estudios de evaluación para 309 políticas listadas. 42 tienen ahora estudios y una calificación, 259 indican que no se encontró evaluación, 2 remiten a la política que reúne su evidencia y 6 citan un estudio que no se pudo abrir.',
      },
      {
        en: 'The catalog lists 316 evaluation studies, up from 257.',
        es: 'El catálogo reúne 316 estudios de evaluación, frente a 257 antes.',
      },
    ],
  },
  {
    date: '2026-12-01',
    pr: 3,
    items: [
      {
        en: 'Added 150 policies from eight Caribbean countries: Jamaica, Haiti, Barbados, The Bahamas, Suriname, Trinidad and Tobago, Guyana and Belize.',
        es: 'Se agregaron 150 políticas de ocho países del Caribe: Jamaica, Haití, Barbados, Bahamas, Surinam, Trinidad y Tobago, Guyana y Belice.',
      },
      {
        en: 'Added 148 policies that had been held back until a source for their year or status was found.',
        es: 'Se agregaron 148 políticas que estaban en espera hasta encontrar una fuente para su año o su estado.',
      },
      {
        en: 'Every entry shows the date it was last checked against its sources.',
        es: 'Cada entrada muestra la fecha en que se verificó por última vez con sus fuentes.',
      },
      {
        en: 'The About page offers the catalog as CSV and JSON downloads.',
        es: 'La página Acerca de ofrece el catálogo para descargar en CSV y JSON.',
      },
      {
        en: 'The catalog has 1,127 policies from 27 countries.',
        es: 'El catálogo tiene 1,127 políticas de 27 países.',
      },
    ],
  },
  {
    date: '2026-12-01',
    pr: 2,
    items: [
      {
        en: 'The catalog went from 101 to 829 policies from 21 countries: 192 documented and 637 listed.',
        es: 'El catálogo pasó de 101 a 829 políticas de 21 países: 192 documentadas y 637 listadas.',
      },
      {
        en: '610 listed policies were searched for evaluation studies and show no evaluation found, with the search date and log.',
        es: 'Se buscaron estudios de evaluación para 610 políticas listadas, que indican que no se encontró evaluación, con la fecha y el registro de la búsqueda.',
      },
      {
        en: 'The 101 earlier entries were checked against their studies and sources. Policies rated high went from 26 to 9.',
        es: 'Las 101 entradas anteriores se verificaron con sus estudios y fuentes. Las políticas con calificación alta pasaron de 26 a 9.',
      },
      {
        en: 'The site has a new design, a country map, and one page per policy, country and topic.',
        es: 'El sitio tiene un diseño nuevo, un mapa de países y una página por política, país y tema.',
      },
    ],
  },
];
