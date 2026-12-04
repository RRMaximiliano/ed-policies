// Authoring table for Cuba: node research/siteal/authoring/cuba.mjs
// Writes research/siteal/{triage,entries,gaps,held}/cuba.json through scripts/siteal/author.mjs,
// which refuses URLs that are not in research/siteal/sources/cuba.json with status 200 and
// holds any row without a yearUrl or statusUrl.
//
// Source notes for Cuba:
// - The Gaceta Oficial (www.gacetaoficial.gob.cu) answered HTTP 403 to every request from
//   this machine, and the Internet Archive was offline, so no gazette page is cited directly.
//   Gazette editions are cited where the Education Ministry (MINED) or Higher Education
//   Ministry (MES) hosts them, else where SITEAL hosts them, and once from CiberCuba's copy.
// - MINED's draft Education Law (proyecto, November 2026) repeals Law 680 of 1959, the 1961
//   nationalization law and the 1962 higher education reform law. It is the current evidence
//   that those three laws are still in force; it was not yet enacted on 2026-11-30.
// - Later gazette editions that repeal an instrument (repeal clauses state its date) give
//   both the year and the end of the repealed instrument.
import { author } from '../../../scripts/siteal/author.mjs';

const MINED_DRAFT = 'https://www.mined.gob.cu/wp-content/uploads/2026/11/proyecto_ley_educacion.pdf';
const RECHECK = 'Recheck after the National Assembly vote expected 2026-12-17.';
// Gaceta Oficial No. 52 of 12/11/2014 with MINED Resolution 238/2014 (school evaluation).
const RES_238_2014 = 'https://siteal.iiep.unesco.org/sites/default/files/sit_accion_files/11161.pdf';
const RES_140_2019 = 'https://www.mes.gob.cu/wp-content/uploads/2024/12/Resolucion-1402019_Reglamento-de-la-Educacion-de-Posgrado.pdf';
const MES_DOCS = 'https://www.mes.gob.cu/documentos/';
const MINED_DOCS = 'https://www.mined.gob.cu/documentos/';
const MINED_TEACHER_HISTORY = 'https://www.mined.gob.cu/formacion-pedagogica/formacion-del-personal-pedagogico/';
const MINED_HISTORY = 'https://www.mined.gob.cu/historia/';
const MINED_ECE = 'https://www.mined.gob.cu/primera-infancia/primera-infancia/';
const GOC_2021_O85 = 'https://www.mined.gob.cu/wp-content/uploads/2021/08/goc-2021-o85.pdf';
const DL_350_2017 = 'https://siteal.iiep.unesco.org/sites/default/files/sit_accion_files/cuba_decreto_ley_ndeg_350_de_2017_de_la_capacitacion_de_los_trabajadores.pdf';
const RES_16_2021 = 'https://siteal.iiep.unesco.org/sites/default/files/sit_accion_files/resolucion_no._16_2021.pdf';
// Council of Ministers Acuerdo 10207, Gaceta Oficial Extraordinaria No. 101 of 29/12/2025.

function label(url) {
  const h = new URL(url).hostname;
  if (h === "latizzadecuba.org") return "Juan Valdés Paz, La evolución del poder en la Revolución cubana";
  if (url === "https://www.redalyc.org/pdf/1815/181522340010.pdf") return "Ciencias Holguín (Redalyc copy)";
  if (h === "www.redalyc.org") return "Revista Varela (Redalyc copy)";
  if (h === "www.rmhe.somehide.org") return "Revista Mexicana de Historia de la Educación";
  if (h === "revistas.udenar.edu.co") return "Revista Historia de la Educación Colombiana";
  if (h === "static.cambridge.org") return "American Political Science Review, historical appendix";
  if (h === "censoarchivos.cultura.gob.es") return "Archivo Histórico Nacional de España";
  if (h === "www.boe.es") return "Gaceta de Madrid (BOE historical archive)";
  if (h === "www.ecured.cu") return "EcuRed";
if (h === 'www.mpiwg-berlin.mpg.de') return 'Max Planck Institute for the History of Science';
if (h === 'www.medigraphic.com') return 'MEDISAN';
if (h === 'dialnet.unirioja.es') return 'Revista Caribeña de Ciencias Sociales (Dialnet copy)';
if (h === 'portal.amelica.org' && url.includes('/784/7843892001/')) return 'A3manos (AmeliCA copy)';
if (h === 'portal.amelica.org') return 'Revista Espiga (AmeliCA copy)';
if (h === 'www.latinamericanstudies.org') return 'Movimiento Estudiantil en la Universidad de Oriente (history and archival documents)';
if (h === 'ufdcimages.uflib.ufl.edu' && url.endsWith('/bc1921193602.pdf')) return 'Bibliografía cubana 1921-1936 (University of Florida copy)';
if (h === 'obtienearchivo.bcn.cl') return 'Biblioteca del Congreso Nacional de Chile (historical document)';
  if (h === 'www.directoriocubano.com') return "Gaceta Oficial de la República de Cuba (Directorio Cubano copy)";
  if (h === "publicaciones.filo.uba.ar") return "Universidad de Buenos Aires";
  if (h === "somehide.org") return "Revista Mexicana de Historia de la Educación";
  if (h === "ufdcimages.uflib.ufl.edu") return "Revista de la Biblioteca Nacional José Martí (University of Florida copy)";
  if (h === "www.govinfo.gov") return "U.S. Congressional Serial Set (Military Governor of Cuba report)";
  if (h.endsWith('mined.gob.cu')) return 'Ministerio de Educación (MINED)';
  if (h.endsWith('mes.gob.cu')) return 'Ministerio de Educación Superior (MES)';
  if (h.endsWith('granma.cu')) return 'Granma';
  if (h === 't.me' && url.includes('/UCLVCU')) return 'Universidad Central Marta Abreu de Las Villas';
  if (h === "centroconvivencia.org") return "Revista Convivencia";
  if (h === "www.marxists.org") return "PCC congress report (Marxists Internet Archive copy)";
  if (h === 'www.eumed.net') return 'Revista Caribeña de Ciencias Sociales';
  if (h === 'www.ipscuba.net') return 'IPS Cuba';
  if (h.endsWith('cibercuba.com') && url.includes('/gacetaoficial/')) return 'Gaceta Oficial de la República de Cuba (copia en CiberCuba)';
  if (h === 'siteal.iiep.unesco.org') return 'SITEAL (IIEP-UNESCO)';
  throw new Error(`no label for ${url}`);
}

// ---------- triage ----------
// duplicateOf: an existing catalog id, or the nid of another kept SITEAL record.
const DUP = {
  3708: [3737, 'SITEAL labels this record Decreto-Ley 44/2021, but its description and PDF are MINED Resolution 127/2021. Decreto 44/2021 (GOC-2021-O85) only repeals Decreto 151/1989 and orders the minister to set the new trade-school model, which Resolution 127/2021 does; kept once as nid 3737.'],
};
const DROP = {
  3315: ['not-policy-instrument', "Sets student conduct, duties and disciplinary procedures for existing schools."],
  3317: ['not-policy-instrument', "Sets grading, examination and promotion procedures within the existing school evaluation system."],
  3732: ['not-policy-instrument', "Sets procedures and responsibilities for the ministry’s existing internal inspection system."],
  2879: ['not-policy-instrument', 'Operating rule, removed in round 8 (research/audit/cuba-resolutions-scope.json): Adjusts the school evaluation regulation and the order of content for one school year after the COVID-19 closures: academic and progression rules, applied once.'],
  3326: ['not-policy-instrument', 'Operating rule, removed in round 8 (research/audit/cuba-resolutions-scope.json): Regulates how the ministry\'s own inspection works: it is part of the State Inspection system, which already existed, and it governs how provincial and municipal offices and schools are checked. That is internal organization; it creates no institution, program or right.'],
  4016: ['not-policy-instrument', 'Operating rule, removed in round 8 (research/audit/cuba-resolutions-scope.json): The 2014 procedure for evaluating university professors, issued under the Labor Code (article 76): staff evaluation. Resolución 56/2026 replaced it.'],
  4355: ['not-policy-instrument', 'Operating rule, removed in round 8 (research/audit/cuba-resolutions-scope.json): Governs students\' progress from enrollment to graduation and how teaching is planned and checked in existing degree programs: the enrollment, progression and academic-rules case. It consolidates 111/2017 and 2/2018, and its 2010 predecessor was removed in round 8.'],
  5260: ['not-policy-instrument', 'Operating rule, removed in round 8 (research/audit/cuba-resolutions-scope.json): Updates the ministry\'s procedure for attending to and checking private providers of child care, language classes, tutoring, shorthand and typing. Decreto 160 of 2026 is the instrument that opened these activities to non-state actors; this resolution only adapts the control procedure to it.'],
  5261: ['not-policy-instrument', 'Operating rule, removed in round 8 (research/audit/cuba-resolutions-scope.json): Sets the indicators and procedure for the evaluation certificate of teaching staff: staff evaluation.'],
  716: ['incidental', 'General children and youth code; education is one subject among many.'],
  725: ['incidental', 'National action plan for people with disabilities; education is one area.'],
  2584: ['budget-or-fiscal', 'State budget law for 2019.'],
  2585: ['budget-or-fiscal', 'State budget law for 2018.'],
  2586: ['budget-or-fiscal', 'State budget law for 2017.'],
  2587: ['budget-or-fiscal', 'State budget law for 2016.'],
  3035: ['incidental', 'National action plan following the Beijing women\'s conference; education is one area.'],
  3325: ['not-policy-instrument', 'Admission requirements for an existing adult education program (an operating rule).'],
  3327: ['not-policy-instrument', 'Procedure that classifies the training centers governed by Decree-Law 350/2017 into categories (an implementing rule).'],
  3330: ['budget-or-fiscal', 'State budget law for 2020.'],
  3331: ['incidental', 'Full national constitution.'],
  3334: ['incidental', 'General policy on the informatization of society.'],
  3712: ['incidental', 'Science, technology and innovation system decree-law that does not govern higher education.'],
  3717: ['incidental', 'Science and technology parks decree (science and enterprise policy).'],
  3722: ['not-policy-instrument', 'Accreditation of one center (CENESEX) to teach postgraduate courses, an administrative act.'],
  3725: ['incidental', 'Rules of the science and innovation fund.'],
  3726: ['incidental', 'Decree-law on science, technology and innovation entities.'],
  3729: ['incidental', 'General national economic and social development plan to 2030.'],
  3731: ['budget-or-fiscal', 'State budget law for 2021.'],
  3735: ['not-policy-instrument', 'Study plan for training lower secondary teachers (a curriculum document).'],
  4282: ['incidental', 'Gender and family violence strategy.'],
  4396: ['incidental', 'Education Ministry research program that funds science and innovation projects, not education provision.'],
  4397: ['not-policy-instrument', 'School calendar for 2022-2023 (an operating rule).'],
  4558: ['budget-or-fiscal', 'State budget law for 2023.'],
  4721: ['incidental', 'General decree-law on the organization of the central state administration.'],
  4738: ['incidental', 'Climate change plan (Tarea Vida).'],
  4839: ['incidental', 'General policy for children, adolescents and youth; education is one area.'],
  4840: ['incidental', 'School health services; health care, not education, is the main purpose.'],
  5099: ['incidental', 'General children, adolescents and youth code (SITEAL holds the draft); education is one subject among many.'],
  5100: ['budget-or-fiscal', 'State budget law for 2025.'],
  5101: ['incidental', 'Higher Education Ministry research programs (science and innovation funding).'],
  5102: ['incidental', 'Population dynamics policy.'],
  5257: ['incidental', 'General science, technology and innovation law that does not govern higher education.'],
  5258: ['incidental', 'National program for the advancement of women.'],
  5259: ['incidental', 'Decree-law on the informatization of society; education is one article.'],
  5262: ['incidental', 'General law on the organization of the central state administration (it also merges higher education with science in one ministry).'],
  5263: ['incidental', 'Food sovereignty and nutrition security law.'],
  5267: ['incidental', 'Child protection rules on alternative care and adoption.'],
};

