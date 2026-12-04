// Authoring table for Argentina: node research/siteal/authoring/argentina.mjs
// Writes research/siteal/{triage,entries,gaps,held}/argentina.json through scripts/siteal/author.mjs,
// which refuses URLs that are not in research/siteal/sources/argentina.json with status 200 and
// holds any row without a yearUrl or statusUrl.
//
//   node research/siteal/authoring/argentina.mjs --requests <file>
// writes the URL check requests (each row's yearUrl with yearExpect, statusUrl with statusExpect, extra urls
// with urlsExpect) for scripts/siteal/check-urls.mjs instead of authoring.
//
// Source patterns:
// - Laws and decrees: yearStart is the promulgation year. The InfoLEG record (verNorma.do?id=)
//   gives the sanction and Boletín Oficial publication dates; when both fall in the same year the
//   promulgation does too. When they straddle a year, the year source is the law text
//   (anexos/.../norma.htm), which carries the "Promulgada" line. De facto laws (1976-1983 and
//   earlier) were signed and promulgated on the same date.
// - Law status: InfoLEG's "Observaciones" line reports only full repeals, so every active law was
//   checked against its "modificada por" list (verVinculos.do?modo=2&id=). An amended law takes
//   its status from the consolidated text (texact.htm); a law no norm amends takes it from the
//   modificada-por list itself, which shows the original text is the current text. An amending
//   law takes its status from the current text of the law it amended.
// - Federal Education Council (CFE) resolutions: cfe.educacion.gob.ar for 2012-2016; later ones
//   only as SITEAL-hosted copies of the signed resolution. An ended plan cites the successor plan.
// - Program status: the program's own Ministerio de Capital Humano page, a 2025 or 2026
//   instrument, or the Memoria detallada del estado de la Nación 2025 (Jefatura de Gabinete,
//   March 2026).
import { writeFile } from 'node:fs/promises';
import { author } from '../../../scripts/siteal/author.mjs';

const IL = (id) => `https://servicios.infoleg.gob.ar/infolegInternet/verNorma.do?id=${id}`;
const SF = (f) => `https://siteal.iiep.unesco.org/sites/default/files/sit_accion_files/${f}`;
const CFE = (p) => `https://cfe.educacion.gob.ar/resoluciones/${p}.pdf`;
const BO = (p) => `https://www.boletinoficial.gob.ar/detalleAviso/primera/${p}`;
const WB = (id) => `https://search.worldbank.org/api/v2/projects?id=${id}&format=json&fl=id,project_name,boardapprovaldate,closingdate,status`;
// Memoria detallada del estado de la Nación 2025 (annual report of the national government).
const MEM = 'https://www.argentina.gob.ar/sites/default/files/memoria_del_estado_de_la_nacion_2025_-_documento_oficial.pdf';
// Current list of the Secretaría de Educación's programs (Ministerio de Capital Humano).
const PROG = 'https://www.argentina.gob.ar/capital-humano/educacion/programas-educativos';
const ILA = (p) => `https://servicios.infoleg.gob.ar/infolegInternet/anexos/${p}`;
// InfoLEG "modificada por" list: every norm that amends or complements the law.
const VIN = (id) => `https://servicios.infoleg.gob.ar/infolegInternet/verVinculos.do?modo=2&id=${id}`;
const AP = (s) => `https://www.argentina.gob.ar/capital-humano/educacion/programas-educativos/${s}`;
// InfoLEG consolidated texts.
const LEN_TEXT = ILA('120000-124999/123542/texact.htm');
const LETP_TEXT = ILA('105000-109999/109525/texact.htm');
const LES_TEXT = ILA('25000-29999/25394/texact.htm');
const FONID_TEXT = ILA('50000-54999/54874/texact.htm');
const ESTATUTO_TEXT = ILA('125000-129999/126783/texact.htm');
const EIG_TEXT = ILA('255000-259999/257439/texact.htm');
// Ley 27.798, the 2026 budget law (art. 30 repeals LEN art. 9 and LETP art. 52; art. 35 sets the Ley 22.317 quota).
const L27798 = ILA('420000-424999/422000/norma.htm');
// CFE resolutions cited as successors or extensions.
const R407 = 'https://www.argentina.gob.ar/sites/default/files/rcfe_407-21.pdf';
const R423 = SF('resolucion_423-22_cfe-politica_educacion.pdf');
const R435 = SF('plan_nacional_de_evaluacion_educativa_2023-2024.pdf');
const R488 = SF('resolucion_488-25_cfe-_aula_taller.pdf');
const R515 = SF('Plan%20Plurianual%20de%20Evaluaci%C3%B3n%20Educativa%202026%20-%202030.pdf');
const FERIAS = 'https://www.argentina.gob.ar/educacion/secretaria-de-educacion/ferias-ciencias';

function label(url) {
  const u = new URL(url);
  const h = u.hostname;
  if (h === 'www.cin.edu.ar') return 'Consejo Interuniversitario Nacional';
  if (h === 'igedeco.uba.ar') return 'Instituto de Investigaciones en Género y Derecho, Universidad de Buenos Aires';
  if (h === 'archivo.consejo.org.ar') return 'Consejo Profesional de Ciencias Económicas (copy of Law 23.569)';
  if (h === 'www.scielo.org.mx' && url.includes('S1405-66662009000300014')) return 'Revista Mexicana de Investigación Educativa';
  if (h === "difusion.pci.unc.edu.ar") return "Universidad Nacional de Córdoba";
  if (h === "www.unc.edu.ar") return "Universidad Nacional de Córdoba";
  if (h === "medios.unt.edu.ar") return "Universidad Nacional de Tucumán";
  if (h === "www.saiehe.org.ar") return "Anuario de Historia de la Educación";
  if (h === "argentinahistorica.com.ar") return "Argentina Histórica";
  if (h === "www.psi.uba.ar") return "Universidad de Buenos Aires";
  if (h === "www.mundoagrario.unlp.edu.ar") return "Mundo Agrario, Universidad Nacional de La Plata";
  if (h === 'www.inet.edu.ar' && u.pathname.endsWith('/2-Recomendaciones-y-Criterios-PMJ-2025.pdf')) return 'Instituto Nacional de Educación Tecnológica';
  if (h === 'www.flacso.org.ar') return 'FLACSO Argentina';
  if (h === 'cerac.unlpam.edu.ar') return 'Praxis Educativa';
  if (h === 'revistas.comillas.edu') return 'Miscelánea Comillas';
  if (h === 'ojs.unsj.edu.ar') return 'REVIISE, Universidad Nacional de San Juan';
  if (h === 'www.cedinpe.unsam.edu.ar') return 'Universidad Nacional de San Martín';
  if (h === 'www.prensa.unlu.edu.ar') return 'Poder Judicial de la Nación (copy from Universidad Nacional de Luján)';
  if (h === 'classactionsargentina.com') return 'Cámara Nacional de Apelaciones en lo Contencioso Administrativo Federal (court ruling)';
  if (h === 'cge.entrerios.gov.ar') return 'Consejo General de Educación de Entre Ríos';
  if (h === 'cdn.buenosaires.gob.ar') return 'Gobierno de la Ciudad Autónoma de Buenos Aires';
  if (h === 'gratuidaduniversitaria.cin.edu.ar') return 'Consejo Interuniversitario Nacional';
  if (h === 'servicios.infoleg.gob.ar') return 'InfoLEG (Ministerio de Justicia)';
  if (h.endsWith('boletinoficial.gob.ar')) return 'Boletín Oficial de la República Argentina';
  if (h === 'cfe.educacion.gob.ar') return 'Consejo Federal de Educación';
  if (h === 'bnm.educacion.gob.ar') return 'Biblioteca Nacional de Maestras y Maestros';
  if (h === 'documentosboletinoficial.buenosaires.gob.ar') return 'Boletín Oficial de la Ciudad Autónoma de Buenos Aires';
  if (h === 'www.amnesty.org') return 'Amnesty International Argentina';
  if (h === 'web.archive.org' && url.includes('https://www.iadb.org/')) return 'Inter-American Development Bank (Internet Archive copy)';
  if (h.endsWith('iadb.org')) return 'Inter-American Development Bank';
  if (h === 'www.salta.gob.ar') return 'Ministerio de Educación y Cultura de Salta';
  if (h === 'documentos.bancomundial.org' || h.endsWith('worldbank.org')) return 'World Bank';
  if (h === 'cendie.abc.gob.ar') return 'Dirección General de Cultura y Educación de Buenos Aires';
  if (h === 'pcient.uner.edu.ar') return 'Universidad Nacional de Entre Ríos';
  if (h === 'sedici.unlp.edu.ar') return 'Universidad Nacional de La Plata';
  if (h === 'cdsa.aacademica.org') return 'Jornadas de Sociología, Universidad de Buenos Aires';
  if (h === 'portal.amelica.org') return 'Contenciosa, Universidad Nacional del Litoral';
  if (h === 'siteal.iiep.unesco.org') return 'SITEAL (IIEP-UNESCO)';
  if (url === MEM) return 'Jefatura de Gabinete de Ministros';
  if (u.pathname.startsWith('/capital-humano') || u.pathname.startsWith('/educacion')) return 'Ministerio de Capital Humano';
  return 'Gobierno de la República Argentina';
}

// ---------- triage ----------
// duplicateOf: an existing catalog id.
const DUP = {
  10: ['argentina-auh', 'Same program as the documented Asignación Universal por Hijo entry.'],
  30: ['argentina-ley-financiamiento-educativo', 'Same law as the documented Education Financing Law entry (Ley 26.075).'],
  59: ['argentina-plan-fines', 'Same program as the documented FinES entry.'],
  88: ['argentina-conectar-igualdad', 'Same program as the documented Conectar Igualdad entry.'],
  2275: ['argentina-progresar', 'Same program as the documented Progresar entry.'],
};
const DROP = {
  5076: ['not-policy-instrument', "SITEAL names a ministry working area. Resolution SECGE 272/2019 approves a physical education teaching framework and recommendations rather than creating a national program or institution."],
  2: ['incidental', 'Law approving the Convention on the Rights of the Child; education is one right among many.'],
  3: ['incidental', 'Law approving an optional protocol to the Convention on the Rights of the Child (armed conflict).'],
  4: ['incidental', 'Law approving an optional protocol to the Convention on the Rights of the Child (sale of children).'],
  6: ['incidental', 'General child rights protection law; education is one right among many.'],
  11: ['incidental', 'Pregnancy allowance in the family allowance system (social protection, not education).'],
  17: ['incidental', 'Family violence law.'],
  18: ['incidental', 'Child labor law.'],
  35: ['not-policy-instrument', 'Decree approving the organizational structure of the commission for community child development centers; the policy is Ley 26.233 (nid 8).'],
  36: ['incidental', 'Youth employment program of the labor ministry; school completion is one of several components.'],
  40: ['incidental', 'Violence against women law.'],
  52: ['incidental', 'Social development program for isolated localities; education is incidental.'],
  56: ['incidental', 'National action plan for child rights 2012-2015; education is one area.'],
  72: ['incidental', 'National immunization program (health).'],
  76: ['incidental', 'National plan against violence against women 2017-2019.'],
  77: ['not-policy-instrument', 'Compilation of the rules for youth and adult education (LEN, CFE resolutions 118/10 and 254/15), not an instrument of its own.'],
  84: ['incidental', 'Science, technology and innovation plan 2012-2015.'],
  897: ['incidental', 'Full national constitution.'],
  1067: ['incidental', 'Social economy program that produces toys and games; education is incidental.'],
  1408: ['incidental', 'Teen pregnancy prevention plan (ENIA); sexuality education is one component.'],
  1413: ['not-policy-instrument', 'Learning objectives for programming and robotics, a curriculum document.'],
  2293: ['budget-or-fiscal', 'Federal tax revenue sharing law.'],
  2294: ['budget-or-fiscal', 'National budget law for 2015.'],
  2295: ['budget-or-fiscal', 'National budget law for 2016.'],
  2296: ['budget-or-fiscal', 'National budget law for 2017.'],
  2297: ['budget-or-fiscal', 'National budget law for 2018.'],
  2298: ['budget-or-fiscal', 'National budget law for 2019.'],
  2299: ['not-policy-instrument', 'Study of the factors behind secondary school transitions and math and science skills (a research project document), not a program instrument.'],
  2983: ['incidental', 'National action plan against gender violence 2020-2022.'],
  2985: ['incidental', 'Equal opportunities and rights plan (gender policy).'],
  3143: ['incidental', 'Science, technology and innovation law that does not govern higher education.'],
  3148: ['not-policy-instrument', 'CFE guidelines for school coexistence agreements (guideline).'],
  3841: ['incidental', 'Interministerial board on care policies (gender and care policy).'],
  3842: ['incidental', 'Voluntary termination of pregnancy law.'],
  3848: ['incidental', 'Grooming and cyberbullying prevention program (Ley 27.590); child online safety awareness, schools are one channel.'],
  3850: ['incidental', 'National plan for equality in diversity 2021-2023 (gender policy).'],
  3864: ['not-policy-instrument', 'Summary report of actions and work plan for the 2021 return to in-person classes.'],
  4103: ['incidental', 'Law approving an optional protocol to the Convention on the Rights of the Child (communications procedure).'],
  4118: ['incidental', 'Comprehensive health care law for pregnancy and early childhood (the 1,000 days law).'],
  4311: ['budget-or-fiscal', 'National budget law for 2020.'],
  4315: ['not-policy-instrument', 'Administrative register of school cooperative associations implementing Ley 26.759, which is listed in the gap check.'],
  4391: ['not-policy-instrument', 'Methodological note for user databases of the 2021-2022 evaluation plan (dataset documentation).'],
  4392: ['incidental', 'Science, technology and innovation plan 2030.'],
  5050: ['incidental', 'Decree amending the Ministries Law; it restructures the whole executive, education is one of many portfolios.'],
  5278: ['budget-or-fiscal', 'National budget law for 2026.'],
  5285: ['not-policy-instrument', 'Guidance documents on organizing professional practice placements in technical education (guidelines under Ley 26.058).'],
};

