import type { PagesDictionary } from './en-pages';

// Spanish prose that only server-rendered pages read. Typed as PagesDictionary,
// so a missing key fails typecheck. Same copy rules as es.ts.

const plural = (n: number, one: string, many: string) => (n === 1 ? one : many);

export const esPages: PagesDictionary = {
  policyPage: {
    breadcrumb: 'Ruta de navegación',
    related: 'Políticas relacionadas',
    reportError: { before: '¿Encontró un error o un estudio de evaluación que falta? Consulte la ', link: 'guía para contribuir', after: '.' },
    country: 'País',
    jurisdiction: 'Jurisdicción',
    layer: 'Capa',
    instrument: 'Instrumento',
    years: 'Años',
    status: 'Estado',
    evidence: 'Evidencia',
    studies: 'Estudios',
    categories: 'Categorías',
    populations: 'Población objetivo',
    compare: 'Comparar con otras políticas',
    allInCountry: (country) => `Todas las políticas de ${country}`,
    serviceType: 'Política educativa',
    government: (place) => `Gobierno de ${place}`,
  },

  countryPage: {
    metaTitle: (country) => `Políticas educativas de ${country}`,
    metaDescription: (n, country) =>
      `${n} ${plural(n, 'política educativa', 'políticas educativas')} de ${country}, con detalles de implementación y estudios de evaluación donde existe investigación.`,
    lede: (country) =>
      `Políticas educativas de ${country}, tanto programas nacionales como pilotos locales, evaluadas o no.`,
    policies: (n) => plural(n, 'Política', 'Políticas'),
    evaluated: 'Con estudios de evaluación',
    active: 'Vigentes',
    empty: 'Todavía no hay políticas catalogadas',
    emptyBody: (country) => `El catálogo todavía no tiene políticas de ${country}. Si conoce alguna, agréguela.`,
    openInBrowser: {
      before: 'Para filtrar por tipo, población o evidencia, ',
      link: (country) => `abra ${country} en el explorador`,
      after: '.',
    },
    colonial: (n) => `${n} ${plural(n, 'política', 'políticas')} de la época colonial`,
  },

  topicPage: {
    metaTitle: (topic) => `Políticas de ${topic.toLowerCase()} en América Latina`,
    metaDescription: (n, topic) =>
      `${n} ${plural(n, 'política', 'políticas')} de ${topic.toLowerCase()} de América Latina y el Caribe, con estudios de evaluación donde existe investigación.`,
    policies: (n) => plural(n, 'Política', 'Políticas'),
    countries: (n) => plural(n, 'País', 'Países'),
    order: 'De la más antigua a la más reciente.',
    empty: 'Todavía no hay políticas catalogadas',
    emptyBody: (topic) => `El catálogo todavía no tiene políticas de ${topic.toLowerCase()}. Si conoce alguna, agréguela.`,
    openInBrowser: {
      before: 'Para combinar este tema con filtros de país o de evidencia, ',
      link: 'ábralo en el explorador',
      after: '.',
    },
    descriptions: {
      cct: 'Transferencias en efectivo a hogares pobres con la condición de que los niños asistan a la escuela y reciban atención de salud. México y Brasil las iniciaron en la región a fines de los años noventa, y las transferencias monetarias condicionadas se convirtieron en la política social más estudiada y más exportada de América Latina.',
      'school-feeding':
        'Programas que dan comidas en la escuela para mejorar la nutrición, la asistencia y el aprendizaje. Varios de los programas de alimentación escolar más grandes del mundo funcionan en esta región.',
      'digital-inclusion':
        'Programas de entrega de dispositivos, conectividad y tecnología educativa, incluidos los planes de una computadora por niño y las plataformas nacionales de enseñanza a distancia.',
      'teacher-reform':
        'Reformas a la forma de reclutar, pagar, evaluar y promover a los docentes, incluidas las carreras docentes, el pago por desempeño y la formación profesional a gran escala.',
      vouchers:
        'Esquemas de elección de escuela y subsidios en los que el financiamiento público sigue al estudiante hacia proveedores públicos o privados. Chile tiene el sistema universal de vouchers más antiguo de la región.',
      'higher-ed-access':
        'Becas, gratuidad, acción afirmativa y programas de crédito estudiantil que amplían quién llega a la educación superior y quién la termina.',
      'early-childhood':
        'Expansión del preescolar, sistemas integrales de desarrollo infantil y programas de crianza para niños antes de la edad de la escuela primaria.',
      'extended-day':
        'Reformas que alargan la jornada o el año escolar y suman tiempo de clase, comidas y actividades complementarias, a menudo con grandes inversiones en infraestructura.',
      'indigenous-ed':
        'Políticas de educación intercultural y bilingüe para estudiantes indígenas en sus propias lenguas y contextos.',
      tutoring:
        'Enseñanza focalizada en grupos pequeños o a distancia para estudiantes rezagados, incluidos los cuerpos de voluntarios y las tutorías por teléfono probadas durante la pandemia.',
      curriculum:
        'Reformas curriculares nacionales, programas de alfabetización e intervenciones de pedagogía estructurada que cambian qué se enseña y cómo.',
      infrastructure:
        'Programas de construcción escolar y de inversión en instalaciones, desde escuelas rurales unidocentes hasta redes de planteles emblemáticos.',
      governance:
        'Reformas sobre quién dirige las escuelas y cómo: descentralización, gestión comunitaria, sistemas de rendición de cuentas y las leyes marco que organizan el sistema educativo.',
      tvet: 'Educación y formación técnica y profesional: escuelas secundarias técnicas, aprendizajes en el lugar de trabajo y servicios nacionales de capacitación que preparan a estudiantes y trabajadores para un oficio.',
      'inclusive-ed':
        'Políticas para estudiantes con discapacidad y necesidades educativas especiales, desde las escuelas especiales hasta la inclusión de todos los estudiantes en las aulas regulares.',
      assessment:
        'Pruebas nacionales, institutos de evaluación y agencias de aseguramiento de la calidad que miden lo que aprenden los estudiantes y el desempeño de escuelas y universidades.',
      'adult-ed':
        'Campañas de alfabetización, programas de segunda oportunidad y educación básica para adultos y jóvenes que dejaron la escuela.',
      financing:
        'Reglas que deciden cómo se paga la educación: fórmulas por estudiante, transferencias a las escuelas y a los gobiernos subnacionales, y metas de gasto fijadas por ley.',
      access:
        'Políticas que llevan la escuela a niños que no la tenían: nuevas escuelas y cupos, escuelas comunitarias en localidades remotas, educación a distancia y televisada, y servicios para familias migrantes.',
    },
  },

  about: {
    metaTitle: 'Acerca de y metodología',
    metaDescription:
      'Cómo califica la evidencia el catálogo, qué métodos de estudio pesan más, de dónde vienen los datos y cuáles son sus límites.',
    title: 'Acerca de esta base de datos',
    lede: (countries) =>
      `Un catálogo con buscador de las políticas educativas de ${countries} países de América Latina y el Caribe.`,
    whoTitle: 'Para quién es',
    whoBody:
      'Para investigadores de política educativa y economía del desarrollo. Para evaluadores que diseñan estudios de impacto y buscan vacíos de evidencia. Para responsables de políticas que quieren saber qué se ha probado en la región y qué encontraron los estudios de evaluación.',
    affiliationTitle: 'Afiliación',
    affiliation: {
      before: 'Este proyecto está afiliado al ',
      link: 'Education Lab for Latin America (ELLA)',
      after: ' de la Escuela de Posgrado en Educación de Harvard.',
    },
    layersTitle: 'Capas de política',
    layersBody: [
      'Cada política pertenece a una de cuatro capas, según lo que hace principalmente su instrumento. Las capas se apilan: una ley crea un ministerio o una universidad, una ley marco fija las reglas con que funciona el sistema, un plan fija sus metas para un período, y los programas entregan servicios, dinero o bienes a estudiantes, docentes, familias y escuelas.',
      'Las evaluaciones de impacto estiman qué cambió un programa para las personas a las que llegó, frente a un grupo de comparación que no lo recibió. El instrumento que funda un organismo o fija las reglas de todo el sistema no tiene esa comparación, así que no es objeto de evaluación de impacto. Cuando una búsqueda no encuentra estudios sobre uno de ellos, su evidencia dice No es objeto de evaluación de impacto en lugar de No se encontró evaluación. Si hay estudios, conserva su calificación como cualquier otra política.',
    ],
    layerGlosses: {
      institution:
        'Crea, refunda, fusiona o reorganiza un organismo público: una universidad, un ministerio, un consejo, una agencia, un instituto, un colegio, una escuela normal o un servicio de formación. Incluye la ley orgánica de una sola institución.',
      framework:
        'Fija reglas generales para el sistema educativo o un nivel completo: leyes generales de educación, obligatoriedad y gratuidad, estatutos y carreras docentes, descentralización, inclusión y lengua de instrucción.',
      plan: 'Un plan, una estrategia o una agenda nacional, por lo general para un período determinado.',
      program:
        'Entrega servicios, bienes, dinero, formación o pruebas: programas y proyectos, préstamos, transferencias, becas, alimentación escolar, textos escolares, infraestructura, exámenes nacionales y radio y televisión educativas.',
    },
    ratingsTitle: 'Calificaciones de evidencia',
    ratingsBody:
      'Cada política documentada recibe una de cinco calificaciones, según qué tan rigurosos y consistentes son sus estudios de evaluación. Una política listada tiene su instrumento, año, resumen y fuentes. Aparece como Sin revisar hasta que alguien busca sus estudios de evaluación, y como No se encontró evaluación si la búsqueda no encuentra ninguno, o No es objeto de evaluación de impacto si es una institución, una ley marco o un plan.',
    methodsTitle: 'Métodos de estudio',
    methodsBody: 'Las calificaciones dan más peso a los estudios de evaluación cuyos métodos permiten identificar efectos causales.',
    methods: [
      {
        title: 'Ensayos controlados aleatorizados',
        acronym: 'ECA',
        description: 'Los participantes se asignan al azar a un grupo de tratamiento o a un grupo de control.',
      },
      {
        title: 'Regresión discontinua',
        acronym: 'RDD',
        description: 'Compara los resultados justo por encima y justo por debajo de un umbral de elegibilidad preciso.',
      },
      {
        title: 'Diferencias en diferencias',
        acronym: 'DiD',
        description: 'Compara los cambios en el tiempo entre grupos de tratamiento y de comparación.',
      },
      {
        title: 'Variables instrumentales',
        acronym: 'VI',
        description: 'Usa variación exógena para estimar efectos causales cuando no es posible aleatorizar.',
      },
      {
        title: 'Emparejamiento',
        acronym: 'PSM',
        description: 'Compara a los participantes con no participantes similares, a menudo emparejados por un puntaje de propensión.',
      },
      {
        title: 'Control sintético',
        acronym: 'SCM',
        description:
          'Construye una combinación ponderada de lugares no tratados que sigue al lugar tratado antes de la política. Se cuenta como cuasiexperimental.',
      },
      {
        title: 'Estudios descriptivos o correlacionales',
        description:
          'Informan resultados o asociaciones sin una comparación que aísle el efecto. Sostienen a lo sumo una calificación baja.',
      },
    ],
    categoriesTitle: 'Categorías de política',
    categoriesBody: 'Cada política lleva uno o más tipos de intervención.',
    categoryGlosses: {
      cct: 'Pagos condicionados a la asistencia escolar',
      'school-feeding': 'Comidas o refrigerios gratuitos en la escuela',
      'extended-day': 'Más tiempo de clase',
      'digital-inclusion': 'Programas de tecnología y conectividad',
      'teacher-reform': 'Formación, evaluación e incentivos',
      vouchers: 'Subsidios para asistir a escuelas privadas',
      'higher-ed-access': 'Becas y acción afirmativa',
      'early-childhood': 'Programas para niños de 0 a 5 años',
      'indigenous-ed': 'Programas bilingües e interculturales',
      tutoring: 'Enseñanza individual o en grupos pequeños',
      curriculum: 'Reformas curriculares, programas de alfabetización y pedagogía estructurada',
      infrastructure: 'Construcción escolar e instalaciones',
      governance: 'Descentralización, gestión escolar y rendición de cuentas',
      tvet: 'Escuelas técnicas, aprendizajes y capacitación laboral',
      'inclusive-ed': 'Discapacidad, educación especial e inclusión',
      assessment: 'Pruebas nacionales y agencias de calidad',
      'adult-ed': 'Alfabetización de adultos y educación de segunda oportunidad',
      financing: 'Fórmulas de financiamiento y transferencias',
      access: 'Nuevas escuelas, servicios comunitarios y a distancia, y ampliación de la cobertura',
    },
    sourcesTitle: 'Fuentes de datos',
    sourcesBody: [
      'Para 19 países de América Latina, la lista inicial de leyes, programas y planes nacionales proviene de SITEAL, el sistema de información de políticas educativas del Instituto Internacional de Planeamiento de la Educación de la UNESCO (IIPE-UNESCO) en Buenos Aires. Cada entrada que proviene de esa fuente enlaza a su registro en SITEAL. Los resúmenes, los años y el estado se redactaron y verificaron con fuentes oficiales, como diarios oficiales, ministerios y congresos. Las entradas del Caribe provienen directamente de esas fuentes oficiales.',
      'Los estudios de evaluación provienen de investigaciones con revisión de pares e informes oficiales, encontrados en estas colecciones:',
    ],
    sources: [
      { name: 'SITEAL (IIPE-UNESCO)', url: 'https://siteal.iiep.unesco.org/' },
      { name: 'Publicaciones del BID', url: 'https://publications.iadb.org/' },
      { name: 'Documentos del Banco Mundial', url: 'https://documents.worldbank.org/' },
      { name: 'Evaluaciones de J-PAL', url: 'https://www.povertyactionlab.org/' },
      { name: 'Protección social de la CEPAL', url: 'https://dds.cepal.org/bpsnc/' },
      { name: 'Documentos de trabajo del NBER', url: 'https://www.nber.org/' },
      { name: 'VoxDev Educación', url: 'https://voxdev.org/topic/education' },
    ],
    checksTitle: 'Cómo se verifican las entradas',
    checksBody: 'Cada entrada se verifica con los documentos que cita.',
    checks: [
      'Una entrada listada necesita una fuente oficial para su año y otra para su estado actual. Una entrada sin ambas queda en espera hasta encontrarlas.',
      'Un segundo modelo leyó cada entrada junto a sus fuentes y señaló las afirmaciones que las fuentes no respaldaban.',
      'Las entradas documentadas se auditaron en la web en diciembre de 2026. Se eliminaron los estudios inventados o mal citados, y se bajaron calificaciones donde los estudios no las respaldaban.',
      'Cada ficha muestra la fecha de su última verificación con sus fuentes, con un enlace al registro de verificación.',
      'Un proceso mensual vuelve a revisar cada enlace citado y lista los pendientes con fecha, como una ley que aún no entra en vigor.',
    ],
    accuracyTitle: 'Qué tan preciso es',
    accuracyBody:
      'En diciembre de 2026 un modelo que no hizo el trabajo original volvió a revisar muestras aleatorias del catálogo, extraídas con una semilla fija para que cualquiera pueda repetirlas (research/quality/ en el repositorio).',
    accuracy: [
      'De 100 entradas marcadas como No se encontró evaluación, 1 tenía un estudio de evaluación válido que la búsqueda no encontró y 1 correspondía a una entrada documentada que reúne su evidencia. Otras 2 citan una evaluación que nadie ha podido localizar. La tasa estimada de omisión es de 2 por ciento (intervalo de 95 por ciento entre 0.6 y 7 por ciento) y como máximo de 4 por ciento.',
      'De 80 entradas listadas releídas junto a sus fuentes, 2 tenían en el resumen una afirmación que las fuentes no respaldan (2.5 por ciento, intervalo entre 0.7 y 8.7 por ciento). Ninguna tenía mal el año, el año de término o el estado. Otras 9 tenían problemas menores, como un enlace caído con un reemplazo que funciona.',
      'Un segundo lector decidió cada capa dudosa y volvió a revisar al azar el 15 por ciento de las demás: 20 de las 262 entradas dudosas cambiaron de capa y ninguna de las 276 entradas de la muestra estaba mal.',
      'De 60 entradas agregadas más tarde en diciembre de 2026 para 1800 a 1989, releídas junto a sus fuentes por un modelo de una familia distinta de las dos que las redactaron y revisaron, 2 tenían un error: una citaba un decreto equivocado, que se corrigió, y otra se consideró fuera del alcance, un criterio que contradice la regla del catálogo para los colegios nacionales y que queda registrado con la muestra (3.3 por ciento, intervalo entre 0.9 y 11.4 por ciento; 1.7 por ciento si esa regla se mantiene). Ninguna tenía mal el año, el año de término o el estado. Doce tenían problemas menores, sobre todo en cómo se rotula una fuente.',
      'Se corrigió cada problema que encontraron las muestras anteriores.',
    ],
    languageTitle: 'Versión en español',
    languageBody: {
      before:
        'La interfaz se escribió en español. Los resúmenes y las revisiones de las políticas se tradujeron del inglés con un modelo de lenguaje, un script comprobó que se conservaran todas las entradas y cifras, y un segundo modelo revisó las entradas documentadas; los nombres oficiales y los títulos de los estudios quedan en su idioma original. ',
      link: 'Leer en inglés',
      after: '.',
    },
    downloadsTitle: 'Descargar los datos',
    downloadsBody:
      'El catálogo se puede descargar libremente. Los archivos CSV tienen una fila por política y una fila por estudio de evaluación, unidas por el id de la política. Están en UTF-8 y se abren en Excel con los acentos intactos. El archivo JSON contiene todos los campos de todas las entradas.',
    downloads: { policies: 'Políticas', studies: 'Estudios de evaluación', catalog: 'Catálogo completo' },
    rows: (n) => `${n} filas`,
    records: (n) => `${n} registros`,
    downloadsNote:
      'Los códigos, como país, tipo de política y nivel de evidencia, coinciden con policies.json. Los campos de lista se separan con punto y coma. El conteo de estudios está vacío para una política listada, porque las entradas listadas no llevan una lista de estudios de evaluación.',
    downloadsLanguage: 'Las descargas están en inglés.',
    license:
      'Los datos se publican con la licencia Creative Commons Atribución 4.0 (CC BY 4.0): puede reutilizarlos para cualquier fin si cita la fuente. El código se publica con la licencia MIT.',
    citeTitle: 'Cómo citar',
    version: 'Versión',
    citeOne: {
      before: 'Para citar una política, cite su página, que tiene una dirección estable bajo /policies. El ',
      link: 'repositorio',
      after: ' tiene un archivo CITATION.cff, de modo que GitHub puede exportar esta cita en formato APA o BibTeX.',
    },
    colonialTitle: 'Época colonial',
    colonialBody: {
      before:
        'El catálogo comienza en 1800. Las políticas educativas adoptadas bajo dominio colonial antes de esa fecha, y las políticas del catálogo que un país adoptó cuando todavía era colonia, están en una página aparte: ',
      link: 'políticas de la época colonial',
      after: '. Es una sección nueva que sigue creciendo, y sus entradas anteriores a 1800 no cuentan en el catálogo ni en sus descargas.',
    },
    limitsTitle: 'Limitaciones',
    limitsBody:
      'El catálogo busca incluir todas las políticas, pero tiene vacíos. Muchas políticas no tienen una evaluación rigurosa, y es posible que hayamos pasado por alto estudios relevantes. Las calificaciones de evidencia son nuestro propio juicio, y otros revisores podrían calificar una política de otra manera. Lea los hallazgos de impacto en su contexto. Los efectos dependen de qué tan bien se implementó una política, a quién llegó y de las condiciones locales.',
  },

  contribute: {
    metaTitle: 'Contribuir',
    metaDescription:
      'Cómo agregar una política, corregir una entrada o sumar un estudio de evaluación a la Base de datos de políticas educativas de América Latina.',
    title: 'Contribuir a la base de datos',
    lede: 'Cualquier persona puede agregar una política, corregir una entrada o sumar un estudio de evaluación.',
    howTitle: 'Cómo contribuir',
    github: 'En GitHub',
    recommended: 'Recomendado',
    githubBody: {
      before: 'Haga un fork del repositorio, agregue o edite entradas en ',
      after: ' y abra un pull request. Cite una fuente para cada afirmación.',
    },
    viewRepo: 'Ver el repositorio',
    email: 'Por correo electrónico',
    emailBody: 'Envíe al equipo los datos de la política o la corrección, con una fuente para cada afirmación.',
    templateTitle: 'Plantilla de entrada',
    templateBody: {
      before:
        'Una entrada es documentada o listada. Una entrada documentada, como la de abajo, tiene la revisión completa. Una entrada listada tiene el instrumento, el año, una oración sobre lo que hace la política y al menos una fuente con la fecha en que la consultó. Su evidencia es ',
      middle: ' hasta que alguien busca estudios de evaluación. Una búsqueda que no encuentra ninguno la vuelve ',
      after:
        ', con la fecha y el registro de búsqueda; una que encuentra estudios la vuelve una entrada documentada. CONTRIBUTING.md, en el repositorio, tiene la plantilla de las entradas listadas y sus reglas. Las entradas se escriben en inglés.',
    },
    checklistTitle: 'Antes de enviar',
    checklist: [
      'Todos los campos obligatorios están completos',
      'Los códigos de país coinciden con la lista de abajo',
      'Los tipos de política y las poblaciones usan los valores de abajo',
      'Las fechas y las cifras son correctas',
      'Los resúmenes son claros y se atienen a los hechos',
      'La calificación de evidencia sigue la escala de la página Acerca de',
      'Cada estudio de evaluación tiene una cita completa',
      'Se incluyen DOI o URL cuando existen',
      'Los hallazgos clave están respaldados por las fuentes citadas',
      'npm run validate pasa sin errores',
    ],
    fieldsTitle: 'Valores válidos de los campos',
    fields: {
      countries: 'Países',
      policyTypes: 'Tipos de política',
      instruments: 'Tipos de instrumento',
      populations: 'Poblaciones',
      methods: 'Métodos de estudio',
    },
    questionsTitle: 'Preguntas',
    questionsBody: 'Abra un issue en GitHub si tiene preguntas sobre cómo contribuir o necesita ayuda con un envío.',
  },

  changes: {
    metaTitle: 'Qué cambió',
    metaDescription:
      'Cambios fechados en el catálogo de políticas educativas de América Latina y el Caribe y en este sitio, del más reciente al más antiguo.',
    title: 'Qué cambió',
    lede: 'Cambios en el catálogo y en este sitio, del más reciente al más antiguo. Cada grupo es un pull request integrado, con un enlace a su descripción en GitHub.',
    pullRequest: (n) => `Pull request ${n} en GitHub`,
  },

  colonialPage: {
    metaTitle: 'Políticas educativas de la época colonial',
    metaDescription:
      'Políticas educativas adoptadas bajo dominio colonial en América Latina y el Caribe, desde las primeras universidades hasta las ordenanzas coloniales del catálogo principal, con sus fuentes.',
    title: 'Políticas educativas de la época colonial',
    lede: 'Leyes, decretos e instituciones educativas creados bajo dominio colonial en lo que hoy son los 33 países del catálogo.',
    aboutTitle: 'Qué abarca esta página',
    intro: (before1800, inCatalog) => [
      `Esta página es una parte aparte y más pequeña de la base de datos. El catálogo principal comienza en 1800, así que no puede incluir las reales cédulas, cartas y ordenanzas anteriores. Se reúnen aquí, ${before1800} por ahora, junto con ${inCatalog} políticas del catálogo que un país adoptó cuando todavía era colonia.`,
      'Es una sección nueva y sigue creciendo. Todavía no cubre la mayoría de los instrumentos coloniales, las escuelas que ninguna autoridad decretó ni los lugares fuera de los 33 países. Sus entradas anteriores a 1800 nunca cuentan en el catálogo principal, sus filtros ni sus descargas.',
    ],
    checks: {
      before:
        'Cada entrada anterior a 1800 se contrastó con al menos una fuente oficial o académica, y muestra la fecha de esa verificación con un enlace a su registro. Las políticas del catálogo se verifican como ',
      link: 'explica la página Acerca de',
      after: '.',
    },
    ruleTitle: 'Qué políticas del catálogo aparecen aquí',
    rule: 'Una política del catálogo aparece aquí cuando comenzó antes del año de independencia de su país, el año en que terminó su dominio colonial. Su nombre enlaza a su propia página, con sus fuentes y verificaciones.',
    independenceTitle: 'Años de independencia y sus fuentes',
    counts: { policies: (n) => plural(n, 'Política', 'Políticas'), before1800: 'Anteriores a 1800', inCatalog: 'En el catálogo principal' },
    filters: 'Acotar la lista',
    byPower: 'Potencia colonial',
    byCountry: 'País actual',
    all: 'Todas',
    filtered: { before: 'Se muestra una potencia colonial o un país. ', link: 'Mostrar todas', after: '.' },
    century: (century) => `Siglo ${['XVI', 'XVII', 'XVIII', 'XIX', 'XX', 'XXI'][century - 16] ?? century}`,
    issuedBy: 'Emitido por ',
    inCatalog: 'En el catálogo principal',
    successor: { before: 'Continúa en el catálogo principal como ', after: '.' },
    sources: 'Fuentes',
    powers: {
      spain: 'España',
      portugal: 'Portugal',
      britain: 'Gran Bretaña',
      france: 'Francia',
      netherlands: 'Países Bajos',
      denmark: 'Dinamarca',
      other: 'Otra',
    },
    instruments: {
      law: 'Ley',
      decree: 'Decreto',
      charter: 'Carta',
      ordinance: 'Ordenanza',
      program: 'Programa',
      institution: 'Institución',
      plan: 'Plan',
    },
  },

  notFound: {
    title: 'Página no encontrada',
    body: 'No hay ninguna página en esta dirección. Puede que la política se haya movido o que el enlace tenga un error.',
    home: 'Explorar todas las políticas',
  },
};