// ---------- kept SITEAL records ----------
// yearUrl: creation instrument or an official source that states its date. statusUrl: a repeal or
// replacement for ended rows; current law text, a current ministry page or a 2025 or 2026
// instrument that cites it for active rows. A row without either is held.
const K = [
  { nid: 250, name: 'General and Free Nationalization of Education Law', nameLocal: 'Ley de Nacionalización General y Gratuita de la Enseñanza', instrument: { type: 'law', reference: 'Ley de 6 de junio de 1961' }, yearStart: 1961, active: true, types: ['governance', 'access'], pops: ['all'], summary: 'Declares education a free public service run by the state and transfers every privately operated school, with its property, to the state.', yearUrl: MINED_DRAFT, yearExpect: ['Ley de Nacionalizacion de la Ensenanza, de 6 de junio de 1961'], statusUrl: MINED_DRAFT, statusExpect: ['Ley de Nacionalizacion de la Ensenanza, de 6 de junio de 1961'], note: 'MINED\'s November 2026 draft Education Law (final provision two) would repeal this law, so it is in force. It is the founding instrument behind the documented entry cuba-education-system, which has no instrument; kept as a separate listed entry. ' + RECHECK },
  { nid: 251, name: 'Sexuality Education Program with a Gender and Sexual Rights Approach (2011)', nameLocal: 'Programa de Educación de la Sexualidad con Enfoque de Género y Derechos Sexuales', instrument: { type: 'program', reference: 'Resolución 139/2011 (MINED, 17/06/2011)' }, yearStart: 2011, yearEnd: 2021, active: false, types: ['curriculum'], pops: ['primary', 'secondary', 'teachers'], summary: 'Put a sexuality education program with a gender and sexual rights approach into the curriculum of every level, from preschool to adult education and teacher training.', yearUrl: RES_16_2021, yearExpect: ['17 de junio del 2011', 'Dejar sin efecto la Resolucion No.139'], statusUrl: RES_16_2021, statusExpect: ['Dejar sin efecto la Resolucion No.139'], note: 'Resolution 16/2021 (26/02/2021) states that Resolution 139 of 17 June 2011 put the program in force and leaves it without effect, approving an updated program (gap row for Resolution 16/2021).' },
  { nid: 3314, name: 'Comprehensive Education Reform Law (Law 680)', nameLocal: 'Ley 680 de Reforma Integral de la Enseñanza', instrument: { type: 'law', reference: 'Ley 680 de 23 de diciembre de 1959' }, yearStart: 1959, active: true, types: ['governance', 'tvet'], pops: ['all'], summary: 'Sets the organization and aims of the national education system and creates trade schools, technological schools and institutes, basic secondary schools and primary teacher schools.', yearUrl: MINED_DRAFT, yearExpect: ['Ley 680 "De reforma integral de la enseñanza", de 23 de diciembre de 1959'], statusUrl: MINED_DRAFT, statusExpect: ['Derogar la Ley 680'], note: 'MINED\'s November 2026 draft Education Law would repeal Law 680, so it is in force. ' + RECHECK },
  { nid: 3316, name: 'Training and development of the qualified workforce (Decree 364)', nameLocal: 'Decreto 364 De la formación y desarrollo de la fuerza de trabajo calificada', instrument: { type: 'decree', reference: 'Decreto 364 de 8 de octubre de 2019, Gaceta Oficial No. 10 Ordinaria de 6/02/2020' }, yearStart: 2019, active: true, types: ['tvet', 'governance'], pops: ['secondary', 'tertiary'], summary: 'Sets the duties of state bodies, local governments, enterprises and non-state employers in vocational guidance and in training qualified workers, and creates a national commission for it.', yearUrl: 'http://www.mined.gob.cu/wp-content/uploads/2020/02/GOC-2020-O10.pdf', yearExpect: ['DECRETO No. 364', '8 días del mes de octubre de 2019'], note: "Held: Searches for Decreto 364 in the gazette, labor ministry and official press did not find a later instrument that applies it. Keeping the October 2019 signing date from the text. Second pass: Checked Cuba’s UNESCO education reporting and subsequent labor gazette provisions for the vocational commission. The report predates the new labor framework and later provisions do not identify the decree. Round 7: The current legal and labor searches located the original decree and general training provisions. They did not identify a current application or repeal of Decree 364. Round 9: The PROFET evaluation links the 2019 decree and Resolution 289 to vocational training. The assessment covers an earlier project cycle, and the 2026 Labour Code’s training provisions do not establish how the numbered decree currently applies." },
  { nid: 3329, name: 'Higher Education Law (Law 1307)', nameLocal: 'Ley 1307 de Enseñanza Superior', instrument: { type: 'law', reference: 'Ley 1307 de 29 de julio de 1976 (concordada, GOC-2026-340-ES5)' }, yearStart: 1976, active: true, types: ['governance'], pops: ['tertiary'], summary: 'Lists Cuba\'s national higher education institutions and their affiliations in its 2026 text and requires newly created institutions to be called universities.', yearUrl: 'https://siteal.iiep.unesco.org/sites/default/files/sit_accion_files/ley_1307-_concordada_2026.pdf', yearExpect: ['Ley 1307, de 29 de julio de 1976'], statusUrl: 'https://siteal.iiep.unesco.org/sites/default/files/sit_accion_files/ley_1307-_concordada_2026.pdf', statusExpect: ['GOC-2026-340-ES5'], note: 'The June 2026 consolidated text shows articles 1, 2, 4 and 8 repealed by Decree-Law 369/2018 and article 5 (the institution list) last amended by Decree-Law 116/2026. The summary describes what remains.' },
  { nid: 3335, name: 'Drug Use Prevention Education Program 2016-2025', nameLocal: 'Programa educativo dirigido a la prevención del consumo de drogas en el Sistema Nacional de Educación 2016-2025', instrument: { type: 'program', reference: 'Resolución 15/2019 (MINED)' }, yearStart: 2019, yearEnd: 2025, active: false, types: ['curriculum'], pops: ['primary', 'secondary'], summary: 'Sets a drug use prevention program for every level of the national education system, built on values education and life skills, for 2016-2025.', yearUrl: MINED_DOCS, yearExpect: ['Resolución 15/2019 del Ministerio de Educación', 'Programa Educativo, dirigido a la prevención del consumo de drogas'], statusUrl: 'http://www.mined.gob.cu/wp-content/uploads/2020/01/RM-15-2019-.pdf', statusExpect: ['implementado en el periodo 2016-2025'], note: 'Resolution 15/2019 created the program (MINED documents page; the PDF cover, an image, reads "Resolución No. 15/2019" under a title that ends in 2016-2025). Its time frame is 2016-2025 (section "Dimensión temporal"), so yearStart is the resolution year. The term in its title has passed and no extension was found.' },
  { nid: 3711, name: 'Mission of the Higher Education Ministry (Decree-Law 43/2021)', nameLocal: 'Decreto-Ley 43/2021 De la Misión del Ministerio de Educación Superior', instrument: { type: 'decree', reference: 'Decreto-Ley 43/2021, GOC-2021-O96' }, yearStart: 2021, active: true, types: ['governance'], pops: ['tertiary'], summary: 'Sets the mission of the Higher Education Ministry: to propose and then direct policy on higher, postgraduate and cadre education and on science and innovation in universities.', yearUrl: 'https://www.mined.gob.cu/wp-content/uploads/2021/08/goc-2021-o96.pdf', yearExpect: ['Decreto-Ley 43/2021', 'mision del Ministerio de Educacion Superior'], note: "Held: MES Resolution 17/2025 cited the decree-law before Law 186/2026 set out a renamed higher education ministry and a new mission. The 2026 law does not expressly repeal Decree-Law 43 or clarify which parts still apply. Second pass: Reviewed the 2026 administrative organization law and the gazette chronology for the ministry. The new institutional framework does not name this decree-law in its repeal provisions. Round 7: The new administration law assigns functions to the higher education ministry. Searches through its related records did not locate a formal disposition naming Decree-Law 43. Round 9: Resolution 17/2025 cites Decree-Law 43 before the reorganization. Law 186/2026 assigns an expanded higher-education and science mandate. Its transitional and repeal clauses do not name Decree-Law 43 or give a date for its full replacement." },
  { nid: 3733, name: 'Worker Training (Decree-Law 350)', nameLocal: 'Decreto-Ley 350 De la Capacitación de los Trabajadores', instrument: { type: 'decree', reference: 'Decreto-Ley 350/2017, GOC-2018-55-EX13' }, yearStart: 2017, active: true, types: ['tvet', 'adult-ed'], pops: ['all'], summary: 'Regulates the training of workers and the branch schools and training centers of state bodies, local governments and enterprises.', yearUrl: DL_350_2017, yearExpect: ['DECRETO LEY No. 350', '25 dias del mes de octubre de 2017'], note: "Held: Searched labor ministry, gazette and official press for application of Decree-Law 350 after the 2026 Labor Code. The code does not name the decree-law. Second pass: Read the named repeals in the new Labor Code and searched the related gazette implementing provisions. They do not identify Decree-Law 350 or date its replacement. Round 7: Searches of the 2026 labor framework and official training materials did not identify a repeal or continued implementation of Decree-Law 350 by number. Round 9: The 2020 Gazette regulation on qualified workforce training applies Decree-Law 350. The 2026 Labour Code’s training title and named repeals do not establish the status of this specific decree-law." },
  { nid: 3736, name: 'Reopening of teacher training schools (Resolution 151/2010)', nameLocal: 'Resolución 151/2010. Apertura de centros para la formación de maestros primarios, educadoras preescolares y maestros de la Educación Especial', instrument: { type: 'decree', reference: 'Resolución 151/2010 (MINED), 30/07/2010' }, yearStart: 2010, yearEnd: 2014, active: false, types: ['teacher-reform'], pops: ['teachers'], summary: 'Opened upper secondary schools that train primary teachers, preschool educators and special education teachers, and set their admission requirements and study plans.', yearUrl: 'https://siteal.iiep.unesco.org/sites/default/files/sit_accion_files/cuba_resolucion_ministerial_ndeg_151_de_2010_aprueba_apertura_de_centros_para_la_formacion_de_maestros_primarios_y_educadores_preescolares_y_maestros_de_la_educacion_especial.pdf', yearExpect: ['RESOLUCION MINISTERIAL No. 151/2010', '30 dias del mes de julio de 2010'], statusUrl: RES_238_2014, statusExpect: ['Derogar las resoluciones No. 120', 'la No.151 de fecha 30 de julio de 2010'], note: 'Resolution 238/2014 (sixth clause) repeals Resolution 151 of 30 July 2010. The schools it reopened, the escuelas pedagógicas, still operate (MINED teacher training pages).' },
  { nid: 3737, name: 'New training model for trade schools (Resolution 127/2021)', nameLocal: 'Resolución 127/2021. Nuevo modelo de formación y actualización de los planes de estudio de las escuelas de oficios', instrument: { type: 'decree', reference: 'Resolución 127/2021 (MINED), GOC-2021-O85' }, yearStart: 2021, active: true, types: ['tvet', 'inclusive-ed'], pops: ['secondary'], summary: 'Sets a new training model and updated study plans for trade schools that prepare students with special educational needs for a trade and for work.', yearUrl: GOC_2021_O85, yearExpect: ['Resolucion 127/2021'], note: "Held: Searches for the resolution and trade-school model found the 2021 gazette and catalog copies. No current application or replacement of Resolution 127/2021 was found. Second pass: The 2021 gazette distinguishes the decree ordering a new model from the ministerial resolution that sets it. The later official coverage found does not name the resolution. Round 7: The gazette confirms the original model. The recent education coverage located does not establish use of Resolution 127 specifically or identify a successor. Round 9: The 2021 Gazette separates the national trade-school model from its detailed curricula. Later official technical education materials located describe the model without showing application of Resolution 127 by number." },
  { nid: 4008, name: 'Educate Your Child', nameLocal: 'Programa Educa a tu Hijo', instrument: { type: 'program' }, yearStart: 1992, active: true, types: ['early-childhood'], pops: ['early-childhood'], summary: 'Runs non-institutional early childhood education in which health and education staff and community volunteers prepare families to stimulate their children\'s development at home, from pregnancy to age six.', yearUrl: MINED_ECE, yearExpect: ['hasta el ano 1992 fueron atendidos por la Educacion Primaria', 'denominado Programa Educa a tu Hijo'], statusUrl: 'https://www.mined.gob.cu/primera-infancia/no-institucional/', statusExpect: ['la modalidad no institucional para la atencion educativa a los ninos de la Primera Infancia es el Programa Educa a tu Hijo'], note: 'MINED\'s early childhood history says the home-based approach researched in mountain areas was generalized in 1992 as Programa Educa a tu Hijo. No creating instrument found.' },
  { nid: 4010, name: 'Child care centers and preschool classrooms', nameLocal: 'Círculos Infantiles y aulas de preescolar', instrument: { type: 'program' }, yearStart: 1961, active: true, types: ['early-childhood'], pops: ['early-childhood'], summary: 'Provides state child care centers for children aged 1 to 6, with priority for children of working mothers, and preschool classrooms in primary schools for children aged 5 to 6.', yearUrl: MINED_ECE, yearExpect: ['el ano 1961 se crean los primeros circulos infantiles'], statusUrl: 'https://www.mined.gob.cu/primera-infancia/institucional/', statusExpect: ['tienen prioridad para su ingreso los hijos de madres trabajadoras'], note: 'MINED dates the first círculos infantiles to 1961. No creating instrument found.' },
  { nid: 4720, name: 'Mission of the Education Ministry (Decree-Law 374/2019)', nameLocal: 'Decreto-Ley 374/2019 De la Misión del Ministerio de Educación', instrument: { type: 'decree', reference: 'Decreto-Ley 374/2019, GOC-2019-407-O29' }, yearStart: 2019, active: true, types: ['governance'], pops: ['all'], summary: 'Sets the mission of the Education Ministry: to propose and then direct state policy for education from early childhood to the upper secondary level.', yearUrl: 'https://siteal.iiep.unesco.org/sites/default/files/sit_accion_files/decreto_374.2019.pdf', yearExpect: ['DECRETO-LEY No. 374/2019', '17 de abril de 2019'], note: "Held: Law 186/2026 now states the Education Ministry mission in article 77. Its repeal list does not name Decree-Law 374 and no source was found clarifying which provisions remain in effect. Second pass: Read the newer gazette’s ministry articles and repeal list. The 2026 law assigns updated functions but does not identify a repeal or retained provisions of Decree-Law 374. Round 7: Law 186 assigns ministry responsibilities, and the later legal material reviewed does not record the disposition of Decree-Law 374. Round 9: Law 186/2026 restates the ministry’s mission in articles 77 and 78. The gazetted text and the transition provisions do not name the replacement or surviving provisions of Decree-Law 374." },
  { nid: 4752, name: 'Education Ministry school feeding plan', nameLocal: 'Plan del MINED para la Alimentación Escolar', instrument: { type: 'plan', reference: 'Resolución Ministerial 67/2021 (MINED)' }, yearStart: 2021, active: true, types: ['school-feeding'], pops: ['early-childhood', 'primary', 'secondary'], summary: 'Sets the Education Ministry\'s school feeding plan, under which schools carry out interventions on the food and nutrition problems of children.', yearUrl: MINED_DOCS, yearExpect: ['(RM 67/2021)'], note: "Held: The MINED legal framework identifies Resolution 67/2021. Searches by resolution number and plan title found no operative text or recent ministry report confirming this particular plan. Second pass: A 2022 UNICEF nutrition report identifies RM 67/2021. More recent WFP reporting documents school meals without identifying work under the specific MINED resolution. Round 7: Recent school-meal reporting identifies food assistance to schools without linking it to Resolution 67/2021. Round 9: The 2022 UNICEF nutrition report identifies RM 67/2021. The later WFP and MINED school food material identifies deliveries but does not connect them to implementation of that resolution." },
  { nid: 5265, name: 'Postgraduate Education Regulation (Resolution 140/2019)', nameLocal: 'Resolución 140/2019. Reglamento de la Educación de Posgrado de la República de Cuba', instrument: { type: 'decree', reference: 'Resolución 140/2019 (MES), 18/07/2019' }, yearStart: 2019, active: true, types: ['governance'], pops: ['tertiary'], summary: 'Regulates all postgraduate education taken by Cuban or foreign graduates in Cuba and the postgraduate programs Cuban institutions teach abroad.', yearUrl: RES_140_2019, yearExpect: ['RESOLUCIÓN No. 140 /19', '18 dias del mes de julio de 2019'], statusUrl: MES_DOCS, statusExpect: ['Resolucion 140/2019_Reglamento de la Educacion de Posgrado'], note: 'MES lists it among its postgraduate norms on its current documents page (posted December 2024).' },
  { nid: 5266, name: 'Academic credit system for undergraduate programs (Resolution 17/2025)', nameLocal: 'Resolución 17/2025. Sistema de créditos académicos en pregrado', instrument: { type: 'decree', reference: 'Resolución 17/2025 (MES), GOC-2025-213-O48' }, yearStart: 2025, active: true, types: ['governance'], pops: ['tertiary'], summary: 'Introduces undergraduate credits for passed, recognized or exempted courses and successful final degree requirements to support mobility and recognition of studies.', yearUrl: 'https://siteal.iiep.unesco.org/sites/default/files/sit_accion_files/goc-2025-o48._sistema_de_creditos_pregrado.pdf', yearExpect: ['GOC-2025-213-O48', 'Conferir un sistema de creditos academicos'], statusUrl: 'https://siteal.iiep.unesco.org/sites/default/files/sit_accion_files/goc-2025-o48._sistema_de_creditos_pregrado.pdf', statusExpect: ['GOC-2025-213-O48'], note: 'A May 2025 instrument; current law text.' },
];