// ---------- kept SITEAL records ----------
// yearExpect, statusExpect, urlsExpect: the strings this row checked on yearUrl, statusUrl and urls.
const K = [
  { nid: 5, name: 'National Plan for Compulsory Education and Teacher Training 2012-2016', nameLocal: 'Plan Nacional de Educación Obligatoria y Formación Docente 2012-2016', instrument: { type: 'plan', reference: 'Resolución CFE 188/12' }, yearStart: 2012, yearEnd: 2016, active: false, types: ['governance', 'teacher-reform'], pops: ['all', 'teachers'], summary: 'Sets national and provincial goals for 2012-2016 to expand access to compulsory education, improve its quality and strengthen initial and in-service teacher training.', yearUrl: CFE('res12/188-12'), yearExpect: ['5 de diciembre de 2012', 'Plan Nacional de Educación Obligatoria y Formación Docente'], statusUrl: R423, statusExpect: ['Plan Nacional de Educación Obligatoria y Formación Docente (2012-2016) aprobado por la resolución del CFE 188/12'], note: 'Ended with its 2012-2016 term; the 2022-2027 guidelines (Resolución CFE 423/22) list it as a past plan, after which the 2016-2021 plan (Resolución CFE 285/16) followed.' },
  { nid: 8, name: 'Child Development Centers Law', nameLocal: 'Centros de Desarrollo Infantil', instrument: { type: 'law', reference: 'Ley 26.233' }, yearStart: 2007, active: true, types: ['early-childhood', 'governance'], pops: ['early-childhood'], summary: 'Promotes and regulates child development centers that care for children up to age four and support families in their upbringing.', yearUrl: IL(127532), yearExpect: ['Ley 26233', '28-mar-2007', '26-abr-2007'], statusUrl: VIN(127532), statusExpect: ['Normas que modifican y/o complementan a Ley 26233'], note: 'Sanction and publication dates are in the same year, so promulgation (between them) is too. InfoLEG lists no norm that repeals or amends its text (modificada-por list read 2026-12-01), so the original text is the current text.' },
  { nid: 12, name: 'National Education Law (2006)', nameLocal: 'Ley de Educación Nacional', acronym: 'LEN', instrument: { type: 'law', reference: 'Ley 26.206' }, yearStart: 2006, active: true, types: ['governance'], pops: ['all'], summary: 'Regulates the national education system and makes schooling compulsory from age four to the end of secondary school; Ley 27.798 repealed from 2026 its floor of 6% of GDP for education spending.', yearUrl: IL(123542), yearExpect: ['Ley 26206', '14-dic-2006', '28-dic-2006'], statusUrl: LEN_TEXT, statusExpect: ['Artículo derogado a partir del Ejercicio Fiscal 2026 por art. 30 inc. a) de la Ley Nº 27.798', 'La obligatoriedad escolar en todo el país se extiende desde la edad de cuatro (4) años'], note: 'Status from the consolidated text: Ley 27.045 (2015) moved compulsory schooling to age four and Ley 27.798 (2026 budget) repealed article 9, the 6% of GDP spending floor. It repealed the 1993 Federal Education Law.' },
  { nid: 13, name: 'Comprehensive Sexuality Education Law', nameLocal: 'Programa Nacional de Educación Sexual Integral', acronym: 'ESI', instrument: { type: 'law', reference: 'Ley 26.150' }, yearStart: 2006, active: true, types: ['curriculum'], pops: ['primary', 'secondary'], summary: 'Gives every student in public and private schools the right to integral sexuality education (ESI) and creates a national program to deliver it.', yearUrl: IL(121222), yearExpect: ['Ley 26150', '04-oct-2006', '24-oct-2006'], statusUrl: AP('programa-de-educacion-sexual-integral'), statusExpect: ['El Programa se crea en el marco de la Ley Nacional N.º 26150'], note: 'Sanction and publication dates are in the same year, so promulgation (between them) is too. Status from the program\'s current Capital Humano page, which says the program is created under Ley 26.150. InfoLEG lists no norm that amends the law.' },
  { nid: 29, name: 'Compulsory Preschool from Age Four', nameLocal: 'Educación inicial - Modificación Ley N° 26.206', instrument: { type: 'law', reference: 'Ley 27.045' }, yearStart: 2014, active: true, types: ['early-childhood', 'access'], pops: ['early-childhood'], summary: 'Makes preschool compulsory from age four and requires the state to universalize services for three-year-olds by amending the National Education Law.', yearUrl: ILA('240000-244999/240450/norma.htm'), yearExpect: ['Promulgada de Hecho: Diciembre 23 de 2014', 'REGISTRADA BAJO EL Nº 27.045'], statusUrl: LEN_TEXT, statusExpect: ['Artículo sustituido por art. 2° de la Ley N° 27.045'], note: 'Promulgated without signature on 23 December 2014, published January 2015. Status from the consolidated National Education Law text, which carries the amended articles.' },
  { nid: 33, name: 'National Early Childhood Plan', nameLocal: 'Plan Nacional de Primera Infancia', instrument: { type: 'plan', reference: 'Decreto 574/2016' }, yearStart: 2016, active: true, types: ['early-childhood'], pops: ['early-childhood', 'low-income'], summary: 'Funds early childhood spaces and parenting support for children from 45 days to four years old in vulnerable households.', yearUrl: IL(260280), yearExpect: ['11-abr-2016', 'Decreto 574/2016'], note: "Resolution 631/2025 and its 2026 Buenos Aires City adhesion document delivery under the new Federal Early Childhood Program. The resolution cites Decreto 574/2016 as a precedent and does not repeal it or establish continued operation of the original plan." },
  { nid: 43, name: 'National Comprehensive Digital Education Plan', nameLocal: 'Plan Nacional Integral de Educación Digital', acronym: 'PLANIED', instrument: { type: 'plan', reference: 'Resolución ME 1536-E/2017' }, yearStart: 2017, yearEnd: 2018, active: false, types: ['digital-inclusion'], pops: ['all', 'teachers'], summary: 'Brought the Education Ministry\'s digital technology projects under one plan to integrate schools into digital culture through teaching innovation.', yearUrl: IL(273275), yearExpect: ['29-mar-2017', '1536/2017'],
    statusUrl: "https://www.flacso.org.ar/wp-content/uploads/2022/01/La-proteccion-social-en-America-Latina.pdf", statusExpect: ["Aprender Conectados, que viene a reemplazar al PLANIED", "en el año 2018 y resuelto por Decreto presidencial N°386"], note: "The FLACSO education chapter explicitly identifies Plan Aprender Conectados, created by Decreto 386/2018, as the successor to PLANIED." },
  { nid: 57, name: 'Growing Together Program', nameLocal: 'Programa Creciendo Juntos', instrument: { type: 'program' }, yearStart: 2015, active: false, types: ['early-childhood', 'infrastructure'], pops: ['early-childhood', 'low-income'], summary: 'Builds, repairs and equips early childhood centers and supports child development centers that care for children from birth to age four.', note: "The Senate’s May 2010 record describes a named interagency strategy, while the 2014 and 2015 Cuentas de Inversión show wider implementation. The 2016 Early Childhood Plan and the Fundación Arcor history do not establish a founding instrument or dated handover of Creciendo Juntos." },
  { nid: 61, name: 'National Literacy and Basic Education Program for Youth and Adults', nameLocal: 'Programa Nacional de Alfabetización y Educación Básica para Jóvenes y Adultos', instrument: { type: 'program' }, yearStart: 2004, active: true, types: ['adult-ed'], pops: ['all'], summary: 'Teaches reading and writing to young people and adults who never learned, through volunteer literacy trainers in every province.', yearUrl: 'https://www.mda.gob.ar/Libro-Nestor-Kirchner/documentos/Nestor-Kirchner-en-100-preguntas.pdf', yearExpect: ['En el año 2004 comenzó a desarrollarse', 'Programa Nacional de Alfabetización y Educación Básica para Jóvenes y Adultos'], note: "The regional literacy report records an October 2004 start and a planned 2010 finish. A 2017 statement by Tucumán’s education minister dates the withdrawal of national financing to 2016 in the context of a provincial handover. The national end date and scope of that withdrawal still need confirmation." },
  { nid: 66, name: 'Integral Program for Educational Equality', nameLocal: 'Programa Integral para la Igualdad Educativa', acronym: 'PIIE', instrument: { type: 'program' }, yearStart: 2004, active: false, types: ['infrastructure', 'curriculum'], pops: ['primary', 'low-income'], summary: 'Gives grants, books and teaching support to urban primary schools serving children in poverty after the 2001 crisis.', yearUrl: 'https://www.argentina.gob.ar/sites/default/files/cai.pdf', yearExpect: ['Programa Integral para la Igualdad Educativa (PIIE)', 'Creado en 2004'], note: "The national PIIE evaluation and the research volume El patrón de intervención social del Estado establish implementation and related support through FOPIIE. Later national financing research uses broader socioeducational categories and leaves PIIE’s closure undated." },
  { nid: 67, name: 'Nuestra Escuela National In-Service Teacher Training Program', nameLocal: 'Programa Nacional de Formación Permanente "Nuestra Escuela"', instrument: { type: 'program', reference: 'Resolución CFE 201/13' }, yearStart: 2013, yearEnd: 2023, active: false, types: ['teacher-reform'], pops: ['teachers'], summary: 'Offers free, in-service training to all teachers through school-based sessions and certified courses agreed between the nation and the provinces.', yearUrl: CFE('res13/201-13'), yearExpect: ['21 de agosto de 2013', 'Resolución CFE Nº 201/13'], statusUrl: R407, statusExpect: ['nueva etapa del "Programa Nacional de Formación Permanente Nuestra Escuela"', 'período 2021-2023'], note: 'Resolución CFE 407/21 started a last stage of the program for 2021-2023, after the 2017-2021 plan of action (Resolución CFE 316/17); no later extension was found.' },
  { nid: 80, name: 'Higher Education Law', nameLocal: 'Ley de Educación Superior', acronym: 'LES', instrument: { type: 'law', reference: 'Ley 24.521' }, yearStart: 1995, active: true, types: ['governance', 'higher-ed-access'], pops: ['tertiary'], summary: 'Regulates universities and non-university higher education institutions, creates the national accreditation agency CONEAU and sets university autonomy.', yearUrl: IL(25394), yearExpect: ['Ley 24521', '20-jul-1995', '10-ago-1995'], statusUrl: LES_TEXT, statusExpect: ['Artículo sustituido por art. 35 del Decreto Nº 366/2025'], note: 'Sanction and publication dates are in the same year, so promulgation (between them) is too. Status from the consolidated text, amended as recently as Decreto 366/2025.' },
  { nid: 89, name: 'Mobile Workshop Classrooms for Technical Education', nameLocal: 'Programa Federal Red de Aulas Talleres Móviles de ETP', acronym: 'ATMETP', instrument: { type: 'program', reference: 'Resolución CFE 176/12' }, yearStart: 2012, active: true, types: ['tvet', 'infrastructure'], pops: ['secondary', 'rural'], summary: 'Brings mobile technical workshops to communities with limited training facilities and supports continuing training for technicians, professionals, teachers and instructors.', yearUrl: CFE('res12/176-12'), yearExpect: ['15 de Agosto de 2012', 'Programa Federal Red de Aulas Talleres Móviles de ETP'], statusUrl: R488, statusExpect: ['Aprobar la extensión del Programa Federal Aulas Talleres Móviles para la Educación Técnico Profesional', 'vigencia de tres (3) años'], note: 'Resolución CFE 488/25 (February 2025) extends the program for three years. It is paid from the technical education fund, whose creating article (Ley 26.058, art. 52) Ley 27.798 repealed from 2026; no source yet shows how the program is funded after that.' },
  { nid: 894, name: 'School Trajectories Support Project', nameLocal: 'Proyecto de Acompañamiento a las Trayectorias Escolares', instrument: { type: 'program' }, yearStart: 2017, active: false, types: ['tutoring'], pops: ['secondary'], summary: 'Works with provincial secondary education departments on tutoring and follow-up strategies that keep adolescents in school.', note: "Resolution 2871/2017 instructs a coordination office to assist provinces with implementation. The accompanying project paper and later federal school-trajectory measures do not identify a separate national approval or closure." },
  { nid: 898, name: 'National Strategic Plan 2016-2021 "Argentina Teaches and Learns"', nameLocal: 'Plan Estratégico Nacional 2016-2021 "Argentina Enseña y Aprende"', instrument: { type: 'plan', reference: 'Resolución CFE 285/16' }, yearStart: 2016, yearEnd: 2021, active: false, types: ['governance'], pops: ['all'], summary: 'Sets the national education priorities for 2016-2021 around core learning, teacher training, planning and management, and community engagement.', yearUrl: CFE('res16/285-16'), yearExpect: ['23 de agosto de 2016', 'Argentina Enseña y Aprende'], statusUrl: R423, statusExpect: ['Plan Estratégico Nacional "Argentina Enseña y Aprende" (2016-2021) creado por la resolución del CFE Nº 285/16'], note: 'Ended with its 2016-2021 term; the 2022-2027 guidelines (Resolución CFE 423/22) that followed list it as a past plan.' },
  { nid: 899, name: 'Schools of the Future', nameLocal: 'Proyecto "Escuelas del Futuro"', instrument: { type: 'program', reference: 'Resolución ME 2016' }, yearStart: 2016, active: false, types: ['digital-inclusion', 'curriculum'], pops: ['primary', 'secondary'], summary: 'Equips selected schools with programming, robotics and science technology and trains their teachers to use it in class.', yearUrl: SF('programa_escuelas_del_futuro_organized.pdf'), yearExpect: ['IF-2016-03841679-APN-DGAJ#ME'], note: "The Aprender Conectados audit reports equipment delivery under Escuelas del Futuro. The published digital education history identifies it as a PLANIED component, leaving the date that its own teacher training and school support ended unresolved." },
  { nid: 1084, name: 'Technical and Vocational Education Law', nameLocal: 'Ley de Educación Técnico Profesional', acronym: 'LETP', instrument: { type: 'law', reference: 'Ley 26.058' }, yearStart: 2005, active: true, types: ['tvet', 'governance'], pops: ['secondary', 'tertiary'], summary: 'Regulates technical secondary, higher technical and vocational training and the national technology institute; Ley 27.798 repealed from 2026 the article that created its national fund and set its floor.', yearUrl: IL(109525), yearExpect: ['Ley 26058', '07-sep-2005', '09-sep-2005'], statusUrl: LETP_TEXT, statusExpect: ['Artículo derogado a partir del Ejercicio Fiscal 2026 por art. 30 inc. c) de la Ley Nº 27.798'], note: 'Sanction and publication dates are in the same year, so promulgation (between them) is too. Status from the consolidated text: Ley 27.798 (2026 budget) repealed article 52, which created the Fondo Nacional para la Educación Técnico Profesional with a floor of 0.2% of current revenue; articles 45 and 53 still refer to the fund.' },
  { nid: 1085, name: 'Federal Education Law (1993)', nameLocal: 'Ley Federal de Educación', instrument: { type: 'law', reference: 'Ley 24.195' }, yearStart: 1993, yearEnd: 2006, active: false, types: ['governance'], pops: ['all'], summary: 'Restructured the national school system into basic general and polimodal cycles and extended compulsory schooling to ten years.', yearUrl: IL(17009), yearExpect: ['14-abr-1993', 'Ley 24195', '05-may-1993'], statusUrl: IL(17009), statusExpect: ['ABROGADA POR LEY NRO. 26.206'], note: 'Sanction and publication dates are in the same year, so promulgation (between them) is too.' },
  { nid: 1410, name: 'Lighthouse Schools Program', nameLocal: 'Programa Escuelas Faro', instrument: { type: 'program', reference: 'Resolución ME 4440/2017' }, yearStart: 2017, active: false, types: ['curriculum', 'teacher-reform'], pops: ['primary', 'secondary', 'low-income'], summary: 'Supports primary and secondary schools with low results in language and math through school management, teacher coaching and materials.', yearUrl: 'https://bnm.educacion.gob.ar/digital/documentos/EL007701.pdf', yearExpect: ['El Programa Escuelas Faro nació en el año 2017'], note: "Río Negro’s launch of its 2018 Escuelas Faro work and the national retrospective show delivery. The federalism study identifies a provincial program that took over some work. It does not date a national closure." },
  { nid: 1412, name: 'National Teacher Training Plan 2016-2021', nameLocal: 'Plan Nacional de Formación Docente 2016-2021', instrument: { type: 'plan', reference: 'Resolución CFE 286/16' }, yearStart: 2016, yearEnd: 2021, active: false, types: ['teacher-reform'], pops: ['teachers'], summary: 'Set national goals for 2016-2021 to improve initial teacher training, ensure enough qualified teachers and strengthen the practice of working teachers and principals.', yearUrl: CFE('res16/286-16'), yearExpect: ['23 de agosto de 2016', 'Plan Nacional de Formación Docente'], statusUrl: 'https://www.argentina.gob.ar/sites/default/files/plan_nacional_de_formacion_docente1_1.pdf', statusExpect: ['Plan Nacional de Formación Docente 2016-2021'], note: 'The approved plan states the term 2016-2021 in its title. No extension or named replacement was found in the Council of Education resolutions and subsequent strategic guidelines.' },
  { nid: 2238, name: "National School Health Program", nameLocal: "Programa Nacional de Salud Escolar", acronym: "PROSANE", instrument: { type: "program", reference: "Resolución MS 439/2008, modificada por Resolución MS 11/2015" }, yearStart: 2008, active: true, types: ["access", "governance"], pops: ["primary", "secondary"], summary: "Coordinates school health checks, referrals and health promotion for school-age children and adolescents.", yearUrl: "https://www.argentina.gob.ar/normativa/nacional/resoluci%C3%B3n-439-2008-140793/actualizacion", yearExpect: ["Resolución 439/2008", "16-05-2008", "Programa de Sanidad Escolar"], statusUrl: "https://www.argentina.gob.ar/salud/dinamia/saludescolar", statusExpect: ["Programa Nacional de Salud Escolar (PROSANE)", "Control Integral de Salud"], note: "Resolución 439/2008 created the program under its original name. Resolución 11/2015 renamed it PROSANE. School health is explicitly in scope." },
  { nid: 2239, name: 'National Reading Plan', nameLocal: 'Plan Nacional de Lectura', instrument: { type: 'plan', reference: 'Resolución ME 707/2008' }, yearStart: 2008, active: false, types: ['curriculum'], pops: ['primary', 'secondary'], summary: 'Distributes books, supports school and community libraries and trains reading mediators to guarantee the right to read.', yearUrl: 'https://www.argentina.gob.ar/normativa/nacional/norma-341988/texto', yearExpect: ['707 del 17 de junio de 2008', 'se creó el Plan Nacional de Lectura'], note: "The Presidency’s December 2019 announcement dates the launch of Plan Nacional de Lecturas. Coverage gives conflicting years for the prior suspension and Resolution 1418/2020 traces the older plan to Resolution 707/2008. The end of the original mandate remains unresolved." },
  { nid: 2258, name: 'Minimum School Year of 180 Days', nameLocal: 'Ciclo lectivo anual', instrument: { type: 'law', reference: 'Ley 25.864' }, yearStart: 2004, active: true, types: ['governance'], pops: ['primary', 'secondary'], summary: 'Sets a 180 class day minimum for preschool, basic and secondary education and requires education authorities to make up days when the school year falls short.', yearUrl: ILA('90000-94999/91819/norma.htm'), yearExpect: ['Promulgada: Enero 8 de 2004', 'Ley 25.864'], statusUrl: VIN(91819), statusExpect: ['Normas que modifican y/o complementan a Ley 25864'], note: 'Sanctioned December 2003, promulgated 8 January 2004. InfoLEG lists no norm that repeals or amends its text (modificada-por list read 2026-12-01), so the original text is the current text.' },
  { nid: 2259, name: 'National Teacher Incentive Fund', nameLocal: 'Fondo Nacional de Incentivo Docente', acronym: 'FONID', instrument: { type: 'law', reference: 'Ley 25.053' }, yearStart: 1998, yearEnd: 2023, active: false, types: ['financing', 'teacher-reform'], pops: ['teachers'], summary: 'Created a fund for monthly supplements for staff doing teaching work, initially financed by a tax on higher-value cars, larger motorcycles, boats and aircraft.', yearUrl: IL(54874), yearExpect: ['18-nov-1998', 'Ley 25053', '15-dic-1998'], statusUrl: FONID_TEXT, statusExpect: ['por el término de DOS (2) años a partir del 1º de enero de 2022'], note: 'Promulgated in part on 10 December 1998. The consolidated text shows the last extension, Decreto 88/2022, for two years from 1 January 2022; InfoLEG lists no later extension, so the fund lapsed at the end of 2023.' },
  { nid: 2262, name: 'School Transfer Law', nameLocal: 'Transferencias de escuelas', instrument: { type: 'law', reference: 'Ley 24.049' }, yearStart: 1992, active: true, types: ['governance'], pops: ['secondary', 'tertiary'], summary: 'Authorizes the transfer of federal education services and oversight of recognized private schools to provinces and Buenos Aires City, with exceptions for specified institutions.', yearUrl: ILA('0-4999/448/norma.htm'), yearExpect: ['Promulgada: Enero 2 de 1992', 'Ley N° 24.049'], statusUrl: VIN(448), statusExpect: ['Normas que modifican y/o complementan a Ley 24049'], note: 'Sanctioned December 1991, promulgated 2 January 1992. The transfer was carried out in 1992-1994. InfoLEG lists no norm that repeals or amends its text (modificada-por list read 2026-12-01), so the original text is the current text.' },
  { nid: 2263, name: 'National School Identity Program', nameLocal: 'Programa Cédula Escolar Nacional', acronym: 'CEN', instrument: { type: 'law', reference: 'Ley 27.489' }, yearStart: 2019, active: true, types: ['access', 'governance'], pops: ['primary', 'secondary'], summary: 'Creates a national student record to find school-age children out of school or at risk of dropping out and to track their enrollment.', yearUrl: ILA('315000-319999/318618/norma.htm'), yearExpect: ['ha quedado promulgada de hecho el día 4 de enero de 2019', 'REGISTRADA BAJO EL N° 27489'], statusUrl: VIN(318618), statusExpect: ['Normas que modifican y/o complementan a Ley 27489'], note: 'Sanctioned December 2018, promulgated without signature on 4 January 2019. InfoLEG lists no norm that repeals or amends its text (modificada-por list read 2026-12-01), so the original text is the current text.' },
  { nid: 2267, name: 'Adult Education Transfer Law', nameLocal: 'Transferencia a provincias de servicios de educación de adultos', instrument: { type: 'law', reference: 'Ley 22.367' }, yearStart: 1980, active: true, types: ['adult-ed', 'governance'], pops: ['all'], summary: 'Authorizes the transfer of national adult primary schools, supervision and special courses to provinces, with exceptions for schools attached to military units and other designated services.', yearUrl: ILA('300000-304999/304148/norma.htm'), yearExpect: ['Ley 22.367', 'BUENOS AIRES, 31 de diciembre de 1980', 'SANCIONA Y PROMULGA CON FUERZA DE LEY'], statusUrl: VIN(304148), statusExpect: ['Normas que modifican y/o complementan a Ley 22367'], note: 'A de facto law signed and promulgated on 31 December 1980, published January 1981. InfoLEG lists no norm that repeals or amends its text (modificada-por list read 2026-12-01), so the original text is the current text.' },
  { nid: 2268, name: 'Federal Education Pact', nameLocal: 'Pacto Federal Educativo', instrument: { type: 'law', reference: 'Ley 24.856' }, yearStart: 1997, yearEnd: 1999, active: false, types: ['financing', 'governance'], pops: ['all'], summary: 'Ratified the 1994 pact in which the nation committed funds to the provinces for school buildings, equipment and teacher training from 1995 to 1999.', yearUrl: IL(45629), yearExpect: ['06-ago-1997', 'Ley 24856', '09-sep-1997'], statusUrl: ILA('45000-49999/45629/norma.htm'), statusExpect: ['El presente Pacto tendra una duracion de cinco anos contados a partir de la firma del mismo y hasta el 31 de diciembre de 1999'], note: 'The ratified pact sets its own duration: five years from signature, until 31 December 1999. The law was never repealed, but the pact it ratified expired.' },
  { nid: 2272, name: 'Early Childhood First National Strategy', nameLocal: 'Estrategia Nacional Primera Infancia Primero', acronym: 'ENPIP', instrument: { type: 'plan', reference: 'Decreto 750/2019' }, yearStart: 2019, active: true, types: ['early-childhood'], pops: ['early-childhood'], summary: 'Coordinates national policies for children from before birth to age six to close social and territorial gaps in early development.', yearUrl: IL(330991), yearExpect: ['30-oct-2019', 'Decreto 750/2019'], note: "InfoLEG shows the 2019 strategy complementing Decreto 574/2016. Resolution 631/2025 and its 2026 adhesion announcements describe a new early childhood program without settling the older national strategy’s status." },
  { nid: 2276, name: 'Second Rural Education Improvement Project', nameLocal: 'Segundo Proyecto de Mejoramiento de la Educación Rural', acronym: 'PROMER II', instrument: { type: 'program', reference: 'World Bank loan P133195' }, yearStart: 2014, yearEnd: 2021, active: false, types: ['access', 'infrastructure'], pops: ['rural', 'primary', 'secondary'], summary: 'Financed measures to reduce rural primary grade repetition, increase rural secondary enrollment and completion, and strengthen project management and evaluation.', yearUrl: WB('P133195'), yearExpect: ['"boardapprovaldate":"2014-12-02'], statusUrl: WB('P133195'), statusExpect: ['"closingdate":"12/22/2021', '"status":"Closed"'], note: 'Year is the World Bank approval (December 2014); SITEAL gives 2015.' },
  { nid: 2277, name: 'Support Program for the Educational Equity Improvement Policy (PROMEDU IV)', nameLocal: 'Programa de Apoyo a la Política de Mejoramiento de la Equidad Educativa IV', acronym: 'PROMEDU IV', instrument: { type: 'program', reference: 'IDB loan 3455/OC-AR (AR-L1180)' }, yearStart: 2015, yearEnd: 2023, active: false, types: ['access', 'infrastructure'], pops: ['early-childhood', 'primary', 'secondary'], summary: 'Financed preschool and secondary school expansion and primary learning improvement through an Inter-American Development Bank loan.', yearUrl: "https://web.archive.org/web/20260212093615/https://www.iadb.org/en/project/AR-L1180", yearExpect: ["Project Number AR-L1180", "Approval Date May 7, 2015"], statusUrl: "https://www.iadb.org/document.cfm?id=EZIDB0000029-2012261837-21", statusExpect: ["AR-L1180 / 3455/OC-AR", "El 19 de mayo de 2023 el PROMEDU IV concluyó la ejecución de sus actividades"], note: "The archived IDB register records loan approval on 7 May 2015. The IDB completion report confirms that project activities ended on 19 May 2023." },
  { nid: 2279, name: 'Learn Connected Plan', nameLocal: 'Plan Aprender Conectados', instrument: { type: 'plan', reference: 'Decreto 386/2018' }, yearStart: 2018, yearEnd: 2022, active: false, types: ['digital-inclusion'], pops: ['all', 'teachers'], summary: 'Equipped public schools with technology and connectivity and trained teachers to teach digital skills, programming and robotics.', yearUrl: IL(309610), yearExpect: ['27-abr-2018', 'Decreto 386/2018'], statusUrl: IL(309610), statusExpect: ['ABROGADO POR EL ARTICULO 1° DEL DECRETO 11/2022'], note: 'Abrogated by Decreto 11/2022.' },
  { nid: 2283, name: 'Bicentennial Scholarships for Science and Technical Degrees', nameLocal: 'Programa Nacional Becas Bicentenario para Carreras Científicas y Técnicas', instrument: { type: 'program', reference: 'Decreto 99/2009' }, yearStart: 2009, yearEnd: 2018, active: false, types: ['higher-ed-access'], pops: ['tertiary', 'low-income'], summary: 'Gave scholarships to low-income students pursuing scientific and technical degrees in fields deemed strategic.', yearUrl: IL(150508), yearExpect: ['13-feb-2009', 'Decreto 99/2009'],
    statusUrl: "https://revistas.comillas.edu/miscelaneacomillas/es/article/download/19128/16894/44222", statusExpect: ["toria del PNBU, PNBB y PNBTICS se realizó durante el año 2017", "del 2018 todos los programas de becas nacionales se unificaron"], urls: ["https://www.argentina.gob.ar/sites/default/files/e_2023_cncps_evaluacion_del_programa_progresar.pdf"], note: "Dallaglio, Pratti and Gamarra date the last separate call to 2017 and the merger into Progresar to 2018. The federal evaluation documents continued payments to existing Bicentennial recipients during the transition." },
  { nid: 2300, name: 'Educational Television and Multimedia Programming', nameLocal: 'Programas de televisión educativa y multimediales', instrument: { type: 'decree', reference: 'Decreto 533/2005' }, yearStart: 2005, active: true, types: ['digital-inclusion', 'curriculum'], pops: ['all', 'teachers'], summary: 'Tasks the Education Ministry, through Educ.ar, with producing and broadcasting educational television; Decreto 1222/2016 moved the Encuentro and Pakapaka channels to a separate state company.', yearUrl: IL(106542), yearExpect: ['24-may-2005', 'Decreto 533/2005'], note: "The consolidated Decreto 1222/2016 shows the channel transfers, and the CONICET study traces Encuentro to Educ.ar and then to the federal media system. The transfer does not settle the broader education ministry production mandate under Decreto 533/2005." },
  { nid: 2868, name: 'We Keep Educating Program', nameLocal: 'Programa "Seguimos Educando"', instrument: { type: 'program', reference: 'Resolución ME 106/2020' }, yearStart: 2020, active: false, types: ['digital-inclusion', 'curriculum'], pops: ['primary', 'secondary'], summary: 'Provides printed booklets, television and radio programming and an online platform so students can keep learning while schools are closed by COVID-19.', yearUrl: IL(335490), yearExpect: ['15-mar-2020', 'Resolución 106/2020'], note: "The FLACSO broadcast history dates the last television edition to September 2021. The federal congressional testimony identifies the online, radio and print elements as well. The last television broadcast does not date the end of the full program." },
  { nid: 3020, name: 'Accompany: Bridges of Equality', nameLocal: 'Programa ACOMPAÑAR: Puentes de Igualdad', instrument: { type: 'program', reference: 'Resolución CFE 369/2020' }, yearStart: 2020, active: false, types: ['access', 'tutoring'], pops: ['primary', 'secondary'], summary: 'Helps students whose schooling was interrupted by the pandemic return to school and complete secondary education.', yearUrl: SF('arg_res_369_2020.pdf'), yearExpect: ['Martes 1 de Septiembre de 2020', 'ACOMPAÑAR'], note: "The ministry’s Acompañar implementation report and federal Resolution 404/2021 establish successive efforts in pandemic re-enrollment. The Volvé a la Escuela measure does not state when Acompañar itself ended or whether its work was transferred." },
  { nid: 3142, name: 'National Teacher Statute', nameLocal: 'Estatuto del Personal Docente', instrument: { type: 'law', reference: 'Ley 14.473' }, yearStart: 1958, active: true, types: ['teacher-reform'], pops: ['teachers'], summary: 'Sets duties, rights, career, pay and job protections for teachers and other education staff serving in agencies under the national education ministry.', yearUrl: IL(126783), yearExpect: ['12-sep-1958', 'Ley 14473', '27-sep-1958'], statusUrl: ESTATUTO_TEXT, statusExpect: ['Modificase el Decreto-Ley numero 16.767/56 aprobatorio del Estatuto del Docente', 'Articulo 40 sustituido por art. 1º de la Ley Nº 16.442'], note: 'Sanction and publication dates are in the same year, so promulgation (between them) is too. Status from the consolidated text. After the school transfers it applies only where provinces have no statute of their own.' },
  { nid: 3144, name: 'Specific Learning Difficulties Law', nameLocal: 'Abordaje integral e interdisciplinario de sujetos con dificultades específicas del aprendizaje', acronym: 'DEA', instrument: { type: 'law', reference: 'Ley 27.306' }, yearStart: 2016, active: true, types: ['inclusive-ed'], pops: ['primary', 'secondary'], summary: 'Declares the integral approach to dyslexia and other specific learning difficulties of national interest and tasks the enforcement authority with early detection, teacher training and curricular adaptation.', yearUrl: IL(267234), yearExpect: ['Ley 27306', '19-oct-2016', '04-nov-2016'], statusUrl: VIN(267234), statusExpect: ['Normas que modifican y/o complementan a Ley 27306'], note: 'Sanction and publication dates are in the same year, so promulgation (between them) is too. InfoLEG lists no norm that repeals or amends its text (modificada-por list read 2026-12-01), so the original text is the current text.' },
  { nid: 3149, name: 'Federal Secondary School 2030', nameLocal: 'Secundaria Federal 2030', instrument: { type: 'program', reference: 'Resolución CFE 330/17' }, yearStart: 2017, active: false, types: ['curriculum', 'governance'], pops: ['secondary'], summary: 'Commits the provinces to transform secondary schools through new learning frameworks, teaching organization and student assessment by 2030.', yearUrl: 'https://bnm.educacion.gob.ar/digital/documentos/EL008186.pdf', yearExpect: ['Secundaria Federal 2030', '330/17', '2017-2019'], note: "Mendoza still posts the original Secundaria 2030 materials and Resolution CFE 330/17. The materials document the original framework and implementation period. They do not establish delivery under the national framework in 2026 or give a closure year." },
  { nid: 3152, name: 'Youth Activity Centers', nameLocal: 'Programa Nacional de Extensión Educativa: Centros de Actividades Juveniles', acronym: 'CAJ', instrument: { type: 'program' }, yearStart: 2008, yearEnd: 2019, active: false, types: ['extended-day'], pops: ['secondary'], summary: 'Funded and organized after-school activities in secondary schools in art, sport, science and community work to keep young people in school.',
    yearUrl: "https://cerac.unlpam.edu.ar/index.php/praxis/es/article/download/3578/pdf_1", yearExpect: ["Actividades Juveniles (PNEE-CAJ), implementado entre 2008 y 2016"], note: "Marioni distinguishes the 2008 national extension program from the earlier CAJ pilots. The national teams shut in 2016, annual transfers continued, and the national government announced the funding cutoff in 2019.", statusUrl: "https://cerac.unlpam.edu.ar/index.php/praxis/es/article/download/3578/pdf_1", statusExpect: ["Iniciado 2019, el Gobierno Nacional informó a las provincias la interrupción del financiamiento"] },
  { nid: 3861, name: 'Federal Observatory of Comprehensive Sexuality Education', nameLocal: 'Observatorio Federal de la Educación Sexual Integral', instrument: { type: 'decree', reference: 'Resolución ME 1789/2021' }, yearStart: 2021, yearEnd: 2023, active: false, types: ['assessment', 'curriculum'], pops: ['primary', 'secondary'], summary: 'Created an observatory to monitor how schools implemented the sexuality education law and what students learned.', yearUrl: IL(350746), yearExpect: ['28-may-2021', 'Resolución 1789/2021'], statusUrl: "https://www.amnesty.org/es/wp-content/uploads/sites/4/2026/01/IOR4006412026SPANISH.pdf", statusExpect: ["desde diciembre de 2023 se desmanteló el Observatorio Federal de la ESI (OFESI)", "Amnistía Internacional Argentina era parte del Observatorio Federal de la ESI"], note: "Amnesty International Argentina, a member of the observatory, reports that it was dismantled beginning in December 2023. The 2023 end date describes operational closure. No formal repeal of the resolution was located." },
  { nid: 4186, name: 'National Education Evaluation Plan 2020-2021', nameLocal: 'Plan Nacional de Evaluación Educativa 2020-2021', instrument: { type: 'plan', reference: 'Resolución CFE 396/2021' }, yearStart: 2021, yearEnd: 2022, active: false, types: ['assessment'], pops: ['primary', 'secondary'], summary: 'Planned pandemic-era primary and secondary evaluations of learning, teaching, school organization and student progression, including Aprender tests and surveys.', yearUrl: SF('argentina_resolucion_ndeg_396_del_2021.pdf'), yearExpect: ['Viernes 9 de Julio de 2021', 'PLAN NACIONAL DE EVALUACIÓN EDUCATIVA 2020-2021'], statusUrl: R435, statusExpect: ['Resolución CFE N° 396/21 aprueba el Plan Nacional de Evaluación Educativa 2021-2022', 'PLAN NACIONAL DE EVALUACIÓN EDUCATIVA 2023-2024'], note: 'Resolución CFE 396/21 approves the plan under its 2020-2021 title, but its annex runs it through 2022 (Aprender 2022, PISA 2022). Resolución CFE 435/22 calls it the 2021-2022 plan and approves the 2023-2024 plan that follows it.' },
  { nid: 4187, name: 'National Job Training Program for Secondary Students', nameLocal: 'Programa Capacitación Laboral de Alcance Nacional', acronym: 'CLAN', instrument: { type: 'program', reference: 'Resolución CFE 216/14, continued under Resolución CFE 395/21' }, yearStart: 2014, active: true, types: ['tvet'], pops: ['secondary'], summary: 'Offers upper secondary students complementary vocational courses that lead to nationally recognized certificates.', yearUrl: CFE('res14/216-14'), yearExpect: ['15 de abril de 2014', 'Capacitación Laboral de Alcance Nacional'],
    statusUrl: "https://www.inet.edu.ar/wp-content/uploads/2025/02/2-Recomendaciones-y-Criterios-PMJ-2025.pdf", statusExpect: ["Capacitaciones Laborales de Alcance Nacional", "Resolución CFE Nº 395/21", "Disposición INET Nº 2/2025"], note: "INET’s 2025 Planes de Mejora criteria authorize funding for CLAN courses and require them to follow the 2021 continuation resolution." },
  { nid: 4252, name: 'Strategic Education Guidelines 2022-2027', nameLocal: 'Lineamientos Estratégicos para la República Argentina 2022-2027 por una Educación Justa, Democrática y de Calidad', instrument: { type: 'plan', reference: 'Resolución CFE 423/22' }, yearStart: 2022, active: true, types: ['governance'], pops: ['all'], summary: 'Sets the national and provincial education priorities for 2022-2027 on inclusion, learning, teachers and school conditions.', yearUrl: R423, yearExpect: ['Martes 19 de Abril de 2022', 'Lineamientos Estratégicos'], note: "Neuquén’s 2026 agreement and Misiones’s 2025 calendar cite Resolution CFE 423/22 as a framework. They document particular actions without showing operation of the national bilateral targets or the parent strategy as a whole." },
  { nid: 4307, name: 'National Student Councils Law', nameLocal: 'Centros de Estudiantes', instrument: { type: 'law', reference: 'Ley 26.877' }, yearStart: 2013, active: true, types: ['governance'], pops: ['secondary', 'tertiary'], summary: 'Requires education authorities and secondary, higher, adult and vocational institutions to recognize student councils and support their participation and operation.', yearUrl: IL(218150), yearExpect: ['Ley 26877', '03-jul-2013', '06-ago-2013'], statusUrl: VIN(218150), statusExpect: ['Normas que modifican y/o complementan a Ley 26877'], note: 'Sanction and publication dates are in the same year, so promulgation (between them) is too. InfoLEG lists no norm that repeals or amends its text (modificada-por list read 2026-12-01), so the original text is the current text.' },
  { nid: 4309, name: 'Comprehensive Environmental Education Law', nameLocal: 'Ley para la Implementación de la Educación Ambiental Integral', instrument: { type: 'law', reference: 'Ley 27.621' }, yearStart: 2021, active: true, types: ['curriculum'], pops: ['all'], summary: 'Establishes the right to environmental education in every school and community as national policy and requires a national strategy and provincial strategies to teach it.', yearUrl: IL(350594), yearExpect: ['Ley 27621', '13-may-2021', '03-jun-2021'], statusUrl: VIN(350594), statusExpect: ['Normas que modifican y/o complementan a Ley 27621'], note: 'Sanction and publication dates are in the same year, so promulgation (between them) is too. InfoLEG lists no norm that repeals or amends its text (modificada-por list read 2026-12-01), so the original text is the current text.' },
  { nid: 4310, name: 'Strategy to Strengthen Educational Trajectories Affected by COVID-19', nameLocal: 'Estrategia integral para fortalecer las trayectorias educativas afectadas por pandemia por COVID-19', instrument: { type: 'law', reference: 'Ley 27.652' }, yearStart: 2021, active: true, types: ['access', 'tutoring'], pops: ['all'], summary: 'Sets a national strategy to guarantee schooling when emergencies disrupt classes, with re-enrollment, extra teaching time and support for students.', yearUrl: IL(356674), yearExpect: ['Ley 27652', '28-oct-2021', '15-nov-2021'], statusUrl: VIN(356674), statusExpect: ['Normas que modifican y/o complementan a Ley 27652'], note: 'Sanction and publication dates are in the same year, so promulgation (between them) is too. InfoLEG lists no norm that repeals or amends its text (modificada-por list read 2026-12-01), so the original text is the current text.' },
  { nid: 4312, name: 'National Education Evaluation Plan 2023-2024', nameLocal: 'Plan Nacional de Evaluación Educativa 2023-2024', instrument: { type: 'plan', reference: 'Resolución CFE 435/22' }, yearStart: 2022, yearEnd: 2024, active: false, types: ['assessment'], pops: ['primary', 'secondary'], summary: 'Schedules the national Aprender tests and other evaluations of students, teachers and schools for 2023 and 2024.', yearUrl: R435, yearExpect: ['Miércoles 5 de Octubre de 2022', 'RESOLUCIÓN CFE 435/22 PLAN NACIONAL DE EVALUACIÓN EDUCATIVA'], statusUrl: R515, statusExpect: ['Resolución CFE N° 435/22 aprueba el Plan Nacional de Evaluación Educativa 2023-2024', 'Resolución CFE N° 500/25 aprobó el PLAN NACIONAL DE EVALUACIÓN EDUCATIVA 2025'], note: 'Resolución CFE 435/22 (October 2022) approves the 2023-2024 plan; Resolución CFE 472/24 amended it and Resolución CFE 500/25 approved the 2025 plan that followed, as Resolución CFE 515/26 records.' },
  { nid: 4389, name: 'National Children\'s and Youth Orchestras and Choirs Program', urls: ['https://www.argentina.gob.ar/sites/default/files/ministerio-de-capitalhumano-tomoii-2024.pdf'], nameLocal: 'Programa Nacional de Orquestas y Coros Infantiles y Juveniles', instrument: { type: 'program', reference: 'Resolución ME 1013/2022' }, yearStart: 2022, active: true, types: ['extended-day'], pops: ['primary', 'secondary', 'low-income'], summary: 'Funds orchestras, choirs and bands in schools where children and young people learn music together; since 2024 it has kept existing groups running without adding new ones.', yearUrl: SF('resolucion_de_creacion_programa_nacional_orquestas_y_coros.pdf'), yearExpect: ['Martes 19 de Abril de 2022', 'Orquestas y Coros'], statusUrl: 'https://www.salta.gob.ar/prensa/noticias/cerca-de-120-ninios-adquirieron-formacion-artistica-en-el-hogar-escuela-105490', statusExpect: ['17/12/2025', 'El Programa Nacional de Orquestas y Coros Infantiles y Juveniles', 'muestra de cierre anual'], note: 'Salta reports the education program\'s 2025 end-of-year performance at the Hogar Escuela. Cerrillos reported a new education-program agreement and classes starting in September 2026.' },
  { nid: 4390, name: 'Come Back to School Program', nameLocal: 'Programa "Volvé a la Escuela"', instrument: { type: 'program', reference: 'Resolución ME 3027/2021' }, yearStart: 2021, active: false, types: ['access'], pops: ['primary', 'secondary'], summary: 'Funded provinces to find and bring back students whose contact with school was interrupted during the COVID-19 pandemic and to strengthen their learning.', yearUrl: 'https://desafiospublicos.argentina.gob.ar/sites/default/files/2022/05/res_me_3027-21_creacion_programa_volve_a_la_escuela.pdf', yearExpect: ['Martes 5 de Octubre de 2021', 'Volvé a la Escuela'], yearEnd: 2023, statusUrl: 'https://www.argentina.gob.ar/sites/default/files/2023/08/resolucion_rs-2023-25058818-apn-me.pdf', statusExpect: ['VOLVÉ A LA ESCUELA', 'los recursos remanentes del citado Programa', 'PROGRAMA NACIONAL APRENDER MÁS'], note: 'Resolution 467/2023 creates Aprender Más to continue the prior program\'s student reconnection work after Volvé a la Escuela met its goals and used its remaining funds for the January-March 2023 transition. The ministry\'s program history describes the same succession.' },
  { nid: 4580, name: 'Manuel Belgrano Strategic Scholarships', nameLocal: 'Programa Nacional de Becas Estratégicas Manuel Belgrano', instrument: { type: 'program', reference: 'Resolución SPU 61/2021' }, yearStart: 2021, active: true, types: ['higher-ed-access'], pops: ['tertiary', 'low-income'], summary: 'Awards scholarships for designated strategic degrees at public universities to eligible Argentine students aged 17 to 30 whose household income is at most six monthly minimum wages.', yearUrl: IL(351690), yearExpect: ['28-may-2021', 'Resolución 61/2021'], statusUrl: VIN(351690), statusExpect: ['PROGRAMA NACIONAL DE BECAS ESTRATEGICAS MANUEL BELGRANO - PUESTA EN MARCHA CONVOCATORIA 2026'], note: 'InfoLEG lists the 2026 call (Resolución SE 159/2026) and a new general regulation (Resolución SE 114/2026).' },
  { nid: 4788, name: 'Books to Learn', nameLocal: 'Programa Libros para Aprender', instrument: { type: 'program', reference: 'Resolución ME 3345/2021' }, yearStart: 2021, active: true, types: ['curriculum'], pops: ['primary', 'secondary'], summary: 'Provides students in state-run, cooperative, community and eligible subsidized private schools with their own textbooks and reading books to use in class and at home.', urls: [MEM], urlsExpect: ['Programa Libros para Aprender'], yearUrl: BO('345593/20260806'), yearExpect: ['N° 3345 de fecha 12 de noviembre de 2021 se creó el Programa LIBROS PARA APRENDER'], statusUrl: BO('345593/20260806'), statusExpect: ['LIBROS PARA APRENDER'], note: 'Year from a 2026 Secretaría de Educación resolution that cites the creating resolution and approves new book selection rules under the program.' },
  { nid: 4889, name: 'National Literacy Plan', nameLocal: 'Plan Nacional de Alfabetización', instrument: { type: 'program', reference: 'Decreto 579/2024' }, yearStart: 2024, active: true, types: ['curriculum', 'teacher-reform'], pops: ['early-childhood', 'primary'], summary: 'Makes literacy across school years a national priority, with an emphasis on early grades and support for all education jurisdictions through training, resources and assessment.', yearUrl: IL(401148), yearExpect: ['03-jul-2024', 'Decreto 579/2024'], statusUrl: MEM, statusExpect: ['Plan "Nacional de Alfabetización"', 'Se consolidó como la política central del año'] },
  { nid: 4891, name: 'Education Vouchers', nameLocal: 'Programa de Asistencia "Vouchers Educativos"', instrument: { type: 'program', reference: 'Resolución MCH 61/2024' }, yearStart: 2024, active: true, types: ['vouchers'], pops: ['primary', 'secondary', 'low-income'], summary: 'Pays temporary monthly fee assistance to families earning up to seven minimum wages with students aged 18 or younger in private schools receiving at least 75% state funding.', yearUrl: IL(397509), yearExpect: ['20-mar-2024', 'Resolución 61/2024'], statusUrl: BO('340442/20260408'), statusExpect: ['Convocatoria del año 2026', 'Convocar a la inscripción correspondiente para el año 2026 del PROGRAMA DE ASISTENCIA "VOUCHERS EDUCATIVOS"'], note: 'Resolución SE 205/2026 opens the 2026 call. Resolución SE 1327/2025 only suspended article 14 of the regulation during 2025.' },
  { nid: 4894, name: 'National Science and Technology Fairs Program', nameLocal: 'Programa Nacional de Ferias de Ciencias y Tecnología', instrument: { type: 'program' }, yearStart: 2009, active: true, types: ['curriculum'], pops: ['all'], summary: 'Organizes school, provincial and national science and technology fairs where students present research projects.', yearUrl: SF('rasgos_y_bases.pdf'), yearExpect: ['creado a fines de 2009', 'Ferias de Ciencias'], statusUrl: FERIAS, statusExpect: ['Programa Nacional de Ferias de Ciencias y Tecnología', 'Feria Nacional 2026'], note: 'Year from the program\'s own document: the national program was created at the end of 2009, when the fairs moved into the Education Ministry.' },
  { nid: 4903, name: 'National Service-Learning Program', nameLocal: 'Programa Nacional Educación Solidaria', instrument: { type: 'program' }, yearStart: 2003, active: true, types: ['curriculum'], pops: ['all'], summary: 'Promotes service-learning projects in which students apply class content to solve community problems, and runs a presidential award for them.', yearUrl: AP('programa-nacional-educacion-solidaria'), yearExpect: ['El programa fue creado en el año 2003', 'Programa Nacional Educación Solidaria'], statusUrl: AP('programa-nacional-educacion-solidaria'), statusExpect: ['Programa Nacional Educación Solidaria', 'Ministerio de Capital Humano'] },
  { nid: 4904, name: 'National School Media Program', nameLocal: 'Programa Nacional de Medios Escolares', instrument: { type: 'program', reference: 'Resolución ME 1062/2022' }, yearStart: 2022, active: true, types: ['curriculum'], pops: ['secondary'], summary: 'Supports school radios, newspapers and digital media as teaching tools and trains young people in journalistic and cultural production.', yearUrl: 'https://www.argentina.gob.ar/sites/default/files/2023/03/resolucion_1062_ano_2022_ministerio_de_educacion.pdf', yearExpect: ['Miércoles 27 de Abril de 2022', 'Medios Escolares'], statusUrl: AP('programa-nacional-de-medios-escolares'), statusExpect: ['Programa Nacional de Medios Escolares', 'Ministerio de Capital Humano'], note: 'Resolución 1062/22 formally re-established an older program; the year is that of the current instrument.' },
  { nid: 4905, name: 'Tax Credit for Technical Education', nameLocal: 'Crédito fiscal', instrument: { type: 'law', reference: 'Ley 22.317' }, yearStart: 1980, active: true, types: ['tvet', 'financing'], pops: ['secondary', 'tertiary'], summary: 'Offers eligible employers a capped tax credit for approved equipment and training projects at technical schools and training centers.', yearUrl: IL(19879), yearExpect: ['31-oct-1980', 'Ley 22317'], statusUrl: L27798, statusExpect: ['Fíjase para el Ejercicio 2026 el cupo anual al que se refiere el artículo 3° de la ley 22.317'], note: 'A de facto law signed and promulgated on 31 October 1980. The 2026 budget law (Ley 27.798, art. 35) sets the year\'s tax credit quota, most of it for INET.' },
  { nid: 4907, name: 'National Initial Teacher Training Program for Technical Education', nameLocal: 'Programa Nacional de Formación Docente Inicial para la Educación Técnico Profesional', instrument: { type: 'program', reference: 'Resolución CFE 64/08, as revised by Resolución CFE 430/22' }, yearStart: 2008, active: true, types: ['teacher-reform', 'tvet'], pops: ['teachers'], summary: 'Gives professionals who teach in technical schools a teaching qualification through a pedagogy program run by INET with the provinces.', yearUrl: CFE('res08/64-08'), yearExpect: ['28 de octubre de 2008', 'Programa Nacional de Formación Docente Inicial para la Educación Técnico Profesional'], statusUrl: "https://documentosboletinoficial.buenosaires.gob.ar/publico/ck_PE-RES-MEDGC-MEDGC-1142-25-7200.pdf", statusExpect: ["09/09/2025", "Que la Resolución 430/22 del Consejo Federal de Educación aprobó la modificación", "Aprobar el Plan de Estudios de la carrera de Formación Docente"], urls: ["https://bnm.educacion.gob.ar/digital/normas/RCFE_430-22.pdf"], note: "CFE 64/08 approved the named program for its first cohort in 2009. CFE 296/16 revised it, and CFE 430/22 approved its continuation with an updated study plan. Buenos Aires City’s 2025 gazette applies the current federal program when approving a teacher training course." },
  { nid: 5073, name: 'School Meals Support', nameLocal: 'Prestaciones a Comedores Escolares', instrument: { type: 'program', reference: 'Resolución SE 196/2024' }, yearStart: 2024, active: true, types: ['school-feeding'], pops: ['primary', 'secondary', 'low-income'], summary: 'Transfers funds to provinces to improve meals served in public schools, giving priority to children aged 4 to 14 at socio-educational risk.', urls: [MEM], urlsExpect: ['Comedores Escolares'], yearUrl: SF('resolucion_196_implementacion_linea_comedores_escolares.pdf'), yearExpect: ['Jueves 16 de Mayo de 2024', 'Comedores Escolares'], statusUrl: AP('prestaciones-comedores-escolares'), statusExpect: ['Prestaciones a Comedores Escolares', 'priorizando a niños y adolescentes de 4 a 14 años en riesgo socioeducativo'], note: 'Year is that of the Secretaría de Educación resolution that set up this line; earlier national school meal funding ran under social development programs.' },
  { nid: 5074, name: 'Learn More National Program', nameLocal: 'Programa Nacional Aprender Más', instrument: { type: 'program', reference: 'Resolución ME 467/2023' }, yearStart: 2023, active: true, types: ['tutoring', 'extended-day'], pops: ['primary', 'secondary'], summary: 'Funds provinces to give extra pedagogical support and cultural activities to primary and secondary students who need them and to bring back students whose schooling was interrupted.', yearUrl: SF('programa_nacional_aprender_mas.pdf'), yearExpect: ['Martes 7 de Marzo de 2023', 'Aprender Más'], statusUrl: 'https://www.argentina.gob.ar/sites/default/files/ministerio-de-capitalhumano-tomoii-2025.pdf', statusExpect: ['Durante 2025 se alcanzó una ejecución global', 'Aprender Más (ex - Volve a la Escuela)', 'Programa Nacional Aprender Más'], note: 'The 2025 national accounts record transfers to Aprender Más under the socio-educational policy budget program, cite Resolución Ministerial 467/2023 and report students reconnected to school in 2025.' },
  { nid: 5075, name: 'Youth Debate', nameLocal: 'Debate Joven (La Escuela Debate)', instrument: { type: 'program' }, yearStart: 2025, active: true, types: ['curriculum'], pops: ['secondary'], summary: 'Organizes debate activities in secondary schools to build critical thinking, language skills and civic participation.', statusUrl: 'https://www.argentina.gob.ar/educacion/laescueladebate', statusExpect: ['impulsar debates juveniles en la escuela secundaria'],
    yearUrl: "https://siteal.iiep.unesco.org/sites/default/files/sit_accion_files/lineamientos_generales_debate_joven.pdf", yearExpect: ["2025, Ministerio de Capital Humano", "Debate Joven es una línea de acción"], note: "The Secretariat’s 2025 initial national program guide and the 2025 Chief of Cabinet report to Congress establish first-year operation. The ministry’s program page describes the current offer." },
  { nid: 5077, name: 'Argentine Program for Innovation in Education with Artificial Intelligence', nameLocal: 'Paideia. Programa Argentino de Innovación de la Educación con Inteligencia Artificial', acronym: 'PAIDEIA', instrument: { type: 'program' }, yearStart: 2025, active: true, types: ['digital-inclusion', 'curriculum'], pops: ['all', 'teachers'], summary: 'Guides schools on teaching computational thinking and using artificial intelligence tools, trains teachers and reviews AI tools for school use.', statusUrl: MEM, statusExpect: ['Programa Argentino de Innovación de la Educación con Inteligencia Artificial'], yearUrl: 'https://www.argentina.gob.ar/node/464881', yearExpect: ['12 de mayo de 2025', 'lanza el Programa Argentino de Innovación de la Educación con Inteligencia Artificial'], note: 'The Education Secretariat announced the national launch of PaideIA in May 2025 and described the first implementation work. The 2025 government report records the program.' },
  { nid: 5078, name: 'Toward a Universal Full or Extended School Day (Hora Más)', nameLocal: 'Programa Hacia la Universalización de la Jornada Completa o Extendida', instrument: { type: 'program', reference: 'Resolución ME 1765/2022' }, yearStart: 2022, active: true, types: ['extended-day'], pops: ['primary'], summary: 'Funds provinces to add at least one hour a day in public primary schools, mainly for language and math, toward a universal extended day.', yearUrl: SF('2-_rm-2022-1765-apn-me_-_programa_hacia_la_universalizacion_de_la_jornada_completa_o_extendida.pdf'), yearExpect: ['Jueves 23 de Junio de 2022', 'Jornada Completa'], statusUrl: MEM, statusExpect: ['Hacia la universalización de la jornada completa', 'Programa Hora Más'], note: 'Resolución CFE 531/26 continues the program into a new stage.' },
  { nid: 5279, name: 'Multi-Year Education Evaluation Plan 2026-2030', nameLocal: 'Plan Plurianual de Evaluación Educativa 2026-2030', instrument: { type: 'plan', reference: 'Resolución CFE 515/26' }, yearStart: 2026, active: true, types: ['assessment'], pops: ['all'], summary: 'Schedules national evaluations for 2026-2030 of learning, teacher practice, schools, education programs and learning contexts.', yearUrl: R515, yearExpect: ['Lunes 30 de Marzo de 2026', 'Plan Plurianual de Evaluación Educativa 2026-2030'], statusUrl: R515, statusExpect: ['Plan Plurianual de Evaluación Nacional 2026'], note: 'Active by its own 2026-2030 term, approved March 2026.' },
  { nid: 5281, name: 'National Mathematics Plan (Federal Commitment to Mathematics)', nameLocal: 'Compromiso Federal por la Matemática - Plan Nacional de Matemática', instrument: { type: 'plan', reference: 'Resolución CFE 513/26' }, yearStart: 2026, active: true, types: ['curriculum', 'teacher-reform'], pops: ['primary', 'secondary'], summary: 'Approves national and jurisdictional plans to improve math teaching and learning, with a focus on the second primary cycle and the basic secondary cycle.', yearUrl: SF('Res.%20CFE%20513.%202026.%20Compromiso%20federal%20matem%C3%A1tica.pdf'), yearExpect: ['Lunes 30 de Marzo de 2026', 'Compromiso Federal por la Matemática', 'RESOLUCIÓN CFE 513/26'], statusUrl: SF('Res.%20CFE%20513.%202026.%20Compromiso%20federal%20matem%C3%A1tica.pdf'), statusExpect: ['RESOLUCIÓN CFE 513/26'], note: 'Resolución CFE 513/26 approves the plan and the 24 provincial plans. The 2025 discussion document was Resolución CFE 510/25.' },
  { nid: 5282, name: 'National Program to Strengthen English Teaching', nameLocal: 'Programa Nacional de Fortalecimiento de la Enseñanza del Inglés', instrument: { type: 'program' }, yearStart: 2025, active: true, types: ['curriculum', 'teacher-reform'], pops: ['primary', 'secondary'], summary: 'Sets a gradual national plan for English teaching through curriculum work, teaching materials, teacher training and monitoring.', statusUrl: PROG, statusExpect: ['Programa Nacional de Fortalecimiento de la Enseñanza del Inglés'],
    yearUrl: "https://siteal.iiep.unesco.org/sites/default/files/sit_accion_files/programa_nacional_del_fortalecimiento_de_la_ensenanza_del_ingles.pdf", yearExpect: ["Durante septiembre de 2025", "Programa Nacional de Fortalecimiento de la Enseñanza del Inglés"], urls: ["https://cge.entrerios.gov.ar/2026/06/entre-rios-participo-del-primer-encuentro-federal-de-ingles/"], note: "No founding resolution was located. The 2026 program document records that the program was already running in September 2025, when the Subsecretaría asked the provinces to name program referents, and held its first regional working tables in October 2025, so yearStart is 2025 (second read, round 9; the author had used the document's 2026 imprint). Entre Ríos records the first federal meeting in June 2026." },
  { nid: 5283, name: 'National Socio-Emotional Skills Program', nameLocal: 'Programa Nacional de Habilidades Socioemocionales', acronym: 'HASE', instrument: { type: 'program' }, yearStart: 2025, active: true, types: ['curriculum'], pops: ['all'], summary: 'Supports teaching of socio-emotional skills in schools to improve student well-being, peaceful coexistence and readiness to learn.', statusUrl: PROG, statusExpect: ['Programa Nacional de Habilidades Socioemocionales'], yearUrl: 'https://www.argentina.gob.ar/noticias/el-consejo-federal-de-educacion-avanzo-en-nuevos-marcos-de-referencia-para-la-educacion', yearExpect: ['14 de agosto de 2025', 'Programa Nacional de Habilidades Socioemocionales'], note: 'The Education Secretariat presented the program to the Federal Council in August 2025. Its program page describes the rollout and it reported a training session for school leaders in May 2026.' },
  { nid: 5284, name: 'National Financial Education Program', nameLocal: 'Programa Nacional de Alfabetización Financiera', instrument: { type: 'program' }, yearStart: 2025, active: true, types: ['curriculum'], pops: ['primary', 'secondary'], summary: 'Brings financial education into primary and secondary schools through teaching materials, teacher courses and partnerships with banks.', statusUrl: PROG, statusExpect: ['Programa Nacional de Educación Financiera'], yearUrl: 'https://www.argentina.gob.ar/noticias/el-consejo-federal-de-educacion-avanzo-en-nuevos-marcos-de-referencia-para-la-educacion', yearExpect: ['14 de agosto de 2025', 'presentó el Programa Nacional de Alfabetización Financiera'], note: 'The Education Secretariat presented the program to the Federal Council in August 2025 under the name Alfabetización Financiera. The current programs page uses Educación Financiera, and a 2026 CNV release describes how the same program continues to train teachers.' },
];

