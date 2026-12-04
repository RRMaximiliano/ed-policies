import type { Dictionary } from './en';

// Every string a reader sees on the Spanish site (/es). Neutral Latin American
// Spanish with the English copy rules: sentence case, plain verbs, "y" not "&",
// no em or en dashes. Typed as Dictionary, so a missing key fails typecheck.

const plural = (n: number, one: string, many: string) => (n === 1 ? one : many);

const evidence = {
  high: 'Alta',
  moderate: 'Moderada',
  emerging: 'Emergente',
  low: 'Baja',
  none: 'No se encontró evaluación',
  'not-target': 'No es objeto de evaluación de impacto',
  'not-reviewed': 'Sin revisar',
};

export const es: Dictionary = {
  lang: 'es',
  locale: 'es-419',
  ogLocale: 'es_LA',

  site: {
    name: 'Base de datos de políticas educativas de América Latina',
    brand: 'Ed Policies',
    region: 'América Latina y el Caribe',
    description:
      'Un catálogo de las políticas educativas aplicadas en América Latina y el Caribe, evaluadas o no, con calificaciones de evidencia y estudios de evaluación donde existe investigación.',
    ogDescription:
      'Políticas educativas de América Latina y el Caribe. Busque por país, tipo de política o calificación de evidencia.',
    twitterDescription:
      'Políticas educativas de América Latina y el Caribe, con calificaciones de evidencia donde existe investigación.',
    datasetDescription:
      'Un catálogo de las políticas educativas aplicadas en América Latina y el Caribe, con calificaciones de evidencia y estudios de evaluación donde existe investigación.',
    keywords: [
      'política educativa',
      'América Latina',
      'evaluación de políticas',
      'transferencias monetarias condicionadas',
      'alimentación escolar',
      'investigación educativa',
    ],
  },

  common: {
    close: 'Cerrar',
    loading: 'Cargando',
    allPolicies: 'Todas las políticas',
    source: 'Fuente',
    accessed: (date) => `Consultado el ${date}`,
    more: (n) => `+${n}`,
    policies: (n) => plural(n, 'política', 'políticas'),
    studies: (n) => `${n} ${plural(n, 'estudio', 'estudios')}`,
    present: 'presente',
    contributePolicy: 'Aportar una política',
  },

  nav: {
    label: 'Principal',
    browse: 'Explorar',
    colonial: 'Época colonial',
    about: 'Acerca de',
    contribute: 'Contribuir',
    github: 'GitHub',
    menu: 'Menú',
    openMenu: 'Abrir el menú',
    otherLanguage: 'English',
    otherLanguageLabel: 'View this page in English',
  },

  footer: {
    description:
      'Un catálogo de las políticas educativas aplicadas en América Latina y el Caribe, con evidencia de evaluaciones donde existe investigación.',
    site: 'Sitio',
    browse: 'Explorar políticas',
    about: 'Acerca de y metodología',
    contribute: 'Contribuir',
    colonial: 'Políticas de la época colonial',
    github: 'GitHub',
    sourcesTitle: 'Fuentes',
    sources: [
      { label: 'Publicaciones del BID', href: 'https://publications.iadb.org/' },
      { label: 'Evaluaciones de J-PAL', href: 'https://www.povertyactionlab.org/' },
      { label: 'Documentos del Banco Mundial', href: 'https://documents.worldbank.org/' },
      { label: 'Investigación de VoxDev', href: 'https://voxdev.org/topic/education' },
    ],
    affiliation: {
      before: 'Afiliado al ',
      link: 'Education Lab for Latin America (ELLA)',
      after: ' de la Escuela de Posgrado en Educación de Harvard.',
    },
    license: 'Datos CC BY 4.0, código MIT',
    dataLink: 'Datos: policies.json en GitHub',
    translation: {
      text: 'La interfaz se escribió en español. Los textos de las políticas se tradujeron del inglés con un modelo de lenguaje y un script comprobó que no se perdiera ninguna entrada ni cifra.',
      link: 'Cómo se tradujo',
    },
  },

  labels: {
    country: {
      'antigua-and-barbuda': 'Antigua y Barbuda',
      argentina: 'Argentina',
      bahamas: 'Bahamas',
      barbados: 'Barbados',
      belize: 'Belice',
      bolivia: 'Bolivia',
      brazil: 'Brasil',
      chile: 'Chile',
      colombia: 'Colombia',
      'costa-rica': 'Costa Rica',
      cuba: 'Cuba',
      dominica: 'Dominica',
      'dominican-republic': 'República Dominicana',
      ecuador: 'Ecuador',
      'el-salvador': 'El Salvador',
      grenada: 'Granada',
      guatemala: 'Guatemala',
      guyana: 'Guyana',
      haiti: 'Haití',
      honduras: 'Honduras',
      jamaica: 'Jamaica',
      mexico: 'México',
      nicaragua: 'Nicaragua',
      panama: 'Panamá',
      paraguay: 'Paraguay',
      peru: 'Perú',
      'saint-kitts-and-nevis': 'San Cristóbal y Nieves',
      'saint-lucia': 'Santa Lucía',
      'saint-vincent-and-the-grenadines': 'San Vicente y las Granadinas',
      suriname: 'Surinam',
      'trinidad-and-tobago': 'Trinidad y Tobago',
      uruguay: 'Uruguay',
      venezuela: 'Venezuela',
    },
    policyType: {
      cct: 'Transferencias monetarias condicionadas',
      'school-feeding': 'Alimentación escolar',
      'digital-inclusion': 'Inclusión digital',
      'teacher-reform': 'Reforma docente',
      vouchers: 'Vouchers y elección de escuela',
      'higher-ed-access': 'Acceso a la educación superior',
      'early-childhood': 'Primera infancia',
      'extended-day': 'Jornada escolar extendida',
      'indigenous-ed': 'Educación indígena',
      tutoring: 'Tutorías y nivelación',
      curriculum: 'Reforma curricular',
      infrastructure: 'Infraestructura',
      governance: 'Gobierno y gestión',
      tvet: 'Educación técnica y profesional',
      'inclusive-ed': 'Educación inclusiva y especial',
      assessment: 'Evaluación y agencias de calidad',
      'adult-ed': 'Educación de adultos y alfabetización',
      financing: 'Financiamiento educativo',
      access: 'Acceso y expansión',
    },
    population: {
      'early-childhood': 'Primera infancia (0-5)',
      primary: 'Educación primaria',
      secondary: 'Educación secundaria',
      tertiary: 'Educación superior',
      indigenous: 'Comunidades indígenas',
      rural: 'Zonas rurales',
      'low-income': 'Familias de bajos ingresos',
      'women-girls': 'Mujeres y niñas',
      teachers: 'Docentes',
      all: 'Población general',
    },
    status: {
      approved: 'Aprobada, sin iniciar',
      pilot: 'Piloto',
      regional: 'Regional',
      national: 'Nacional',
      'scaled-down': 'Reducida',
      ended: 'Finalizada',
    },
    evidence,
    evidenceDescription: {
      high: 'Varios ensayos aleatorizados o estudios cuasiexperimentales rigurosos con resultados consistentes',
      moderate: 'Al menos un ensayo aleatorizado bien diseñado o varios estudios cuasiexperimentales de alta calidad',
      emerging: 'Evidencia inicial de estudios cuasiexperimentales o de ensayos aleatorizados en etapa temprana',
      low: 'Evidencia limitada, sobre todo de estudios descriptivos o correlacionales',
      none: 'Alguien buscó y no encontró ningún estudio de evaluación que estime un efecto',
      'not-target':
        'Crea un organismo público, fija las reglas del sistema o lo planifica. Las evaluaciones de impacto estiman el efecto de programas, así que no se espera ninguna. Una búsqueda no encontró estudios del instrumento en sí',
      'not-reviewed': 'Tomada de fuentes oficiales. Nadie ha buscado todavía estudios de evaluación',
    },
    evidencePhrase: {
      high: 'Evidencia alta',
      moderate: 'Evidencia moderada',
      emerging: 'Evidencia emergente',
      low: 'Evidencia baja',
      none: evidence.none,
      'not-target': evidence['not-target'],
      'not-reviewed': evidence['not-reviewed'],
    },
    instrument: {
      law: 'Ley',
      decree: 'Decreto',
      program: 'Programa',
      plan: 'Plan o estrategia',
    },
    layer: {
      institution: 'Institución',
      framework: 'Ley marco',
      plan: 'Plan o estrategia',
      program: 'Programa',
    },
    method: {
      rct: 'Ensayo controlado aleatorizado',
      'quasi-experimental': 'Cuasiexperimental',
      'regression-discontinuity': 'Regresión discontinua',
      'difference-in-differences': 'Diferencias en diferencias',
      'instrumental-variables': 'Variables instrumentales',
      'propensity-score': 'Emparejamiento por puntaje de propensión',
      descriptive: 'Descriptivo',
      qualitative: 'Cualitativo',
      'systematic-review': 'Revisión sistemática',
      'meta-analysis': 'Metaanálisis',
    },
  },

  hero: {
    title: 'Políticas educativas de América Latina y el Caribe',
    lede: (policies, countries) =>
      `Un catálogo de ${policies} políticas educativas de ${countries} países, evaluadas o no. Donde existe investigación, cada política tiene una calificación de evidencia y una lista de estudios de evaluación.`,
    policies: 'Políticas',
    countries: 'Países',
    active: 'Vigentes',
    withStudies: 'Con estudios de evaluación',
    updated: (date) => `Actualizado el ${date}.`,
    howChecked: 'Cómo se verifican las entradas',
    download: 'Descargar los datos (CSV, JSON)',
    whatChanged: 'Qué cambió',
  },

  atlas: {
    start: {
      before: 'Elija un país o ',
      link: (n) => `busque entre las ${n} políticas`,
      after: '.',
    },
    incomplete:
      'El catálogo no está completo. Un país con pocas entradas puede tener políticas que aún no figuran.',
    mapHint: 'Pase el puntero sobre un país para ver sus cifras.',
    withStudies: (n) => `${n} con estudios de evaluación`,
    index: {
      label: 'Países y su número de políticas. Elija uno para ver sus políticas.',
      country: 'País',
      policies: 'Políticas',
      studies: 'Con estudios',
      all: (n) => `Los ${n} países`,
      row: (country, n, studies) =>
        `${country}, ${n} ${plural(n, 'política', 'políticas')}, ${studies} con estudios de evaluación`,
    },
    selection: {
      heading: (place) => `Políticas de ${place}`,
      allHeading: 'Políticas de todos los países',
      only: (place) => `Solo se muestran las políticas de ${place}.`,
      back: 'Ver todos los países',
      countryPage: (country) => `Abrir la página de ${country}`,
    },
  },

  years: {
    heading: 'Políticas por año de inicio',
    note: 'Cada barra cuenta las políticas de la lista que comenzaron en un período de cinco años. Las políticas recientes tienen pocos estudios de evaluación por ahora, porque los estudios tardan años en publicarse, y el catálogo está incompleto en todos los períodos.',
    legendAll: 'Políticas',
    legendStudies: 'Con estudios de evaluación',
    period: 'Períodos de cinco años, más cortos en los extremos',
    help: 'Seleccione una barra, o arrastre sobre varias, para ver las políticas que comenzaron en esos años.',
    keys: 'Las flechas pasan de una barra a otra, Intro selecciona una y Mayús con una flecha selecciona un rango.',
    range: (start, end) => (start === end ? String(start) : `${start} a ${end}`),
    periodCounts: (period, total, evaluated, policyLabel) =>
      `${period}: ${total} ${policyLabel}, ${evaluated} con estudios de evaluación`,
    partlyListed: (counts, listed) => `${counts}, ${listed} en la lista`,
    selected: (start, end, n, count) => {
      const shown = n === 1 ? `Se muestra ${count} política que comenzó` : `Se muestran ${count} políticas que comenzaron`;
      return start === end ? `${shown} en ${start}.` : `${shown} entre ${start} y ${end}.`;
    },
    clear: 'Ver todos los años',
    from: 'Desde',
    to: 'Hasta',
    controls: 'Año de inicio',
  },

  sample: {
    label: 'Una política con estudios de evaluación, elegida al azar',
    intro: (n) => `Una de ${n} políticas con estudios de evaluación, elegida al azar.`,
    another: 'Mostrar otra',
  },

  browser: {
    heading: 'Políticas',
    showing: 'Mostrando',
    of: 'de',
    shown: 'mostradas',
    showMore: (n) => `Mostrar ${n} más`,
    quickView: (name) => `Vista rápida de ${name}`,
    noResults: 'Ninguna política coincide',
    noResultsHint: 'Quite un filtro o bórrelos todos.',
    clearFilters: 'Borrar todos los filtros',
    byTopic: 'Explorar por tema',
    byCountry: 'Explorar por país',
  },

  filters: {
    label: 'Filtros',
    title: 'Filtros',
    sheetTitle: 'Filtrar políticas',
    country: 'País',
    policyType: 'Tipo de política',
    evidence: 'Evidencia',
    layer: 'Capa',
    addFilter: (label) => `Agregar filtro de ${label.toLowerCase()}`,
    activeOnly: 'Solo vigentes',
    more: 'Más filtros',
    filteredBy: 'Filtrado por',
    removeFilter: (label) => `Quitar el filtro ${label}`,
    clearAll: 'Borrar todo',
    startedIn: (start, end) =>
      start === end ? `Comenzó en ${start}` : `Comenzó entre ${start} y ${end}`,
    status: 'Estado',
    evidenceQuality: 'Calidad de la evidencia',
    instrument: 'Instrumento',
    population: 'Población objetivo',
  },

  search: {
    label: 'Buscar políticas',
    placeholder: 'Buscar por nombre, país o sigla',
    clear: 'Borrar la búsqueda',
    shortcut: 'Ctrl K',
    examplesLabel: 'Pruebe:',
    examples: ['alimentación escolar', 'carrera docente', 'transferencias condicionadas', 'Jamaica'],
  },

  sort: {
    label: 'Ordenar',
    options: {
      'relevance:desc': 'Relevancia',
      'evidence:desc': 'Evidencia más sólida primero',
      'evidence:asc': 'Evidencia más débil primero',
      'studies:desc': 'Más estudios',
      'studies:asc': 'Menos estudios',
      'year:desc': 'Año de inicio más reciente',
      'year:asc': 'Año de inicio más antiguo',
      'country:asc': 'País A-Z',
      'name:asc': 'Política A-Z',
    },
  },

  views: {
    label: 'Vista de resultados',
    table: 'Tabla',
    cards: 'Fichas',
    timeline: 'Cronología',
  },

  table: {
    compare: 'Comparar',
    policy: 'Política',
    country: 'País',
    years: 'Años',
    evidence: 'Evidencia',
    studies: 'Estudios',
    layer: 'Capa',
    layerAndType: 'Capa y tipo',
    type: 'Tipo',
    target: 'Población',
    openDetails: (name) => `Abrir los detalles de ${name}`,
    addToCompare: (name) => `Agregar ${name} a la comparación`,
    removeFromCompare: (name) => `Quitar ${name} de la comparación`,
  },

  timeline: {
    decade: (decade) => `Década de ${decade}`,
  },

  tray: {
    label: 'Comparación',
    count: (n, limit) => `Comparar ${n}/${limit}`,
    clear: 'Borrar',
    open: 'Abrir la comparación',
    needOneMore: 'Elija una política más',
  },

  dialog: {
    openPage: 'Abrir la página de la política',
    failed: 'La ficha no se cargó. Abra la página de la política.',
    loading: 'Cargando la ficha',
  },

  palette: {
    title: 'Buscar políticas',
    description: 'Encuentre una política por nombre, país o sigla',
    placeholder: 'Buscar políticas por nombre, país o sigla',
    empty: 'Ninguna política coincide',
    search: 'Búsqueda',
    searchFor: (q) => `Buscar "${q}" en todas las políticas`,
    matching: 'Políticas que coinciden',
    policies: 'Políticas',
    actions: 'Acciones',
    clearFilters: 'Borrar todos los filtros',
    about: 'Acerca de y metodología',
  },

  map: {
    label: 'Políticas por país. Elija un país para filtrar la lista; las flechas del teclado pasan de un país a otro.',
    caption: 'Políticas por país',
    count: (country, n) => `${country}, ${n} ${plural(n, 'política', 'políticas')}`,
  },

  record: {
    active: 'Vigente',
    categories: 'Categorías',
    populations: 'Población objetivo',
    sources: 'Fuentes',
    checked: { before: (date) => `Verificada con sus fuentes el ${date} (`, link: 'registro de verificación', after: ').' },
    summary: 'Resumen',
    searched: {
      before: (date, searches) =>
        `Se buscaron estudios de evaluación el ${date} y no se encontró ninguno (${searches} búsquedas, `,
      link: 'registro de búsqueda',
      after: ').',
    },
    relatedEvidence: { before: 'La evidencia de evaluación de esta política está en ', after: '.' },
    addStudy: { before: '¿Conoce un estudio de evaluación de esta política? ', link: 'Agréguelo al catálogo', after: '.' },
    objectives: 'Objetivos',
    mechanisms: 'Mecanismos',
    evidence: 'Evidencia e impacto',
    studies: 'Estudios de evaluación',
    viewSource: 'Ver la fuente',
    noStudies: 'Todavía no hay estudios de evaluación.',
    noStudiesBody:
      'No encontramos ningún estudio de evaluación que estime su efecto. El catálogo la incluye porque existió, lo que también la vuelve candidata para investigaciones futuras.',
    noStudiesNotTarget:
      'No encontramos ningún estudio de evaluación sobre ella. Crea un organismo público, fija las reglas del sistema o lo planifica, y las evaluaciones de impacto estiman el efecto de programas, no de instrumentos como este.',
    references: 'Referencias clave',
    untranslated: 'Esta entrada aún no está traducida. El texto se muestra en inglés.',
  },

  comparePage: {
    metaTitle: 'Comparar políticas',
    metaDescription:
      'Compare políticas educativas de América Latina lado a lado: contexto, población objetivo, calificación de evidencia, resultados y estudios de evaluación.',
    back: 'Volver al explorador',
    title: 'Comparación de políticas',
    lede: (n) =>
      n > 0
        ? `Se comparan ${n} ${plural(n, 'política', 'políticas')} según el contexto de implementación, la población objetivo, la solidez de la evidencia, los resultados y las fuentes.`
        : 'Compare políticas según el contexto de implementación, la población objetivo, la solidez de la evidencia, los resultados y las fuentes.',
    loading: 'Cargando las políticas',
    missing: (n) => `${n} de las políticas pedidas no se cargaron.`,
    addOne: 'Agregue al menos una política más desde el explorador para comparar.',
    empty: 'No hay políticas seleccionadas',
    emptyBody:
      'En el explorador, marque de dos a cuatro políticas y luego abra la comparación desde la barra al pie de la página.',
    browse: 'Explorar políticas',
    field: 'Campo',
    rows: {
      country: 'País',
      years: 'Años',
      instrument: 'Instrumento',
      layer: 'Capa',
      policyType: 'Tipo de política',
      population: 'Población objetivo',
      summary: 'Resumen',
      evidence: 'Calificación de evidencia',
      outcomes: 'Resultados clave',
      mechanism: 'Mecanismo',
      coverage: 'Cobertura',
      studies: 'Estudios de evaluación',
      references: 'Referencias clave',
      sources: 'Fuentes',
    },
    impact: 'Impacto',
    notReviewed: 'Sin revisar',
    notSpecified: 'Sin especificar',
    noStudies: 'Todavía no hay estudios de evaluación',
    noReferences: 'No hay referencias clave',
  },

  meta: {
    title: (page, site) => `${page} | ${site}`,
    policyTitle: (name, place) => `${name} (${place})`,
  },
};