// ---------- gaps (national policies SITEAL lacks) ----------
const G = [

  // Round 14: national education instruments, 1970-1989.
  {
    name: "Childhood Institute Founding Law",
    nameLocal: "Ley 1233 de 1971",
    instrument: {"type": "law", "reference": "Ley 1233 de 31/05/1971"},
    yearStart: 1971,
    yearEnd: 1980,
    active: false,
    types: ["early-childhood", "governance"],
    pops: ["early-childhood"],
    summary: "Created the Childhood Institute, a national body that unified, supervised and evaluated the work of every organization educating and caring for children under six.",
    yearUrl: "https://www.redalyc.org/pdf/7322/732280099010.pdf",
    yearExpect: ["31 de mayo de 1971", "Ley 1233", "Instituto de la Infancia"],
    statusUrl: "https://latizzadecuba.org/la-evolucion-del-poder-en-la-revolucion-cubana-1975-1991-ii/",
    statusExpect: ["Se disolvieron los Comités Estatales de Ciencia y Técnica, y de la Construcción, el Instituto de la Infancia", "Decreto-Ley núm. 31, del 10 de enero de 1980"],
    note: "A historical study in Revista Varela identifies the founding law and the institute’s national preschool role. Juan Valdés Paz identifies Decree-Law 31 of 1980 as the instrument that dissolved the institute and transferred its functions. The original law and dissolution decree were not located online.",
  },
  {
    name: "Higher Institute of Industrial Design",
    nameLocal: "Instituto Superior de Diseño Industrial",
    instrument: {"type": "decree", "reference": "Acuerdo del Comité Ejecutivo del Consejo de Ministros de mayo de 1984"},
    yearStart: 1984,
    active: false,
    types: ["governance", "tvet"],
    pops: ["tertiary"],
    summary: "Created the Higher Institute of Industrial Design as a higher education center under the National Office of Industrial Design; it later became a faculty of the University of Havana.",
    yearUrl: "https://www.cibercuba.com/s/gacetaoficial/resolucion-3-de-2006-de-oficina-nacional-de-estadistica-e-informacion",
    yearExpect: ["29 de mayo de 1984", "fue creado como Centro de Educación Superior", "Instituto Superior de Diseño Industrial"],
    statusUrl: "https://portal.amelica.org/ameli/journal/784/7843892001/html/",
    statusExpect: ["El Instituto Superior de Diseño (ISDi), como Facultad de la Universidad de la Habana"],
    note: "The gazette identifies the founding agreement. The higher education ministry authors describe the institute’s integration into the University of Havana in the 2016 stage of the reform. University and IAU histories give 2017, and no operative order resolving the effective date was located.",
  },

  // Round 13 landmark audit, 1800 to 1899.
  {
    name: "Secular reorganization of the University of Havana",
    nameLocal: "Real Orden de 24 de agosto de 1842",
    instrument: {"type":"decree","reference":"Real Orden de 24 de agosto de 1842 sobre la Universidad de La Habana"},
    yearStart: 1842,
    active: false,
    types: ["governance"],
    pops: ["tertiary"],
    summary: "Reorganized the University of Havana under colonial civil oversight, ending its administration by the Dominican order.",
    yearUrl: "https://censoarchivos.cultura.gob.es/CensoGuia/fondoDetail.htm?id=1743453",
    yearExpect: ["En 1842","Real Orden el 24 de agosto","Real Universidad de La Habana"],
    statusUrl: "https://www.boe.es/gazeta/dias/1863/07/29/pdfs/GMD-1863-210.pdf",
    statusExpect: ["la organización de la Universidad","plan de estudios vigente"],
    note: "The Archivo Histórico Nacional dates the August change of statutes separately from the earlier school plan. The 1863 decree account describes the change and later reform, but no source names the full replacement of the August order.",
  },
  {
    name: "General public instruction framework for Cuba and Puerto Rico",
    nameLocal: "Real Orden de 27 de octubre de 1844",
    instrument: {"type":"decree","reference":"Real Orden de 27 de octubre de 1844, aprobando el Plan de Instrucción Pública para las Islas de Cuba y Puerto Rico"},
    yearStart: 1844,
    yearEnd: 1863,
    active: false,
    types: ["access","governance"],
    pops: ["primary","secondary","tertiary"],
    summary: "Set a common plan of public instruction for Cuba and Puerto Rico, dividing teaching into primary, secondary and higher stages under central colonial control.",
    yearUrl: "https://www.ecured.cu/Sistema_educacional_cubano_hasta_1868",
    yearExpect: ["promulgación del nuevo plan de Instrucción Pública el 27 de octubre de 1844 para las islas de Cuba y Puerto Rico"],
    statusUrl: "https://static.cambridge.org/content/id/urn%3Acambridge.org%3Aid%3Aarticle%3AS0003055420000647/resource/name/S0003055420000647sup001.pdf",
    statusExpect: ["Royal Order in 1844","A new education law was introduced in 1863"],
    note: "Second read: the historical study (Paglayan, citing Cruz 1952) gives only the year 1844, not the day; EcuRed now carries the 27 October 1844 date and the plan's scope (Cuba and Puerto Rico, three stages of teaching). The 1863 gazette's preamble mentions a special plan for both islands published on 24 April 1842, an earlier text this row does not cover. A new island-wide framework followed in 1863.",
  },
  {
    name: "Guanabacoa normal school founding decree",
    nameLocal: "Decreto de fundación de la Escuela Normal de Guanabacoa",
    instrument: {"type":"decree","reference":"Decreto de fundación de la Escuela Normal de Guanabacoa, publicado el 21 de septiembre de 1857"},
    yearStart: 1857,
    yearEnd: 1868,
    active: false,
    types: ["teacher-reform"],
    pops: ["teachers"],
    summary: "Established a normal school managed by the Piarist order in Guanabacoa to train primary school teachers.",
    yearUrl: "https://www.eumed.net/rev/caribe/2017/08/formacion-maestros-cuba.html",
    yearExpect: ["21 de septiembre de 1857","decreto de fundación de la primera Escuela Normal"],
    statusUrl: "https://revistas.udenar.edu.co/index.php/rhec/article/download/6014/7606",
    statusExpect: ["Su labor tuvo lugar hasta 1868","sobrevino su clausura"],
    note: "Second read: yearEnd 1868 added. Two histories date the closure: the school did not open the 1868-1869 year for lack of municipal fees and closed with the outbreak of the independence war. No closure instrument was found; the end is the closure itself.",
  },
  {
    name: "Colonial public instruction reform of 1863",
    nameLocal: "Real Decreto de 15 de julio de 1863",
    instrument: {"type":"decree","reference":"Real Decreto de 15 de julio de 1863, Plan de Instrucción Pública para la isla de Cuba, Gaceta de Madrid 210"},
    yearStart: 1863,
    active: false,
    types: ["governance","access","tvet"],
    pops: ["primary","secondary","tertiary"],
    summary: "Set a plan of public instruction for Cuba covering primary, secondary, higher and professional education, and made elementary schooling compulsory.",
    yearUrl: "https://www.boe.es/gazeta/dias/1863/07/29/pdfs/GMD-1863-210.pdf",
    yearExpect: ["1863","plan de estudios","isla de Cuba"],
    statusUrl: "https://www.boe.es/gazeta/dias/1880/06/24/pdfs/GMD-1880-176.pdf",
    statusExpect: ["Quedan derogadas","plan de estudios de 15 de Julio de 1863"],
    note: "The 1880 royal decree explicitly repealed conflicting parts of the 1863 framework. The repeal clause is partial and a full replacement date was not located.",
  },
  {
    name: "Colonial regulation of primary instruction",
    nameLocal: "Reglamento de Instrucción Primaria de la Isla de Cuba",
    instrument: {"type":"decree","reference":"Reglamento Orgánico de la Instrucción Primaria en Cuba, de 10 de noviembre de 1871"},
    yearStart: 1871,
    active: false,
    types: ["governance","access"],
    pops: ["primary"],
    summary: "Regulated primary school provision and required rural or seasonal schools for small settlements.",
    yearUrl: "https://www.boe.es/gazeta/dias/1894/04/21/pdfs/GMD-1894-111.pdf",
    yearExpect: ["Noviembre de 1871","reglamento orgánico","Escuelas de campo"],
    statusUrl: "https://www.govinfo.gov/content/pkg/SERIALSET-04083_00_00/pdf/SERIALSET-04083_00_00.pdf",
    statusExpect: ["December 6, 1899, with the view of reorganizing completely primary","superintendent of schools of Cuba"],
    note: "The 1894 Gaceta de Madrid cites and applies the 10 November regulation. The military report documents the end of the colonial framework. A later gazette also cites a royal approval in 1881, so the exact succession and repeal date are unresolved.",
  },
  {
    name: "Colonial secondary and higher education reorganization",
    nameLocal: "Real Decreto de 18 de junio de 1880",
    instrument: {"type":"decree","reference":"Real Decreto de 18 de junio de 1880, Gaceta de Madrid 176 de 24 de junio de 1880"},
    yearStart: 1880,
    yearEnd: 1900,
    active: false,
    types: ["governance","teacher-reform"],
    pops: ["secondary","tertiary","teachers"],
    summary: "Extended Spanish secondary and university rules to Cuba, reorganized faculty appointments and changed the organization of secondary institutes.",
    yearUrl: "https://www.boe.es/gazeta/dias/1880/06/24/pdfs/GMD-1880-176.pdf",
    yearExpect: ["Madrid 18 de Junio de 1880","estudios de segunda enseñanza y los de Facultad"],
    statusUrl: "https://www.govinfo.gov/content/pkg/SERIALSET-04083_00_00/pdf/SERIALSET-04083_00_00.pdf",
    statusExpect: ["period of reorganization for all of the branches","orders No. 266, No. 267"],
    note: "The December plan implemented the June regime. Varona’s report identifies orders 266 and 267 of 1900 as the new framework for the university and secondary institutes.",
  },
  {
    name: "Municipal primary school funding from direct-tax surcharges",
    nameLocal: "Real Decreto de 9 de abril de 1886",
    instrument: {"type":"decree","reference":"Real Decreto de 9 de abril de 1886, Gaceta de Madrid 104 de 14 de abril de 1886"},
    yearStart: 1886,
    active: false,
    types: ["financing","governance"],
    pops: ["primary","teachers"],
    summary: "Required Cuban municipalities to pay primary school staff, materials and school debts from direct-tax surcharges, held in provincial primary education funds.",
    yearUrl: "https://www.boe.es/gazeta/dias/1886/04/14/pdfs/GMD-1886-104.pdf",
    yearExpect: ["Madrid 9 de Abril de 1886","recargos sobre las contribuciones directas"],
    statusUrl: "https://www.govinfo.gov/content/pkg/SERIALSET-04083_00_00/pdf/SERIALSET-04083_00_00.pdf",
    statusExpect: ["the central government has to meet all the expenses of public instruction","with the general funds of the island"],
    note: "The royal decree prescribed a municipal financing mechanism. Varona reported that the central government was paying education expenses from general funds by 1900. I did not find a named instrument that ended the surcharge regime.",
  },
  {
    name: "Founding decree for the higher normal schools in Havana",
    nameLocal: "Real Decreto de 19 de junio de 1890",
    instrument: {"type":"decree","reference":"Real Decreto de 19 de junio de 1890, Gaceta de Madrid 174 de 23 de junio de 1890"},
    yearStart: 1890,
    active: false,
    types: ["teacher-reform","access"],
    pops: ["teachers","women-girls"],
    summary: "Created separate higher normal schools in Havana for men and women training as primary school teachers.",
    yearUrl: "https://www.boe.es/gazeta/dias/1890/06/23/pdfs/GMD-1890-174.pdf",
    yearExpect: ["Madrid 19 de Junio de 1890","se crean dos Escuelas Normales Superiores"],
    statusUrl: "https://www.rmhe.somehide.org/index.php/revista/article/download/43/53/2219",
    statusExpect: ["desaparecido con la instauración oficial","en 1899"],
    note: "The royal decree established two schools in Cuba and two in Puerto Rico. The historical article dates the disappearance of colonial normal schooling to the U.S. occupation in 1899. No closure instrument was found.",
  },

  // Round 12 historical landmarks.
  {
    name: "Varona reform of the University of Havana",
    nameLocal: "Orden Militar núm. 266",
    instrument: {"type":"decree","reference":"Orden Militar 266 de 30 de junio de 1900, Gaceta de La Habana de 5 de julio de 1900"},
    yearStart: 1900,
    active: false,
    types: ["governance","tvet"],
    pops: ["tertiary"],
    summary: "Reorganized the University of Havana into three faculties and established schools for engineering, agronomy and teacher training.",
    yearUrl: "https://www.mpiwg-berlin.mpg.de/sites/default/files/migrated/p302_3.pdf",
    yearExpect: ["militar nº 266 de fecha 30 de junio de 1900","Plan Varona"],
    statusUrl: "https://www.medigraphic.com/pdfs/medisan/mds-2016/mds163t.pdf",
    statusExpect: ["estructura organizativa","Ley de Reforma de la Enseñanza Superior en Cuba"],
    note: "The 1900 order covered the university. Subsequent statutes changed the faculties before the 1962 nationwide reform. No single date for full replacement of the order was established.",
  },
  {
    name: "Varona secondary education reform",
    nameLocal: "Orden Militar núm. 267",
    instrument: {"type":"decree","reference":"Orden Militar 267 de 30 de junio de 1900"},
    yearStart: 1900,
    yearEnd: 1939,
    active: false,
    types: ["governance","curriculum"],
    pops: ["secondary"],
    summary: "Reorganized secondary institutes, set a four-year baccalaureate and emphasized science in the course of study.",
    yearUrl: "https://dialnet.unirioja.es/descarga/articulo/9060932.pdf",
    yearExpect: ["Orden Militar No. 267","30 de junio de 1900"],
    statusUrl: "https://portal.amelica.org/ameli/jatsRepo/286/2861120009/2861120009.pdf",
    statusExpect: ["Plan Guzmán","Decreto Presidencial No. 1911","1900 hasta 1939"],
    note: "Order 267 applied to secondary education separately from the university order. The historical study identifies Presidential Decree 1911 as replacing the secondary plan.",
  },
  {
    name: "Commercial schools founding decree",
    nameLocal: "Decreto 563 de 1927",
    instrument: {"type":"decree","reference":"Decreto 563 de 2 de marzo de 1927, Gaceta Oficial de 19 de abril de 1927"},
    yearStart: 1927,
    active: false,
    types: ["tvet","governance"],
    pops: ["secondary","tertiary"],
    summary: "Created elementary commercial schools and a higher school of commerce.",
    yearUrl: "https://ufdcimages.uflib.ufl.edu/AA/00/06/35/88/00004/bc1921193602.pdf",
    yearExpect: ["563 de 2 de marzo de 1927","Escuelas Elementales y Superior de Comercio"],
    statusUrl: "https://obtienearchivo.bcn.cl/obtienearchivo?id=documentos%2F10221.1%2F27442%2F1%2F214396.pdf&origen=BDigital",
    statusExpect: ["75 de 15 de Marzo de 1934","Escuela Profesional de Comercio de La Habana"],
    note: "The 1943 U.S. education bulletin distinguishes the reorganization of the higher school in 1933 from the replacement of the elementary schools by professional schools in 1934. There is no single verified end year for the full 1927 decree.",
  },
  {
    name: "University of Havana autonomy decree",
    nameLocal: "Decreto 2059 de 1933",
    instrument: {"type":"decree","reference":"Decreto 2059 de 6 de octubre de 1933, Gaceta Oficial de 9 de octubre de 1933"},
    yearStart: 1933,
    yearEnd: 1935,
    active: false,
    types: ["governance"],
    pops: ["tertiary"],
    summary: "Granted the University of Havana autonomy over its academic and administrative affairs.",
    yearUrl: "https://www.latinamericanstudies.org/book/movimiento-estudiantil.pdf",
    yearExpect: ["Decreto No. 2059","6 de octubre de 1933"],
    statusUrl: "https://ufdcimages.uflib.ufl.edu/AA/00/06/82/07/00055/Revista%20BNJM_1967_enero-marzo.pdf",
    statusExpect: ["Decreto-Ley de 2 de julio","se declaraba en suspenso","Decreto Presidencial de 6 de octubre de 1933"],
    note: "The Biblioteca Nacional history documents the indefinite suspension of the 1933 instrument in 1935. The different autonomy framework adopted in 1936 is treated separately.",
  },
  {
    name: "Suspension of University of Havana autonomy",
    nameLocal: "Decreto-Ley de 2 de julio de 1935",
    instrument: {"type":"decree","reference":"Decreto-Ley de 2 de julio de 1935"},
    yearStart: 1935,
    yearEnd: 1936,
    active: false,
    types: ["governance"],
    pops: ["tertiary"],
    summary: "Suspended University of Havana autonomy and placed the university directly under the education secretariat.",
    yearUrl: "https://ufdcimages.uflib.ufl.edu/AA/00/06/82/07/00055/Revista%20BNJM_1967_enero-marzo.pdf",
    yearExpect: ["Decreto-Ley de 2 de julio de 1935","dependencia de la referida Secretaría de Educación"],
    statusUrl: "https://ufdcimages.uflib.ufl.edu/AA/00/06/82/07/00055/Revista%20BNJM_1967_enero-marzo.pdf",
    statusExpect: ["20 de marzo de 1936","Autonomía Universitaria"],
    note: "The national library history identifies the 1935 suspension and the 1936 decree-law under which autonomy was restored.",
  },
  {
    name: "Guzmán secondary education reform",
    nameLocal: "Decreto Presidencial 1911 de 1939",
    instrument: {"type":"decree","reference":"Decreto Presidencial 1911 de 14 de agosto de 1939"},
    yearStart: 1939,
    yearEnd: 1941,
    active: false,
    types: ["governance","curriculum"],
    pops: ["secondary"],
    summary: "Regulated secondary institutes and expanded the baccalaureate to five years, with separate arts and science options in the final year.",
    yearUrl: "https://www.eumed.net/rev/caribe/2020/01/institutos-ensenanza-cuba.html",
    yearExpect: ["1939","Plan Guzmán","Decreto Presidencial No. 1911"],
    statusUrl: "https://www.eumed.net/rev/caribe/2020/01/institutos-ensenanza-cuba.html",
    statusExpect: ["Este último a su vez fue desplazado en 1941 por el Plan Remos"],
    note: "The Cuban historical study identifies the 1939 decree and names the 1941 successor. The 1943 U.S. education bulletin independently describes the original framework and its replacement.",
  },
  {
    name: "Remos secondary education reform",
    nameLocal: "Decreto Presidencial 2323 de 1941",
    instrument: {"type":"decree","reference":"Decreto Presidencial 2323 de 20 de agosto de 1941"},
    yearStart: 1941,
    active: false,
    types: ["governance","curriculum"],
    pops: ["secondary"],
    summary: "Reorganized secondary institutes, changed entry requirements, and revised the baccalaureate’s course of study.",
    yearUrl: "https://www.eumed.net/rev/caribe/2020/01/institutos-ensenanza-cuba.html",
    yearExpect: ["2323 del 20 de agosto de 1941","Plan Remos"],
    statusUrl: "https://www.eumed.net/rev/caribe/2020/01/institutos-ensenanza-cuba.html",
    statusExpect: ["Plan Remos, que sería el tercero","se mantuvo en vigor hasta la llegada del triunfo revolucionario"],
    note: "The historical study identifies the end of the pre-revolutionary framework. It does not establish the exact date on which the new system displaced all parts of the 1941 decree.",
  },

  // Historical additions through 1969.
  // Existing catalog entries skipped as duplicates:
  // cuba-education-system and cuba-ley-de-nacionalizacion-general-y-gratuita-de-la-1961
  // cuba-literacy-campaign, cuba-circulos-infantiles-y-aulas-de-preescolar-1961
  // cuba-ley-680-de-reforma-integral-de-la-ensenanza-1959
  // cuba-ley-de-reforma-de-la-ensenanza-superior-1962
  // cuba-escuelas-para-maestros-primarios-plan-minas-1962
  {
    name: "Public schools under Military Order 226", nameLocal: "Orden Militar núm. 226",
    instrument: {"type":"decree","reference":"Orden Militar 226 de 6 de diciembre de 1899"},
    yearStart: 1899, yearEnd: 1900, active: false,
    types: ["governance","access"], pops: ["primary"],
    summary: "Organized public primary schools under the U.S. military government and set rules for school administration and teacher pay.",
    yearUrl: "https://www.govinfo.gov/content/pkg/SERIALSET-04083_00_00/pdf/SERIALSET-04083_00_00.pdf",
    yearExpect: ["civil order No. 226, Headquarters Division of Cuba, December 6, 1899"],
    statusUrl: "https://www.govinfo.gov/content/pkg/SERIALSET-04083_00_00/pdf/SERIALSET-04083_00_00.pdf",
    statusExpect: ["order No. 226, series of 1899, which preceded the present school law"],
    note: "The military governor’s 1901 report identifies Order 226 as the previous school law and traces its replacement to Order 279 and its revised publication as Order 368 in 1900.",
  },
  {
    name: "Public schools under Military Order 368", nameLocal: "Orden Militar núm. 368",
    instrument: {"type":"decree","reference":"Orden Militar 368, serie de 1900"},
    yearStart: 1900, yearEnd: 1909, active: false,
    types: ["governance","teacher-reform"], pops: ["primary","teachers"],
    summary: "Organized public schools into districts and placed school administration and teacher appointments under boards of education.",
    yearUrl: "https://www.govinfo.gov/content/pkg/SERIALSET-04083_00_00/pdf/SERIALSET-04083_00_00.pdf",
    yearExpect: ["In August, 1900, the time of the publication of this order","order No. 368","Each board of education shall have the management and control of the public schools"],
    statusUrl: "https://ufdcimages.uflib.ufl.edu/AA/00/06/82/07/00069/Revista%20BNJM_1972_enero-abril.pdf",
    statusExpect: ["909, suplanta","orden 368"],
    note: "The military governor’s report identifies Order 368 as the revised publication of Order 279. The José Martí National Library journal’s bibliography of Cuban education dates its replacement to the first republican school law of June 1909.",
  },
  {
    name: "Normal Schools Creation Law", nameLocal: "Ley sobre creación de Escuelas Normales",
    instrument: {"type":"law","reference":"Ley de 16 de marzo de 1915"},
    yearStart: 1915, yearEnd: 1959, active: false,
    types: ["teacher-reform"], pops: ["teachers","primary"],
    summary: "Established normal schools to prepare primary teachers.",
    yearUrl: "https://somehide.org/wp-content/uploads/2024/10/RHMEvol12n24-606.pdf",
    yearExpect: ["16 de marzo de 1915","Ley sobre creación de Escuelas Normales en Cuba"],
    statusUrl: "https://www.eumed.net/rev/caribe/2017/08/formacion-maestros-cuba.html",
    statusExpect: ["se declaran extinguidas las antiguas Escuelas Normales de Maestros","680 de 24 de diciembre de 1959"],
    note: "Cuban education historians distinguish the 1959 legal abolition under Law 680 from the later closure of the schools and replacement by the Minas-Topes-Tarará training model.",
  },
  {
    name: "Ana Betancourt education plan for rural women", nameLocal: "Plan de educación para campesinas Ana Betancourt",
    instrument: {"type":"program"},
    yearStart: 1961, active: false,
    types: ["tvet","adult-ed"], pops: ["rural","women-girls"],
    summary: "Offered rural women training in sewing and dressmaking.",
    yearUrl: "https://repositorio.cepal.org/server/api/core/bitstreams/7cbadab9-c79f-4d2b-ad56-c1dc43e5522e/content",
    yearExpect: ["a principios de 1961 el plan de educación","Ana Betancourt"],
    note: "CEPAL dates the launch to 1961. Accounts describe graduation cohorts and later rural training schools. A closure or successor for the national plan remains unverified. Round 7: Historical accounts describe rural students graduating and continuing community work. No dated national closure or successor was verified. Round 9: CEPAL’s overview and contemporary coverage in Cuba Socialista identify cohorts and rural training after the launch. Neither dates national closure or a successor for the program.",
  },
  {
    name: "Higher Institute of Education (creation resolution)",
    nameLocal: "Resolución Ministerial núm. 10349",
    instrument: {"type":"decree","reference":"Resolución Ministerial núm. 10349 de 20 de abril de 1960"},
    yearStart: 1960,
    yearEnd: 1963,
    active: false,
    types: ["teacher-reform"],
    pops: ["teachers"],
    summary: "Created the Higher Institute of Education as the ministry's body for training and upgrading serving teachers, with experimental centers for teaching research.",
    yearUrl: "https://www.eumed.net/libros-gratis/2013a/1295/trabajo-metodologico.html",
    yearExpect: ["Resolución Ministerial No.10349 del 20 de abril del año 1960","Instituto Superior de Educación"],
    statusUrl: "https://www.eumed.net/libros-gratis/2011b/975/975.pdf",
    statusExpect: ["1963 mediante la R/M 237/63","se reorganizó la institución y se denominó Instituto de Superación Educacional"],
    urls: ["https://www.redalyc.org/pdf/1815/181522340010.pdf"],
    note: "A history of in-service education names Resolution 237/63 as the reorganization of the original institute. Ciencias Holguín independently identifies the 1963 successor and distinguishes the subsequent Instituto de Perfeccionamiento Educacional.",
  },
  {
    name: "Worker and Peasant Faculties", nameLocal: "Facultades Obreras y Campesinas",
    instrument: {"type":"program"},
    yearStart: 1962, active: true,
    types: ["adult-ed","access"], pops: ["secondary"],
    summary: "Offers upper secondary education to adults through the worker and peasant faculties.",
    yearUrl: "https://publicaciones.filo.uba.ar/sites/publicaciones.filo.uba.ar/files/Historia%20de%20la%20Educaci%C3%B3n%20Popular%20en%20Latinoam%C3%A9rica_interactivo.pdf",
    yearExpect: ["1 de febrero de 1962 nació la primera Facultad Obrera y Campesina"],
    statusUrl: "https://siteal.iiep.unesco.org/pais/cuba",
    statusExpect: ["constituye el nivel medio superior para personas adultas"],
    note: "The education history identifies the first faculty opening in 1962. The current SITEAL country profile identifies the faculties as Cuba’s upper secondary adult education pathway.",
  },
  {
    name: "School-to-Countryside Plan", nameLocal: "Plan La Escuela al Campo",
    instrument: {"type":"program"},
    yearStart: 1966, active: false,
    types: ["curriculum","tvet"], pops: ["secondary"],
    summary: "Combined school instruction with periods of agricultural work for secondary students.",
    yearUrl: "https://investigacion.utpl.edu.ec/sites/default/files/2023-12/La%20investigacio%CC%81n%20al%20servicio%20Tomo%20II%20interactivo%20%281%29.pdf",
    yearExpect: ["Plan la Escuela al Campo","forma piloto en 1966"],
    note: "Sources distinguish field placements (escuela al campo) from permanent rural boarding schools (escuelas en el campo). Later reports describe suspensions and relaunches; a documented nationwide end or current national authorization for the original plan remains unverified. Round 7: Later work-study accounts distinguish the rural placements from boarding schools. They do not fix a nationwide termination of the original placement program. Round 9: Granma’s coverage of reuse of rural school facilities concerns the boarding-school model. Accounts of temporary agricultural placements still do not identify a national end or current mandate for the original plan.",
  },

  { name: 'First School Law of the Republic', nameLocal: 'Primera Ley Escolar de la República de Cuba', instrument: { type: 'law', reference: 'Ley de 8 de junio de 1909' }, yearStart: 1909, active: false, types: ['governance'], pops: ['primary'], summary: 'Set the basic rules for primary education in the Republic of Cuba.', yearUrl: MINED_HISTORY, yearExpect: ['8 de Junio de 1909 fue aprobada la Primera Ley Escolar'], note: "Held: Historical sources detail amendments in 1911, 1916, 1918 and under the 1937 Teaching Law. Searches found no text establishing full replacement or repeal. Second pass: The University of Oviedo and Cienfuegos school histories trace amendments and expansion of the law, without identifying a full repeal by the 1937 or 1959 reforms. Round 7: The histories reviewed establish later amendments and school laws. No source names a specific year when the earlier school law was fully replaced. Round 9: The Cienfuegos schooling history distinguishes the 1909 law, intervening legislation, and the 1937 Teaching Law. It does not state that the 1937 law replaced the 1909 law in full or give a repeal date." },
  { name: 'Teaching Law of 1937', nameLocal: 'Ley Docente de 1937', instrument: { type: 'law', reference: 'Ley Docente de enero de 1937' }, yearStart: 1937, active: false, types: ['governance'], pops: ['all'], summary: 'Legislated on the autonomy of the University of Havana, reorganized primary and secondary education and set up the National Council of Education and Culture.', yearUrl: MINED_HISTORY, yearExpect: ['La Ley Docente de enero de 1937'], note: "Held: MINED's history describes the law. Searches in the 1959 reform and 1961 nationalization records found no clause naming its repeal or a date for full replacement. Second pass: University historical collections and the 1959 text document the education reorganization. The reviewed material does not identify a clause repealing the Teaching Law in full. Round 7: Historical accounts describe the 1937 and 1959 frameworks, without establishing full replacement of the Teaching Law. Round 9: The Cienfuegos history and sources on Law 680 and school nationalization document the later changes. The reviewed texts do not identify the effective replacement of the Teaching Law as a whole." },
  { name: 'Higher Education Reform Law (1962)', nameLocal: 'Ley de Reforma de la Enseñanza Superior', instrument: { type: 'law', reference: 'Ley de 10 de enero de 1962' }, yearStart: 1962, active: true, types: ['governance'], pops: ['tertiary'], summary: 'Reforms higher education; the Education Ministry\'s November 2026 draft Education Law would repeal it.', yearUrl: MINED_DRAFT, yearExpect: ['Ley de Reforma de la Ensenanza Superior, de 10 de enero de 1962'], statusUrl: MINED_DRAFT, statusExpect: ['Ley de Reforma de la Ensenanza Superior, de 10 de enero de 1962'], note: 'No official text of the 1962 law was found online, so the summary states only what the draft law says about it. The draft\'s repeal clause is the evidence that it is in force. ' + RECHECK },
  { name: 'Primary teacher schools (Minas-Topes-Tarará plan)', nameLocal: 'Escuelas para Maestros Primarios (plan Minas-Topes-Tarará)', instrument: { type: 'program' }, yearStart: 1962, active: false, types: ['teacher-reform'], pops: ['teachers'], summary: 'Replaced the normal schools with primary teacher schools on a five-year plan taught at Minas del Frío, Topes de Collantes and Tarará.', yearUrl: MINED_TEACHER_HISTORY, yearExpect: ['en 1962, con la clausura de las Escuelas Normales', 'plan conocido como Minas-Topes-Tarará'], statusUrl: 'https://www.eumed.net/rev/caribe/2017/08/formacion-maestros-cuba.html', statusExpect: ['los planes de escuelas Minas, Topes, Tarará (1961-1974)', 'escuelas formadoras de maestros primarios (1974- 1998)'], note: 'Cuban education researchers date the model’s replacement by provincial primary teacher schools to 1974. MINED’s official history gives 1962 as the formal creation year and places the provincial transition in the early 1970s. The study dates the start of the model to 1961.', yearEnd: 1974 },
  { name: 'Workers\' Technical Training (Decree-Law 45)', nameLocal: 'Decreto-Ley 45 De la Capacitación Técnica de los Trabajadores', instrument: { type: 'decree', reference: 'Decreto-Ley 45 de 17 de julio de 1981' }, yearStart: 1981, yearEnd: 2018, active: false, types: ['tvet', 'adult-ed'], pops: ['all'], summary: 'Regulated the technical training of workers until Decree-Law 350/2017 replaced it.', yearUrl: DL_350_2017, yearExpect: ['Derogar el Decreto Ley No. 45 de 17 de julio de 1981'], statusUrl: DL_350_2017, statusExpect: ['Derogar el Decreto Ley No. 45 de 17 de julio de 1981', 'Gaceta Oficial No.13 Extraordinaria de 13 de febrero de 2018'], note: 'Decree-Law 350/2017 (third final provision) repeals Decree-Law 45 of 17 July 1981. Decree-Law 350 was signed on 25 October 2017 and published in Gaceta Oficial No. 13 Extraordinaria of 13 February 2018, so the repeal took effect in 2018.' },
  { name: 'Creation and aims of trade schools (Decree 151)', nameLocal: 'Decreto 151 De la Creación y Objetivos de las Escuelas de Oficios', instrument: { type: 'decree', reference: 'Decreto 151 de 17 de mayo de 1989' }, yearStart: 1989, yearEnd: 2021, active: false, types: ['tvet'], pops: ['secondary'], summary: 'Created a network of trade schools to bring under-schooled young people to the primary or secondary level and prepare them for work.', yearUrl: GOC_2021_O85, yearExpect: ['Dejar sin efecto el Decreto 151', 'de 17 de mayo de 1989'], statusUrl: GOC_2021_O85, statusExpect: ['Dejar sin efecto el Decreto 151'], note: 'Decree 44/2021 (GOC-2021-O85) leaves Decree 151 of 17 May 1989 without effect.' },
  { name: 'Emergency primary teacher training', nameLocal: 'Formación emergente de maestros primarios', instrument: { type: 'program' }, yearStart: 2000, yearEnd: 2009, active: false, types: ['teacher-reform'], pops: ['primary', 'teachers'], summary: 'Trained primary and later lower secondary teachers in an intensive one-year course, after which trainees taught while continuing their studies in in-person sessions.', yearUrl: MINED_TEACHER_HISTORY, yearExpect: ['desde el curso 2000-2001 a variantes emergentes'], statusUrl: MINED_TEACHER_HISTORY, statusExpect: ['cierre del plan de estudio de formacion emergente de maestros primarios en el 2009'], note: 'MINED\'s teacher training history: started in the 2000-2001 school year; the primary teacher plan closed in 2009.' },
  { name: 'Postgraduate Education Regulation (Resolution 132/2004)', nameLocal: 'Resolución 132/2004. Reglamento de Educación de Posgrado de la República de Cuba', instrument: { type: 'decree', reference: 'Resolución 132 (MES), 6/07/2004' }, yearStart: 2004, yearEnd: 2019, active: false, types: ['governance'], pops: ['tertiary'], summary: 'Put the Regulation of Postgraduate Education of the Republic of Cuba in force until Resolution 140/2019 replaced it.', yearUrl: RES_140_2019, yearExpect: ['Resolucion No. 132 del Ministro de Educacion Superior, del 6 de julio de 2004'], statusUrl: RES_140_2019, statusExpect: ['Se derogan las resoluciones No. 132'], note: 'Resolution 140/2019 (third final provision) repeals Resolution 132 of 6 July 2004 and its 2009 amendment.' },
  { name: 'Continuing education model of higher education (Resolution 138/2019)', nameLocal: 'Resolución 138/2019. Modelo de Formación Continua de la Educación Superior', instrument: { type: 'decree', reference: 'Resolución 138 (MES), 18/07/2019' }, yearStart: 2019, active: true, types: ['governance'], pops: ['tertiary'], summary: 'Defines the continuing education model of Cuban higher education: broad undergraduate degrees, preparation for employment at the workplace, and postgraduate education.', yearUrl: 'https://www.mes.gob.cu/wp-content/uploads/2024/12/Resolucion-1382019_Modelo-de-Formacion-Continua.pdf', yearExpect: ['Resolucion No.138 de fecha 18 de julio de 2019'], statusUrl: MES_DOCS, statusExpect: ['Resolucion 138/2019_Modelo de Formacion Continua'], note: 'MES lists it among its postgraduate norms on its current documents page (posted December 2024).' },
  { name: 'Comprehensive Sexuality Education Program (Resolution 16/2021)', nameLocal: 'Programa de Educación Integral en Sexualidad con enfoque de género y derechos sexuales y reproductivos en el Sistema Nacional de Educación', instrument: { type: 'program', reference: 'Resolución 16/2021 (MINED), 26/02/2021' }, yearStart: 2021, active: false, types: ['curriculum'], pops: ['primary', 'secondary', 'teachers'], summary: 'Approved an updated national sexuality education program covering gender, sexual rights and reproductive rights, whose rollout the ministry postponed and had not begun by 2026.', yearUrl: RES_16_2021, yearExpect: ['RESOLUCIÓN No. 16 /2021', '26 dias del mes de febrero del 2021'], statusUrl: 'https://www.ipscuba.net/sociedad/biopoliticas-lgbtiq-en-cuba-cambios-que-no-pueden-esperar/', statusExpect: ['se pospusiera la implementación de la Resolución 16/2021', 'actualizada en el 2022, pero aún sin implementarse en la actualidad'], note: 'The 2026 IPS Cuba analysis explicitly identifies the postponed resolution and cites the MINED official’s announcement. The 2025 Council of Ministers’ complementary program does not name Resolution 16/2021 or state that its rollout began.', status: 'approved' },
  { name: 'Workplace child care centers (casitas infantiles)', nameLocal: 'Resolución 58/2021. Casitas Infantiles', instrument: { type: 'decree', reference: 'Resolución 58/2021 (MINED), GOC-2021-550-O62' }, yearStart: 2021, active: true, types: ['early-childhood'], pops: ['early-childhood'], summary: 'Sets rules for opening and running small child care centers (casitas infantiles) in enterprises, budget units, cooperatives, joint ventures and political or mass organizations.', yearUrl: 'https://www.mined.gob.cu/wp-content/uploads/2022/03/goc-2021-o62.pdf', yearExpect: ['RESOLUCION 58/2021', 'Casitas Infantiles'], statusUrl: 'https://www.granma.cu/cuba/2025-04-14/mas-casitas-infantiles-para-los-ninos-de-villa-clara-14-04-2025-22-04-41', statusExpect: ['Resolución 58/2021 del Ministerio de Educación', 'apertura y su funcionamiento'], note: 'Granma, the Communist Party\'s official newspaper, names Resolution 58/2021 as the governing rule while reporting new workplace child care centers in April 2025.' },
  { name: 'Third Improvement of the National Education System', nameLocal: 'Tercer Perfeccionamiento del Sistema Nacional de Educación', instrument: { type: 'plan' }, yearStart: 2017, active: true, types: ['curriculum', 'governance'], pops: ['all'], summary: 'Makes management, the curriculum and the work of schools more flexible and adapted to local context, with more weight for students, families and communities.', statusUrl: MINED_HISTORY, statusExpect: ['En la actualidad se lleva a cabo el tercer Perfeccionamiento'], yearUrl: 'https://www.granma.cu/cuba/2017-05-22/breves-apuntes-sobre-el-nivel-medio-22-05-2017-10-05-57', yearExpect: ['22 de mayo de 2017', 'tercer perfeccionamiento del sistema nacional de enseñanza', 'a partir de septiembre'], note: 'Granma reported the ministry\'s first rollout of curriculum changes in September 2017. This dates implementation in schools. The ministry\'s history page identifies the reform as ongoing.' },
  // Round 7 research across all periods.
  {
    name: "First Improvement of the National Education System",
    nameLocal: "Primer Perfeccionamiento del Sistema Nacional de Educación",
    instrument: {"type":"plan"},
    yearStart: 1975,
    yearEnd: 1987,
    active: false,
    types: ["governance","curriculum"],
    pops: ["all"],
    summary: "Reorganized the education system and revised study plans and teaching materials.",
    yearUrl: "https://www.granma.cu/cuba/2018-06-21/redimensionar-la-ensenanza-con-calidad-21-06-2018-14-06-44",
    yearExpect: ["1975: Primer perfeccionamiento del sistema de educación"],
    statusUrl: "https://www.granma.cu/cuba/2018-06-21/redimensionar-la-ensenanza-con-calidad-21-06-2018-14-06-44",
    statusExpect: ["1987: Segundo perfeccionamiento del sistema de educación"],
    note: "Granma’s national timeline names the first and second system-wide reforms and dates both.",
  },
  {
    name: "Second Improvement of the National Education System",
    nameLocal: "Segundo Perfeccionamiento del Sistema Nacional de Educación",
    instrument: {"type":"plan"},
    yearStart: 1987,
    yearEnd: 2017,
    active: false,
    types: ["governance","curriculum"],
    pops: ["all"],
    summary: "Revised study plans, teaching programs and texts in the second national education reform.",
    yearUrl: "https://www.granma.cu/cuba/2018-06-21/redimensionar-la-ensenanza-con-calidad-21-06-2018-14-06-44",
    yearExpect: ["1987: Segundo perfeccionamiento del sistema de educación"],
    statusUrl: "https://www.granma.cu/cuba/2017-05-22/breves-apuntes-sobre-el-nivel-medio-22-05-2017-10-05-57",
    statusExpect: ["tercer perfeccionamiento del sistema nacional de enseñanza","a partir de septiembre"],
    note: "The successor’s work began before 2017. The end year uses the 2017 rollout in schools, consistent with the catalog’s entry for the third reform.",
  },
  {
    name: "Youth Computing and Electronics Clubs",
    nameLocal: "Joven Club de Computación y Electrónica",
    instrument: {"type":"program"},
    yearStart: 1987,
    active: true,
    types: ["digital-inclusion","tvet"],
    pops: ["all"],
    summary: "Offers community-based courses and access to computing and electronics facilities, with priority for children and young people.",
    yearUrl: "https://www.granma.cu/cuba/2021-09-08/los-joven-club-de-computacion-creados-por-fidel-extienden-su-alcance-08-09-2021-10-09-34",
    yearExpect: ["8 de septiembre de 1987","Joven Club de Computación y Electrónica"],
    statusUrl: "https://www.granma.cu/cuba/2024-05-29/joven-club-de-computacion-estrechan-vinculos-con-la-familia-cubana-29-05-2024-10-05-00",
    statusExpect: ["director nacional de los JCCE","cursos de formación"],
  },
  {
    name: "University for All",
    nameLocal: "Universidad para Todos",
    instrument: {"type":"program"},
    yearStart: 2000,
    active: true,
    types: ["adult-ed","access"],
    pops: ["all"],
    summary: "Broadcasts educational courses on national television for the general public.",
    yearUrl: "https://www.granma.cu/cuba/2018-06-21/redimensionar-la-ensenanza-con-calidad-21-06-2018-14-06-44",
    yearExpect: ["2000: Comienza","Universidad para todos"],
    statusUrl: "https://www.granma.cu/file/pdf/2025/01/22/G_2025012206.pdf",
    statusExpect: ["Universidad para todos","2025"],
    note: "The official newspaper’s historical account dates launch and its 2025 schedule lists the program.",
  },
  {
    name: "Educational Channel",
    nameLocal: "Canal Educativo",
    instrument: {"type":"program"},
    yearStart: 2002,
    active: true,
    types: ["access","adult-ed"],
    pops: ["all"],
    summary: "Broadcasts lessons, courses and cultural programming for schools and the general public.",
    yearUrl: "https://www.granma.cu/granmad/2002/10/31/nacional/articulo09.html",
    yearExpect: ["31/10/2002","El Canal Educativo inicia sus transmisiones"],
    statusUrl: "https://www.granma.cu/file/pdf/2025/01/22/G_2025012206.pdf",
    statusExpect: ["Canal Educativo","2025"],
    note: "Granma reported the launch in 2002 and lists the channel in its national 2025 schedule.",
  },

  // Round 8 second read: Resoluciones Ministeriales 17/98, 86/98 and 120/2010 of the
  // Ministry of Higher Education removed as out of scope. They set academic operating
  // rules (study in the distance mode, enrollment, progression, withdrawal, academic
  // records); they create no institution, program or right.
  {
    name: "University of Havana autonomy restoration decree-law",
    nameLocal: "Decreto-Ley de 20 de marzo de 1936",
    instrument: {"type":"decree","reference":"Decreto-Ley de 20 de marzo de 1936"},
    yearStart: 1936,
    active: false,
    types: ["governance"],
    pops: ["tertiary"],
    summary: "Restored university autonomy at the University of Havana after its suspension in 1935.",
    yearUrl: "https://ufdcimages.uflib.ufl.edu/AA/00/06/82/07/00055/Revista%20BNJM_1967_enero-marzo.pdf",
    yearExpect: ["20 de marzo de 1936","Autonomía Universitaria"],
    statusUrl: "https://centroconvivencia.org/wp-content/uploads/2024/08/REVISTA-CONVIVENCIA-No100-CARTA-PAGINAS.pdf",
    statusExpect: ["Ley de Reforma de la Enseñanza Superior","desapareció la autonomía universitaria"],
    note: "The Biblioteca Nacional history dates the restoration decree. The history of the 1962 overhaul identifies the end of the autonomous governance model. It does not establish the effective cessation date of this specific 1936 decree.",
  },
  {
    name: "Volunteer Teachers",
    nameLocal: "Maestros Voluntarios",
    instrument: {"type":"program"},
    yearStart: 1959,
    active: false,
    types: ["teacher-reform","access"],
    pops: ["primary","rural","teachers"],
    summary: "Recruited and trained volunteers to teach in remote communities.",
    yearUrl: "https://www.mined.gob.cu/formacion-pedagogica/formacion-del-personal-pedagogico/",
    yearExpect: ["En el propio 1959 se hizo un llamado","así nacieron los Maestros Voluntarios"],
    statusUrl: "https://www.marxists.org/espanol/tematica/partidos/cuba/pcc/1er-congreso/informe-del-cc-al-1er-congreso.pdf",
    statusExpect: ["maestros voluntarios","más tarde se organizaron en la Brigada de Maestros de Vanguardia"],
    urls: ["https://obtienearchivo.bcn.cl/obtienearchivo?id=documentos%2F10221.1%2F66549%2F2%2F184690.pdf&origen=BDigital"],
    note: "MINED dates the recruitment call to 1959, before the first training cohorts of 1960. The first PCC congress report traces the volunteers into the Frank País brigade. A December 1963 speech reports that most remaining volunteers made up the brigade by then, without giving the effective transfer date.",
  },
];

await author({ country: 'cuba', label, dup: DUP, drop: DROP, kept: K, gaps: G });