// ---------- national policies SITEAL lacks ----------
const G = [
  // Round 14: national policies from 1970 to 1989.
  {
    name: "National University of Río Cuarto",
    nameLocal: "Ley 19.020",
    instrument: {"type":"law","reference":"Ley 19.020"},
    yearStart: 1971,
    active: true,
    types: ["governance"],
    pops: ["tertiary"],
    summary: "Establishes the National University of Río Cuarto and provides for interim authorities until the university councils are constituted.",
    yearUrl: "https://www.argentina.gob.ar/normativa/nacional/ley-19020-195141/texto",
    yearExpect: ["Ley 19020","1971","Créase"],
    statusUrl: "https://www.argentina.gob.ar/sites/default/files/2024_m12_-_instituciones_universitarias_1.pdf",
    statusExpect: ["1971 LEY 19020 UNIVERSIDAD NACIONAL de Río Cuarto"],
  },
  {
    name: "National University of Comahue",
    nameLocal: "Ley 19.117",
    instrument: {"type":"law","reference":"Ley 19.117"},
    yearStart: 1971,
    active: true,
    types: ["governance"],
    pops: ["tertiary"],
    summary: "Establishes the National University of Comahue with headquarters in Neuquén and academic units in Neuquén and Río Negro.",
    yearUrl: "https://www.argentina.gob.ar/normativa/nacional/ley-19117-195151/texto",
    yearExpect: ["Ley 19117","1971","Créase"],
    statusUrl: "https://www.argentina.gob.ar/sites/default/files/2024_m12_-_instituciones_universitarias_1.pdf",
    statusExpect: ["1971 LEY 19117 UNIVERSIDAD NACIONAL del Comahue"],
  },
  {
    name: "National University of Salta",
    nameLocal: "Ley 19.633",
    instrument: {"type":"law","reference":"Ley 19.633"},
    yearStart: 1972,
    active: true,
    types: ["governance"],
    pops: ["tertiary"],
    summary: "Establishes the National University of Salta.",
    yearUrl: "https://www.argentina.gob.ar/sites/default/files/2024_m12_-_instituciones_universitarias_1.pdf",
    yearExpect: ["1972 LEY 19633 UNIVERSIDAD NACIONAL de Salta"],
    statusUrl: "https://www.argentina.gob.ar/sites/default/files/2024_m12_-_instituciones_universitarias_1.pdf",
    statusExpect: ["1972 LEY 19633 UNIVERSIDAD NACIONAL de Salta"],
  },
  {
    name: "National University of Luján founding law",
    nameLocal: "Ley 20.031",
    instrument: {"type":"law","reference":"Ley 20.031"},
    yearStart: 1972,
    active: true,
    types: ["governance"],
    pops: ["tertiary"],
    summary: "Creates the National University of Luján; Law 22.167 repealed this law and closed the university in 1980, and Law 23.044 reopened it in 1984.",
    yearUrl: "https://www.argentina.gob.ar/sites/default/files/2024_m12_-_instituciones_universitarias_1.pdf",
    yearExpect: ["1972 LEY 20031 UNIVERSIDAD NACIONAL DE LUJÁN"],
    statusUrl: "https://www.argentina.gob.ar/sites/default/files/2024_m12_-_instituciones_universitarias_1.pdf",
    statusExpect: ["1984 LEY 23044 - Reapertura"],
    note: "Law 22.167 repealed the founding law in 1980. Law 23.044 (1984) repealed Law 22.167 and reopened the university \"creada por Ley Nº 20.031\"; InfoLEG lists Law 23.044 as modifying or complementing Law 20.031. The text of Law 23.044 is not online, so the claim that it expressly restored Law 20.031 is not made. Active rests on the current national university register, which names the founding and reopening laws.",
    urls: ["https://www.argentina.gob.ar/normativa/nacional/ley-23044-28162"],
  },
  {
    name: "National University of Patagonia founding law",
    nameLocal: "Ley 20.296",
    instrument: {"type":"law","reference":"Ley 20.296"},
    yearStart: 1973,
    yearEnd: 1980,
    active: false,
    types: ["governance"],
    pops: ["tertiary"],
    summary: "Created the National University of Patagonia in Comodoro Rivadavia.",
    yearUrl: "https://www.argentina.gob.ar/normativa/nacional/norma-232868",
    yearExpect: ["Ley 20296","23-04-1973"],
    statusUrl: "https://www.argentina.gob.ar/normativa/nacional/ley-22173-232833",
    statusExpect: ["25-02-1980","DEROGASE LA LEY N° 20.296"],
  },
  {
    name: "National University of Mar del Plata",
    nameLocal: "Ley 21.139",
    instrument: {"type":"law","reference":"Ley 21.139"},
    yearStart: 1975,
    active: true,
    types: ["governance"],
    pops: ["tertiary"],
    summary: "Establishes the National University of Mar del Plata by incorporating the provincial and Catholic universities and recognizing the provincial students’ prior study.",
    yearUrl: "https://www.argentina.gob.ar/sites/default/files/2024_m12_-_instituciones_universitarias_1.pdf",
    yearExpect: ["1975 LEY 21139 UNIVERSIDAD NACIONAL de Mar del Plata"],
    statusUrl: "https://www.argentina.gob.ar/sites/default/files/2024_m12_-_instituciones_universitarias_1.pdf",
    statusExpect: ["1975 LEY 21139 UNIVERSIDAD NACIONAL de Mar del Plata"],
  },
  {
    name: "Closure of the National University of Luján",
    nameLocal: "Ley 22.167",
    instrument: {"type":"law","reference":"Ley 22.167"},
    yearStart: 1980,
    yearEnd: 1984,
    active: false,
    types: ["governance"],
    pops: ["tertiary"],
    summary: "Repealed the 1972 law that created the National University of Luján, closing the university until Law 23.044 reopened it in 1984.",
    yearUrl: "https://www.argentina.gob.ar/normativa/nacional/ley-22167-195279",
    yearExpect: ["Ley 22167","19-02-1980"],
    statusUrl: "https://www.argentina.gob.ar/normativa/nacional/ley-22167-195279/normas-modifican",
    statusExpect: ["Ley 23044 / 1984","DEROGASE LA LEY Nº 22.167"],
  },
  {
    name: "National University of Patagonia San Juan Bosco merger law",
    nameLocal: "Ley 22.173",
    instrument: {"type":"law","reference":"Ley 22.173"},
    yearStart: 1980,
    active: true,
    types: ["governance"],
    pops: ["tertiary"],
    summary: "Merges the National University of Patagonia and the University of Patagonia San Juan Bosco into one national university based in Comodoro Rivadavia.",
    yearUrl: "https://www.argentina.gob.ar/normativa/nacional/ley-22173-232833",
    yearExpect: ["Ley 22173","25-02-1980"],
    statusUrl: "https://www.argentina.gob.ar/sites/default/files/2024_m12_-_instituciones_universitarias_1.pdf",
    statusExpect: ["1980 LEY 22173 UNIVERSIDAD NACIONAL DE LA PATAGONIA SAN JUAN BOSCO"],
  },
  {
    name: "National university financial regime",
    nameLocal: "Ley 23.151",
    instrument: {"type":"law","reference":"Ley 23.151"},
    yearStart: 1984,
    yearEnd: 1988,
    active: false,
    types: ["governance","financing"],
    pops: ["tertiary"],
    summary: "Set the financial regime for national universities during their return to regular university governance.",
    yearUrl: "https://www.argentina.gob.ar/normativa/nacional/ley-23151-26474",
    yearExpect: ["Ley 23151","09-11-1984"],
    statusUrl: "https://www.argentina.gob.ar/normativa/nacional/ley-23569-20656",
    statusExpect: ["Ley 23569","20-07-1988","DEROGASE LA LEY"],
  },
  {
    name: "National Interuniversity Council",
    nameLocal: "Consejo Interuniversitario Nacional",
    acronym: "CIN",
    instrument: {"type":"decree","reference":"Decreto 2461/1985"},
    yearStart: 1985,
    active: true,
    types: ["governance"],
    pops: ["tertiary"],
    summary: "Creates the National Interuniversity Council to coordinate policy among national universities; since 1995 article 73 of the Higher Education Law sets its membership and functions.",
    yearUrl: "https://www.cin.edu.ar/iniciamos-el-camino-hacia-el-40-aniversario-del-cin/",
    yearExpect: ["1985","mediante el decreto 2461, creó el Consejo Interuniversitario Nacional"],
    statusUrl: "https://www.cin.edu.ar/iniciamos-el-camino-hacia-el-40-aniversario-del-cin/",
    statusExpect: ["1985","mediante el decreto 2461, creó el Consejo Interuniversitario Nacional"],
    note: "The decree was issued on 20 December 1985 and appeared in the official gazette in January 1986. The council’s anniversary notice (December 2024) identifies this decree as its founding instrument. No repeal of the decree was found; since 1995 article 73 of the Higher Education Law (Ley 24.521) sets the council’s membership and functions, which the summary says.",
    urls: ["https://www.argentina.gob.ar/normativa/nacional/norma-25394/texto"],
  },
  {
    name: "National Institute for In-Service Teacher Development",
    nameLocal: "Instituto Nacional de Perfeccionamiento y Actualización Docente",
    acronym: "INPAD",
    instrument: {"type":"decree","reference":"Decreto 1709/1987"},
    yearStart: 1987,
    active: false,
    types: ["teacher-reform"],
    pops: ["teachers","secondary"],
    summary: "Created a national institute for in-service teacher development that offered face-to-face and distance courses to teachers in different subject areas.",
    yearUrl: "https://igedeco.uba.ar/educacion-y-congreso/",
    yearExpect: ["1987- Decreto N.º 1709","Instituto Nacional de Perfeccionamiento y Actualización Docente"],
    statusUrl: "https://www.scielo.org.mx/scielo.php?pid=S1405-66662009000300014&script=sci_arttext",
    statusExpect: ["1992","este organismo se cierra"],
    note: "The teacher-training history dates the closure to the 1992 transfer of education services. It does not identify an instrument abolishing the institute, so yearEnd is omitted.",
  },
  {
    name: "National university financial regime of 1988",
    nameLocal: "Ley 23.569",
    instrument: {"type":"law","reference":"Ley 23.569"},
    yearStart: 1988,
    yearEnd: 1995,
    active: false,
    types: ["governance","financing"],
    pops: ["tertiary"],
    summary: "Replaced the transitional financial regime of national universities and set rules for university property, revenue and budget management.",
    yearUrl: "https://archivo.consejo.org.ar/Bib_elect/octubre04_CT/documentos/l23569.htm",
    yearExpect: ["LEY 23.569","5 de julio de 1988"],
    statusUrl: "https://www.argentina.gob.ar/normativa/nacional/ley-23569-20656",
    statusExpect: ["ABROGADA POR ART. 87 DE LA LEY Nº 24.521","Ley 23569"],
  },
  {
    name: "National University of Formosa",
    nameLocal: "Ley 23.631",
    instrument: {"type":"law","reference":"Ley 23.631"},
    yearStart: 1988,
    active: true,
    types: ["governance"],
    pops: ["tertiary"],
    summary: "Establishes the National University of Formosa using the academic units and services of the National University of the Northeast in Formosa.",
    yearUrl: "https://www.argentina.gob.ar/normativa/nacional/ley-23631-33/texto",
    yearExpect: ["Ley 23631","1988","Créase"],
    statusUrl: "https://www.argentina.gob.ar/sites/default/files/2024_m12_-_instituciones_universitarias_1.pdf",
    statusExpect: ["1988 LEY 23631 UNIVERSIDAD NACIONAL de Formosa"],
  },
  {
    name: "National University of La Matanza",
    nameLocal: "Ley 23.748",
    instrument: {"type":"law","reference":"Ley 23.748"},
    yearStart: 1989,
    active: true,
    types: ["governance"],
    pops: ["tertiary"],
    summary: "Establishes the National University of La Matanza and provides for an organizing commission and an assembly to adopt its statutes.",
    yearUrl: "https://www.argentina.gob.ar/normativa/nacional/ley-23748-149/texto",
    yearExpect: ["Ley 23748","1989","Créase"],
    statusUrl: "https://www.argentina.gob.ar/sites/default/files/2024_m12_-_instituciones_universitarias_1.pdf",
    statusExpect: ["1989 LEY 23748 UNIVERSIDAD NACIONAL de La Matanza"],
  },
  {
    name: "National University of Quilmes",
    nameLocal: "Ley 23.749",
    instrument: {"type":"law","reference":"Ley 23.749"},
    yearStart: 1989,
    active: true,
    types: ["governance"],
    pops: ["tertiary"],
    summary: "Establishes the National University of Quilmes and authorizes the appointment of a rector and commission to organize it.",
    yearUrl: "https://www.argentina.gob.ar/normativa/nacional/ley-23749-150/texto",
    yearExpect: ["Ley 23749","1989","Créase"],
    statusUrl: "https://www.argentina.gob.ar/sites/default/files/2024_m12_-_instituciones_universitarias_1.pdf",
    statusExpect: ["1989 LEY 23749 UNIVERSIDAD NACIONAL de Quilmes"],
  },
  // Round 12: historical landmarks, 1900 to 1969.
  {
    name: "National University of La Plata founding law",
    nameLocal: "Ley 4.699",
    instrument: {"type":"law", "reference":"Ley 4.699"},
    yearStart: 1905,
    active: true,
    types: ["governance"],
    pops: ["tertiary"],
    summary: "Approves the national and provincial agreement to establish a national university in La Plata and authorizes federal funding for its installation.",
    yearUrl: "https://www.argentina.gob.ar/normativa/nacional/ley-4699-232937/texto",
    yearExpect: ["Ley 4699", "1905"],
    statusUrl: "https://www.argentina.gob.ar/sites/default/files/2024_m12_-_instituciones_universitarias_1.pdf",
    statusExpect: ["1905 LEY 4.699 UNIVERSIDAD NACIONAL DE LA PLATA"],
    note: "The education authority identifies the agreement as the creation instrument in its official December 2024 register.",
  },
  {
    name: "Córdoba university reform statute",
    nameLocal: "Decreto de reforma de los estatutos de la Universidad Nacional de Córdoba",
    instrument: {"type":"decree", "reference":"Decreto del 12 de octubre de 1918"},
    yearStart: 1918,
    active: false,
    types: ["governance"],
    pops: ["tertiary"],
    summary: "Reformed the statutes of the National University of Córdoba during the 1918 federal intervention, granting many of the student reform movement's demands.",
    yearUrl: "https://difusion.pci.unc.edu.ar/unciencia/2018/hora-americana/uha.html",
    yearExpect: ["12 de octubre de 1918", "decreto de reformas"],
    statusUrl: "https://www.unc.edu.ar/node/279",
    statusExpect: ["En mayo de 1923", "modificados sus estatutos"],
    note: "The two UNC accounts distinguish the October Salinas reform from the earlier May Matienzo statute and date the subsequent intervention and revision. The executive decree text was not located. Round 12 second read: yearEnd 1923 dropped. The UNC chronology says only that the statutes were modified in May 1923 and names no instrument that replaced the 1918 statutes; the row stays ended.",
  },
  {
    name: "National University of the Littoral founding law",
    nameLocal: "Ley 10.861",
    instrument: {"type":"law", "reference":"Ley 10.861"},
    yearStart: 1919,
    active: true,
    types: ["governance"],
    pops: ["tertiary"],
    summary: "Creates a national university headquartered in Santa Fe with faculties in Santa Fe, Rosario, Paraná and Corrientes.",
    yearUrl: "https://www.argentina.gob.ar/normativa/nacional/ley-10861-194742",
    yearExpect: ["27-09-1919", "CREACION DE LA UNIVERSIDAD NACIONAL DEL LITORAL"],
    statusUrl: "https://www.argentina.gob.ar/sites/default/files/2024_m12_-_instituciones_universitarias_1.pdf",
    statusExpect: ["1919 LEY 10861 UNIVERSIDAD NACIONAL DEL LITORAL"],
    note: "InfoLEG gives the sanction (27 September 1919) and a 1920 republication made to correct an error, not the promulgation. The university dates the law to 17 October 1919. The December 2024 register identifies the creating law.",
  },
  {
    name: "Nationalization of the University of Tucumán",
    nameLocal: "Convenio-decreto de nacionalización de la Universidad de Tucumán",
    instrument: {"type":"decree", "reference":"Convenio-decreto de 3 de abril de 1921, en ejecución de la Ley 11.027"},
    yearStart: 1921,
    active: true,
    types: ["governance"],
    pops: ["tertiary"],
    summary: "Transfers the provincial university to the national government and provides the basis for its operation as a national institution.",
    yearUrl: "https://medios.unt.edu.ar/2021/04/02/unt-cumple-100-anos-nacionalizacion/",
    yearExpect: ["1921", "convenio-decreto"],
    statusUrl: "https://medios.unt.edu.ar/2025/04/03/la-unt-conmemora-un-ano-mas-de-su-nacionalizacion/",
    statusExpect: ["3 de abril de 1921", "Ley 11.027"],
    note: "The university distinguishes the 1921 implementing agreement and decree from the 1920 budget provision authorizing nationalization.",
  },
  {
    name: "National University of Cuyo founding decree",
    nameLocal: "Decreto 26.971",
    instrument: {"type":"decree", "reference":"Decreto 26.971/1939"},
    yearStart: 1939,
    active: true,
    types: ["governance"],
    pops: ["tertiary"],
    summary: "Creates a national university for Mendoza, San Juan and San Luis and assigns it existing educational institutions.",
    yearUrl: "https://www.argentina.gob.ar/normativa/nacional/decreto-26971-1939-194864/texto",
    yearExpect: ["Decreto 26971", "1939"],
    statusUrl: "https://www.argentina.gob.ar/sites/default/files/2024_m12_-_instituciones_universitarias_1.pdf",
    statusExpect: ["1939 LEY 26971 UNIVERSIDAD NACIONAL DE CUYO"],
    note: "The founding text is a decree. The education authority’s December 2024 register records the founding number.",
  },
  {
    name: "Decree on Religious Instruction in Public Schools",
    nameLocal: "Decreto 18.411",
    instrument: {"type":"decree", "reference":"Decreto 18.411/1943, ratificado por Ley 12.978"},
    yearStart: 1943,
    yearEnd: 1955,
    active: false,
    types: ["curriculum", "governance"],
    pops: ["primary", "secondary"],
    summary: "Made Catholic religious instruction an ordinary subject in public primary, secondary and special schools, with an exemption for pupils whose parents objected.",
    yearUrl: "https://www.argentina.gob.ar/normativa/nacional/ley-12978-45200/normas-modifican",
    yearExpect: ["DECRETO 18411 DEL 31/12/1943"],
    statusUrl: "https://www.argentina.gob.ar/normativa/nacional/ley-12978-45200/normas-modifican",
    statusExpect: ["DEROGASE LA LEY N° 12.978", "18.411/43", "01-06-1955"],
    note: "The InfoLEG record of the ratifying law dates the decree 31 December 1943. The 1947 act ratified the decree, and Ley 14.401 of 1955 repealed that act.",
    urls: ["https://www.mundoagrario.unlp.edu.ar/article/download/MAe143/12672?inline=1"],
  },
  {
    name: "Creation of the Ministry of Education",
    nameLocal: "Ley 13.529",
    instrument: {"type":"law", "reference":"Ley 13.529, artículos 1 y 16"},
    yearStart: 1949,
    yearEnd: 1954,
    active: false,
    types: ["governance"],
    pops: ["all"],
    summary: "Established a separate Ministry of Education and assigned it responsibility for national education, science and culture.",
    yearUrl: "https://www.boletinoficial.gob.ar/seccion/primera/19490715",
    yearExpect: ["1949", "13529"],
    statusUrl: "https://www.argentina.gob.ar/normativa/nacional/ley-14303-166323/texto",
    statusExpect: ["Ley 14303", "13.529", "1954"],
    note: "The 1954 ministries law replaced the 1949 arrangement. This row concerns the ministry provisions of the general law.",
  },
  {
    name: "National University of the South founding decree",
    nameLocal: "Decreto Ley 154",
    instrument: {"type":"decree", "reference":"Decreto Ley 154/1956"},
    yearStart: 1956,
    active: true,
    types: ["governance"],
    pops: ["tertiary"],
    summary: "Creates a national university in Bahía Blanca on the basis of the Instituto Tecnológico del Sur.",
    yearUrl: "https://www.argentina.gob.ar/normativa/nacional/decreto_ley-154-1956-194850/texto",
    yearExpect: ["154", "1956", "Instituto Tecnológico del Sur"],
    statusUrl: "https://www.argentina.gob.ar/sites/default/files/2024_m12_-_instituciones_universitarias_1.pdf",
    statusExpect: ["1956 DE-LEY 154 UNIVERSIDAD NACIONAL DEL SUR"],
    note: "The December 2024 official register links the current university to this founding decree.",
  },
  {
    name: "National University of the Northeast founding decree",
    nameLocal: "Decreto Ley 22.299",
    instrument: {"type":"decree", "reference":"Decreto Ley 22.299/1956"},
    yearStart: 1956,
    active: true,
    types: ["governance"],
    pops: ["tertiary"],
    summary: "Creates a national university for the northeast by bringing together preexisting higher education institutions in the region.",
    yearUrl: "https://www.argentina.gob.ar/normativa/nacional/norma-233314",
    yearExpect: ["22299", "1956", "UNIVERSIDAD NACIONAL DEL NORDESTE"],
    statusUrl: "https://www.argentina.gob.ar/sites/default/files/2024_m12_-_instituciones_universitarias_1.pdf",
    statusExpect: ["1956 LEY 22299 UNIVERSIDAD NACIONAL DEL NORDESTE"],
    note: "The decree identifies the component schools and faculties. The official December 2024 register records its founding number.",
  },
  {
    name: "National Intensive Literacy and Adult Education Program",
    nameLocal: "Programa Nacional Intensivo de Alfabetización y Educación de Adultos",
    instrument: {"type":"program", "reference":"Decreto 2754/1965"},
    yearStart: 1965,
    yearEnd: 1968,
    active: false,
    types: ["adult-ed"],
    pops: ["all"],
    summary: "Organized a national campaign to teach literacy and provide elementary education to adults.",
    yearUrl: "https://www.saiehe.org.ar/anuario/revista/article/download/444/437/919",
    yearExpect: ["2754/65", "Programa Nacional Intensivo de Alfabetización y Educación de Adultos", "1965"],
    statusUrl: "https://argentinahistorica.com.ar/intro_libros?cap=457&doc=87&tema=26",
    statusExpect: ["Dirección Nacional de la Campaña de Alfabetización", "nuevo organismo que asumió la actividad"],
    note: "The research article identifies the creating decree. Ended 1968: the historical account names DINEA, created in the 1968 ministerial restructuring, as the new body that took over the literacy campaign directorate's work. The program document is titled 1964-1968.",
    acronym: "PNIAEA",
  },
  {
    name: "University Intervention Law of 1966",
    nameLocal: "Ley 16.912",
    instrument: {"type":"law", "reference":"Ley 16.912"},
    yearStart: 1966,
    yearEnd: 1967,
    active: false,
    types: ["governance"],
    pops: ["tertiary"],
    summary: "Left sitting rectors and deans in provisional charge of national universities, gave the education ministry the powers of university councils and barred student groups from political activity.",
    yearUrl: "https://www.argentina.gob.ar/normativa/nacional/norma-46586/texto",
    yearExpect: ["Ley 16912", "1966"],
    statusUrl: "https://bnm.educacion.gob.ar/digital/documentos/EL000362.pdf",
    statusExpect: ["regimen transitorio (leyes 16.912 y 17.148)", "Diez meses más tarde, la ley 17.245"],
    note: "The national teachers' library legal digest names the succession: the 1966 transitional regime (Leyes 16.912 and 17.148) and, ten months later, the 1967 organic law, Ley 17.245.",
    urls: ["https://www.psi.uba.ar/academica/carrerasdegrado/profesorado/sitios_catedras/901_teoria_y_sistema/material/descargas/doc3.pdf"],
  },
  {
    name: "School Transfer Law of 1968",
    nameLocal: "Ley 17.878",
    instrument: {"type":"law", "reference":"Ley 17.878"},
    yearStart: 1968,
    yearEnd: 1970,
    active: false,
    types: ["governance"],
    pops: ["primary"],
    summary: "Authorized the national executive to transfer federal primary schools to provincial governments by agreement.",
    yearUrl: "https://www.argentina.gob.ar/normativa/nacional/ley-17878-300924",
    yearExpect: ["Ley 17878", "12-09-1968", "TRANSFERENCIA DE SERVICIOS EDUCATIVOS"],
    statusUrl: "https://www.argentina.gob.ar/normativa/nacional/ley-17878-300924",
    statusExpect: ["DEROGADA POR LEY 18586", "26-02-1970"],
    note: "The official record identifies the replacement and publication date.",
  },
  {
    name: "National University of Rosario founding law",
    nameLocal: "Ley 17.987",
    instrument: {"type":"law", "reference":"Ley 17.987"},
    yearStart: 1968,
    active: true,
    types: ["governance"],
    pops: ["tertiary"],
    summary: "Creates the National University of Rosario and transfers Rosario-based faculties and institutions from the National University of the Littoral.",
    yearUrl: "https://www.argentina.gob.ar/normativa/nacional/norma-231594/texto",
    yearExpect: ["Ley 17987", "1968"],
    statusUrl: "https://www.argentina.gob.ar/sites/default/files/2024_m12_-_instituciones_universitarias_1.pdf",
    statusExpect: ["1968 LEY 17987 UNIVERSIDAD NACIONAL DE ROSARIO"],
    note: "The December 2024 education authority register identifies the law as the current institution’s founding instrument.",
  },

  { name: "University Financing and Salary Restoration Law", nameLocal: "Ley 27.795", instrument: {"type": "law", "reference": "Ley 27.795"}, yearStart: 2025, active: true, types: ["financing"], pops: ["tertiary", "teachers"], summary: "Requires updates to public university funds, staff pay and student scholarships; the executive conditioned its execution on funding, and courts ordered compliance in 2026.", yearUrl: "https://www.argentina.gob.ar/normativa/nacional/decreto-759-2025-419007", yearExpect: ["20-10-2025", "PROMULGASE LA LEY N° 27.795"], statusUrl: "https://www.prensa.unlu.edu.ar/sites/www.prensa.unlu.edu.ar/files/site/2024/doc/261007_cormick.pdf", statusExpect: ["de octubre de 2026", "quedando firme la cautelar oportunamente dictada", "ordenar al Poder Ejecutivo el cumplimiento inmediato de la Ley de financiamiento universitario"], urls: ["https://www.argentina.gob.ar/normativa/nacional/ley-27795-419006/texto", "https://classactionsargentina.com/wp-content/uploads/2026/10/2026-10-15-cnacfed-sala-iii_cin-c.-pen-admite-queja-en-ejecucion.pdf"], note: "Decreto 759/2025 promulgated the law and conditioned its execution. An interim order requires compliance with the salary and scholarship provisions. Both enforcement of that order and the October 2026 merits ruling on the full law remain disputed on appeal." },
  { name: 'Láinez Law on National Schools in the Provinces', nameLocal: 'Educación primaria - Escuelas rurales', instrument: { type: 'law', reference: 'Ley 4874' }, yearStart: 1905, yearEnd: 1970, active: false, types: ['access', 'infrastructure'], pops: ['primary', 'rural'], summary: 'Directed the national education council to establish primary schools in provinces that requested them, taking local illiteracy rates into account.', yearUrl: IL(286312), yearExpect: ['30-sep-1905', 'Ley 4874', '18-nov-1905'], statusUrl: IL(286312), statusExpect: ['DEROGADA POR LEY 18586'], note: 'Sanction and publication dates are in the same year, so promulgation (between them) is too. Repealed by Ley 18.586 (1970).' },
  { name: 'Private School Teachers Statute', nameLocal: 'Estatuto del Personal Docente de Establecimientos Privados de Enseñanza', instrument: { type: 'law', reference: 'Ley 13.047' }, yearStart: 1947, active: true, types: ['teacher-reform'], pops: ['teachers'], summary: 'Sets job protections and minimum pay for private school staff and links certain teachers\' minimum pay at officially affiliated schools to public school scales.', yearUrl: IL(38461), yearExpect: ['Ley 13047', '28-sep-1947', '22-oct-1947'], statusUrl: VIN(38461), statusExpect: ['Normas que modifican y/o complementan a Ley 13047'], note: 'Sanction and publication dates are in the same year, so promulgation (between them) is too. InfoLEG lists amendments (Leyes 22.701 and 23.838) but no repeal.' },
  { name: 'National Technical Education Council', nameLocal: 'Consejo Nacional de Educación Técnica', acronym: 'CONET', instrument: { type: 'law', reference: 'Ley 15.240' }, yearStart: 1960, yearEnd: 1995, active: false, types: ['tvet', 'governance'], pops: ['secondary'], summary: 'Created a national council that ran the federal technical secondary schools and vocational training.', yearUrl: IL(19897), yearExpect: ['Ley 15240', '21-ene-1960'], statusUrl: IL(18669), statusExpect: ['DISUELVENSE EL CONSEJO NACIONAL DE EDUCACION TECNICA'], note: 'Sanctioned 15 November 1959; no promulgation date is on record, so the year is that of its Boletín Oficial publication (21 January 1960). Dissolved by Decreto 606/1995, which created INET.' },
  { name: 'Federal Council of Culture and Education', nameLocal: 'Consejo Federal de Cultura y Educación', instrument: { type: 'law', reference: 'Ley 22.047' }, yearStart: 1979, yearEnd: 2006, active: false, types: ['governance'], pops: ['all'], summary: 'Created a council of the national and provincial education ministers to plan and agree on education policy across jurisdictions.', yearUrl: IL(123770), yearExpect: ['03-ago-1979', 'Ley 22047'], statusUrl: IL(123542), statusExpect: ['ABROGASE LA LEY NRO. 24.195, LA LEY NRO. 22.047'], note: 'A de facto law signed and promulgated in August 1979. Abrogated by the 2006 National Education Law, which replaced it with the Consejo Federal de Educación.' },
  { name: 'University Normalization Law', nameLocal: 'Universidades nacionales - Su régimen', instrument: { type: 'law', reference: 'Ley 23.068' }, yearStart: 1984, yearEnd: 1995, active: false, types: ['governance'], pops: ['tertiary'], summary: 'Restored the statutes and self-government of national universities after the dictatorship under a provisional normalization regime.', yearUrl: IL(15928), yearExpect: ['13-jun-1984', 'Ley 23068', '29-jun-1984'], statusUrl: IL(15928), statusExpect: ['ABROGADA POR ART. 87 DE LA LEY Nº 24.521'], note: 'Sanction and publication dates are in the same year, so promulgation (between them) is too.' },
  { name: 'National Pedagogical Congress', nameLocal: 'Congreso Pedagógico Nacional', instrument: { type: 'law', reference: 'Ley 23.114' }, yearStart: 1984, active: false, types: ['governance'], pops: ['all'], summary: 'Convened a national pedagogical congress of teachers, students, parents, unions and political and social organizations to debate the problems of the education system and advise the government.', yearUrl: IL(27028), yearExpect: ['30-sep-1984', 'Ley 23114'], statusUrl: 'https://bnm.educacion.gob.ar/digital/documentos/EL008333.pdf', statusExpect: ['Congreso Pedagógico Nacional', 'acto de clausura', '1988'], yearEnd: 1988, note: 'The National Education Library\'s archival guide records the closure of the national assembly and describes the organizing commission\'s final report.' },
  { name: 'National Institute of Technological Education', nameLocal: 'Instituto Nacional de Educación Tecnológica', acronym: 'INET', instrument: { type: 'decree', reference: 'Decreto 606/1995' }, yearStart: 1995, active: true, types: ['tvet', 'governance'], pops: ['secondary', 'tertiary'], summary: 'Creates the national institute that sets policy, funds and trains teachers for technical secondary, higher technical and vocational education.', yearUrl: IL(18669), yearExpect: ['25-abr-1995', 'Decreto 606/1995'], statusUrl: 'https://www.argentina.gob.ar/educacion/inet', statusExpect: ['Instituto Nacional de Educación Tecnológica'] },
  { name: 'First Rural Education Improvement Project', nameLocal: 'Proyecto de Mejoramiento de la Educación Rural', acronym: 'PROMER', instrument: { type: 'program', reference: 'World Bank loan P070963' }, yearStart: 2005, yearEnd: 2013, active: false, types: ['access', 'infrastructure'], pops: ['rural', 'primary', 'secondary'], summary: 'Financed wider access from preschool through lower secondary in rural areas, improved teaching and school resources, and strengthened education management.', yearUrl: WB('P070963'), yearExpect: ['"boardapprovaldate":"2005-12-15'], statusUrl: WB('P070963'), statusExpect: ['"closingdate":"12/31/2013', '"status":"Closed"'], note: 'Year is the World Bank approval (December 2005).' },
  { name: 'Educational Internships System', nameLocal: 'Sistema de Pasantías Educativas', instrument: { type: 'law', reference: 'Ley 26.427' }, yearStart: 2008, active: true, types: ['tvet'], pops: ['tertiary'], summary: 'Regulates voluntary educational internships with stipends for higher education, adult education and vocational students over 18 in eligible firms and public bodies.', yearUrl: IL(148599), yearExpect: ['Ley 26427', '26-nov-2008', '22-dic-2008'], statusUrl: VIN(148599), statusExpect: ['Normas que modifican y/o complementan a Ley 26427'], note: 'Sanction and publication dates are in the same year, so promulgation (between them) is too. InfoLEG lists no norm that repeals or amends its text (modificada-por list read 2026-12-01), so the original text is the current text.' },
  { name: 'School Cooperatives Law', nameLocal: 'Ley de Cooperadoras Escolares', instrument: { type: 'law', reference: 'Ley 26.759' }, yearStart: 2012, active: true, types: ['governance'], pops: ['all'], summary: 'Recognizes and regulates school cooperative associations of parents and community members that support schools with funds and work.', yearUrl: IL(201441), yearExpect: ['Ley 26759', '08-ago-2012', '30-ago-2012'], statusUrl: VIN(201441), statusExpect: ['Normas que modifican y/o complementan a Ley 26759'], note: 'Sanction and publication dates are in the same year, so promulgation (between them) is too. InfoLEG lists no norm that repeals or amends its text (modificada-por list read 2026-12-01), so the original text is the current text.' },
  { name: 'School Coexistence Law', nameLocal: 'Promoción de la convivencia y abordaje de la conflictividad social en las instituciones educativas', instrument: { type: 'law', reference: 'Ley 26.892' }, yearStart: 2013, active: true, types: ['governance'], pops: ['all'], summary: 'Sets national rules for promoting peaceful coexistence and handling conflict and violence in schools of every level.', yearUrl: IL(220645), yearExpect: ['Ley 26892', '11-sep-2013', '04-oct-2013'], statusUrl: VIN(220645), statusExpect: ['Normas que modifican y/o complementan a Ley 26892'], note: 'Sanction and publication dates are in the same year, so promulgation (between them) is too. InfoLEG lists no norm that repeals or amends its text (modificada-por list read 2026-12-01), so the original text is the current text.' },
  { name: 'National School Libraries System', nameLocal: 'Sistema Nacional de Bibliotecas Escolares y Unidades de Información Educativas', instrument: { type: 'law', reference: 'Ley 26.917' }, yearStart: 2014, active: true, types: ['curriculum', 'infrastructure'], pops: ['all'], summary: 'Creates a national system that links and supports school libraries and education information units across the country.', yearUrl: ILA('225000-229999/225024/norma.htm'), yearExpect: ['Promulgada: Enero 9 de 2014', 'REGISTRADO BAJO EL Nº 26.917'], statusUrl: VIN(225024), statusExpect: ['Normas que modifican y/o complementan a Ley 26917'], note: 'Sanctioned November 2013, promulgated 9 January 2014. InfoLEG lists no norm that repeals or amends its text (modificada-por list read 2026-12-01), so the original text is the current text.' },
  { name: 'Regulation of Non-Official Early Education Institutions', nameLocal: 'Regulación y supervisión de instituciones de educación no incluidas en la enseñanza oficial', instrument: { type: 'law', reference: 'Ley 27.064' }, yearStart: 2015, active: true, types: ['early-childhood', 'governance'], pops: ['early-childhood'], summary: 'Requires centers that care for and educate children from 45 days to five years old outside the official system to register and be supervised.', yearUrl: ILA('240000-244999/240851/norma.htm'), yearExpect: ['Promulgada de Hecho: Enero 09 de 2015', 'REGISTRADO BAJO EL Nº 27.064'], statusUrl: VIN(240851), statusExpect: ['Normas que modifican y/o complementan a Ley 27064'], note: 'Sanctioned December 2014, promulgated without signature on 9 January 2015. InfoLEG lists no norm that repeals or amends its text (modificada-por list read 2026-12-01), so the original text is the current text.' },
  { name: 'Free Public Higher Education Law', nameLocal: 'Ley de Implementación Efectiva de la Responsabilidad del Estado en el Nivel de Educación Superior', instrument: { type: 'law', reference: 'Ley 27.204' }, yearStart: 2015, active: true, types: ['higher-ed-access', 'financing'], pops: ['tertiary'], summary: 'Opens higher education to secondary graduates and guarantees free public degree study to Argentines by birth or option and to foreign permanent residents under the current rules.', yearUrl: IL(254825), yearExpect: ['Ley 27204', '28-oct-2015', '11-nov-2015'], statusUrl: LES_TEXT, statusExpect: ['Artículo sustituido por art. 4° de la Ley N° 27.204', 'Artículo sustituido por art. 35 del Decreto Nº 366/2025'], note: 'Sanction and publication dates are in the same year, so promulgation (between them) is too. An amending law: status from the consolidated Higher Education Law, where Decreto 366/2025 rewrote article 2 bis so free study covers citizens and permanent residents.' },
  { name: 'Educate in Equality Law', nameLocal: 'Educar en Igualdad: Prevención y Erradicación de la Violencia de Género', instrument: { type: 'law', reference: 'Ley 27.234' }, yearStart: 2015, active: true, types: ['curriculum'], pops: ['primary', 'secondary', 'women-girls'], summary: 'Sets the bases for an Educar en Igualdad session on preventing gender violence in every primary, secondary and tertiary school; Decreto 436/2025 repealed the national duty to hold it each school year.', yearUrl: EIG_TEXT, yearExpect: ['Promulgada de Hecho: Diciembre 30 de 2015', 'REGISTRADO BAJO EL N° 27234'], statusUrl: EIG_TEXT, statusExpect: ['Artículo derogado por art. 1° del Decreto N° 436/2025'], note: 'Promulgated without signature on 30 December 2015. Decreto 436/2025 repealed article 3, under which the national executive held the session at least once each school year.' },
  { name: 'National Education Quality and Equity Evaluation System (Aprender)', nameLocal: 'Sistema de Evaluación Nacional de la Calidad y Equidad Educativa', instrument: { type: 'decree', reference: 'Resolución CFE 280/16' }, yearStart: 2016, active: true, types: ['assessment'], pops: ['primary', 'secondary'], summary: 'Establishes a federal evaluation system, creates jurisdictional evaluation units and provides for annual Aprender assessments of designated students.', yearUrl: CFE('res16/280-16'), yearExpect: ['18 de mayo de 2016', 'Aprender'], statusUrl: MEM, statusExpect: ['La prueba "Aprender" de sexto grado, prueba nacional, convocó a más de 650.000 alumnos'], note: 'The 2025 Memoria reports the 2025 Aprender test of sixth grade.' },

  // Historical national policies and institutions, promulgated or approved by 1969.
  // Already covered in the catalog
  //   argentina-educacion-primaria-escuelas-rurales-1905 (Láinez Law)
  //   argentina-estatuto-del-personal-docente-de-1947 (private school teacher statute)
  //   argentina-estatuto-del-personal-docente-1958 (teacher statute)
  //   argentina-consejo-nacional-de-educacion-tecnica-1960 (CONET)
  { name: "Common Education Law (Law 1420)", nameLocal: "Ley 1420 de Educación Común", instrument: { type: "law", reference: "Ley 1420" }, yearStart: 1884, yearEnd: 1993, active: false, types: ["governance", "access"], pops: ["primary"], summary: "Established compulsory, free and graded primary education in the federal capital and national territories and confined religious instruction to outside class hours.", yearUrl: "https://cdn.buenosaires.gob.ar/datosabiertos/datasets/ministerio-de-educacion/distritos-escolares/ley-ndegree1420.pdf", yearExpect: ["8 de julio de 1884", "1420"], statusUrl: "https://epaa.asu.edu/index.php/epaa/article/download/113/239/402", statusExpect: ["Hasta el año 1993, la educación argentina se regía por la Ley de Enseñanza Común 1420", "Ley Federal de Educación No. 24.195 del año 1993"], note: "A peer-reviewed article (Education Policy Analysis Archives 13(8)) states that Ley 1420 governed until 1993 and names Ley Federal de Educación 24.195 of 1993 as the reform that followed. The Buenos Aires education authority journal (Anales de la Educación Común) also says the Ley Federal de Educación ended Ley 1420. This date records supersession of the framework by its successor general law." },
  { name: "Avellaneda University Law", nameLocal: "Ley 1597", instrument: { type: "law", reference: "Ley 1597" }, yearStart: 1885, yearEnd: 1947, active: false, types: ["governance"], pops: ["tertiary"], summary: "Set the basic structure of national universities and required each to draft statutes subject to executive approval.", yearUrl: "https://bnm.educacion.gob.ar/digital/documentos/EL000362.pdf", yearExpect: ["Ley 1.597 (1885)", "ley Avellaneda"], statusUrl: "https://bnm.educacion.gob.ar/digital/documentos/EL000362.pdf", statusExpect: ["ley 13.031, que derogó la ley Avellaneda"], note: "The 1947 law explicitly repealed Ley 1597. Decreto-Ley 477/1955 briefly restored it and Decreto-Ley 10.775/1956 then made its application depend on the statutes adopted by individual universities. The date here closes the original period." },
  { name: "National University Regime of 1947", nameLocal: "Ley 13.031", instrument: { type: "law", reference: "Ley 13.031" }, yearStart: 1947, yearEnd: 1954, active: false, types: ["governance"], pops: ["tertiary"], summary: "Reorganized national university governance and assigned the appointment of university rectors to the national executive.", yearUrl: "https://bnm.educacion.gob.ar/digital/documentos/EL000362.pdf", yearExpect: ["Ley 13.031 (1947)", "Ley orgánica de universidades"], statusUrl: "https://www.argentina.gob.ar/normativa/nacional/ley-14297-195298", statusExpect: ["DEROGASE LA LEY 13.031", "18-01-1954"] },
  { name: "Workers’ National University", nameLocal: "Universidad Obrera Nacional", instrument: { type: "program", reference: "Ley 13.229" }, yearStart: 1948, yearEnd: 1959, active: false, types: ["tvet", "higher-ed-access"], pops: ["tertiary"], summary: "Created the Workers' National University under the national apprenticeship commission to train professionals of working-class origin for industry and teaching staff for technical education.", yearUrl: "https://www.argentina.gob.ar/normativa/nacional/ley-13229-295701/texto", yearExpect: ["1948", "Universidad Obrera Nacional"], statusUrl: "https://www.argentina.gob.ar/normativa/nacional/ley-14855-195013/texto", statusExpect: ["Universidad Tecnológica Nacional", "Universidad Obrera Nacional"], note: "Recorded under its founding name. Ley 14.855 renamed the university and separated it from the national apprenticeship commission." },
  { name: "Suspension of Public University Fees", nameLocal: "Decreto 29.337", instrument: { type: "decree", reference: "Decreto 29.337/1949" }, yearStart: 1949, yearEnd: 1954, active: false, types: ["higher-ed-access", "financing"], pops: ["tertiary"], summary: "Suspended university fees from 20 June 1949 and told the education ministry to assess the revenue lost by each university and propose to the Treasury how to cover any shortfall.", yearUrl: "https://gratuidaduniversitaria.cin.edu.ar/files/normativa/decreto%2029337-1949.pdf", yearExpect: ["22 de noviembre de 1949", "29.337"],
    statusUrl: "https://ojs.unsj.edu.ar/index.php/reviise/article/download/549/585?inline=1", statusExpect: ["Ley Nº 14.297 en 1954", "Gratuidad de la Enseñanza Universitaria, establecida por Decreto Nº 29.337 en 1949"], urls: ["https://www.cedinpe.unsam.edu.ar/sites/default/files/pdfs/villanueva_gratuidad-universitaria.pdf"], note: "Decreto 6401/1950 complemented the initial suspension. The 1954 organic university law made free study a statutory obligation and is treated as the successor framework. The sources establish statutory succession without an express repeal of the 1949 decree." },
  { name: "National University Regime of 1954", nameLocal: "Ley 14.297", instrument: { type: "law", reference: "Ley 14.297" }, yearStart: 1954, yearEnd: 1955, active: false, types: ["governance"], pops: ["tertiary"], summary: "Replaced the 1947 national university regime and set universities’ purposes, governing bodies and academic rules.", yearUrl: "https://www.argentina.gob.ar/normativa/nacional/ley-14297-195298", yearExpect: ["18-01-1954", "Ley 14297"], statusUrl: "https://www.argentina.gob.ar/normativa/nacional/decreto_ley-477-1955-296726", statusExpect: ["DEROGA LEYES 13031 Y 14297", "1955"], note: "The law was sanctioned in late 1953 and promulgated on 11 January 1954 under Decreto 156. InfoLEG gives its publication date of 18 January 1954." },
  { name: "National University Reorganization Decree", nameLocal: "Decreto-Ley 6403", instrument: { type: "decree", reference: "Decreto-Ley 6403/1955" }, yearStart: 1955, active: false, types: ["governance"], pops: ["tertiary"], summary: "Established self-government for national universities and provided for private initiatives to found universities.", yearUrl: "https://bnm.educacion.gob.ar/digital/documentos/EL000362.pdf", yearExpect: ["Decreto-ley 6.403/55 (1955)"], note: "The original decree used autarquía for university self-government. The 1967 organic law explicitly repealed it.", yearEnd: 1967, statusUrl: "https://bnm.educacion.gob.ar/digital/documentos/EL000362.pdf", statusExpect: ["derogó expresamente los decretos-leyes 6.403/55", "ley 17.245 (126 artículos), de 1967"] },
  { name: "Private University Authorization Law", nameLocal: "Ley 14.557", instrument: { type: "law", reference: "Ley 14.557" }, yearStart: 1958, yearEnd: 1968, active: false, types: ["governance", "higher-ed-access"], pops: ["tertiary"], summary: "Allowed private universities to award academic degrees with executive approval, barred them from state funds and reserved professional licensing and its examinations to the national state.", yearUrl: "https://bnm.educacion.gob.ar/digital/documentos/EL004481.pdf", yearExpect: ["17 de octubre de 1958", "Registrada bajo el Nº 14.557"], statusUrl: "https://www.argentina.gob.ar/normativa/nacional/ley-17604-23743/texto", statusExpect: ["régimen de la ley 14.557", "Quedan derogadas todas las disposiciones que se opongan a la presente ley"], note: "The 1967 successor law recognized institutions already registered under Ley 14.557 and gave them one year to comply with its new rules. The successor was published in January 1968." },
  { name: "National Technological University Law", nameLocal: "Ley 14.855", instrument: { type: "law", reference: "Ley 14.855" }, yearStart: 1959, active: true, types: ["tvet", "governance"], pops: ["tertiary"], summary: "Separates the Workers' National University from the national apprenticeship commission and makes it the self-governing National Technological University, training technology professionals for industry.", yearUrl: "https://www.argentina.gob.ar/normativa/nacional/ley-14855-195013/texto", yearExpect: ["1959", "Universidad Tecnológica Nacional"], statusUrl: "https://www.argentina.gob.ar/normativa/231154_ley26939-1_pdf/archivo", statusExpect: ["Ley 14855", "Universidad Tecnológica Nacional"], note: "The 1959 law separated the university from the national apprenticeship commission. The Legal Digest lists it as in force. It operates today under the higher education framework and its own statutes." },
  { name: "National Universities Organic Law of 1967", nameLocal: "Ley 17.245", instrument: { type: "law", reference: "Ley 17.245" }, yearStart: 1967, yearEnd: 1974, active: false, types: ["governance"], pops: ["tertiary"], summary: "Set the governance, admission, academic and financial rules for national universities under a new organic law.", yearUrl: "https://bnm.educacion.gob.ar/digital/documentos/EL000362.pdf", yearExpect: ["Ley 17.245 (1967)", "Ley orgánica de universidades nacionales"], statusUrl: "https://bnm.educacion.gob.ar/digital/documentos/EL000362.pdf", statusExpect: ["orgánica 20.654 (62 artículos), que derogó la anterior", "En 1974"] },
  { name: "Private Universities Law of 1967", nameLocal: "Ley 17.604", instrument: { type: "law", reference: "Ley 17.604" }, yearStart: 1967, yearEnd: 1995, active: false, types: ["governance"], pops: ["tertiary"], summary: "Required executive authorization and ongoing state oversight for private universities, set rules for their statutes and degrees and made the council of private university rectors a consultative body.", yearUrl: "https://www.argentina.gob.ar/normativa/nacional/ley-17604-23743", yearExpect: ["29-12-1967", "Ley 17604"], statusUrl: "https://www.argentina.gob.ar/normativa/nacional/ley-17604-23743", statusExpect: ["ABROGADA POR EL ART. 87 DE LA LEY 24521", "10/08/1995"], note: "The de facto law is dated December 1967 and was published in January 1968. Article 87 of Ley 24.521 abrogated it." },

  // Round 7 historical and national policy gaps.
  { name: "National Adult Education Directorate", nameLocal: "Dirección Nacional de Educación del Adulto", acronym: "DINEA", instrument: { type: "decree", reference: "Decreto 2704/1968" }, yearStart: 1968, yearEnd: 1993, active: false, types: ["adult-ed", "governance"], pops: ["all"], summary: "Administered national adult education and took over adult schools from the National Education Council.", yearUrl: "https://portal.amelica.org/ameli/journal/607/6075512005/", yearExpect: ["La creación de la DINEA en 1968", "Decreto 2704/68"], statusUrl: "https://bnm.educacion.gob.ar/digital/documentos/EL001421.pdf", statusExpect: ["hasta su cierre en 1993 con la reestructuración del Ministerio de Cultura y Educación de la Nación"], note: "The historical study identifies the creating decree. The national literacy manual dates the directorate’s closure after the transfers of provincial services." },
  { name: "Federal Education Council Founding Law", nameLocal: "Ley 19.682", instrument: { type: "law", reference: "Ley 19.682" }, yearStart: 1972, yearEnd: 1979, active: false, types: ["governance"], pops: ["all"], summary: "Created a federal education council to coordinate education policy among the national government and the jurisdictions.", yearUrl: "https://www.argentina.gob.ar/normativa/nacional/ley-19682-302274", yearExpect: ["Ley 19682", "1972"], statusUrl: "https://cfe.educacion.gob.ar/ley22047.html", statusExpect: ["3 de agosto de 1979", "en sustitución de los actuales Consejo Federal de Educación", "19.682"] },
  { name: "Adult Education Reactivation Campaign for Reconstruction", nameLocal: "Campaña de Reactivación Educativa del Adulto para la Reconstrucción", acronym: "CREAR", instrument: { type: "program", reference: "Dirección Nacional de Educación del Adulto, Ministerio de Cultura y Educación" }, yearStart: 1973, yearEnd: 1974, active: false, types: ["adult-ed", "access"], pops: ["all", "low-income"], summary: "Ran community literacy and basic education activities for adults through the national adult education directorate.", yearUrl: "https://sedici.unlp.edu.ar/bitstream/handle/10915/55151/Documento_completo__.pdf-PDFA.pdf?isAllowed=y&sequence=3", yearExpect: ["el lanzamiento oficial de la CREAR se efectuó el 8 de septiembre de 1973"], statusUrl: "https://cdsa.aacademica.org/000-061/881.pdf", statusExpect: ["el caso de la CREAR (1973-1974)", "Campaña de Reactivación Educativa"], note: "The historical study identifies the duration of the campaign. The University of La Plata historical study dates its official launch." },
  { name: "Organic Law on National Universities", nameLocal: "Ley 20.654", instrument: { type: "law", reference: "Ley 20.654" }, yearStart: 1974, yearEnd: 1980, active: false, types: ["governance"], pops: ["tertiary"], summary: "Set the governance and autonomy rules for national universities and defined their teaching, research and public service functions.", yearUrl: "https://www.argentina.gob.ar/normativa/nacional/ley-20654-195302", yearExpect: ["Ley 20654", "1974"], statusUrl: "https://www.argentina.gob.ar/normativa/nacional/ley-22207-232852", statusExpect: ["DEROGANSE LAS LEYES N° 20.654, 21.276 Y 21.533"], note: "Ley 22.207 formally repealed the instrument in 1980. The 1976 intervention law had already changed its operation." },
  { name: "Intervention in National Universities", nameLocal: "Ley 21.276", instrument: { type: "law", reference: "Ley 21.276" }, yearStart: 1976, yearEnd: 1980, active: false, types: ["governance"], pops: ["tertiary"], summary: "Placed national university governance under the education ministry and empowered the executive to appoint university authorities.", yearUrl: "https://www.argentina.gob.ar/normativa/nacional/ley-21276-232849", yearExpect: ["Ley 21276", "1976"], statusUrl: "https://www.argentina.gob.ar/normativa/nacional/ley-22207-232852", statusExpect: ["DEROGANSE LAS LEYES N° 20.654, 21.276 Y 21.533"] },
  { name: "Transfer of National Primary Schools to Buenos Aires and Tierra del Fuego", nameLocal: "Ley 21.810", instrument: { type: "law", reference: "Ley 21.810" }, yearStart: 1978, yearEnd: 1978, active: false, types: ["governance"], pops: ["primary", "early-childhood"], summary: "Authorized transfers of national preschool and primary services to the City of Buenos Aires and the national territory of Tierra del Fuego.", yearUrl: "https://www.argentina.gob.ar/normativa/nacional/ley-21810-303859/texto", yearExpect: ["Ley 21810", "5 de junio de 1978"], statusUrl: "https://pcient.uner.edu.ar/index.php/cdyt/es/article/download/998/1229?inline=1", statusExpect: ["Ley 21.810/78", "se formalizó el traspaso"], note: "Paired with Ley 21.809 for the same transfer round. This law covered the federal capital and national territory instead of provinces." },
  { name: "Transfer of National Primary Schools to the Provinces", nameLocal: "Ley 21.809", instrument: { type: "law", reference: "Ley 21.809" }, yearStart: 1978, yearEnd: 1978, active: false, types: ["governance"], pops: ["primary", "early-childhood"], summary: "Authorized the national executive to transfer national preschool and primary schools, supervisory offices and teacher classification boards to the provinces.", yearUrl: "https://www.argentina.gob.ar/normativa/nacional/ley-21809-303858/texto", yearExpect: ["Ley 21809", "5 de junio de 1978"], statusUrl: "https://pcient.uner.edu.ar/index.php/cdyt/es/article/download/998/1229?inline=1", statusExpect: ["Ley 21.809/78", "se formalizó el traspaso"], note: "Records the 1978 transfer policy as implemented. Petitti dates the formal handover to 19 July 1978 and documents remaining federal institutions separately." },
  { name: "National Universities Organic Law of 1980", nameLocal: "Ley 22.207", instrument: { type: "law", reference: "Ley 22.207" }, yearStart: 1980, yearEnd: 1984, active: false, types: ["governance"], pops: ["tertiary"], summary: "Set the organization and governing framework for national universities and rules for their academic staff and students.", yearUrl: "https://www.argentina.gob.ar/normativa/nacional/ley-22207-232852", yearExpect: ["Ley 22207", "11-04-1980"], statusUrl: "https://www.argentina.gob.ar/normativa/nacional/ley-22207-232852", statusExpect: ["ABROGADA POR ARTICULO 3 DE LA LEY 23068", "29/06/1984"] },
  { name: "Vocational Training and Technical Education Project", nameLocal: "Proyecto de Formación Profesional y Educación Técnica", instrument: { type: "program", reference: "World Bank project P005938" }, yearStart: 1980, yearEnd: 1988, active: false, types: ["tvet", "infrastructure"], pops: ["secondary", "all"], summary: "Financed vocational training centers and mobile training units for the national technical education council (CONET), new technical education curricula and staff training.", yearUrl: "https://search.worldbank.org/api/v2/projects?format=json&id=P005938", yearExpect: ["P005938", "1980-10-07"], statusUrl: "https://search.worldbank.org/api/v2/projects?format=json&id=P005938", statusExpect: ["P005938", "\"status\":\"Closed\"", "6/30/1988"], urls: ["https://documents1.worldbank.org/curated/en/263681468205792884/pdf/38467.pdf"] },
  { name: "National Literacy Plan of 1984", nameLocal: "Plan Nacional de Alfabetización", instrument: { type: "plan", reference: "Decreto 4.136/1984" }, yearStart: 1984, yearEnd: 1989, active: false, types: ["adult-ed", "access"], pops: ["all", "low-income"], summary: "Organized literacy and follow-on basic education for youth and adults through a federal plan implemented with provincial authorities.", yearUrl: "https://bnm.educacion.gob.ar/digital/documentos/EL006134.pdf", yearExpect: ["aprobado el 28 de diclembre de 1984", "Plan Nacional de Alfabetización"], statusUrl: "https://bnm.educacion.gob.ar/digital/documentos/EL001421.pdf", statusExpect: ["Plan Nacional de Alfabetización (PNA) entre 1985 y 1989"], note: "The ministry archive dates the plan approval to December 1984. The national education ministry’s literacy manual dates its operation to 1985 through 1989 before the federal successor." },
  { name: "Federal Literacy and Basic Education Program for Adults", nameLocal: "Programa Federal de Alfabetización y Educación Básica de Adultos", instrument: { type: "program", reference: "Ministerio de Educación y Justicia" }, yearStart: 1990, yearEnd: 1992, active: false, types: ["adult-ed", "access"], pops: ["all"], summary: "Provided literacy and basic education for adults through a federal program with participating jurisdictions.", yearUrl: "https://bnm.educacion.gob.ar/digital/documentos/EL001421.pdf", yearExpect: ["Programa Federal de Alfabetización y Educación Básica de Adultos", "1990/92"], statusUrl: "https://bnm.educacion.gob.ar/digital/documentos/EL001421.pdf", statusExpect: ["Programa Federal de Alfabetización y Educación Básica de Adultos (PFAEBA) en 1990/92"], note: "The national education ministry’s literacy manual gives the program’s period of operation." },
  { name: "First Secondary Education Decentralization and Improvement Project", nameLocal: "Proyecto de Descentralización y Mejoramiento de la Educación Secundaria I", acronym: "PRODYMES I", instrument: { type: "program", reference: "Préstamo BIRF 3794-AR (P005992)" }, yearStart: 1994, yearEnd: 2001, active: false, types: ["governance", "infrastructure", "access"], pops: ["secondary"], summary: "Financed school facilities, education improvements and stronger provincial management following the transfer of secondary schools.", yearUrl: "https://search.worldbank.org/api/v2/projects?format=json&id=P005992", yearExpect: ["P005992", "1994-09-15"], statusUrl: "https://search.worldbank.org/api/v2/projects?format=json&id=P005992", statusExpect: ["P005992", "\"status\":\"Closed\"", "6/30/2001"], urls: ["https://documents1.worldbank.org/curated/en/263681468205792884/pdf/38467.pdf"] },
  { name: "Higher Education Reform Project", nameLocal: "Proyecto de Reforma de la Educación Superior", instrument: { type: "program", reference: "World Bank project P034091" }, yearStart: 1995, yearEnd: 2004, active: false, types: ["governance", "financing", "assessment"], pops: ["tertiary"], summary: "Supported university assessment and management reform and provided competitive funding to improve university teaching and graduate training.", yearUrl: "https://search.worldbank.org/api/v2/projects?format=json&id=P034091", yearExpect: ["P034091", "1995-07-06"], statusUrl: "https://search.worldbank.org/api/v2/projects?format=json&id=P034091", statusExpect: ["P034091", "\"status\":\"Closed\"", "6/30/2004"], urls: ["https://documents1.worldbank.org/curated/en/156151468207256170/pdf/26914.pdf"] },
  { name: "Second Secondary Education Decentralization and Improvement Project", nameLocal: "Proyecto de Descentralización y Mejoramiento de la Educación Secundaria II", acronym: "PRODYMES II", instrument: { type: "program", reference: "Préstamo BIRF 3971-AR (P006057)" }, yearStart: 1995, yearEnd: 2004, active: false, types: ["governance", "infrastructure", "curriculum"], pops: ["secondary"], summary: "Supported provincial education administration, school facilities and the transition to polymodal upper secondary education.", yearUrl: "https://search.worldbank.org/api/v2/projects?format=json&id=P006057", yearExpect: ["P006057", "1995-12-21"], statusUrl: "https://search.worldbank.org/api/v2/projects?format=json&id=P006057", statusExpect: ["P006057", "\"status\":\"Closed\"", "4/30/2004"], urls: ["https://documents1.worldbank.org/curated/en/263681468205792884/pdf/38467.pdf"] },
  { name: "Third Secondary Education Improvement Project", nameLocal: "Proyecto de Descentralización y Mejoramiento de la Educación Secundaria III", acronym: "PRODYMES III", instrument: { type: "program", reference: "Préstamo BIRF 4313-AR (P050714)" }, yearStart: 1998, yearEnd: 2002, active: false, types: ["infrastructure", "access", "curriculum"], pops: ["secondary", "low-income"], summary: "Supported education quality and access improvements in the Province of Buenos Aires, including school infrastructure and classroom interventions.", yearUrl: "https://search.worldbank.org/api/v2/projects?format=json&id=P050714", yearExpect: ["P050714", "1998-04-09"], statusUrl: "https://search.worldbank.org/api/v2/projects?format=json&id=P050714", statusExpect: ["P050714", "\"status\":\"Closed\"", "12/31/2002"], urls: ["https://documents1.worldbank.org/curated/en/263681468205792884/pdf/38467.pdf"] },
  { name: "Support for the Federal Foundational Literacy Policy", nameLocal: "Programa de Apoyo a la Política Federal de Mejora de la Alfabetización Inicial", instrument: { type: "program", reference: "Programa por Resultados del Banco Mundial (P505179)" }, yearStart: 2024, active: true, types: ["teacher-reform", "assessment"], pops: ["primary", "teachers"], summary: "Finances provincial literacy plans through teacher training, learning materials and stronger assessment of early reading.", yearUrl: "https://search.worldbank.org/api/v2/projects?format=json&id=P505179", yearExpect: ["P505179", "2024-11-27"], statusUrl: "https://search.worldbank.org/api/v2/projects?format=json&id=P505179", statusExpect: ["P505179", "\"status\":\"Active\""], note: "Records the financing program approved by the World Bank in November 2024. Argentina’s national literacy plan is listed separately.", urls: ["https://www.worldbank.org/en/news/press-release/2024/11/27/argentina-invests-in-literacy-and-early-childhood-development-with-world-bank-support"] },

  // Round 8 landmark audit.
  { name: "Popular Libraries Law", nameLocal: "Ley 419", instrument: {"type":"law","reference":"Ley 419 de 1870"}, yearStart: 1870, yearEnd: 1986, active: false, types: ["access","adult-ed"], pops: ["all"], summary: "Supported community libraries through national grants for books and created a commission to administer the grants.", yearUrl: "https://www.argentina.gob.ar/normativa/nacional/ley-419-48856/texto", yearExpect: ["Ley 419","Setiembre 23 de 1870"], statusUrl: "https://www.argentina.gob.ar/normativa/nacional/ley-23351-23024/actualizacion", statusExpect: ["Queda derogada toda disposición","acogidas a los beneficios de la Ley 419"], note: "Articles 17 and 18 of Ley 23.351 replaced the funding and recognition framework, repealed conflicting provisions and required existing beneficiaries of Ley 419 to transition." },
  { name: "National Education Council", nameLocal: "Consejo Nacional de Educación", instrument: {"type":"decree","reference":"Decreto de 28/01/1881"}, yearStart: 1881, yearEnd: 1980, active: false, types: ["governance"], pops: ["primary"], summary: "Established a council to direct and administer public primary schools in the federal capital.", yearUrl: "https://bnm.educacion.gob.ar/el-sistema-educativo-argentino-desde-su-origen/", yearExpect: ["decreto del 28 de enero de 1881","Consejo Nacional de Educación"], statusUrl: "https://www.argentina.gob.ar/normativa/nacional/ley-25326-49017/texto", statusExpect: ["5 de mayo de 1980","cese de funciones del Consejo Nacional de Educación"], acronym: "CNE", note: "Ley 1420 later set its duties for the capital, colonies and federal territories. After interruption and restoration in the 1950s, Ley 22.221 transferred its remaining responsibilities to the National Primary Education Directorate." },
  { name: "National Apprenticeship and Vocational Guidance Commission", nameLocal: "Comisión Nacional de Aprendizaje y Orientación Profesional", instrument: {"type":"decree","reference":"Decreto Nº 14.538/1944"}, yearStart: 1944, yearEnd: 1960, active: false, types: ["tvet","governance"], pops: ["secondary"], summary: "Established a national commission that organized apprenticeship and vocational education for young workers.", yearUrl: "https://www.argentina.gob.ar/node/227927", yearExpect: ["desde 1944 dependían de la Comisión Nacional de Aprendizaje y Orientación Profesional"], statusUrl: "https://www.inet.edu.ar/index.php/institucional/historia/", statusExpect: ["se fusionara con la Dirección Nacional de Enseñanza Técnica","15.240"], acronym: "CNAOP", note: "INET traces the merger into CONET to Ley 15.240. The law was passed in 1959 and published in January 1960. The 1948 Universidad Obrera Nacional law is a separate instrument." },
  { name: "Popular Libraries and National Support Fund Law", nameLocal: "Ley 23.351", instrument: {"type":"law","reference":"Ley 23.351 de 1986"}, yearStart: 1986, active: true, types: ["access","adult-ed"], pops: ["all"], summary: "Sets national rules for recognizing and supporting community libraries and creates a fund for library services and the promotion of reading.", yearUrl: "https://www.argentina.gob.ar/normativa/nacional/ley-23351-23024/texto", yearExpect: ["Ley 23351","1986","Fondo Especial para Bibliotecas Populares"], statusUrl: "https://www.argentina.gob.ar/normativa/nacional/ley-23351-23024/actualizacion", statusExpect: ["Fondo Especial para Bibliotecas Populares","rechazado","54/2025"], note: "The consolidated national law records the 2025 congressional rejection of DNU 345/2025." },
  { name: "Education System Improvement Program", nameLocal: "Programa de Mejoramiento del Sistema Educativo", instrument: {"type":"program","reference":"IDB project AR0176, loan 1345/OC-AR"}, yearStart: 2001, yearEnd: 2009, active: false, types: ["access","infrastructure","teacher-reform"], pops: ["primary","secondary","low-income","teachers"], summary: "Supported provinces in reforming secondary schools that serve poor students, with ICT, teaching resources, student support and management systems, and financed new and replacement school buildings.", yearUrl: "https://idbdocs.iadb.org/wsdocs/getdocument.aspx?docnum=35395333", yearExpect: ["AR0176","12 de septiembre de 2001"], statusUrl: "https://idbdocs.iadb.org/wsdocs/getdocument.aspx?docnum=35395333", statusExpect: ["Fecha actual desembolso final: 20 de diciembre de 2009"], acronym: "PROMSE", note: "The IDB completion report gives 2001 board approval, 2003 contract effectiveness, and actual final disbursement in 2009. The loan sector is education." },
  { name: "Lifelong Learning and Training Project", nameLocal: "Proyecto de Formación Continua", instrument: {"type":"program","reference":"World Bank project P095514"}, yearStart: 2007, yearEnd: 2013, active: false, types: ["adult-ed","tvet","access"], pops: ["all"], summary: "Supported vocational skills certification and basic education completion for adults and expanded training opportunities for unemployed youth.", yearUrl: "https://search.worldbank.org/api/v2/projects?format=json&id=P095514", yearExpect: ["P095514","2007-06-28"], statusUrl: "https://search.worldbank.org/api/v2/projects?format=json&id=P095514", statusExpect: ["P095514","\"status\":\"Closed\"","12/31/2013"], note: "The project record assigns half to workforce development and vocational education alone, with additional spending on adult education." },
  { name: "Education Equity Improvement Program I", nameLocal: "Programa de Apoyo a la Política de Mejoramiento de la Equidad Educativa I", instrument: {"type":"program","reference":"IDB project AR-L1038, loan 1966/OC-AR"}, yearStart: 2008, yearEnd: 2013, active: false, types: ["access","infrastructure","teacher-reform"], pops: ["primary","secondary","low-income","teachers"], summary: "Funded scholarships and retention projects for poor secondary students, extended-day upgrades in primary schools, ministry management support and new school buildings.", yearUrl: "https://idbdocs.iadb.org/wsdocs/getdocument.aspx?docnum=38189078", yearExpect: ["AR-L1038","11 de marzo de 2008"], statusUrl: "https://idbdocs.iadb.org/wsdocs/getdocument.aspx?docnum=38189078", statusExpect: ["Fecha actual desembolso final: 16 de abril de 2013"], acronym: "PROMEDU I", note: "The IDB completion report records education as the loan sector and the actual final disbursement in 2013." },
  { name: "Conectar Igualdad Program (2022)", nameLocal: "Programa Conectar Igualdad", instrument: {"type":"decree","reference":"Decreto 11/2022; Decreto 289/2025"}, yearStart: 2022, active: true, types: ["digital-inclusion"], pops: ["secondary","teachers"], summary: "Provides computers for students and teachers in public secondary and special education and supports schools with technology for teaching and learning.", yearUrl: "https://www.argentina.gob.ar/normativa/nacional/decreto-11-2022-359465/texto", yearExpect: ["Decreto 11/2022","Créase el “PROGRAMA CONECTAR IGUALDAD”"], statusUrl: "https://www.argentina.gob.ar/normativa/nacional/norma-422916/texto", statusExpect: ["Decreto 82/2026","PROGRAMA CONECTAR IGUALDAD","se transfirió"], note: "The 2022 decree created a successor with individual device provision after the 2018 school-equipment model. Decreto 289/2025 transferred it to Educ.ar. The 2010 documented entry describes the earlier program." },
  // Round 13: nineteenth-century landmark audit.
  {
    name: "Ministry of Justice, Worship and Public Instruction (Law 80)",
    nameLocal: "Ley 80",
    instrument: {"type": "law", "reference": "Ley 80 de 1856, art. 4"},
    yearStart: 1856,
    yearEnd: 1898,
    active: false,
    types: ["governance"],
    pops: ["all"],
    summary: "Assigned the national ministry responsibility for federal schools and universities and charged it with encouraging provincial primary education.",
    yearUrl: "https://www.argentina.gob.ar/normativa/nacional/ley-80-168960/texto",
    yearExpect: ["Ley 80", "1856", "Instrucción Pública"],
    statusUrl: "https://ri.conicet.gov.ar/server/api/core/bitstreams/23849679-237b-444b-ab33-439dd3350143/content",
    statusExpect: ["la ley 80 de 1856, y la segunda, la ley 3727 de 1898"],
    note: "The study identifies Law 3727 as the second ministries law. Its article 11 reorganized the portfolio as Justice and Public Instruction, moving religious affairs to Foreign Relations and Worship.",
  },
  {
    name: "Founding of the Paraná Normal School",
    nameLocal: "Escuela Normal del Paraná",
    instrument: {"type": "decree", "reference": "Decreto de 13 de junio de 1870"},
    yearStart: 1870,
    yearEnd: 1969,
    active: false,
    types: ["teacher-reform"],
    pops: ["teachers", "primary"],
    summary: "Founded a national primary teacher-training school in Paraná with a normal course for prospective teachers and a practice school.",
    yearUrl: "https://www.memoria.fahce.unlp.edu.ar/art_revistas/pr.17303/pr.17303.pdf",
    yearExpect: ["decreto del 13 de junio de 1870", "creación en la ciudad de Paraná de una Normal"],
    statusUrl: "https://bnm.educacion.gob.ar/digital/documentos/EL003570.pdf",
    statusExpect: ["Decreto Nº 8051", "suprimió el ci clo del magisterio"],
    note: "Law 345 authorized normal schools in 1869. The June 1870 decree established this one. Decree 8051/1968 abolished the secondary-level teaching cycle, with the final Paraná cohort finishing in 1969.",
  },
  {
    name: "Provincial Primary Education Subsidies (Law 463)",
    nameLocal: "Ley 463",
    instrument: {"type": "law", "reference": "Ley 463 de 1871"},
    yearStart: 1871,
    active: false,
    types: ["financing", "access"],
    pops: ["primary"],
    summary: "Authorized national subsidies to provincial governments to support primary instruction.",
    yearUrl: "https://www.argentina.gob.ar/normativa/nacional/ley-463-281415",
    yearExpect: ["Ley 463", "21-09-1871"],
    statusUrl: "https://www.argentina.gob.ar/normativa/nacional/ley-463-281415",
    statusExpect: ["OBJETO CUMPLIDO-SUBVENCIONES PARA LA INSTRUCCION PRIMARIA EN LAS PROVINCIAS"],
    note: "The national legal database marks the law’s purpose fulfilled. Law 2737 later governed provincial subsidies but the official record does not identify it as a repeal of Law 463, so no end year is assigned.",
    urls: ["https://sedici.unlp.edu.ar/handle/10915/88341"],
  },
  {
    name: "National Administration of the University of Buenos Aires",
    nameLocal: "Decreto de 7 de febrero de 1881",
    instrument: {"type": "decree", "reference": "Decreto de 7 de febrero de 1881"},
    yearStart: 1881,
    yearEnd: 1885,
    active: false,
    types: ["governance"],
    pops: ["tertiary"],
    summary: "Set the interim national administration of the University of Buenos Aires following its transfer from the province.",
    yearUrl: "https://www.derecho.uba.ar/investigacion/pdf/la-reforma-universitaria.pdf",
    yearExpect: ["decreto del 7 de febrero de 1881", "se rigió provisoriamente"],
    statusUrl: "https://www.derecho.uba.ar/institucional/historia/index_04.php",
    statusExpect: ["En 1881 la Universidad se nacionalizó", "en 1885, se dictó la denominada ley Avellaneda"],
    note: "The University of Buenos Aires history distinguishes the 1880 enabling legislation and transfer agreements from the interim 1881 decree. Law 1597 established the permanent framework for national universities in 1885.",
  },
  {
    name: "Provincial Primary Education Subsidies (Law 2737)",
    nameLocal: "Ley 2737",
    instrument: {"type": "law", "reference": "Ley 2737 de 1890"},
    yearStart: 1890,
    yearEnd: 1980,
    active: false,
    types: ["financing", "access"],
    pops: ["primary"],
    summary: "Regulated national subsidies for primary instruction in the provinces.",
    yearUrl: "https://www.argentina.gob.ar/normativa/nacional/ley-2737-49016",
    yearExpect: ["Ley 2737", "01-10-1890", "SUBVENCIONES NACIONALES PARA EL FOMENTO DE LA INSTRUCCION PRIMARIA"],
    statusUrl: "https://www.argentina.gob.ar/normativa/nacional/ley-2737-49016",
    statusExpect: ["ABROGADA POR ART. 9° DE LA LEY N° 22.221", "14/05/1980"],
    note: "The Registro Nacional locator and official index date the instrument to 1890. The index records express repeal by article 9 of Law 22.221.",
  },
  {
    name: "Ministry of Justice and Public Instruction (Law 3727)",
    nameLocal: "Ley 3727",
    instrument: {"type": "law", "reference": "Ley 3727 de 1898, arts. 1 y 11"},
    yearStart: 1898,
    yearEnd: 1949,
    active: false,
    types: ["governance"],
    pops: ["all"],
    summary: "Reorganized public instruction under the Ministry of Justice and Public Instruction and assigned it responsibility for primary through university education.",
    yearUrl: "https://www.argentina.gob.ar/normativa/nacional/ley-3727-48720/texto",
    yearExpect: ["Ley 3727", "10-10-1898", "De Justicia e Instrucción Pública"],
    statusUrl: "https://ri.conicet.gov.ar/server/api/core/bitstreams/23849679-237b-444b-ab33-439dd3350143/content",
    statusExpect: ["la segunda, la ley 3727 de 1898 que mantuvo su vigencia hasta 1949"],
    note: "The study identifies Law 3727 as the operative ministries law until the 1949 reorganization. Law 13.529 created the separate Ministry of Education.",
  },
];

if (process.argv.includes('--requests')) {
  const file = process.argv[process.argv.indexOf('--requests') + 1];
  const req = {};
  const add = (url, strings) => { if (url) req[url] = [...new Set([...(req[url] ?? []), ...(strings ?? [])])]; };
  for (const r of [...K, ...G]) {
    add(r.yearUrl, r.yearExpect);
    add(r.statusUrl, r.statusExpect);
    for (const u of r.urls ?? []) add(u, r.urlsExpect);
  }
  await writeFile(file, JSON.stringify(req, null, 2) + '\n');
  console.log(`wrote ${Object.keys(req).length} URL requests to ${file}`);
} else {
  await author({ country: 'argentina', label, dup: DUP, drop: DROP, kept: K, gaps: G });
}
