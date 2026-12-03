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
// Gaceta Oficial No. 78 of 18/09/2026 (Labor Code, MINED Resolution 31/2026, MES Resolution
// 56/2026). SITEAL attached the whole edition to nid 5261.
const GOC_2026_O78 = 'https://siteal.iiep.unesco.org/sites/default/files/sit_accion_files/resolucion_31-2026._metodologia_para_la_evaluacion_de_los_resultados_del_trabajo_del_personal_docente.pdf';
// Gaceta Oficial No. 29 Extraordinaria of 17/06/2014 (2014 Labor Code and its resolutions).
// SITEAL attached the whole edition to nid 4016. MES Resolution 66/2014 starts on PDF page 90
// and MINED Resolution 160/2014 on PDF page 81.
const GOC_2014_EX29 = 'https://siteal.iiep.unesco.org/sites/default/files/sit_accion_files/cuba_codigo_de_trabajo_1.pdf';
const RECHECK = 'Recheck after the National Assembly vote expected 2026-12-17.';
// Gaceta Oficial No. 52 of 12/11/2014 with MINED Resolution 238/2014 (school evaluation).
const RES_238_2014 = 'https://siteal.iiep.unesco.org/sites/default/files/sit_accion_files/11161.pdf';
// MES Resolution 47/2022 (undergraduate teaching regulation), hosted by SITEAL.
const RES_47_2022 = 'https://siteal.iiep.unesco.org/sites/default/files/sit_accion_files/cuba_resolucion47-2022.pdf';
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
  if (h === 'www.directoriocubano.com') return "Gaceta Oficial de la República de Cuba (Directorio Cubano copy)";
  if (h === "publicaciones.filo.uba.ar") return "Universidad de Buenos Aires";
  if (h === "somehide.org") return "Revista Mexicana de Historia de la Educación";
  if (h === "ufdcimages.uflib.ufl.edu") return "Revista de la Biblioteca Nacional José Martí (University of Florida copy)";
  if (h === "www.govinfo.gov") return "U.S. Congressional Serial Set (Military Governor of Cuba report)";
  if (h.endsWith('mined.gob.cu')) return 'Ministerio de Educación (MINED)';
  if (h.endsWith('mes.gob.cu')) return 'Ministerio de Educación Superior (MES)';
  if (h.endsWith('granma.cu')) return 'Granma';
  if (h === 't.me' && url.includes('/UCLVCU')) return 'Universidad Central Marta Abreu de Las Villas';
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
  { nid: 2879, name: 'COVID-19 curriculum and evaluation adjustments (Resolution 97/2020)', nameLocal: 'Resolución 97/2020. Ajustes curriculares y de evaluación ante la COVID-19', instrument: { type: 'decree', reference: 'Resolución 97/2020 (MINED), GOC-2020-O43' }, yearStart: 2020, yearEnd: 2020, active: false, types: ['assessment', 'curriculum'], pops: ['all'], summary: 'Changes the school evaluation regulation for the 2019-2020 school year only, after COVID-19 closures, and moves untaught content into the 2020-2021 programs.', yearUrl: 'http://www.mined.gob.cu/wp-content/uploads/2020/06/goc-2020-o43.pdf', yearExpect: ['Resolucion No. 97 /2020'], statusUrl: 'http://www.mined.gob.cu/wp-content/uploads/2020/06/goc-2020-o43.pdf', statusExpect: ['La Resolucion es solo aplicable en el curso escolar 2019-2020'], note: 'Its first final provision limits it to the 2019-2020 school year.' },
  { nid: 3314, name: 'Comprehensive Education Reform Law (Law 680)', nameLocal: 'Ley 680 de Reforma Integral de la Enseñanza', instrument: { type: 'law', reference: 'Ley 680 de 23 de diciembre de 1959' }, yearStart: 1959, active: true, types: ['governance', 'tvet'], pops: ['all'], summary: 'Sets the organization and aims of the national education system and creates trade schools, technological schools and institutes, basic secondary schools and primary teacher schools.', yearUrl: MINED_DRAFT, yearExpect: ['Ley 680 "De reforma integral de la enseñanza", de 23 de diciembre de 1959'], statusUrl: MINED_DRAFT, statusExpect: ['Derogar la Ley 680'], note: 'MINED\'s November 2026 draft Education Law would repeal Law 680, so it is in force. ' + RECHECK },
  { nid: 3315, name: 'School Regulation (Resolution 357/2015)', nameLocal: 'Resolución 357/2015. Reglamento Escolar', instrument: { type: 'decree', reference: 'Resolución 357/2015 (MINED), Gaceta Oficial No. 36 Ordinaria de 9/09/2015' }, yearStart: 2015, active: true, types: ['governance'], pops: ['primary', 'secondary'], summary: 'Sets the duties, rights, obligations and prohibitions of students in every education subsystem except preschool, and the disciplinary measures for those who break them.', yearUrl: 'http://www.mined.gob.cu/wp-content/uploads/2019/04/10-Reglamento-Escolar-RM-357-2015.pdf', yearExpect: ['RESOLUCION No. 357 /2015', 'REGLAMENTO ESCOLAR'], note: "Held: A search for 2024-2026 school regulations found a circulating 2024-2025 copy without a checkable ministry or gazette publication. The MINED adult education resource is undated. Second pass: The circulating 2024-2025 copy reproduces RM 357/2015, and 2025 reporting identifies it as the school regulation. No dated official application or authenticated revised text was located. Round 7: The gazette archive confirms the 2015 resolution. A recent official application of that specific school regulation remains missing." },
  { nid: 3316, name: 'Training and development of the qualified workforce (Decree 364)', nameLocal: 'Decreto 364 De la formación y desarrollo de la fuerza de trabajo calificada', instrument: { type: 'decree', reference: 'Decreto 364 de 8 de octubre de 2019, Gaceta Oficial No. 10 Ordinaria de 6/02/2020' }, yearStart: 2019, active: true, types: ['tvet', 'governance'], pops: ['secondary', 'tertiary'], summary: 'Sets the duties of state bodies, local governments, enterprises and non-state employers in vocational guidance and in training qualified workers, and creates a national commission for it.', yearUrl: 'http://www.mined.gob.cu/wp-content/uploads/2020/02/GOC-2020-O10.pdf', yearExpect: ['DECRETO No. 364', '8 días del mes de octubre de 2019'], note: "Held: Searches for Decreto 364 in the gazette, labor ministry and official press did not find a later instrument that applies it. Keeping the October 2019 signing date from the text. Second pass: Checked Cuba’s UNESCO education reporting and subsequent labor gazette provisions for the vocational commission. The report predates the new labor framework and later provisions do not identify the decree. Round 7: The current legal and labor searches located the original decree and general training provisions. They did not identify a current application or repeal of Decree 364." },
  { nid: 3317, name: 'School Evaluation System Regulation (Resolution 238/2014)', nameLocal: 'Resolución 238/2014. Reglamento para la aplicación del Sistema de Evaluación Escolar', instrument: { type: 'decree', reference: 'Resolución 238/2014 (MINED), Gaceta Oficial No. 52 Ordinaria de 12/11/2014' }, yearStart: 2014, active: true, types: ['assessment'], pops: ['all'], summary: 'Sets how students are evaluated, graded and promoted in the national education system, from early childhood to adult and teacher education.', yearUrl: RES_238_2014, yearExpect: ['RESOLUCIÓN No. 238/2014', '12 de noviembre de 2014'], note: "Held: Searched the gazette and MINED for a 2025 or 2026 evaluation regulation. The verified amendment found applies to the 2019-2020 school year only. Second pass: A June 2025 draft update identifies the resolution but carries an unsigned instrument number. The gazetted 2025-2026 school calendar does not adopt the draft or name the 2014 regulation. Round 7: The 2025 updating text circulated as a draft and the legal indexes point to 2014. An enacted update or current application of Resolution 238 remains missing." },
  { nid: 3326, name: 'Education Ministry Inspection System Regulation (2008)', nameLocal: 'Resolución 120/2008. Reglamento del Sistema de Inspección del Ministerio de Educación', instrument: { type: 'decree', reference: 'Resolución 120/2008 (MINED), 19/06/2008' }, yearStart: 2008, yearEnd: 2010, active: false, types: ['governance'], pops: ['all'], summary: 'Regulated the Education Ministry\'s inspection system, which checks how provincial and municipal education offices and schools apply national education policy.', yearUrl: 'https://siteal.iiep.unesco.org/sites/default/files/sit_accion_files/11163.pdf', yearExpect: ['RESOLUCIÓN MINISTERIAL No. 120/08', '19 de junio del 2008'], statusUrl: 'https://siteal.iiep.unesco.org/sites/default/files/sit_accion_files/cuba_resolucion_ndeg_239_de_2010_reglamento_del_sistema_de_inspeccion_del_ministerio_de_educacion.pdf', statusExpect: ['Derogar la Resolucion Ministerial No. 120'], note: 'Repealed by Resolution 239/2010 (fourth resolution clause).' },
  { nid: 3329, name: 'Higher Education Law (Law 1307)', nameLocal: 'Ley 1307 de Enseñanza Superior', instrument: { type: 'law', reference: 'Ley 1307 de 29 de julio de 1976 (concordada, GOC-2026-340-ES5)' }, yearStart: 1976, active: true, types: ['governance'], pops: ['tertiary'], summary: 'Lists Cuba\'s national higher education institutions and their affiliations in its 2026 text and requires newly created institutions to be called universities.', yearUrl: 'https://siteal.iiep.unesco.org/sites/default/files/sit_accion_files/ley_1307-_concordada_2026.pdf', yearExpect: ['Ley 1307, de 29 de julio de 1976'], statusUrl: 'https://siteal.iiep.unesco.org/sites/default/files/sit_accion_files/ley_1307-_concordada_2026.pdf', statusExpect: ['GOC-2026-340-ES5'], note: 'The June 2026 consolidated text shows articles 1, 2, 4 and 8 repealed by Decree-Law 369/2018 and article 5 (the institution list) last amended by Decree-Law 116/2026. The summary describes what remains.' },
  { nid: 3335, name: 'Drug Use Prevention Education Program 2016-2025', nameLocal: 'Programa educativo dirigido a la prevención del consumo de drogas en el Sistema Nacional de Educación 2016-2025', instrument: { type: 'program', reference: 'Resolución 15/2019 (MINED)' }, yearStart: 2019, yearEnd: 2025, active: false, types: ['curriculum'], pops: ['primary', 'secondary'], summary: 'Sets a drug use prevention program for every level of the national education system, built on values education and life skills, for 2016-2025.', yearUrl: MINED_DOCS, yearExpect: ['Resolución 15/2019 del Ministerio de Educación', 'Programa Educativo, dirigido a la prevención del consumo de drogas'], statusUrl: 'http://www.mined.gob.cu/wp-content/uploads/2020/01/RM-15-2019-.pdf', statusExpect: ['implementado en el periodo 2016-2025'], note: 'Resolution 15/2019 created the program (MINED documents page; the PDF cover, an image, reads "Resolución No. 15/2019" under a title that ends in 2016-2025). Its time frame is 2016-2025 (section "Dimensión temporal"), so yearStart is the resolution year. The term in its title has passed and no extension was found.' },
  { nid: 3711, name: 'Mission of the Higher Education Ministry (Decree-Law 43/2021)', nameLocal: 'Decreto-Ley 43/2021 De la Misión del Ministerio de Educación Superior', instrument: { type: 'decree', reference: 'Decreto-Ley 43/2021, GOC-2021-O96' }, yearStart: 2021, active: true, types: ['governance'], pops: ['tertiary'], summary: 'Sets the mission of the Higher Education Ministry: to propose and then direct policy on higher, postgraduate and cadre education and on science and innovation in universities.', yearUrl: 'https://www.mined.gob.cu/wp-content/uploads/2021/08/goc-2021-o96.pdf', yearExpect: ['Decreto-Ley 43/2021', 'mision del Ministerio de Educacion Superior'], note: "Held: MES Resolution 17/2025 cited the decree-law before Law 186/2026 set out a renamed higher education ministry and a new mission. The 2026 law does not expressly repeal Decree-Law 43 or clarify which parts still apply. Second pass: Reviewed the 2026 administrative organization law and the gazette chronology for the ministry. The new institutional framework does not name this decree-law in its repeal provisions. Round 7: The new administration law assigns functions to the higher education ministry. Searches through its related records did not locate a formal disposition naming Decree-Law 43." },
  { nid: 3732, name: 'Education Ministry Inspection System Regulation (2010)', nameLocal: 'Resolución 239/2010. Reglamento del Sistema de Inspección del Ministerio de Educación', instrument: { type: 'decree', reference: 'Resolución Ministerial 239/2010 (MINED), Gaceta Oficial No. 53 Ordinaria de 21/12/2010' }, yearStart: 2010, active: true, types: ['governance'], pops: ['all'], summary: 'Regulates the Education Ministry\'s inspection system, which controls and advises provincial and municipal education offices, pedagogical universities and schools.', yearUrl: 'https://siteal.iiep.unesco.org/sites/default/files/sit_accion_files/cuba_resolucion_ndeg_239_de_2010_reglamento_del_sistema_de_inspeccion_del_ministerio_de_educacion.pdf', yearExpect: ['RESOLUCION MINISTERIAL No. 239/2010'], note: "Held: The 2026 gazette refers generically to the applicable school inspection and control system but does not identify Resolution 239/2010. No later instrument naming the resolution was found. Second pass: The 2026 education bill and the ministry’s indexed inspection materials discuss oversight. No current operative reference to RM 239/2010 or named replacement was found. Round 7: The ministry's inspection material and recent gazette references do not supply an operative citation of Resolution 239/2010." },
  { nid: 3733, name: 'Worker Training (Decree-Law 350)', nameLocal: 'Decreto-Ley 350 De la Capacitación de los Trabajadores', instrument: { type: 'decree', reference: 'Decreto-Ley 350/2017, GOC-2018-55-EX13' }, yearStart: 2017, active: true, types: ['tvet', 'adult-ed'], pops: ['all'], summary: 'Regulates the training of workers and the branch schools and training centers of state bodies, local governments and enterprises.', yearUrl: DL_350_2017, yearExpect: ['DECRETO LEY No. 350', '25 dias del mes de octubre de 2017'], note: "Held: Searched labor ministry, gazette and official press for application of Decree-Law 350 after the 2026 Labor Code. The code does not name the decree-law. Second pass: Read the named repeals in the new Labor Code and searched the related gazette implementing provisions. They do not identify Decree-Law 350 or date its replacement. Round 7: Searches of the 2026 labor framework and official training materials did not identify a repeal or continued implementation of Decree-Law 350 by number." },
  { nid: 3736, name: 'Reopening of teacher training schools (Resolution 151/2010)', nameLocal: 'Resolución 151/2010. Apertura de centros para la formación de maestros primarios, educadoras preescolares y maestros de la Educación Especial', instrument: { type: 'decree', reference: 'Resolución 151/2010 (MINED), 30/07/2010' }, yearStart: 2010, yearEnd: 2014, active: false, types: ['teacher-reform'], pops: ['teachers'], summary: 'Opened upper secondary schools that train primary teachers, preschool educators and special education teachers, and set their admission requirements and study plans.', yearUrl: 'https://siteal.iiep.unesco.org/sites/default/files/sit_accion_files/cuba_resolucion_ministerial_ndeg_151_de_2010_aprueba_apertura_de_centros_para_la_formacion_de_maestros_primarios_y_educadores_preescolares_y_maestros_de_la_educacion_especial.pdf', yearExpect: ['RESOLUCION MINISTERIAL No. 151/2010', '30 dias del mes de julio de 2010'], statusUrl: RES_238_2014, statusExpect: ['Derogar las resoluciones No. 120', 'la No.151 de fecha 30 de julio de 2010'], note: 'Resolution 238/2014 (sixth clause) repeals Resolution 151 of 30 July 2010. The schools it reopened, the escuelas pedagógicas, still operate (MINED teacher training pages).' },
  { nid: 3737, name: 'New training model for trade schools (Resolution 127/2021)', nameLocal: 'Resolución 127/2021. Nuevo modelo de formación y actualización de los planes de estudio de las escuelas de oficios', instrument: { type: 'decree', reference: 'Resolución 127/2021 (MINED), GOC-2021-O85' }, yearStart: 2021, active: true, types: ['tvet', 'inclusive-ed'], pops: ['secondary'], summary: 'Sets a new training model and updated study plans for trade schools that prepare students with special educational needs for a trade and for work.', yearUrl: GOC_2021_O85, yearExpect: ['Resolucion 127/2021'], note: "Held: Searches for the resolution and trade-school model found the 2021 gazette and catalog copies. No current application or replacement of Resolution 127/2021 was found. Second pass: The 2021 gazette distinguishes the decree ordering a new model from the ministerial resolution that sets it. The later official coverage found does not name the resolution. Round 7: The gazette confirms the original model. The recent education coverage located does not establish use of Resolution 127 specifically or identify a successor." },
  { nid: 4008, name: 'Educate Your Child', nameLocal: 'Programa Educa a tu Hijo', instrument: { type: 'program' }, yearStart: 1992, active: true, types: ['early-childhood'], pops: ['early-childhood'], summary: 'Runs non-institutional early childhood education in which health and education staff and community volunteers prepare families to stimulate their children\'s development at home, from pregnancy to age six.', yearUrl: MINED_ECE, yearExpect: ['hasta el ano 1992 fueron atendidos por la Educacion Primaria', 'denominado Programa Educa a tu Hijo'], statusUrl: 'https://www.mined.gob.cu/primera-infancia/no-institucional/', statusExpect: ['la modalidad no institucional para la atencion educativa a los ninos de la Primera Infancia es el Programa Educa a tu Hijo'], note: 'MINED\'s early childhood history says the home-based approach researched in mountain areas was generalized in 1992 as Programa Educa a tu Hijo. No creating instrument found.' },
  { nid: 4010, name: 'Child care centers and preschool classrooms', nameLocal: 'Círculos Infantiles y aulas de preescolar', instrument: { type: 'program' }, yearStart: 1961, active: true, types: ['early-childhood'], pops: ['early-childhood'], summary: 'Provides state child care centers for children aged 1 to 6, with priority for children of working mothers, and preschool classrooms in primary schools for children aged 5 to 6.', yearUrl: MINED_ECE, yearExpect: ['el ano 1961 se crean los primeros circulos infantiles'], statusUrl: 'https://www.mined.gob.cu/primera-infancia/institucional/', statusExpect: ['tienen prioridad para su ingreso los hijos de madres trabajadoras'], note: 'MINED dates the first círculos infantiles to 1961. No creating instrument found.' },
  { nid: 4016, name: 'Procedure for evaluating university professors (2014)', nameLocal: 'Resolución 66/2014. Procedimiento para la Evaluación de los Profesores Universitarios', instrument: { type: 'decree', reference: 'Resolución 66/2014 (MES), 16/06/2014' }, yearStart: 2014, yearEnd: 2026, active: false, types: ['teacher-reform'], pops: ['tertiary', 'teachers'], summary: 'Set the procedure for evaluating the work of university professors in the higher education system.', yearUrl: `${GOC_2014_EX29}#page=90`, yearExpect: ['Resolución No. 66/2014', 'RESOLUCIÓN No. 66/14'], statusUrl: GOC_2026_O78, statusExpect: ['Derogar la Resolucion 66, de 16 de junio de 2014', 'Resolucion 56/2026'], note: 'MES Resolution 56/2026 (GOC-2026-O78, second final provision) repeals Resolution 66 of 16 June 2014. SITEAL attaches the whole Gaceta Oficial No. 29 Extraordinaria of 17 June 2014 (Labor Code edition); the resolution starts on PDF page 90.' },
  { nid: 4355, name: 'Undergraduate teaching regulation (Resolution 47/2022)', nameLocal: 'Resolución 47/2022. Reglamento organizativo del proceso docente y de dirección del trabajo docente y metodológico para las carreras universitarias', instrument: { type: 'decree', reference: 'Resolución 47/2022 (MES), 27/05/2022' }, yearStart: 2022, active: true, types: ['governance'], pops: ['tertiary'], summary: 'Regulates university students\' progress from enrollment to graduation and how undergraduate teaching is planned, organized, run and checked.', yearUrl: RES_47_2022, yearExpect: ['REGLAMENTO ORGANIZATIVO DEL PROCESO DOCENTE', '27 dias del mes de mayo de 2022'], statusUrl: 'https://t.me/s/UCLVCU?before=2243', statusExpect: ['Resolución 47/2022 en su artículo 241', 'oferta de asignaturas electivas para el curso escolar 2025-2026'], note: 'The undergraduate vice-rectorate of Universidad Central Marta Abreu de Las Villas explicitly applied article 241 when offering electives for the 2025-2026 academic year. Its dated institutional channel post is no. 2234.' },
  { nid: 4720, name: 'Mission of the Education Ministry (Decree-Law 374/2019)', nameLocal: 'Decreto-Ley 374/2019 De la Misión del Ministerio de Educación', instrument: { type: 'decree', reference: 'Decreto-Ley 374/2019, GOC-2019-407-O29' }, yearStart: 2019, active: true, types: ['governance'], pops: ['all'], summary: 'Sets the mission of the Education Ministry: to propose and then direct state policy for education from early childhood to the upper secondary level.', yearUrl: 'https://siteal.iiep.unesco.org/sites/default/files/sit_accion_files/decreto_374.2019.pdf', yearExpect: ['DECRETO-LEY No. 374/2019', '17 de abril de 2019'], note: "Held: Law 186/2026 now states the Education Ministry mission in article 77. Its repeal list does not name Decree-Law 374 and no source was found clarifying which provisions remain in effect. Second pass: Read the newer gazette’s ministry articles and repeal list. The 2026 law assigns updated functions but does not identify a repeal or retained provisions of Decree-Law 374. Round 7: Law 186 assigns ministry responsibilities, and the later legal material reviewed does not record the disposition of Decree-Law 374." },
  { nid: 4752, name: 'Education Ministry school feeding plan', nameLocal: 'Plan del MINED para la Alimentación Escolar', instrument: { type: 'plan', reference: 'Resolución Ministerial 67/2021 (MINED)' }, yearStart: 2021, active: true, types: ['school-feeding'], pops: ['early-childhood', 'primary', 'secondary'], summary: 'Sets the Education Ministry\'s school feeding plan, under which schools carry out interventions on the food and nutrition problems of children.', yearUrl: MINED_DOCS, yearExpect: ['(RM 67/2021)'], note: "Held: The MINED legal framework identifies Resolution 67/2021. Searches by resolution number and plan title found no operative text or recent ministry report confirming this particular plan. Second pass: A 2022 UNICEF nutrition report identifies RM 67/2021. More recent WFP reporting documents school meals without identifying work under the specific MINED resolution. Round 7: Recent school-meal reporting identifies food assistance to schools without linking it to Resolution 67/2021." },
  { nid: 5260, name: 'Procedure for non-state child care, language, tutoring and typing services (Resolution 30/2026)', nameLocal: 'Resolución 30/2026', instrument: { type: 'decree', reference: 'Resolución 30/2026 (MINED), GOC-2026-477-O71' }, yearStart: 2026, active: true, types: ['governance'], pops: ['all'], summary: 'Updates the requirements and oversight procedure for private providers of child care, language classes, tutoring, shorthand and typing, and repeals Resolutions 15/2022 and 66/2024.', yearUrl: 'https://siteal.iiep.unesco.org/sites/default/files/sit_accion_files/goc-2026.pdf', yearExpect: ['RESOLUCION 30/ 2026'], statusUrl: 'https://siteal.iiep.unesco.org/sites/default/files/sit_accion_files/goc-2026.pdf', statusExpect: ['RESOLUCION 30/ 2026', 'Derogar la Resoluciones No. 15 de 2022 y No. 66 de 2024'], note: 'A September 2026 instrument; current law text.' },
  { nid: 5261, name: 'Methodology for evaluating teaching staff (Resolution 31/2026)', nameLocal: 'Resolución 31/2026. Metodología para la evaluación de los resultados del trabajo del personal docente', instrument: { type: 'decree', reference: 'Resolución 31/2026 (MINED), GOC-2026-545-O78' }, yearStart: 2026, active: true, types: ['teacher-reform'], pops: ['teachers'], summary: 'Sets the indicators and procedure for the evaluation certificate that rates the work of teaching staff in the national education system, replacing the 2014 methodology.', yearUrl: GOC_2026_O78, yearExpect: ['RESOLUCION 31/2026'], statusUrl: GOC_2026_O78, statusExpect: ['RESOLUCION 31/2026', 'Derogar la Resolucion 160, de fecha 16 de junio de 2014'], note: 'A September 2026 instrument; current law text. It repeals Resolution 160/2014 (gap row).' },
  { nid: 5265, name: 'Postgraduate Education Regulation (Resolution 140/2019)', nameLocal: 'Resolución 140/2019. Reglamento de la Educación de Posgrado de la República de Cuba', instrument: { type: 'decree', reference: 'Resolución 140/2019 (MES), 18/07/2019' }, yearStart: 2019, active: true, types: ['governance'], pops: ['tertiary'], summary: 'Regulates all postgraduate education taken by Cuban or foreign graduates in Cuba and the postgraduate programs Cuban institutions teach abroad.', yearUrl: RES_140_2019, yearExpect: ['RESOLUCIÓN No. 140 /19', '18 dias del mes de julio de 2019'], statusUrl: MES_DOCS, statusExpect: ['Resolucion 140/2019_Reglamento de la Educacion de Posgrado'], note: 'MES lists it among its postgraduate norms on its current documents page (posted December 2024).' },
  { nid: 5266, name: 'Academic credit system for undergraduate programs (Resolution 17/2025)', nameLocal: 'Resolución 17/2025. Sistema de créditos académicos en pregrado', instrument: { type: 'decree', reference: 'Resolución 17/2025 (MES), GOC-2025-213-O48' }, yearStart: 2025, active: true, types: ['governance'], pops: ['tertiary'], summary: 'Introduces undergraduate credits for passed, recognized or exempted courses and successful final degree requirements to support mobility and recognition of studies.', yearUrl: 'https://siteal.iiep.unesco.org/sites/default/files/sit_accion_files/goc-2025-o48._sistema_de_creditos_pregrado.pdf', yearExpect: ['GOC-2025-213-O48', 'Conferir un sistema de creditos academicos'], statusUrl: 'https://siteal.iiep.unesco.org/sites/default/files/sit_accion_files/goc-2025-o48._sistema_de_creditos_pregrado.pdf', statusExpect: ['GOC-2025-213-O48'], note: 'A May 2025 instrument; current law text.' },
];

