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
    date: '2026-12-04',
    pr: 53,
    items: [
      {
        en: 'Jamaica\'s National School Feeding Programme is rated low. A 1983 study, known through a 1998 review, gave the programme\'s standard meal to one grade 7 class for a semester and found higher arithmetic scores and attendance than in two control classes, with no difference in spelling or weight.',
        es: 'El Programa Nacional de Alimentación Escolar de Jamaica tiene calificación baja. Un estudio de 1983, conocido por una revisión de 1998, dio la comida estándar del programa a una clase de grado 7 durante un semestre y encontró puntajes de aritmética y asistencia más altos que en dos clases de control, sin diferencias en ortografía ni en peso.',
      },
      {
        en: 'Peru\'s Experimental Bilingual Education Project of Puno (1977 to 1990), the Quechua and Aymara pilot of the 1972 bilingual education policy, was added and rated low, for 2,770 policies in all. Its 1987 evaluation found that fourth graders in project schools spoke and wrote Spanish as well as pupils in other schools, and better among those who heard little Spanish outside school. The 1972 policy now points to it.',
        es: 'Se agregó el Proyecto Experimental de Educación Bilingüe de Puno (1977 a 1990), el piloto en quechua y aimara de la política de educación bilingüe de 1972 del Perú, con calificación baja, para un total de 2,770 políticas. Su evaluación de 1987 encontró que los alumnos de cuarto grado de las escuelas del proyecto hablaban y escribían castellano tan bien como los de otras escuelas, y mejor entre quienes oían poco castellano fuera de la escuela. La política de 1972 ahora remite a él.',
      },
    ],
  },
  {
    date: '2026-12-04',
    pr: 49,
    items: [
      {
        en: '63 policies from 1812 to 1987 were added, for 2,769 in all. They had been held back from the period lists because a year or end date could not be sourced; a second search in digitized gazettes, law collections and later repeal clauses found what was missing. They include Colombia\'s 1927 law on minimum compulsory schooling, Brazil\'s 1962 national education plan, Guatemala\'s 1879 constitutional guarantee of free, compulsory and secular primary instruction, Ecuador\'s 1977 Education and Culture Law and Jamaica\'s 1973 policy of free education at all levels. A second model checked each and removed or held back 19.',
        es: 'Se agregaron 63 políticas de 1812 a 1987, para un total de 2,769. Habían quedado en espera en las listas por periodo porque no se había podido documentar un año o una fecha de término; una segunda búsqueda en gacetas digitalizadas, colecciones de leyes y cláusulas derogatorias posteriores encontró lo que faltaba. Entre ellas están la ley de Colombia de 1927 sobre la escolaridad mínima obligatoria, el plan nacional de educación de Brasil de 1962, la garantía constitucional de Guatemala de 1879 de instrucción primaria gratuita, obligatoria y laica, la Ley de Educación y Cultura de Ecuador de 1977 y la política de Jamaica de 1973 de educación gratuita en todos los niveles. Un segundo modelo revisó cada una y eliminó o dejó en espera 19.',
      },
      {
        en: 'Ecuador\'s 1977 Education and Culture Law, which extended compulsory schooling from six to nine years, is rated emerging: two cohort studies find that women covered by the law completed about 0.3 more years of schooling.',
        es: 'La Ley de Educación y Cultura de Ecuador de 1977, que extendió la escolaridad obligatoria de seis a nueve años, tiene calificación emergente: dos estudios de cohortes encuentran que las mujeres alcanzadas por la ley completaron cerca de 0.3 años más de escolaridad.',
      },
    ],
  },
  {
    date: '2026-12-04',
    pr: 48,
    items: [
      {
        en: 'The About page now reports the accuracy of the entries added for 1800 to 1989: of a random sample of 60, re-read against their sources by a model from a different family than the two that wrote and checked them, 2 had an error (3.3 percent) and none had a wrong year, end year or status.',
        es: 'La página Acerca de informa ahora la precisión de las entradas agregadas para 1800 a 1989: de una muestra aleatoria de 60, releídas junto a sus fuentes por un modelo de una familia distinta de las dos que las redactaron y revisaron, 2 tenían un error (3.3 por ciento) y ninguna tenía mal el año, el año de término o el estado.',
      },
      {
        en: 'Colombia\'s 1982 National Instruction Campaign (CAMINA) no longer cites Decree 3161 of 1982 as its founding instrument: that decree extended the earlier Simón Bolívar campaign until CAMINA was organized.',
        es: 'La Campaña de Instrucción Nacional (CAMINA) de Colombia de 1982 ya no cita el Decreto 3161 de 1982 como su instrumento de creación: ese decreto prorrogó la campaña Simón Bolívar hasta que se organizara la CAMINA.',
      },
    ],
  },
  {
    date: '2026-12-04',
    pr: 45,
    items: [
      {
        en: '27 landmarks that the period lists had left out at their country caps were added, along with Chile\'s 1997 training and employment statute, for 2,706 policies in all: ten Argentine national universities founded in 1972 to 1974, Peru\'s National University of Tumbes, Brazil\'s 1964 CAPES coordinating agency, the Bahamas\' 1804 Education Act, nineteenth-century laws on national colleges and public instruction in Colombia, Ecuador and Venezuela. A second model checked each and removed four.',
        es: 'Se agregaron 27 hitos que las listas por periodo habían dejado fuera por el tope de cada país, junto con el estatuto de capacitación y empleo de Chile de 1997, para un total de 2,706 políticas: diez universidades nacionales argentinas fundadas entre 1972 y 1974, la Universidad Nacional de Tumbes del Perú, la coordinación CAPES de Brasil de 1964, la Ley de Educación de las Bahamas de 1804, leyes del siglo XIX sobre colegios nacionales e instrucción pública en Colombia, Ecuador y Venezuela. Un segundo modelo revisó cada uno y eliminó cuatro.',
      },
      {
        en: 'Chile\'s 1997 training and employment statute is rated emerging, from six studies of its training tax credit and apprenticeship bonus. The strongest, a regression discontinuity at the credit\'s wage thresholds, finds a small rise in training and no effect on wages or formal employment.',
        es: 'El estatuto de capacitación y empleo de Chile de 1997 tiene calificación emergente, a partir de seis estudios de su franquicia tributaria y su bonificación al aprendizaje. El más sólido, una regresión discontinua en los umbrales salariales de la franquicia, encuentra un aumento pequeño de la capacitación y ningún efecto sobre los salarios ni el empleo formal.',
      },
      {
        en: 'Corrections: Chile\'s territorial integration scholarship now covers Chiloé, added by Law 21.689 of 2024; Bolivia\'s first national pedagogical congress cites its convening decree (Supreme Decree 08903 of 1969) and says it met in January 1970.',
        es: 'Correcciones: la beca de integración territorial de Chile cubre ahora Chiloé, que incorporó la Ley 21.689 de 2024; el primer congreso pedagógico nacional de Bolivia cita su decreto de convocatoria (Decreto Supremo 08903 de 1969) y señala que se reunió en enero de 1970.',
      },
    ],
  },
  {
    date: '2026-12-04',
    pr: 42,
    items: [
      {
        en: '183 policies from 1970 to 1989 were added in 32 countries, for 2,678 policies in all; the catalog now has 459 policies that started in those years, up from 277. Each country got a landmark list for the period from sources of the time (national reports to the UNESCO education conferences, the Major Project in Education, national legislation and World Bank and IDB project records). The new entries include Colombia\'s 1977 teacher statute and 1986 community childcare homes, Brazil\'s 1983 Calmon amendment on minimum education spending, Peru\'s 1972 national bilingual education policy, Chile\'s 1980 transfer of technical schools to business corporations and new public universities across the region.',
        es: 'Se agregaron 183 políticas de 1970 a 1989 en 32 países, para un total de 2,678 políticas; el catálogo tiene ahora 459 políticas iniciadas en esos años, frente a 277. Cada país recibió una lista de referencia para el periodo, tomada de fuentes de la época (los informes nacionales a las conferencias de educación de la UNESCO, el Proyecto Principal de Educación, la legislación nacional y los registros de proyectos del Banco Mundial y el BID). Entre las nuevas entradas están el estatuto docente de Colombia de 1977 y sus hogares comunitarios de 1986, la enmienda Calmon de Brasil de 1983 sobre el gasto mínimo en educación, la política nacional de educación bilingüe del Perú de 1972, el traspaso de escuelas técnicas a corporaciones empresariales en Chile en 1980 y nuevas universidades públicas en toda la región.',
      },
      {
        en: 'Brazil gained four nineteenth-century founding instruments: the 1810 Royal Military Academy, the 1837 Colégio Pedro II, the 1874 Polytechnic School statutes and the 1875 Ouro Preto School of Mines.',
        es: 'Brasil sumó cuatro instrumentos fundacionales del siglo XIX: la Academia Real Militar de 1810, el Colégio Pedro II de 1837, los estatutos de la Escuela Politécnica de 1874 y la Escuela de Minas de Ouro Preto de 1875.',
      },
      {
        en: 'A second model checked every new entry against its sources and removed or held back 18, among them single schools, duplicates of entries already in the catalog, a seat agreement with an international body and a state company. An existing World Bank project in Uruguay was removed because less than half of it went to education.',
        es: 'Un segundo modelo revisó cada entrada nueva contra sus fuentes y eliminó o dejó en espera 18, entre ellas escuelas individuales, duplicados de entradas ya presentes, un acuerdo de sede con un organismo internacional y una empresa estatal. Se eliminó un proyecto existente del Banco Mundial en Uruguay porque menos de la mitad de sus recursos se destinó a educación.',
      },
      {
        en: 'Five of the new policies now have evidence ratings. Colombia\'s community childcare homes are rated emerging, from six quasi-experimental studies of nutrition, schooling and child development. Chile\'s 1980 transfer of technical schools, Chile\'s 1987 territorial integration scholarships, Guatemala\'s 1980 bilingual education pilot and Honduras\'s 1986 primary education efficiency project are rated low. For 180 others no study estimating an effect was found.',
        es: 'Cinco de las nuevas políticas tienen ahora calificación de evidencia. Los hogares comunitarios de Colombia tienen calificación emergente, a partir de seis estudios cuasiexperimentales sobre nutrición, escolaridad y desarrollo infantil. El traspaso de escuelas técnicas de Chile de 1980, las becas de integración territorial de Chile de 1987, el proyecto piloto de educación bilingüe de Guatemala de 1980 y el proyecto de eficiencia de la educación primaria de Honduras de 1986 tienen calificación baja. Para otras 180 no se encontró un estudio que estime un efecto.',
      },
      {
        en: 'Corrections to existing entries: Guatemala\'s documented school feeding entry no longer says earlier school snacks lacked a legal basis (a 1971 decree required them); Panama\'s 1975 reform now ends with the 1979 decree that repealed it; Haiti\'s 1973 teacher training institute rests on its founding decree; Belize\'s 1980 national examination is described as the first attempt to replace the Common Entrance Examination.',
        es: 'Correcciones a entradas existentes: la entrada documentada de alimentación escolar de Guatemala ya no dice que las refacciones escolares anteriores carecían de base legal (un decreto de 1971 las exigía); la reforma de Panamá de 1975 termina ahora con el decreto de 1979 que la derogó; el instituto de formación docente de Haití de 1973 se apoya en su decreto de creación; el examen nacional de Belice de 1980 se describe como el primer intento de reemplazar el examen de admisión común.',
      },
    ],
  },
  {
    date: '2026-12-04',
    pr: 39,
    items: [
      {
        en: '198 policies from 1800 to 1899 were added in 29 countries, for 2,492 policies in all; the catalog now has 265 policies from the nineteenth century, up from 67. Mexico and Brazil had none and now have 14 and 15. Each country got a landmark list for the century from sources of the time (the official law collections, ministers\' reports, colonial education reports). The new entries include Spain\'s 1812 Cádiz constitution and its schools of first letters, Brazil\'s 1827 law on schools of first letters, Mexico\'s 1867 organic law of public instruction, Haiti\'s 1848 public instruction law, Costa Rica\'s 1869 guarantee of free and compulsory primary schooling, Uruguay\'s 1877 Common Education Law and Trinidad\'s 1851 ward schools.',
        es: 'Se agregaron 198 políticas de 1800 a 1899 en 29 países, para un total de 2,492 políticas; el catálogo tiene ahora 265 políticas del siglo XIX, frente a 67. México y Brasil no tenían ninguna y ahora tienen 14 y 15. Cada país recibió una lista de referencia para el siglo, tomada de fuentes de la época (las colecciones oficiales de leyes, las memorias de los ministros, los informes coloniales de educación). Entre las nuevas entradas están la Constitución de Cádiz de 1812 y sus escuelas de primeras letras, la ley de Brasil de 1827 sobre escuelas de primeras letras, la ley orgánica de instrucción pública de México de 1867, la ley de instrucción pública de Haití de 1848, la garantía de primaria gratuita y obligatoria de Costa Rica de 1869, la Ley de Educación Común de Uruguay de 1877 y las escuelas de distrito de Trinidad de 1851.',
      },
      {
        en: 'A second model checked every new entry against its sources and removed 27. An instrument that covered several territories is now entered once: the British Parliament\'s 1835 Negro Education Grant appears under Jamaica, with a summary saying it was shared across the British West Indies, rather than eleven times, and the laws of Gran Colombia appear under Colombia. Constitution articles stay only where they set a concrete rule, such as free or compulsory schooling; single schools and duplicate decrees were also removed.',
        es: 'Un segundo modelo revisó cada entrada nueva contra sus fuentes y eliminó 27. Un instrumento que abarcó varios territorios aparece ahora una sola vez: el Negro Education Grant de 1835 del Parlamento británico figura bajo Jamaica, con un resumen que indica que se repartió entre las Indias Occidentales británicas, en lugar de once veces, y las leyes de la Gran Colombia figuran bajo Colombia. Los artículos constitucionales se conservan solo cuando fijan una regla concreta, como la escuela gratuita u obligatoria; también se eliminaron escuelas individuales y decretos duplicados.',
      },
      {
        en: 'Every new policy was searched for evaluation studies. The 22 candidates found were enrollment counts or graduate tallies with no comparison, so none estimates an effect and all 198 read No evaluation found or Not an impact-evaluation target.',
        es: 'Se buscaron estudios de evaluación para cada política nueva. Los 22 candidatos encontrados eran conteos de matrícula o de egresados sin comparación, así que ninguno estima un efecto y las 198 dicen No se encontró evaluación o No es objeto de evaluación de impacto.',
      },
      {
        en: 'Corrections to existing entries: Trinidad and Tobago\'s 1891 ordinance is now the amendment it was, with the principal 1890 ordinance as its own entry; Peru\'s 1876 regulation records its interruption in 1884 and restoration in 1885; the Dominican Republic\'s 1866 regulation is now described as the national public education regulation; Colombia\'s education ministry entry records its 1923 reorganization.',
        es: 'Correcciones a entradas existentes: la ordenanza de 1891 de Trinidad y Tobago figura ahora como la reforma que fue, y la ordenanza principal de 1890 tiene su propia entrada; el reglamento de 1876 del Perú registra su interrupción en 1884 y su restablecimiento en 1885; el reglamento de 1866 de la República Dominicana se describe ahora como el reglamento nacional de educación pública; la entrada del ministerio de educación de Colombia registra su reorganización de 1923.',
      },
      {
        en: 'The colonial-era page now lists 162 catalog policies that started before their country\'s independence, up from 123.',
        es: 'La página de la época colonial reúne ahora 162 políticas del catálogo iniciadas antes de la independencia de su país, frente a 123.',
      },
    ],
  },
  {
    date: '2026-12-04',
    pr: 36,
    items: [
      {
        en: '193 policies from 1900 to 1969 were added in 29 countries, for 2,294 policies in all; the catalog now has 466 policies that started in those years, up from 273. Each country got a second landmark list for the period, drawn from sources written at the time (UNESCO and IBE yearbooks, period legislation, histories of its education). The new entries include Mexico\'s 1923 cultural missions, Brazil\'s 1931 Francisco Campos reforms, Uruguay\'s 1908 university law, Guatemala\'s 1945 national literacy law and Venezuela\'s 1946 school meals board.',
        es: 'Se agregaron 193 políticas de 1900 a 1969 en 29 países, para un total de 2,294 políticas; el catálogo tiene ahora 466 políticas iniciadas en esos años, frente a 273. Cada país recibió una segunda lista de referencia para el periodo, tomada de fuentes de la época (anuarios de la UNESCO y la OIE, legislación del periodo, historias de su educación). Entre las nuevas entradas están las misiones culturales de México de 1923, las reformas Francisco Campos de Brasil de 1931, la ley universitaria de Uruguay de 1908, la ley nacional de alfabetización de Guatemala de 1945 y el patronato de comedores escolares de Venezuela de 1946.',
      },
      {
        en: 'A second model checked every new entry against its sources. It removed 18 (single schools with no founding instrument of a national body, duplicates, curriculum laws and operating rules) and held back one whose end date could not be sourced.',
        es: 'Un segundo modelo revisó cada entrada nueva contra sus fuentes. Eliminó 18 (escuelas individuales sin un instrumento que fundara un organismo nacional, duplicados, leyes de planes de estudio y normas de funcionamiento) y dejó en espera una cuya fecha de término no se pudo documentar.',
      },
      {
        en: 'Chile\'s 1964 extraordinary primary education plan now has an evidence rating (emerging): an event study by Lucas and McEwan finds that adults born in 1959 in the most-treated department completed 1.1 more years of schooling than those in the least-treated one. Brazil\'s 1963 intensive workforce training program is rated low, from trainees\' earnings before and after the course with no comparison group. For 190 of the other new policies no study estimating an effect was found.',
        es: 'El plan extraordinario de educación primaria de Chile de 1964 tiene ahora una calificación de evidencia (emergente): un estudio de eventos de Lucas y McEwan encuentra que los adultos nacidos en 1959 en el departamento más expuesto completaron 1.1 años más de escolaridad que los del menos expuesto. El programa intensivo de preparación de mano de obra de Brasil de 1963 tiene calificación baja, a partir de los ingresos de los capacitados antes y después del curso, sin grupo de comparación. Para 190 de las demás políticas nuevas no se encontró un estudio que estime un efecto.',
      },
      {
        en: 'Corrections to existing entries: Brazil\'s 1951 CAPES campaign now ends in 1964, when it was merged into the new CAPES, not 1990; Costa Rica\'s 1914 Normal School ends in 1940, when it became part of the University of Costa Rica; Mexico\'s 1959 free textbook commission covers primary pupils only, as its decree says; Haiti\'s 1969 literacy decree cites the right issue of Le Moniteur.',
        es: 'Correcciones a entradas existentes: la campaña CAPES de Brasil de 1951 termina ahora en 1964, cuando se integró en la nueva CAPES, y no en 1990; la Escuela Normal de Costa Rica de 1914 termina en 1940, cuando pasó a formar parte de la Universidad de Costa Rica; la comisión de libros de texto gratuitos de México de 1959 cubre solo a alumnos de primaria, como dice su decreto; el decreto de alfabetización de Haití de 1969 cita el número correcto de Le Moniteur.',
      },
      {
        en: 'The colonial-era page now lists 123 catalog policies that started before their country\'s independence, up from 97.',
        es: 'La página de la época colonial reúne ahora 123 políticas del catálogo iniciadas antes de la independencia de su país, frente a 97.',
      },
    ],
  },
  {
    date: '2026-12-03',
    pr: 35,
    items: [
      {
        en: 'The colonial-era page now has a link in the main menu at the top of every page, next to Browse.',
        es: 'La página de la época colonial tiene ahora un enlace en el menú principal, arriba en cada página, junto a Explorar.',
      },
    ],
  },
  {
    date: '2026-12-03',
    pr: 34,
    items: [
      {
        en: 'Peru\'s 2016 Sectoral Policy on Intercultural and Intercultural Bilingual Education was listed twice: as a listed entry and as the documented Intercultural education entry, which covers the same decree (Decreto Supremo 006-2016-MINEDU). The listed copy was removed, for 2,101 policies in all.',
        es: 'La Política Sectorial de Educación Intercultural y Educación Intercultural Bilingüe de 2016 del Perú figuraba dos veces: como entrada listada y como la entrada documentada de educación intercultural, que cubre el mismo decreto (Decreto Supremo 006-2016-MINEDU). Se eliminó la copia listada, para un total de 2,101 políticas.',
      },
    ],
  },
  {
    date: '2026-12-03',
    pr: 31,
    items: [
      {
        en: 'Every policy now sits in one of four layers, by what its instrument mainly does: 390 institutions (a body created or reorganized, such as a ministry or university), 536 framework laws (the rules of the system or a level), 288 plans or strategies and 888 programs. The layer shows on each policy, in the table and cards, and as a filter on the home page. The About page explains the layers.',
        es: 'Cada política pertenece ahora a una de cuatro capas, según lo que hace principalmente su instrumento: 390 instituciones (un organismo creado o reorganizado, como un ministerio o una universidad), 536 leyes marco (las reglas del sistema o de un nivel), 288 planes o estrategias y 888 programas. La capa aparece en cada política, en la tabla y las tarjetas, y como filtro en la página de inicio. La página Acerca de explica las capas.',
      },
      {
        en: 'An institution, framework law or plan with no evaluation study found now reads Not an impact-evaluation target instead of No evaluation found (1,134 policies), since impact evaluations estimate the effects of programs, not of the instrument that founds a body or sets the rules. The data still records that a search found nothing. The 62 such policies with evaluation studies keep their ratings, and programs keep No evaluation found.',
        es: 'Una institución, ley marco o plan sin estudios de evaluación encontrados dice ahora No es objeto de evaluación de impacto en lugar de No se encontró evaluación (1,134 políticas), porque las evaluaciones de impacto estiman el efecto de programas, no del instrumento que funda un organismo o fija las reglas. Los datos siguen registrando que una búsqueda no encontró nada. Las 62 de estas políticas que tienen estudios de evaluación conservan su calificación, y los programas siguen diciendo No se encontró evaluación.',
      },
      {
        en: 'The downloads carry each policy\'s layer: a layer column in policies.csv and a layer field in policies.json.',
        es: 'Las descargas incluyen la capa de cada política: una columna layer en policies.csv y un campo layer en policies.json.',
      },
      {
        en: 'A model classified every policy into a layer and a second model decided all 262 borderline cases and re-checked a random 15 percent of the rest, finding no errors in the sample.',
        es: 'Un modelo clasificó cada política en una capa y un segundo modelo decidió los 262 casos dudosos y volvió a revisar al azar el 15 por ciento de las demás, sin encontrar errores en la muestra.',
      },
      {
        en: 'The About page now reports how accurate the catalog is, from random samples re-checked by a model that had not done the original work: about 2 percent of No evaluation found verdicts missed a study, and 2 of 80 listed entries had a summary claim the sources do not support. Every problem found was corrected; among them, Chile\'s CRA school libraries now have an evidence rating (low).',
        es: 'La página Acerca de informa ahora qué tan preciso es el catálogo, a partir de muestras aleatorias revisadas por un modelo que no hizo el trabajo original: cerca de 2 por ciento de los veredictos No se encontró evaluación omitían un estudio, y 2 de 80 entradas listadas tenían en el resumen una afirmación que las fuentes no respaldan. Se corrigió cada problema encontrado; entre ellos, las bibliotecas escolares CRA de Chile tienen ahora una calificación de evidencia (baja).',
      },
      {
        en: 'The 449 Caribbean policies with no evaluation found were searched again in regional sources (the Caribbean Development Bank, the University of the West Indies, CXC, the OECS, UNICEF). Five candidate studies turned up and none estimates an effect of the policy, so the evidence in the smaller Caribbean states is thin because little has been evaluated there.',
        es: 'Las 449 políticas del Caribe sin evaluación encontrada se volvieron a buscar en fuentes regionales (el Banco de Desarrollo del Caribe, la Universidad de las Indias Occidentales, el CXC, la OECO, UNICEF). Aparecieron cinco estudios candidatos y ninguno estima un efecto de la política, así que la evidencia en los estados más pequeños del Caribe es escasa porque allí se ha evaluado poco.',
      },
    ],
  },
  {
    date: '2026-12-03',
    pr: 28,
    items: [
      {
        en: 'The colonial page now holds 110 education instruments from before 1800, up from 68, in 25 countries. The 42 new ones include Peru\'s 1579 ordinance requiring priests for indigenous parishes to complete the course of the chair in the general indigenous language, Bucareli\'s 1768 instruction for Castilian schools in the Guaraní missions, Bourbon-era municipal schools of first letters, the first Jesuit colleges of Brazil and the rules for schoolteachers in colonial Saint-Domingue. A second model checked each against its sources.',
        es: 'La página colonial reúne ahora 110 instrumentos educativos anteriores a 1800, frente a 68, en 25 países. Entre los 42 nuevos están la ordenanza de 1579 que exigió a los sacerdotes de parroquias de indios del Perú completar el curso de la cátedra de la lengua general, la instrucción de Bucareli de 1768 para escuelas de castellano en las misiones guaraníes, las escuelas municipales de primeras letras de la época borbónica, los primeros colegios jesuitas de Brasil y las normas para los maestros del Saint-Domingue colonial. Un segundo modelo revisó cada uno contra sus fuentes.',
      },
      {
        en: 'Dominica\'s school feeding programme now has an evidence rating (low), from a study read through the Harvard Library: schools with and without the programme showed no significant difference in growth or nutrient intake. Jamaica\'s 2016 non-mandatory secondary school fee policy was added, for 2,102 policies in all, and Saint Kitts and Nevis\'s 1988 college entry now ends in 2009.',
        es: 'El programa de alimentación escolar de Dominica tiene ahora una calificación de evidencia (baja), a partir de un estudio consultado en la Biblioteca de Harvard: las escuelas con y sin el programa no mostraron diferencias significativas en crecimiento ni en ingesta de nutrientes. Se agregó la política de 2016 de Jamaica que hizo voluntarias las cuotas de la secundaria pública, para un total de 2,102 políticas, y la entrada de 1988 del colegio de San Cristóbal y Nieves termina ahora en 2009.',
      },
    ],
  },
  {
    date: '2026-12-03',
    pr: 25,
    items: [
      {
        en: '428 policies that earlier rounds had held back for a missing year or status source were searched again, and 73 were added. Nicaragua was checked against a list of the policies a historian would expect (73 items, 61 already in the catalog) and 4 were added, for 2,101 in all.',
        es: 'Se volvieron a buscar 428 políticas que rondas anteriores habían dejado en espera por falta de una fuente para el año o el estado, y se agregaron 73. Nicaragua se comparó con una lista de las políticas que un historiador esperaría encontrar (73 elementos, 61 ya en el catálogo) y se agregaron 4, para un total de 2,101.',
      },
      {
        en: 'A second model read every new entry against its sources and sent 5 back. Each was searched for evaluation studies: 5 now have an evidence rating, among them Brazil\'s Science without Borders scholarships (emerging), 67 show no evaluation found, 3 point to a documented entry and 2 have a study nobody could open yet.',
        es: 'Un segundo modelo leyó cada entrada nueva contra sus fuentes y devolvió 5 a espera. Se buscaron estudios de evaluación para cada una: 5 tienen ahora una calificación de evidencia, entre ellas las becas Ciencia sin Fronteras de Brasil (emergente), 67 muestran que no se encontró evaluación, 3 remiten a una entrada documentada y 2 tienen un estudio que nadie ha podido abrir todavía.',
      },
      {
        en: 'The new entries have Spanish text, reviewed by a second model.',
        es: 'Las entradas nuevas tienen texto en español, revisado por un segundo modelo.',
      },
    ],
  },
  {
    date: '2026-12-03',
    pr: 24,
    items: [
      {
        en: 'A new page lists colonial-era education policies, a separate part of the site that the catalog\'s counts do not include. It holds 68 instruments from before 1800, the catalog\'s floor, in 24 of the 33 countries: from the education provisions of the Laws of Burgos (1512) and the first university charters to Portugal\'s 1759 and 1772 school reforms in Brazil and the free school acts of colonial Jamaica. A second model checked each against its sources. The page also lists the 87 catalog policies that started before their country\'s independence, linked to their pages.',
        es: 'Una página nueva reúne las políticas educativas de la época colonial, una sección aparte del sitio que no cuenta en las cifras del catálogo. Incluye 68 instrumentos anteriores a 1800, el límite del catálogo, en 24 de los 33 países: desde las disposiciones educativas de las Leyes de Burgos (1512) y las primeras cédulas de universidades hasta las reformas escolares portuguesas de 1759 y 1772 en Brasil y las leyes de escuelas gratuitas de la Jamaica colonial. Un segundo modelo revisó cada una contra sus fuentes. La página también enumera las 87 políticas del catálogo que comenzaron antes de la independencia de su país, con enlaces a sus páginas.',
      },
      {
        en: 'The independence year used for each of the 33 countries is listed on the page with its source. The pre-1800 entries are not counted in the catalog, its filters or its downloads. The page is linked from the footer, the About page and the country pages that have colonial-era policies.',
        es: 'El año de independencia que se usa para cada uno de los 33 países figura en la página con su fuente. Las entradas anteriores a 1800 no cuentan en el catálogo, sus filtros ni sus descargas. La página está enlazada desde el pie de página, la página Acerca de y las páginas de los países que tienen políticas de la época colonial.',
      },
    ],
  },
  {
    date: '2026-12-03',
    pr: 21,
    items: [
      {
        en: 'Each of the 32 countries other than Nicaragua was checked against a list of the policies a historian of its education would expect, drawn from at least two overviews: 1,790 items, of which 1,241 were already in the catalog. 198 entries were added, for 2,024 in all. The lists, with the reason for every item left out, are in research/audit/.',
        es: 'Cada uno de los 32 países distintos de Nicaragua se comparó con una lista de las políticas que un historiador de su educación esperaría encontrar, tomada de al menos dos panoramas: 1,790 elementos, de los cuales 1,241 ya estaban en el catálogo. Se agregaron 198 entradas, para un total de 2,024. Las listas, con el motivo de cada elemento que quedó fuera, están en research/audit/.',
      },
      {
        en: '11 Cuban ministerial resolutions were removed because they set procedures (academic rules, staff evaluation, inspection) rather than create a program, right or system. 12 existing entries were corrected, among them the years of Chile\'s school vouchers (1980), Guatemala\'s PRONADE (1993) and Grenada\'s 1976 Education Act (ended 2005).',
        es: 'Se retiraron 11 resoluciones ministeriales de Cuba porque fijan procedimientos (normas académicas, evaluación del personal, inspección) en lugar de crear un programa, un derecho o un sistema. Se corrigieron 12 entradas existentes, entre ellas los años de los vales escolares de Chile (1980), el PRONADE de Guatemala (1993) y la Ley de Educación de Granada de 1976 (terminada en 2005).',
      },
      {
        en: 'A second model read every new entry against its sources. Each was searched for evaluation studies: 14 now have an evidence rating, among them Brazil\'s nine-year primary schooling law (moderate), 177 show no evaluation found and 7 point to a documented entry. Peru\'s Primero la Infancia strategy, already listed, also gained a rating.',
        es: 'Un segundo modelo leyó cada entrada nueva contra sus fuentes. Se buscaron estudios de evaluación para cada una: 14 tienen ahora una calificación de evidencia, entre ellas la ley de enseñanza primaria de nueve años de Brasil (moderada), 177 muestran que no se encontró evaluación y 7 remiten a una entrada documentada. La estrategia Primero la Infancia de Perú, que ya estaba en el catálogo, también recibió una calificación.',
      },
      {
        en: 'The new entries have Spanish text, reviewed by a second model.',
        es: 'Las entradas nuevas tienen texto en español, revisado por un segundo modelo.',
      },
    ],
  },
  {
    date: '2026-12-03',
    pr: 17,
    items: [
      {
        en: '350 entries were added across the 32 countries other than Nicaragua, for 1,837 in all. Most are from the 1970s to the 2000s: entries starting in the 1970s and 1980s went from 99 to 249, and in the 1990s and 2000s from 402 to 528.',
        es: 'Se agregaron 350 entradas en los 32 países distintos de Nicaragua, para un total de 1,837. La mayoría son de las décadas de 1970 a 2000: las entradas que comienzan en los años setenta y ochenta pasaron de 99 a 249, y en los noventa y dos mil, de 402 a 528.',
      },
      {
        en: 'A second model read every new entry against its sources. Each was searched for evaluation studies: 21 now have an evidence rating, among them Colombia\'s PACES school vouchers (moderate), 316 show no evaluation found, 9 point to a documented entry and 4 have a study nobody could open yet.',
        es: 'Un segundo modelo leyó cada entrada nueva contra sus fuentes. Se buscaron estudios de evaluación para cada una: 21 tienen ahora una calificación de evidencia, entre ellas los vales escolares PACES de Colombia (moderada), 316 muestran que no se encontró evaluación, 9 remiten a una entrada documentada y 4 tienen un estudio que nadie ha podido abrir todavía.',
      },
      {
        en: 'The new entries have Spanish text, reviewed by a second model.',
        es: 'Las entradas nuevas tienen texto en español, revisado por un segundo modelo.',
      },
    ],
  },
  {
    date: '2026-12-02',
    pr: 16,
    items: [
      {
        en: '225 entries were added, for 1,487 in all. 40 are from Nicaragua, which now has 78. Most of the rest started before 1970: the catalog now has 255 entries from before 1970, up from 59.',
        es: 'Se agregaron 225 entradas, para un total de 1,487. 40 son de Nicaragua, que ahora tiene 78. La mayoría de las demás comenzaron antes de 1970: el catálogo tiene ahora 255 entradas anteriores a 1970, frente a 59.',
      },
      {
        en: 'A second model read every new entry against its sources. Each new entry was searched for evaluation studies: 5 now have an evidence rating, 216 show no evaluation found, 2 point to a documented entry and 2 have a study nobody could open yet.',
        es: 'Un segundo modelo leyó cada entrada nueva contra sus fuentes. Se buscaron estudios de evaluación para cada una: 5 tienen ahora una calificación de evidencia, 216 muestran que no se encontró evaluación, 2 remiten a una entrada documentada y 2 tienen un estudio que nadie ha podido abrir todavía.',
      },
      {
        en: 'The new entries have Spanish text, reviewed by a second model.',
        es: 'Las entradas nuevas tienen texto en español, revisado por un segundo modelo.',
      },
    ],
  },
  {
    date: '2026-12-02',
    pr: 14,
    items: [
      {
        en: 'The site states its affiliation with the Education Lab for Latin America (ELLA) at the Harvard Graduate School of Education, in the footer and on About.',
        es: 'El sitio indica su afiliación al Education Lab for Latin America (ELLA) de la Escuela de Posgrado en Educación de Harvard, en el pie de página y en Acerca de.',
      },
    ],
  },
  {
    date: '2026-12-02',
    pr: 13,
    items: [
      {
        en: 'On wide screens the home page opens with the map beside a list of the 33 countries, then a chart of policies by start year. Choosing a country or a period filters the catalog.',
        es: 'En pantallas anchas, la página de inicio abre con el mapa junto a una lista de los 33 países y luego un gráfico de políticas por año de inicio. Elegir un país o un período filtra el catálogo.',
      },
      {
        en: 'The year filter now lists policies by the year they started. It used to list any policy active in those years.',
        es: 'El filtro de años ahora muestra las políticas según el año en que comenzaron. Antes mostraba cualquier política vigente en esos años.',
      },
      {
        en: 'The search shows example searches, the Updated line links to the downloads, and this page lists what changed.',
        es: 'La búsqueda muestra ejemplos, la línea de actualización enlaza a las descargas y esta página lista lo que cambió.',
      },
    ],
  },
  {
    date: '2026-12-02',
    pr: 12,
    items: [
      {
        en: 'The catalog is archived on Zenodo with a DOI, 10.5281/zenodo.24763617, which always points to the newest version.',
        es: 'El catálogo está archivado en Zenodo con un DOI, 10.5281/zenodo.24763617, que siempre apunta a la versión más reciente.',
      },
    ],
  },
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