// ---------- gaps (national policies SITEAL lacks) ----------
const G = [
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
    note: "CEPAL dates the launch to 1961. Accounts describe graduation cohorts and later rural training schools. A closure or successor for the national plan remains unverified. Round 7: Historical accounts describe rural students graduating and continuing community work. No dated national closure or successor was verified.",
  },
  {
    name: "Higher Institute of Education (creation resolution)", nameLocal: "Resolución Ministerial núm. 10349",
    instrument: {"type":"decree","reference":"Resolución Ministerial núm. 10349 de 20 de abril de 1960"},
    yearStart: 1960, active: false,
    types: ["teacher-reform"], pops: ["teachers"],
    summary: "Created an institute to organize continuing training for teachers.",
    yearUrl: "https://www.eumed.net/libros-gratis/2013a/1295/trabajo-metodologico.html",
    yearExpect: ["Resolución Ministerial No.10349 del 20 de abril del año 1960","Instituto Superior de Educación"],
    note: "Two accounts identify 1963 as a name change, with conflicting names for the institute. The resolution’s repeal or current validity remains unverified. Round 7: Historical accounts describe the 1963 institutional renaming without identifying repeal or continuing application of the founding resolution.",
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
    note: "Sources distinguish field placements (escuela al campo) from permanent rural boarding schools (escuelas en el campo). Later reports describe suspensions and relaunches; a documented nationwide end or current national authorization for the original plan remains unverified. Round 7: Later work-study accounts distinguish the rural placements from boarding schools. They do not fix a nationwide termination of the original placement program.",
  },

  { name: 'First School Law of the Republic', nameLocal: 'Primera Ley Escolar de la República de Cuba', instrument: { type: 'law', reference: 'Ley de 8 de junio de 1909' }, yearStart: 1909, active: false, types: ['governance'], pops: ['primary'], summary: 'Set the basic rules for primary education in the Republic of Cuba.', yearUrl: MINED_HISTORY, yearExpect: ['8 de Junio de 1909 fue aprobada la Primera Ley Escolar'], note: "Held: Historical sources detail amendments in 1911, 1916, 1918 and under the 1937 Teaching Law. Searches found no text establishing full replacement or repeal. Second pass: The University of Oviedo and Cienfuegos school histories trace amendments and expansion of the law, without identifying a full repeal by the 1937 or 1959 reforms. Round 7: The histories reviewed establish later amendments and school laws. No source names a specific year when the earlier school law was fully replaced." },
  { name: 'Teaching Law of 1937', nameLocal: 'Ley Docente de 1937', instrument: { type: 'law', reference: 'Ley Docente de enero de 1937' }, yearStart: 1937, active: false, types: ['governance'], pops: ['all'], summary: 'Legislated on the autonomy of the University of Havana, reorganized primary and secondary education and set up the National Council of Education and Culture.', yearUrl: MINED_HISTORY, yearExpect: ['La Ley Docente de enero de 1937'], note: "Held: MINED's history describes the law. Searches in the 1959 reform and 1961 nationalization records found no clause naming its repeal or a date for full replacement. Second pass: University historical collections and the 1959 text document the education reorganization. The reviewed material does not identify a clause repealing the Teaching Law in full. Round 7: Historical accounts describe the 1937 and 1959 frameworks, without establishing full replacement of the Teaching Law." },
  { name: 'Volunteer Teachers', nameLocal: 'Maestros Voluntarios', instrument: { type: 'program' }, yearStart: 1959, active: false, types: ['teacher-reform', 'access'], pops: ['primary', 'rural', 'teachers'], summary: 'Called on lower and upper secondary students to go to remote areas to teach, creating the corps of volunteer teachers.', yearUrl: MINED_TEACHER_HISTORY, yearExpect: ['En el propio 1959 se hizo un llamado', 'así nacieron los Maestros Voluntarios'], note: "Held: Sources on the first brigade and the later Maestros Populares and pedagogical schools do not give a closure or replacement date for the volunteer program. Second pass: Checked historical studies and recollections for a transfer to Maestros Populares. They document recruitment and training cohorts without giving an end for the volunteer program. Round 7: Granma identifies graduation cohorts through June 1961. The cohort dates do not establish formal closure of the volunteer program." },
  { name: 'Higher Education Reform Law (1962)', nameLocal: 'Ley de Reforma de la Enseñanza Superior', instrument: { type: 'law', reference: 'Ley de 10 de enero de 1962' }, yearStart: 1962, active: true, types: ['governance'], pops: ['tertiary'], summary: 'Reforms higher education; the Education Ministry\'s November 2026 draft Education Law would repeal it.', yearUrl: MINED_DRAFT, yearExpect: ['Ley de Reforma de la Ensenanza Superior, de 10 de enero de 1962'], statusUrl: MINED_DRAFT, statusExpect: ['Ley de Reforma de la Ensenanza Superior, de 10 de enero de 1962'], note: 'No official text of the 1962 law was found online, so the summary states only what the draft law says about it. The draft\'s repeal clause is the evidence that it is in force. ' + RECHECK },
  { name: 'Primary teacher schools (Minas-Topes-Tarará plan)', nameLocal: 'Escuelas para Maestros Primarios (plan Minas-Topes-Tarará)', instrument: { type: 'program' }, yearStart: 1962, active: false, types: ['teacher-reform'], pops: ['teachers'], summary: 'Replaced the normal schools with primary teacher schools on a five-year plan taught at Minas del Frío, Topes de Collantes and Tarará.', yearUrl: MINED_TEACHER_HISTORY, yearExpect: ['en 1962, con la clausura de las Escuelas Normales', 'plan conocido como Minas-Topes-Tarará'], statusUrl: 'https://www.eumed.net/rev/caribe/2017/08/formacion-maestros-cuba.html', statusExpect: ['los planes de escuelas Minas, Topes, Tarará (1961-1974)', 'escuelas formadoras de maestros primarios (1974- 1998)'], note: 'Cuban education researchers date the model’s replacement by provincial primary teacher schools to 1974. MINED’s official history gives 1962 as the formal creation year and places the provincial transition in the early 1970s. The study dates the start of the model to 1961.', yearEnd: 1974 },
  { name: 'Workers\' Technical Training (Decree-Law 45)', nameLocal: 'Decreto-Ley 45 De la Capacitación Técnica de los Trabajadores', instrument: { type: 'decree', reference: 'Decreto-Ley 45 de 17 de julio de 1981' }, yearStart: 1981, yearEnd: 2018, active: false, types: ['tvet', 'adult-ed'], pops: ['all'], summary: 'Regulated the technical training of workers until Decree-Law 350/2017 replaced it.', yearUrl: DL_350_2017, yearExpect: ['Derogar el Decreto Ley No. 45 de 17 de julio de 1981'], statusUrl: DL_350_2017, statusExpect: ['Derogar el Decreto Ley No. 45 de 17 de julio de 1981', 'Gaceta Oficial No.13 Extraordinaria de 13 de febrero de 2018'], note: 'Decree-Law 350/2017 (third final provision) repeals Decree-Law 45 of 17 July 1981. Decree-Law 350 was signed on 25 October 2017 and published in Gaceta Oficial No. 13 Extraordinaria of 13 February 2018, so the repeal took effect in 2018.' },
  { name: 'Creation and aims of trade schools (Decree 151)', nameLocal: 'Decreto 151 De la Creación y Objetivos de las Escuelas de Oficios', instrument: { type: 'decree', reference: 'Decreto 151 de 17 de mayo de 1989' }, yearStart: 1989, yearEnd: 2021, active: false, types: ['tvet'], pops: ['secondary'], summary: 'Created a network of trade schools to bring under-schooled young people to the primary or secondary level and prepare them for work.', yearUrl: GOC_2021_O85, yearExpect: ['Dejar sin efecto el Decreto 151', 'de 17 de mayo de 1989'], statusUrl: GOC_2021_O85, statusExpect: ['Dejar sin efecto el Decreto 151'], note: 'Decree 44/2021 (GOC-2021-O85) leaves Decree 151 of 17 May 1989 without effect.' },
  { name: 'Emergency primary teacher training', nameLocal: 'Formación emergente de maestros primarios', instrument: { type: 'program' }, yearStart: 2000, yearEnd: 2009, active: false, types: ['teacher-reform'], pops: ['primary', 'teachers'], summary: 'Trained primary and later lower secondary teachers in an intensive one-year course, after which trainees taught while continuing their studies in in-person sessions.', yearUrl: MINED_TEACHER_HISTORY, yearExpect: ['desde el curso 2000-2001 a variantes emergentes'], statusUrl: MINED_TEACHER_HISTORY, statusExpect: ['cierre del plan de estudio de formacion emergente de maestros primarios en el 2009'], note: 'MINED\'s teacher training history: started in the 2000-2001 school year; the primary teacher plan closed in 2009.' },
  { name: 'Postgraduate Education Regulation (Resolution 132/2004)', nameLocal: 'Resolución 132/2004. Reglamento de Educación de Posgrado de la República de Cuba', instrument: { type: 'decree', reference: 'Resolución 132 (MES), 6/07/2004' }, yearStart: 2004, yearEnd: 2019, active: false, types: ['governance'], pops: ['tertiary'], summary: 'Put the Regulation of Postgraduate Education of the Republic of Cuba in force until Resolution 140/2019 replaced it.', yearUrl: RES_140_2019, yearExpect: ['Resolucion No. 132 del Ministro de Educacion Superior, del 6 de julio de 2004'], statusUrl: RES_140_2019, statusExpect: ['Se derogan las resoluciones No. 132'], note: 'Resolution 140/2019 (third final provision) repeals Resolution 132 of 6 July 2004 and its 2009 amendment.' },
  { name: 'School evaluation system (Resolution 120/2009)', nameLocal: 'Resolución 120/2009. Sistema de Evaluación Escolar', instrument: { type: 'decree', reference: 'Resolución 120 (MINED), 9/07/2009' }, yearStart: 2009, yearEnd: 2014, active: false, types: ['assessment'], pops: ['all'], summary: 'Put in force the evaluation system for students in the national education system until Resolution 238/2014 replaced it.', yearUrl: RES_238_2014, yearExpect: ['No. 120 de fecha 9 de julio de 2009, se puso en vigor el Sistema de Evaluacion'], statusUrl: RES_238_2014, statusExpect: ['Derogar las resoluciones No. 120'], note: 'Resolution 238/2014 states what Resolution 120 of 9 July 2009 did and repeals it (sixth clause).' },
  { name: 'Teaching staff evaluation methodology (Resolution 160/2014)', nameLocal: 'Resolución 160/2014. Metodología para la Evaluación de los resultados del trabajo del Personal Docente', instrument: { type: 'decree', reference: 'Resolución 160 (MINED), 16/06/2014' }, yearStart: 2014, yearEnd: 2026, active: false, types: ['teacher-reform'], pops: ['teachers'], summary: 'Set the methodology for evaluating the work of teaching staff in the national education system until Resolution 31/2026 replaced it.', yearUrl: `${GOC_2014_EX29}#page=81`, yearExpect: ['Resolución No. 160/2014', 'Gaceta Oficial No. 29 Extraordinaria de 17 de junio de 2014'], statusUrl: GOC_2026_O78, statusExpect: ['Derogar la Resolucion 160, de fecha 16 de junio de 2014', 'Resolucion 160 de la ministra de Educacion, de fecha 16 de junio de 2014'], note: 'Resolution 31/2026 (GOC-2026-O78, first final provision) repeals Resolution 160 of 16 June 2014. The original is in Gaceta Oficial No. 29 Extraordinaria of 17 June 2014 (PDF page 81 of SITEAL\'s copy).' },
  { name: 'Higher education teaching organization regulation (Resolution 111/2017)', nameLocal: 'Resolución 111/2017. Reglamento de Organización Docente de la Educación Superior', instrument: { type: 'decree', reference: 'Resolución 111 (MES), 27/10/2017' }, yearStart: 2017, yearEnd: 2022, active: false, types: ['governance'], pops: ['tertiary'], summary: 'Put in force the regulation on how teaching is organized in higher education until Resolution 47/2022 replaced it.', yearUrl: RES_47_2022, yearExpect: ['Resolucion No.111 de fecha 27 del mes de octubre de 2017'], statusUrl: RES_47_2022, statusExpect: ['Se derogan las resoluciones No.111'], note: 'Resolution 47/2022 (second final provision) repeals Resolution 111 of 27 October 2017.' },
  { name: 'Higher education teaching and methodological work regulation (Resolution 2/2018)', nameLocal: 'Resolución 2/2018. Reglamento del Trabajo Docente y Metodológico de la Educación Superior', instrument: { type: 'decree', reference: 'Resolución 2 (MES), 17/01/2018' }, yearStart: 2018, yearEnd: 2022, active: false, types: ['governance', 'teacher-reform'], pops: ['tertiary', 'teachers'], summary: 'Approved the regulation of teaching and methodological work in higher education until Resolution 47/2022 replaced it.', yearUrl: RES_47_2022, yearExpect: ['Resolucion No. 2 de fecha 17 de enero de 2018'], statusUrl: RES_47_2022, statusExpect: ['Se derogan las resoluciones No.111', 'fecha 17 de enero de 2018, y la No.56'], note: 'Resolution 47/2022 (second final provision) repeals Resolution 2 of 17 January 2018.' },
  { name: 'Continuing education model of higher education (Resolution 138/2019)', nameLocal: 'Resolución 138/2019. Modelo de Formación Continua de la Educación Superior', instrument: { type: 'decree', reference: 'Resolución 138 (MES), 18/07/2019' }, yearStart: 2019, active: true, types: ['governance'], pops: ['tertiary'], summary: 'Defines the continuing education model of Cuban higher education: broad undergraduate degrees, preparation for employment at the workplace, and postgraduate education.', yearUrl: 'https://www.mes.gob.cu/wp-content/uploads/2024/12/Resolucion-1382019_Modelo-de-Formacion-Continua.pdf', yearExpect: ['Resolucion No.138 de fecha 18 de julio de 2019'], statusUrl: MES_DOCS, statusExpect: ['Resolucion 138/2019_Modelo de Formacion Continua'], note: 'MES lists it among its postgraduate norms on its current documents page (posted December 2024).' },
  { name: 'Comprehensive Sexuality Education Program (Resolution 16/2021)', nameLocal: 'Programa de Educación Integral en Sexualidad con enfoque de género y derechos sexuales y reproductivos en el Sistema Nacional de Educación', instrument: { type: 'program', reference: 'Resolución 16/2021 (MINED), 26/02/2021' }, yearStart: 2021, active: false, types: ['curriculum'], pops: ['primary', 'secondary', 'teachers'], summary: 'Approved an updated national sexuality education program covering gender, sexual rights and reproductive rights, whose rollout the ministry postponed and had not begun by 2026.', yearUrl: RES_16_2021, yearExpect: ['RESOLUCIÓN No. 16 /2021', '26 dias del mes de febrero del 2021'], statusUrl: 'https://www.ipscuba.net/sociedad/biopoliticas-lgbtiq-en-cuba-cambios-que-no-pueden-esperar/', statusExpect: ['se pospusiera la implementación de la Resolución 16/2021', 'actualizada en el 2022, pero aún sin implementarse en la actualidad'], note: 'The 2026 IPS Cuba analysis explicitly identifies the postponed resolution and cites the MINED official’s announcement. The 2025 Council of Ministers’ complementary program does not name Resolution 16/2021 or state that its rollout began.', status: 'approved' },
  { name: 'Workplace child care centers (casitas infantiles)', nameLocal: 'Resolución 58/2021. Casitas Infantiles', instrument: { type: 'decree', reference: 'Resolución 58/2021 (MINED), GOC-2021-550-O62' }, yearStart: 2021, active: true, types: ['early-childhood'], pops: ['early-childhood'], summary: 'Sets rules for opening and running small child care centers (casitas infantiles) in enterprises, budget units, cooperatives, joint ventures and political or mass organizations.', yearUrl: 'https://www.mined.gob.cu/wp-content/uploads/2022/03/goc-2021-o62.pdf', yearExpect: ['RESOLUCION 58/2021', 'Casitas Infantiles'], statusUrl: 'https://www.granma.cu/cuba/2025-04-14/mas-casitas-infantiles-para-los-ninos-de-villa-clara-14-04-2025-22-04-41', statusExpect: ['Resolución 58/2021 del Ministerio de Educación', 'apertura y su funcionamiento'], note: 'Granma, the Communist Party\'s official newspaper, names Resolution 58/2021 as the governing rule while reporting new workplace child care centers in April 2025.' },
  { name: 'Third Improvement of the National Education System', nameLocal: 'Tercer Perfeccionamiento del Sistema Nacional de Educación', instrument: { type: 'plan' }, yearStart: 2017, active: true, types: ['curriculum', 'governance'], pops: ['all'], summary: 'Makes management, the curriculum and the work of schools more flexible and adapted to local context, with more weight for students, families and communities.', statusUrl: MINED_HISTORY, statusExpect: ['En la actualidad se lleva a cabo el tercer Perfeccionamiento'], yearUrl: 'https://www.granma.cu/cuba/2017-05-22/breves-apuntes-sobre-el-nivel-medio-22-05-2017-10-05-57', yearExpect: ['22 de mayo de 2017', 'tercer perfeccionamiento del sistema nacional de enseñanza', 'a partir de septiembre'], note: 'Granma reported the ministry\'s first rollout of curriculum changes in September 2017. This dates implementation in schools. The ministry\'s history page identifies the reform as ongoing.' },
  { name: 'Teaching staff evaluation for higher education (Resolution 56/2026)', nameLocal: 'Resolución 56/2026. Procedimiento para la evaluación del trabajo de los profesores del sistema de la educación superior', instrument: { type: 'decree', reference: 'Resolución 56/2026 (MES), GOC-2026-546-O78' }, yearStart: 2026, active: true, types: ['teacher-reform'], pops: ['tertiary', 'teachers'], summary: 'Sets the procedure for evaluating the work of professors in the higher education system, replacing the 2014 procedure.', yearUrl: GOC_2026_O78, yearExpect: ['Resolucion 56/2026', 'Procedimiento para la evaluacion del trabajo de los profesores del sistema de la educacion superior'], statusUrl: GOC_2026_O78, statusExpect: ['Resolucion 56/2026'], note: 'A September 2026 instrument; current law text.' },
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

  // Round 8 landmark audit.
  {
    name: "Higher Education Distance Learning Regulation", nameLocal: "Resolución Ministerial 17/98",
    instrument: {"type": "decree","reference": "Resolución Ministerial 17 de 16 de febrero de 1998, Ministerio de Educación Superior"},
    yearStart: 1998, yearEnd: 2010, active: false,
    types: ["governance","access"], pops: ["tertiary"],
    summary: "Renamed directed study as distance education and regulated the organization of university study in that mode.",
    yearUrl: "https://www.cibercuba.com/s/gacetaoficial/pdf/go_o_031_2010.pdf",
    yearExpect: ["la No. 17 de 16 de febrero de 1998"],
    statusUrl: "https://www.cibercuba.com/s/gacetaoficial/pdf/go_o_031_2010.pdf",
    statusExpect: ["la No. 17 de 16 de febrero de 1998","próximo curso escolar 2010-2011"],
    urls: ["https://www.cibercuba.com/s/gacetaoficial/resolucion-27-de-2003-de-aduana-general-de-la-republica"],
    note: "The 2010 gazette gives the full date and expressly repeals Resolution 17/98. The 2003 gazette reproduces its title and identifies it as the instrument that put the distance education regulation into force.",
  },
  {
    name: "Regular Higher Education Teaching Organization Regulation (1998)", nameLocal: "Resolución Ministerial 86/98",
    instrument: {"type": "decree", "reference": "Resolución Ministerial 86 de 6 de julio de 1998, Ministerio de Educación Superior"},
    yearStart: 1998, yearEnd: 2010, active: false,
    types: ["governance", "access"], pops: ["tertiary"],
    summary: "Regulated enrollment, progression and withdrawal in regular higher education courses.",
    yearUrl: "https://www.cibercuba.com/s/gacetaoficial/pdf/go_o_031_2010.pdf",
    yearExpect: ["No. 86 de 6 de julio de 1998"],
    statusUrl: "https://www.cibercuba.com/s/gacetaoficial/pdf/go_o_031_2010.pdf",
    statusExpect: ["Quedan derogadas la Resoluciones", "No. 86 de 6 de julio de 1998", "próximo curso escolar 2010-2011"],
    urls: ["https://www.directoriocubano.com/servicios/gaceta-oficial/2005/extraordinaria/30/"],
    note: "Resolution 107 of 2005 identifies the original rules for regular courses and amends the enrollment, progression and withdrawal chapters. Resolution 120 of 2010 names the 1998 instrument and expressly repeals it.",
  },
  {
    name: "Higher Education Teaching Organization Regulation (2010)", nameLocal: "Resolución Ministerial 120/2010",
    instrument: {"type": "decree","reference": "Resolución 120 de 13 de julio de 2010, Gaceta Oficial No. 31 Ordinaria"},
    yearStart: 2010, yearEnd: 2018, active: false,
    types: ["governance","access"], pops: ["tertiary"],
    summary: "Set rules for enrollment, courses, student progression and academic records across higher education study modes.",
    yearUrl: "https://www.cibercuba.com/s/gacetaoficial/pdf/go_o_031_2010.pdf",
    yearExpect: ["13 días del mes de julio de 2010","REGLAMENTO DE ORGANIZACIÓN DOCENTE DE LA EDUCACIÓN SUPERIOR"],
    statusUrl: "https://www.directoriocubano.com/servicios/gaceta-oficial/2018/ordinaria/13/",
    statusExpect: ["Quedan derogadas las resoluciones ministeriales No. 120","26 de abril de 2018","tres días de su publicación"],
    note: "Resolution 111 was signed in 2017 but entered into force three days after its April 2018 gazette publication.",
  },
];

await author({ country: 'cuba', label, dup: DUP, drop: DROP, kept: K, gaps: G });
