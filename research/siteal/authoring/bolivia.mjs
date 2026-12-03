// Authoring table for Bolivia: node research/siteal/authoring/bolivia.mjs
// Writes research/siteal/{triage,entries,gaps,held}/bolivia.json through scripts/siteal/author.mjs,
// which refuses URLs that are not in research/siteal/sources/bolivia.json with status 200 and
// holds any row without a yearUrl or statusUrl.
import { author } from '../../../scripts/siteal/author.mjs';

// Gaceta Oficial: the search listing by norm number shows the norm's number, date and summary.
// The norm text page (verGratis_gob) has no date in numbers, so years come from the listing.
const GZ = (n) => `https://www.gacetaoficialdebolivia.gob.bo/normas/busqueda?n=${n}`;
const GV = (id) => `https://www.gacetaoficialdebolivia.gob.bo/normas/verGratis_gob/${id}`;
const MA = (id) => `https://www.minedu.gob.bo/index.php?option=com_content&view=article&id=${id}`;
const MK = (id) => `https://www.minedu.gob.bo/index.php?option=com_k2&view=item&id=${id}`;
const SF = (f) => `https://siteal.iiep.unesco.org/sites/default/files/sit_accion_files/${f}`;

// Ministry of Education status sources:
// - Rendición Pública de Cuentas Final 2025 (the ministry's latest annual accountability report).
// - Normas Generales para la Gestión Educativa 2026 (RM 0001/2026), regular and alternative and
//   special education subsystems: current rules that cite the decrees and programs in force.
const RPC25 = 'https://www.minedu.gob.bo/files/transparencia/2025/RPC-_FINAL_GESTION_2025_1.pdf';
const NG26R = 'https://www.minedu.gob.bo/files/documentos-normativos/resoluciones-ministeriales/1_RM_0001_EDUCACIN_REGULAR.pdf';
const NG26A = 'https://www.minedu.gob.bo/files/documentos-normativos/resoluciones-ministeriales/0001_Educacion_Alternativa_y_Especial.pdf';
const PSDI21 = 'https://www.minedu.gob.bo/files/documentos-normativos/DGP/2023/PSDI_2021-2025.pdf';
const PSDI16 = SF('plan_sectorial_de_desarrollo_integral_de_educacion_para_el_vivir_bien_2016-_2020.pdf');
const RM0092 = SF('resolucion_ministerial_0092-2017._plan_sectorial_de_desarrollo_integral_de_educacion_para_el_vivir_bien_2016-2020.pdf');
const PDU21 = SF('plan_de_desarrollo_universitario_2021-2025.pdf');
// Talent program: the ministry's 2023 program document names RM 0795/2021 as the program regulation
// that followed RM 0884/2018; the scanned RM 0884/2018 (read by OCR) approves the program in its article 1.II.
const TALENT = 'https://www.minedu.gob.bo/files/publicaciones/veaye/dgee/09_Talento_Extraordinario.pdf';
const RM0884 = 'https://www.minedu.gob.bo/files/publicaciones/veaye/dgee/RM-884-2018-aprueba-programa-y-otros-talento-extraordinario.pdf';

function label(url) {
  const h = new URL(url).hostname;
  if (h === 'www.cambridge.org') return 'Revista de Historia Económica (Cambridge University Press)';
  if (h === 'www.infocalcbba.edu.bo') return 'Instituto Tecnológico INFOCAL Cochabamba';
  if (h === "www.derechoteca.com") return "Derechoteca (copy of Bolivian law)";
  if (h === "www.mariscalsucre.edu.bo") return "Escuela Superior de Formación de Maestros Mariscal Sucre";
  if (h === "usfx.bo") return "Universidad San Francisco Xavier de Chuquisaca";
  if (h === "www.umsa.bo") return "Universidad Mayor de San Andrés";
  if (h.endsWith('gacetaoficialdebolivia.gob.bo')) return 'Gaceta Oficial del Estado Plurinacional de Bolivia';
  if (h.endsWith('minedu.gob.bo')) return 'Ministerio de Educación';
  if (h.endsWith('economiayfinanzas.gob.bo')) return 'Ministerio de Economía y Finanzas Públicas';
  if (h.endsWith('umss.edu.bo')) return 'Universidad Mayor de San Simón';
  if (h === 'editorial.unimagdalena.edu.co') return 'Editorial Universidad del Magdalena';
  if (h === 'froebel.edu.bo') return 'Ministerio de Educación (copy at Colegio Federico Froebel)';
  if (h.endsWith('chess-results.com')) return 'Chess Olympiad results (Chess-Results)';
  if (h === 'www.lexivox.org') return 'Lexivox (copy of Bolivian law)';
  if (h === 'www.minsalud.gob.bo') return 'Ministerio de Salud y Deportes';
  if (h === 'www.defensoria.gob.bo') return 'Defensoría del Pueblo';
  if (h === 'becas.planificacion.gob.bo') return 'Ministerio de Planificación del Desarrollo';
  if (h.endsWith('opce.gob.bo')) return 'Observatorio Plurinacional de la Calidad Educativa';
  if (h.endsWith('worldbank.org')) return 'World Bank';
  if (h === 'www.scielo.org.bo') return 'Revista Científica CEPies (SciELO Bolivia)';
  if (h === 'repositorio.uasb.edu.bo') return 'Universidad Andina Simón Bolívar';
  if (h === 'siteal.iiep.unesco.org') return 'SITEAL (IIEP-UNESCO)';
  return 'Estado Plurinacional de Bolivia';
}

// ---------- triage ----------
// duplicateOf: an existing catalog id, or the nid of another kept SITEAL record.
const DUP = {
  92: ['bolivia-asep-education-law', 'Same law as the documented Avelino Siñani-Elizardo Pérez Education Law entry (Ley 070 of 2010).'],
  595: ['bolivia-bono-juancito-pinto', 'Same program as the documented Juancito Pinto School Grant entry.'],
  619: [3408, 'Technical guidelines for the school feeding service that Ley 622 of 2014 governs; kept once as nid 3408.'],
  3476: ['bolivia-yo-si-puedo', 'Same program as the documented Yo Sí Puedo literacy entry.'],
  5121: [1092, 'Study plan of the post-literacy program "Yo, sí puedo seguir"; the program is kept once as nid 1092.'],
};
const DROP = {
  91: ['incidental', 'General child and adolescent rights code; education is one right among many.'],
  94: ['incidental', 'Governing party program 2015-2020 for all sectors.'],
  97: ['incidental', 'Equal opportunity plan for women; education is one of six axes.'],
  598: ['incidental', 'Social protection policy; education is one target among several.'],
  603: ['incidental', 'Law against violence toward women.'],
  604: ['incidental', 'General disability law; education is one chapter.'],
  610: ['incidental', 'National human rights action plan 2014-2018.'],
  613: ['incidental', 'General national development plan 2006-2011.'],
  617: ['not-policy-instrument', 'Diagnostic study of alternative education centers (SITEAL type "Evaluación"), not the program itself.'],
  1094: ['not-policy-instrument', 'The ministry\'s own institutional plan: RM 2936/2017 says it sets the ministry\'s institutional actions toward the 2016-2020 sector plan, which is listed (nid 1093). It sets no policy beyond the ministry\'s operations.'],
  620: ['incidental', 'Equal opportunity plan for people with disabilities; education is one area.'],
  1113: ['incidental', 'General economic and social development plan 2016-2020.'],
  2308: ['incidental', 'General decentralization and autonomy framework law; education competences are one part.'],
  2309: ['incidental', 'Popular participation law (municipal decentralization); school infrastructure transfer is one provision.'],
  2310: ['incidental', 'Hydrocarbons law; it earmarks gas revenue for education among other sectors.'],
  3459: ['incidental', 'Science, technology and innovation plan that does not govern education.'],
  3462: ['not-policy-instrument', 'Annual operating rules (Normas Generales) of the regular education subsystem.'],
  3464: ['not-policy-instrument', 'Methodological booklet for continuing education in alternative education centers (guide).'],
  3612: ['incidental', 'General long-term national agenda (Agenda Patriótica 2025).'],
  3932: ['not-policy-instrument', 'Annual operating plan of the ministry for 2020.'],
  3939: ['incidental', 'Public policy for women; education is one ministry among several.'],
  4053: ['incidental', 'General economic and social development plan 2021-2025.'],
  4278: ['not-policy-instrument', 'Organization and functions manual of the Ministry of Education.'],
  4352: ['not-policy-instrument', 'Operating regulation of a single institution (the Conservatorio Plurinacional de Música).'],
  4572: ['incidental', 'Full national constitution.'],
  4574: ['not-policy-instrument', 'The ministry\'s own institutional plan for 2021-2025: it diagnoses the ministry as an institution and ties its units\' actions to the results of the sector plan of the same period, which is listed (nid 4766). It sets no policy beyond the ministry\'s operations.'],
  4576: ['not-policy-instrument', 'Annual operating rules (Normas Generales) of the alternative and special education subsystem.'],
  4578: ['not-policy-instrument', 'Annual operating rules (Normas Generales) of the higher vocational education subsystem.'],
  4764: ['budget-or-fiscal', 'One-year authorization to register and transfer budget resources in 2021.'],
  4771: ['incidental', 'Declaration of the decade of indigenous languages (language policy, not education).'],
  5119: ['budget-or-fiscal', 'General state budget law for 2025.'],
  5125: ['not-policy-instrument', 'The quality observatory\'s own institutional plan: it programs the observatory\'s measurement and evaluation work for 2021-2025 and sets no policy beyond its operations.'],
};

// ---------- kept SITEAL records ----------
const K = [
  { nid: 99, name: 'One Computer per Teacher', nameLocal: 'Una Computadora por Docente', instrument: { type: 'program', reference: 'Decreto Supremo 357 de 18 de noviembre de 2009' }, yearStart: 2009, active: false, types: ['digital-inclusion'], pops: ['teachers'], summary: 'Gives each public school teacher a laptop computer, bought directly by the Ministry of Education under its technology in education program, with rules for its use and custody.', yearExpect: ['357 18 de noviembre de 2009', 'una computadora por docente'], yearUrl: GZ(357), note: "Held: The Ministry’s project page and technology directorate still describe the program and its beneficiary register. Searches for Decreto Supremo 357 and recent distributions found no dated current implementation or closure. Second pass: Checked the ministry library, technology service channel and state press. The 2021 ministry accountability report records deliveries, and a later contact group is undated. No recent distribution or administrative closure was found. Round 7: The search for recent delivery or an ending instrument naming DS 357 still returned the older project and accountability material, with no checkable 2024-2026 implementation or closure. Round 9: The DS 357 text names direct procurement, and the renewed ministry and gazette search found older distributions and current rules on school technology. No 2024-2026 delivery or closure under the named program surfaced." },
  { nid: 1092, name: 'National Post-Literacy Program', nameLocal: 'Programa Nacional de Post Alfabetización "Yo, Sí Puedo Seguir"', acronym: 'PNP', instrument: { type: 'program', reference: 'Decreto Supremo 0004 de 11 de febrero de 2009' }, yearStart: 2009, active: true, types: ['adult-ed'], pops: ['all'], summary: 'Offers primary education to newly literate people and learners over 15 who lack primary schooling, with alternative education centers taking over local provision where accredited.', yearExpect: ['11 de febrero de 2009', 'crea el programa nacional de post alfabetizacion'], yearUrl: GZ(4), statusExpect: ['programa nacional de post-alfabetizacion'], statusUrl: RPC25, urls: [GV(27414)], note: 'Summary from DS 0004 articles 1 and 2. SITEAL holds DS 1318 of 2012, which changed the incentives for facilitators; DS 0004 of 2009 created the program. The 2025 final accountability report has a section for the program.' },
  { nid: 1093, name: 'Education Sector Plan 2016-2020', nameLocal: 'Plan Sectorial de Desarrollo Integral de Educación para el Vivir Bien 2016-2020', instrument: { type: 'plan', reference: 'Resolución Ministerial 0092/2017' }, yearStart: 2017, yearEnd: 2020, active: false, types: ['governance'], pops: ['all'], summary: 'Sets the education sector goals and actions for 2016 to 2020 under the national development plan, for all subsystems of the education system.', yearExpect: ['PLAN SECTORIAL DE DESARROLLO INTEGRAL DE EDUCACIÓN PARA EL VIVIR BIEN 2016 - 2020', 'La Paz, Bolivia, Enero de 2017'], yearUrl: PSDI16, statusExpect: ['evaluación del PSDI-E 2016-2020', 'Informe de Evaluación Final al Plan Sectorial de Desarrollo Integral del Sector Educación para el Vivir Bien'], statusUrl: PSDI21, urls: [RM0092], note: 'yearStart is the approving instrument: RM 0092/2017 of 23 February 2017 (scanned, read by OCR) approves the plan, dated January 2017. Ended: the successor 2021-2025 sector plan (RM 0538/2023) builds on the final evaluation report of this plan.' },
  { nid: 1096, name: 'Postgraduate Study Scholarships', nameLocal: 'Becas de Estudio de Posgrado', instrument: { type: 'decree', reference: 'Decreto Supremo 3178 de 10 de mayo de 2017' }, yearStart: 2017, active: false, types: ['higher-ed-access'], pops: ['tertiary'], summary: 'Granted postgraduate scholarships to outstanding professionals in science, technology and health and set up a council to run them, until a 2023 decree replaced these rules.', yearExpect: ['3178 10 de mayo de 2017', 'becas de estudio de post-grado'], yearUrl: GZ(3178), statusUrl: 'https://www.lexivox.org/norms/BO-DS-N4995.html', statusExpect: ['Se abrogan los Decretos Supremos', '3178, de 10 de mayo de 2017', '3429 , de 13 de diciembre de 2017'], yearEnd: 2023, note: 'Decreto Supremo 4995 repealed DS 3178 and its 2017 amendment in August 2023. Earlier scholarship agreements and contracts continued under the rules applicable at signing.' },
  { nid: 1116, name: 'Indigenous Community Intercultural Productive Universities', nameLocal: 'Universidades Indígenas Bolivianas Comunitarias Interculturales Productivas', acronym: 'UNIBOL', instrument: { type: 'decree', reference: 'Decreto Supremo 29664 de 2 de agosto de 2008' }, yearStart: 2008, active: true, types: ['indigenous-ed', 'higher-ed-access'], pops: ['tertiary', 'indigenous'], summary: 'Creates three public indigenous universities (Aymara, Quechua and Guaraní) and sets their legal status, curriculum structure and funding.', yearExpect: ['29664 02 de agosto de 2008', 'universidades indigenas bolivianas comunitarias interculturales productivas'], yearUrl: GZ(29664), statusExpect: ['17 de septiembre de 2026', 'universidad indigena boliviana comunitaria intercultural productiva'], statusUrl: MA('8461:min-edu-rector-unibol-a-tupak-katari&catid=182&Itemid=854'), note: 'Active: in September 2026 the education minister swore in the rector of the Aymara university.' },
  { nid: 1117, name: 'National University Development Plan', nameLocal: 'Plan Nacional de Desarrollo Universitario 2014-2018', instrument: { type: 'plan', reference: 'Resolución 03/2014, II Conferencia Nacional Ordinaria de Universidades' }, yearStart: 2014, active: false, types: ['governance'], pops: ['tertiary'], summary: 'Set goals for teaching, research, outreach and institutional management in Bolivia’s public university system for 2014-2018.', yearUrl: 'https://editorial.unimagdalena.edu.co/Content/ArchivosLibros/tempx1x2x3x4x5x6x7x8x9x0/librox1x2x3-4208/5e2c9acd0f6fc8c17a5a2eb8de18b952.pdf', yearExpect: ['El Plan Nacional de Desarrollo Universitario (PNDU) 2014-2018 fue aprobado', 'Resolución N° 03/2014'], statusUrl: 'https://www.umss.edu.bo/wp-content/uploads/2026/03/C-PEI-UMSS-2025-ajustado-con-matriz-estrategica-2023.pdf', statusExpect: ['Plan Nacional de Desarrollo Universitario 2014-2018', 'Cobija los días 8 y 9 de agosto del 2019', 'marco estratégico 2020-2025'], note: 'The SITEAL matrix identifies itself as the 2014-2018 PNDU. The university study cites article 1 of the approval resolution. The UMSS strategic plan documents the successor framework adopted in 2019 and the original titled term ended in 2018.', yearEnd: 2018 },
  { nid: 2302, name: 'Annual Education Support Fund', nameLocal: 'Fondo de Auxilio Educativo Anual', acronym: 'FAEA', instrument: { type: 'decree', reference: 'Decreto Supremo 518 de 19 de mayo de 2010' }, yearStart: 2010, active: true, types: ['financing'], pops: ['primary', 'secondary'], summary: 'Gives every public school a yearly grant, set by school type, for minor administrative expenses, managed by the school director and accounted for to the ministry.', yearExpect: ['518 19 de mayo de 2010', 'fondo de auxilio educativo anual'], yearUrl: GZ(518), note: "Held: The ministry’s 2016 and 2017 FAEA regulations confirm use under Decreto Supremo 518. Searches of ministry, gazette and budget sources did not find a recent disbursement, regulation or closure. Second pass: Checked the congress on education conclusions and 2025-2026 budget references. A proposed quinquennial plan calls for restoring the fund, without dating a termination or establishing a new disbursement. Round 7: The renewed search for DS 518 and FAEA found no dated current disbursement or act abolishing the fund. Round 9: The search for DS 518 and recent FAEA transfers returned the old decree and proposals for school support. The 2026 general education norms do not establish a FAEA disbursement or withdrawal." },
  { nid: 3408, name: 'School Feeding Law', nameLocal: 'Ley de Alimentación Escolar en el marco de la Soberanía Alimentaria y la Economía Plural', instrument: { type: 'law', reference: 'Ley 622 de 29 de diciembre de 2014' }, yearStart: 2014, active: true, types: ['school-feeding'], pops: ['primary', 'secondary'], summary: 'Sets school meal duties across levels of government, prioritizes local food and permits municipalities in two population categories to buy directly from eligible local suppliers.', yearExpect: ['622 29 de diciembre de 2014', 'ley de alimentacion escolar en el marco de la soberania alimentaria'], yearUrl: GZ(622), statusExpect: ['0622, del 29 de diciembre de 2014', 'normas generales para la gestion educativa 2026'], statusUrl: NG26A, urls: [GV(152913)], note: 'SITEAL titles it Ley 662; the gazette and the 2026 rules give Ley 622 of 29 December 2014. Summary from articles 1, 7 and 9: article 7 authorizes direct purchase and requires priority for local products, it does not require local purchase. The 2026 rules order school feeding under it.' },
  { nid: 3460, name: 'National Education Contingency Plan for Violence Prevention', nameLocal: 'Plan Nacional de Contingencia Educativa "Prevención de violencias en el entorno educativo"', instrument: { type: 'plan' }, yearStart: 2020, active: false, types: ['governance'], pops: ['primary', 'secondary'], summary: 'Sets two lines of action against violence in schools: prevention activities that teach respect for diversity, and recording cases by type of violence.', yearUrl: 'https://www.minedu.gob.bo/images/modules/icons/img/PNCE-2020.pdf', yearExpect: ['R.M. Nº 0001/2020', 'establece El Plan Nacional de Contingencia Educativa', 'Prevención de violencias en el entorno educativo'], note: "The original ministry plan identifies RM 0001/2020 as the establishing instrument. The 2024 UNICEF reference is bibliographic, and subsequent violence strategies do not settle replacement or extension. Round 7: The 2025 strategy addresses the same subject, but no checked text names it as replacing the 2020 contingency plan or describes continued delivery under the earlier plan. Round 9: The 2020 rules require implementation of this violence-prevention plan. Sources on the closure of schools and the 2020 pandemic contingency arrangements refer to separate measures, and the later violence strategy does not name a replacement." },
  { nid: 3466, name: 'Program for Students with Learning Difficulties', nameLocal: 'Programa de Atención Educativa a Estudiantes con Dificultades en el Aprendizaje', instrument: { type: 'program' }, yearStart: 2012, active: true, types: ['inclusive-ed'], pops: ['primary', 'secondary'], summary: 'Gives regular and special education teachers tools to detect learning difficulties early and support the students who have them in regular schools.', statusExpect: ['el programa de atencion educativa a estudiantes con dificultades en el aprendizaje', 'normas generales para la gestion educativa 2026'], statusUrl: NG26R, note: "Held: The 2023 ministry program text and current special education directory identify the program. Earlier rules and the SITEAL guide document antecedents, but searches found no creating act that settles its start. Second pass: The 2012 ministry edition is marked Documento de trabajo. The 2024 education congress and the ministry’s 2023 edition confirm implementation, but do not date the first operational approval. Round 7: The ministry's publications for students with learning difficulties verify services and program materials. No copy located identifies an act that first approved the program. Round 9: MINEDU dates its 2012 publication, which is expressly a working document, and publishes a 2023 edition. The 2026 school norms confirm operation, while the first actual program authorization remains unidentified." },
  { nid: 3470, name: 'General Regulation of Arts Training Institutes', nameLocal: 'Reglamento General de Centros de Capacitación Artística e Institutos de Formación Artística', instrument: { type: 'decree', reference: 'Resolución Ministerial 0063/2018 de 6 de febrero de 2018' }, yearStart: 2018, active: false, types: ['governance', 'tvet'], pops: ['tertiary'], summary: 'Regulated the opening, operation and closure of public, private and subsidized arts training centers and institutes until the 2023 regulation replaced it.', yearExpect: ['resolucion ministerial no. 0063/2018 de 06 de febrero de 2018'], yearUrl: SF('10276.pdf'), statusUrl: 'https://www.minedu.gob.bo/files/documentos-normativos/VESFP/2024/resoluciones/RM_1027_-_2023_REGLAMENTO_GENERAL_DE_IFAS_Y_CECAS_compressed.pdf', statusExpect: ['13 de noviembre de 2023', 'Abrogar la Resolución Ministerial N° 0063/2018 de 6 de febrero de 2018'], note: 'Article 2 of RM 1027/2023 expressly abrogates RM 0063/2018 and the new resolution adopts a replacement regulation.', yearEnd: 2023 },
  { nid: 3475, name: 'Complementary Training Program for Practicing Teachers', nameLocal: 'Programa de Formación Complementaria para Maestras y Maestros en Ejercicio', acronym: 'PROFOCOM', instrument: { type: 'program', reference: 'Resolución Ministerial 414/2012' }, yearStart: 2012, yearEnd: 2022, active: false, types: ['teacher-reform'], pops: ['teachers'], summary: 'Trained practicing teachers in the community productive education model of Law 070 and granted a licentiate degree to those who lacked one.', yearUrl: 'https://www.minedu.gob.bo/files/publicaciones/directorio_2015.pdf', yearExpect: ['414/2012', '9 de julio de 2012', 'Programa de Formación Complementaria'], statusUrl: 'https://profocomcierre.minedu.gob.bo/cierre/', statusExpect: ['Remisión de Informe Final de Cierre del PROFOCOM-SEP(2012-2022)', '0022/2022'], note: 'The Education Ministry’s directory dates the implementation authorization to Resolución Ministerial 414/2012. The ministry’s closure registry records the final administrative closure report in December 2022.' },
  { nid: 3478, name: 'Community Home Education for People with Disabilities', nameLocal: 'Programa de Educación Sociocomunitaria en Casa para Personas con Discapacidad', instrument: { type: 'program', reference: 'Decreto Supremo 2950 de 14 de octubre de 2016' }, yearStart: 2016, active: true, types: ['inclusive-ed'], pops: ['primary', 'secondary'], summary: 'Offers teachers a choice of credit toward provincial service or a promotion if they volunteer without pay to teach two students aged 5 to 20 with severe or very severe disabilities at home for a school year.', yearExpect: ['2950 14 de octubre de 2016', 'educacion sociocomunitaria en casa para personas con discapacidad'], yearUrl: GZ(2950), statusExpect: ['programa de educacion sociocomunitaria en casa para personas con discapacidad grave y muy grave', 'normas generales para la gestion educativa 2026'], statusUrl: NG26A, urls: [GV(154010)], note: 'DS 2950 articles 2 and 4: participation is voluntary and unpaid, and the incentive is one year of rural service (up to two) or one year toward a category promotion in the Escalafón, not pay. The 2026 alternative and special education rules run the program under it.' },
  { nid: 3480, name: 'Regulation of the Departmental Education Directorates', nameLocal: 'Reglamento de las Direcciones Departamentales de Educación', instrument: { type: 'decree', reference: 'Decreto Supremo 813 de 9 de marzo de 2011' }, yearStart: 2011, active: true, types: ['governance'], pops: ['all'], summary: 'Sets the structure, membership and duties of the nine Departmental Education Directorates, the decentralized bodies that run education in each department under Law 070.', yearExpect: ['813 09 de marzo de 2011', 'direcciones departamentales de educacion'], yearUrl: GZ(813), statusExpect: ['cumplir a cabalidad el Decreto Supremo Nº 0813', 'normas generales para la gestion educativa 2026'], statusUrl: NG26R, note: 'The 2026 regular education rules require directorates to comply with DS 0813.' },
  { nid: 3613, name: 'Hospital Classrooms', nameLocal: 'Centros de Apoyo Integral Pedagógico - Aulas Hospitalarias', acronym: 'CAIP-AH', instrument: { type: 'program' }, yearStart: 2017, active: true, types: ['inclusive-ed', 'access'], pops: ['primary', 'secondary'], summary: 'Sets up classrooms with teachers in public pediatric hospitals so that hospitalized children aged 3 to 14 continue their schooling.', yearExpect: ['29 de marzo de 2017', 'el primer centro educativo hospitalario'], yearUrl: SF('170705-vanzamos-caip.pdf'), statusExpect: ['centros de apoyo integral pedagogico aulas hospitalarias', 'normas generales para la gestion educativa 2026'], statusUrl: NG26R, note: 'Year: the ministry bulletin of July 2017 reports the first hospital classroom, under an agreement signed on 29 March 2017. The 2026 regular education rules refer to the CAIP-AH general regulation.' },
  { nid: 3614, name: 'Plurinational Student Sports Games', urls: ['https://www.lexivox.org/norms/BO-L-N1194.html'], nameLocal: 'Juegos Deportivos Estudiantiles Plurinacionales', instrument: { type: 'program', reference: 'Decreto Supremo 484/2010, elevated by Ley 343/2013 and amended by Ley 1194/2019' }, yearStart: 2010, active: true, types: ['curriculum'], pops: ['primary', 'secondary'], summary: 'Declares of national priority yearly student sports games for public, subsidized and private schools, covering regular education and, since a 2019 amendment, special education.', yearUrl: 'https://www.lexivox.org/norms/BO-L-N343.html', yearExpect: ['creación de los Juegos Deportivos Estudiantiles Plurinacionales', '484 de 27 de abril de 2010'], statusUrl: 'https://www.minsalud.gob.bo/images/Descarga/DGP/FORM_6A_MSD_2026_01042026.pdf', statusExpect: ['Número de juegos deportivos estudiantiles plurinacionales', 'Organizar y ejecutar los Juegos Deportivos Estudiantiles', 'Juegos Sudamericanos Escolares 2026'], note: 'Ley 343 elevated the 2010 creating decree to law. The 2026 Health and Sports Ministry operating plan assigns the national phase to the sports directorate. A 2026 bill on transferring equipment did not itself repeal the games.' },
  { nid: 3615, name: 'Modular Multigrade Secondary Education', nameLocal: 'Programa de Atención Modular Multigrado en Educación Secundaria Comunitaria Productiva', instrument: { type: 'program' }, yearStart: 2016, active: true, types: ['access'], pops: ['secondary', 'rural'], summary: 'Brings secondary education to small rural communities through itinerant teachers who teach by subject modules on a calendar of four periods, leading to the secondary diploma.', statusExpect: ['atencion modular multigrado de educacion secundaria comunitaria productiva', 'normas generales para la gestion educativa 2026'], statusUrl: NG26R, note: "Held: The 2016-2020 education sector plan describes the program and the 2026 rules set its calendar. Earlier multigrade curricula and ministry histories did not identify the specific program’s first authorizing instrument. Second pass: The ministry’s Revolución Educativa retrospective describes the rural rollout, and the 2021 rules cite the program regulation without giving its number. Neither identifies a first authorization date. Round 7: The 2021 education rules refer to a programme regulation but do not date it or identify its establishing instrument. Round 9: MINEDU’s Beni education bulletin dates delivery in Beni to 2016, and the 2016 sector documents describe the rural rollout. A local first delivery alone does not establish the first national authorization." },
  { nid: 3931, name: 'Bolivian Education Code', nameLocal: 'Código de la Educación Boliviana', instrument: { type: 'law', reference: 'Decreto Ley de 20 de enero de 1955' }, yearStart: 1955, yearEnd: 1994, active: false, types: ['governance'], pops: ['all'], summary: 'Declares education a supreme function of the state and makes it universal, free and compulsory, and organizes the school system and the teaching career.', yearExpect: ['Sucre, 20 de Enero de 1955', 'La Reforma Educacional comenzará a aplicarse a partir del año lectivo de 1955', 'Código de la Educación Boliviana'], yearUrl: SF('codigo-educacion-boliviana-1955.pdf'), statusExpect: ['modificase el codigo de la educacion boliviana, en sus cinco titulos', 'ley de reforma educativa'], statusUrl: GV(21643), note: 'SITEAL dates its copy 1966 (the corrected edition). The code\'s own text is signed in Sucre on 20 January 1955 and its article 325 applies the reform from the 1955 school year. Ended: Ley 1565 of 1994 rewrote all five titles and 329 articles of the code, and Ley 070 of 2010 repealed Ley 1565.' },
  { nid: 4573, name: 'Careers in the Public Education Service', nameLocal: 'Carreras en el Servicio de Educación Pública', instrument: { type: 'decree', reference: 'Decreto Supremo 23968 de 24 de febrero de 1995' }, yearStart: 1995, active: true, types: ['teacher-reform'], pops: ['teachers'], summary: 'Established teaching and administrative career rules for public education, and its cap on paid teaching hours still applies when the finance ministry certifies public service.', yearExpect: ['23968 24 de febrero de 1995', 'carreras en el servicio de educacion publica'], yearUrl: GZ(23968), statusUrl: 'https://www.economiayfinanzas.gob.bo/sites/default/files/2025-09/RM-354-2025.PDF', statusExpect: ['23968 de fecha 24 de febrero de 1995', 'todo incremento en el trabajo docente por encima de 72 horas mensuales'], note: 'Finance ministry RM 354/2025 applies the decree’s teaching-hour limits in the procedure to certify public service. This establishes continuing application of the hours provision. It does not establish the current status of every 1995 entry and promotion rule.' },
  { nid: 4579, name: 'University Development Plan 2021-2025', nameLocal: 'Plan de Desarrollo Universitario 2021-2025', instrument: { type: 'plan' }, yearStart: 2022, yearEnd: 2025, active: false, types: ['governance'], pops: ['tertiary'], summary: 'Sets the goals of the public university system for 2021 to 2025 in teaching, research, outreach and management, coordinated by the Executive Committee of the Bolivian University.', yearExpect: ['el plan de desarrollo universitario 2021-2025 del sistema de la universidad boliviana', 'Junio de 2022'], yearUrl: PDU21, statusExpect: ['el plan de desarrollo universitario 2021-2025 del sistema de la universidad boliviana'], statusUrl: PDU21, note: 'yearStart: no approving resolution was found; the plan says its 2021-2025 version follows the rectors\' meeting of 10 February 2022 that aligned the 2019-2025 plan with the 2021-2025 national plan, and it is dated June 2022 (SITEAL gives 2022). Ended: its titled 2021-2025 term has passed; no successor plan, extension or closure was found (searched December 2026), so the plan itself is the status source.' },
  { nid: 4766, name: 'Education Sector Plan 2021-2025', nameLocal: 'Plan Sectorial de Desarrollo Integral para Vivir Bien. Sector Educación 2021-2025', acronym: 'PSDI-E', instrument: { type: 'plan', reference: 'Resolución Ministerial 0538/2023' }, yearStart: 2023, yearEnd: 2025, active: false, types: ['governance'], pops: ['all'], summary: 'Sets the education sector results and actions for 2021 to 2025 under the national development plan, for regular, alternative, special and higher education.', yearExpect: ['del sector educacion 2021-2025 (psdi-e)', 'aprobado mediante resolucion ministerial nro. 0538/2023'], yearUrl: PSDI21, statusExpect: ['del sector educacion 2021-2025 (psdi-e)'], statusUrl: PSDI21, note: 'yearStart is the approving instrument: the plan\'s cover reads approved by RM 0538/2023, and it is dated June 2023. Ended: its titled 2021-2025 term has passed; no successor sector plan, extension or closure was found (searched December 2026), so the plan itself is the status source.' },
  { nid: 4769, name: 'Outstanding High School Graduate Incentive', nameLocal: 'Bachiller Destacado - Excelencia en el Bachillerato', instrument: { type: 'decree', reference: 'Decreto Supremo 1887 de 4 de febrero de 2014' }, yearStart: 2014, active: true, types: ['cct'], pops: ['secondary'], summary: 'Awards cash and a certificate to the highest-ranked female and male graduates of each public, private and agreement-based school.', yearExpect: ['1887 04 de febrero de 2014', 'bachiller destacado'], yearUrl: GZ(1887), statusExpect: ['1887 del 4 de febrero de 2014', 'normas generales para la gestion educativa 2026'], statusUrl: NG26A, note: 'The 2026 alternative education rules require reporting outstanding students under DS 1887; the 2025 final accountability report counts recipients.' },
  { nid: 4950, name: 'Teacher Bonuses', nameLocal: 'Bonos a docentes', instrument: { type: 'program' }, yearStart: 2023, active: true, types: ['teacher-reform'], pops: ['teachers'], summary: 'Pays teachers and administrative staff of public schools yearly bonuses: the merged bonus, the incentive for staying in service and the economic bonus.', note: "Held: The SITEAL bulletin describes several different bonuses. Searches of ministry publications and budget material did not identify a single act creating the group or recent rules applying the same set of bonuses. Second pass: A 2026 ministry report and RM 0393/2024 describe the separate zone subsidy. Budget and historical ministry material do not show one act establishing all the bonuses in the SITEAL bulletin. Round 7: The ministry's 2023 management report lists distinct bonuses. It does not support cataloging them as a single policy with one start date. Round 9: SITEAL groups the merged bonus, retention incentive and economic incentive. The gazette gives a separate instrument for the seniority bonus and does not identify the three SITEAL benefits as a single program founded in 2023." },
  { nid: 4952, name: 'Writing Stories from My Community Contest', nameLocal: 'Concurso "Escribiendo cuentos desde mi comunidad"', instrument: { type: 'program' }, yearStart: 2023, active: true, types: ['curriculum'], pops: ['primary', 'secondary'], summary: 'Holds a national writing contest in which students write narrative or descriptive texts drawn from the stories and experiences of their communities.', yearUrl: 'https://www.minedu.gob.bo/index.php?Itemid=854&catid=182&id=6900%3Aministerio-de-educacion-convoca-al-concurso-nacional-escribiendo-cuentos-desde-mi-comunidad&option=com_content&view=article', yearExpect: ['5 de septiembre de 2023', '1er Concurso de Producción de Textos', 'Escribiendo Cuentos desde mi Comunidad'], statusUrl: 'https://froebel.edu.bo/wp-content/uploads/2025/04/Resolucion_001_2025_Subsistema_Regular.pdf', statusExpect: ['Tercer Concurso de Producción de Textos', 'Escribiendo cuentos desde mi comunidad', '0001/2025'], note: 'Article 50 of the 2025 regular education rules names the third edition as a national school activity. The copy is hosted by Colegio Federico Froebel because the ministry PDF returned 404.' },
  { nid: 4956, name: 'Plurinational Student Science Olympiad', nameLocal: 'Olimpiada Científica Estudiantil Plurinacional Boliviana', acronym: 'OCEPB', instrument: { type: 'program', reference: 'Resolución Ministerial 171/2011' }, yearStart: 2011, active: true, types: ['curriculum'], pops: ['primary', 'secondary'], summary: 'Holds a yearly national olympiad in mathematics, physics, chemistry, biology, geography, astronomy and computing for students of public, private and subsidized schools.', statusExpect: ['2025', 'olimpiada cientifica estudiantil plurinacional boliviana'], statusUrl: MA('8179:ministerio-de-educacion-premio-a-los-ganadores-de-la-14-olimpiada-cientifica-estudiantil-plurinacional-boliviana&catid=182&Itemid=854'), yearUrl: 'https://www.minedu.gob.bo/files/publicaciones/vcyt/dgcyt/Revista-3ra-OCEPB-final.pdf', yearExpect: ['171/2011', '08 de abril de 2011', 'se crea la Olimpiada Científica Estudiantil Plurinacional Boliviana'], note: 'The Education Ministry\'s third-edition report identifies Resolución Ministerial 171/2011 of 8 April 2011 as the act creating the olympiad. Its 2025 release reports awards for the 14th edition.' },
  { nid: 4957, name: 'Educa Innova', nameLocal: 'Educa Innova', instrument: { type: 'program' }, yearStart: 2014, active: true, types: ['digital-inclusion', 'teacher-reform'], pops: ['teachers'], summary: 'Holds a yearly national meeting where teachers present classroom practices that use information and communication technology, with awards for the best.', statusExpect: ['educa innova'], statusUrl: RPC25, yearUrl: 'https://www.minedu.gob.bo/files/publicaciones/unicom/educabolivia/boletin_educabolivia_2021_05.pdf', yearExpect: ['2014', 'Inició la primera versión del Educa Innova'], note: 'The Education Ministry\'s Educa Bolivia bulletin dates the first edition to 2014. Its final 2025 accountability report records participation in a later edition.' },
  { nid: 4964, name: 'Chess Olympiad of the Education System', nameLocal: 'Olimpiada de Ajedrez del Sistema Educativo Plurinacional', instrument: { type: 'program' }, yearStart: 2023, active: true, types: ['curriculum'], pops: ['primary', 'secondary'], summary: 'Holds a national chess olympiad for students and teachers of all subsystems to develop logical and mathematical thinking.', yearExpect: ['olimpiada de ajedrez 2023'], yearUrl: MA('6376:educacion-realiza-el-lanzamiento-de-la-convocatoria-de-la-1-olimpiada-de-ajedrez-2023'), statusUrl: 'https://s1.chess-results.com/tnr1167365.aspx?SNode=S0&lan=1', statusExpect: ['3ra Olimpiada de Ajedrez del Sistema Educativo Plurinacional', 'Gestión 2025'], note: 'The event organizer’s published scores document the third national edition in 2025. Article 55 of the 2025 regular education rules directs education offices to promote the chess olympiads.' },
  { nid: 4965, name: 'Science Laboratory Equipment for Schools', nameLocal: 'Laboratorios de Física, Química, Biología y Geografía', instrument: { type: 'program' }, yearStart: 2024, active: true, types: ['infrastructure'], pops: ['secondary'], summary: 'Gives public secondary schools kits of laboratory equipment for physics, chemistry, biology and geography, including microscopes, anatomical models and safety gear.', statusExpect: ['equipamiento de laboratorio'], statusUrl: RPC25, note: "Held: The 2025 accountability report shows continued laboratory distribution. Searches for earlier ministry purchase, creation or launch documents found the 2024 bulletin but no start date for this initiative. Second pass: Contemporary ministry releases confirm schools received lab equipment in 2023 and 2024. The releases do not show when the specific standardized equipment initiative was adopted. Round 7: The 2023 ministry accountability material documents lab equipment provision but does not identify the first approval of the specific distribution initiative. Round 9: The 2023 procurement notice and the ministry’s 2024 annual report establish earlier purchases and later installations. The 2026 facility design rules describe equipment standards, with no start date for this distribution initiative." },
  { nid: 4966, name: 'Bolivia Reads', nameLocal: 'Bolivia Lee', instrument: { type: 'program' }, yearStart: 2012, active: true, types: ['adult-ed', 'curriculum'], pops: ['all'], summary: 'Promotes reading through a national campaign that collected donated books for community libraries, including in prisons, and since 2026 through a free digital library.', statusExpect: ['25 de noviembre de 2026', 'plataforma digital de lectura y guias metodologicas para fortalecer el programa'], statusUrl: MA('8544:oei-entrega-plataforma-fortalecer-bolivia-lee&catid=182&Itemid=854'), yearUrl: 'https://www.minedu.gob.bo/files/documentos-normativos/VEAyE/2019/convocatorias/DOCUMENTO-BOLIVIA-LEE-2019.pdf', yearExpect: ['Desde la gestión 2012 el Ministerio de Educación viene desarrollando', 'Campaña “Bolivia Lee”'], note: 'The ministry\'s 2019 call documents that it has run the campaign since 2012. In November 2026 the OEI supplied the ministry with a digital reading platform for the program.' },
  { nid: 5120, name: 'Program for Students with Extraordinary Talent', nameLocal: 'Programa de Atención Integral a Estudiantes con Talento Extraordinario', instrument: { type: 'program', reference: 'Resolución Ministerial 0795/2021' }, yearStart: 2018, active: true, types: ['inclusive-ed'], pops: ['primary', 'secondary'], summary: 'Sets how schools and special education centers detect, identify and support students with extraordinary talent, and registers them in the education information system.', yearExpect: ['r.m. 884/2018', 'talento extraordinario', 'Fecha/Año: 2018'], yearUrl: MK('770:r-m-884-2018-atencion-educativa-a-estudiantes-con-talento-extraordinario-en-el-sistema-educat'), statusExpect: ['estudiantes con talento extraordinario', 'normas generales para la gestion educativa 2026'], statusUrl: NG26R, urls: [TALENT, RM0884], note: 'Year: RM 0884/2018 approves the attention regulation and the implementation of the program (article 1). RM 0795/2021 replaced it with the program regulation that governs today; SITEAL holds the 2023 program document. The 2026 regular education rules (article 36) apply it.' },
  { nid: 5123, name: 'Strategy against Violence in Education', nameLocal: 'Estrategia de lucha contra la violencia en el ámbito educativo', instrument: { type: 'plan', reference: 'Resolución Multiministerial 01/2025' }, yearStart: 2025, active: true, types: ['governance'], pops: ['primary', 'secondary'], summary: 'Sets a joint strategy of the education, government, health and justice ministries to prevent violence against students through school management, curriculum, teacher training and community work.', yearExpect: ['16 octubre 2025', 'estrategia de lucha contra la violencia en el ambito educativo'], yearUrl: MK('1148:estrategia-de-lucha-contra-la-violencia-en-el-ambito-educativo&Itemid=1243'), statusUrl: 'https://www.defensoria.gob.bo/uploads/files/informe-sobre-la-situacion-de-derechos-humanos-en-bolivia-gestion-2025.pdf', statusExpect: ['Estrategia de Lucha Contra la Violencia en el Ámbito Educativo', 'Resolución Multiministerial', 'implementación efectiva, sostenida y evaluable'], note: 'The Ombudsman\'s annual report records approval under Resolución Multiministerial 01/2025 and calls for continuing implementation. The Education Ministry\'s final 2025 accountability report records related actions.' },
];

// ---------- national policies SITEAL lacks ----------
const G = [
  // Round 7.
  // Law 1565 already appears in the documented Indigenous Education Reform entry.
  {
    name: "Bolivian Education Regulation of 1973",
    nameLocal: "Decreto Supremo N.º 10704",
    instrument: { type: "decree", reference: "Decreto Supremo 10704, 01/02/1973" },
    yearStart: 1973,
    yearEnd: 1994,
    active: false,
    types: ["governance","tvet","adult-ed"],
    pops: ["all"],
    summary: "Set a body of national education objectives and the structure and study plans of each school level, including adult and special education, as an interim order pending a full reform.",
    yearUrl: "https://www.scielo.org.bo/scielo.php?pid=S2518-82832025000200093&script=sci_arttext",
    yearExpect: ["Decreto Supremo","10704","febrero 1973"],
    statusUrl: "https://www.scielo.org.bo/scielo.php?pid=S2518-82832025000200093&script=sci_arttext",
    statusExpect: ["reformas educativas de 1955, 1973 y 1994","1565 de 7 de julio 1994"],
    note: "Decree 10704 regulated the existing Code. The comparative legal history identifies Law 1565 as the next framework, and the law rewrote the Code across all five titles.",
    urls: ["https://gacetaoficialdebolivia.gob.bo/normas/verGratis_gob/5863","https://gacetaoficialdebolivia.gob.bo/normas/descargarPdf/21643"],
  },
  {
    name: "Education and Vocational Training Project",
    nameLocal: "Proyecto de Educación y Formación Profesional",
    instrument: { type: "program", reference: "World Bank P006126" },
    yearStart: 1977,
    yearEnd: 1985,
    active: false,
    types: ["infrastructure","tvet","indigenous-ed"],
    pops: ["primary","indigenous","teachers"],
    summary: "Funded schools and vocational training centers, Spanish and Aymara instruction supported by radio, and community education and teacher training.",
    yearUrl: "https://search.worldbank.org/api/v2/projects?id=P006126&format=json&fl=id%2Cproject_name%2Cboardapprovaldate%2Cclosingdate%2Cstatus%2Cproject_abstract%2Cloan_numbers%2Cimpagency",
    yearExpect: ["P006126","Education and Vocational Training Project","1977-04-12","Spanish and Aymara"],
    statusUrl: "https://search.worldbank.org/api/v2/projects?id=P006126&format=json&fl=id%2Cproject_name%2Cboardapprovaldate%2Cclosingdate%2Cstatus%2Cproject_abstract%2Cloan_numbers%2Cimpagency",
    statusExpect: ["P006126","12/31/1985","\"status\":\"Closed\""],
  },
  {
    name: "Elizardo Pérez National Literacy and Popular Education Plan",
    nameLocal: "Plan Nacional de Alfabetización y Educación Popular Elizardo Pérez",
    instrument: { type: "plan", reference: "Ministerio de Educación (SENALEP)" },
    yearStart: 1983,
    active: false,
    types: ["adult-ed","indigenous-ed"],
    pops: ["indigenous"],
    summary: "Ran a national adult literacy and popular education plan through SENALEP with an intercultural and bilingual approach, working in Quechua and Aymara regions.",
    yearUrl: "https://www.minedu.gob.bo/files/publicaciones/biblioteca/teorias_psicopedagogicas-1.pdf",
    yearExpect: ["1983-1986","SENALEP marcó un hito"],
    statusUrl: "https://www.minedu.gob.bo/files/publicaciones/biblioteca/teorias_psicopedagogicas-1.pdf",
    statusExpect: ["1983-1986","SENALEP"],
    note: "This row covers the campaign implemented in 1983-1986. The ministry’s adult education history distinguishes it from the administrative service set up in 1982.",
    yearEnd: 1986,
    urls: ["https://www.minedu.gob.bo/files/DGEA/ETTP.pdf"],
  },
  {
    name: "Ministry and UNICEF Intercultural Bilingual Education Project",
    nameLocal: "Proyecto de Educación Intercultural Bilingüe",
    instrument: { type: "program", reference: "Convenio Ministerio de Educación - UNICEF (PEIB)" },
    yearStart: 1988,
    active: false,
    types: ["indigenous-ed","teacher-reform"],
    pops: ["primary","indigenous","teachers"],
    summary: "Piloted primary instruction in Quechua, Aymara and Guaraní with teacher preparation and teaching materials in Indigenous languages.",
    yearUrl: "https://repositorio.uasb.edu.bo/server/api/core/bitstreams/8d2efe1e-c7b6-4fbf-aa63-a2f75488b558/content",
    yearExpect: ["El Proyecto de Educación Intercultural Bilingüe","de 1988 comenzó una nueva etapa","decidieron iniciar, formalmente"],
    statusUrl: "https://repositorio.uasb.edu.bo/server/api/core/bitstreams/8d2efe1e-c7b6-4fbf-aa63-a2f75488b558/content",
    statusExpect: ["la segunda el de 1990 a 1995","el PEIB se desarrolló en dos etapas"],
    note: "The research history dates the formal decision and preparation to 1988, then describes classroom implementation in 1990-1995. The law that made bilingual intercultural education national was enacted in 1994.",
    yearEnd: 1995,
  },
  {
    name: "Education Reform Project",
    nameLocal: "Proyecto de Reforma Educativa",
    instrument: { type: "program", reference: "World Bank P006181" },
    yearStart: 1994,
    yearEnd: 2004,
    active: false,
    types: ["governance","teacher-reform"],
    pops: ["primary","teachers"],
    summary: "Financed the first phase of the education reform, with primary education improvements and changes to staffing, community participation and information systems.",
    yearUrl: "https://search.worldbank.org/api/v2/projects?id=P006181&format=json&fl=id%2Cproject_name%2Cboardapprovaldate%2Cclosingdate%2Cstatus%2Cproject_abstract%2Cloan_numbers%2Cimpagency",
    yearExpect: ["P006181","Education Reform Project","1994-08-05","strengthening communities' role"],
    statusUrl: "https://search.worldbank.org/api/v2/projects?id=P006181&format=json&fl=id%2Cproject_name%2Cboardapprovaldate%2Cclosingdate%2Cstatus%2Cproject_abstract%2Cloan_numbers%2Cimpagency",
    statusExpect: ["P006181","7/30/2004","\"status\":\"Closed\""],
  },
  {
    name: "Education Quality and Equity Strengthening Project",
    nameLocal: "Proyecto de Fortalecimiento de la Calidad y Equidad de la Educación",
    instrument: { type: "program", reference: "World Bank P006204" },
    yearStart: 1998,
    yearEnd: 2006,
    active: false,
    types: ["infrastructure","governance","access"],
    pops: ["primary","teachers"],
    summary: "Funded municipal primary school improvement plans that combined building works and classroom resources with participation by parents, teachers and school directors.",
    yearUrl: "https://search.worldbank.org/api/v2/projects?id=P006204&format=json&fl=id%2Cproject_name%2Cboardapprovaldate%2Cclosingdate%2Cstatus%2Cproject_abstract%2Cloan_numbers%2Cimpagency",
    yearExpect: ["P006204","Education Quality and Equity Strengthening Project","1998-06-16","Municipal Educational Development Programs"],
    statusUrl: "https://search.worldbank.org/api/v2/projects?id=P006204&format=json&fl=id%2Cproject_name%2Cboardapprovaldate%2Cclosingdate%2Cstatus%2Cproject_abstract%2Cloan_numbers%2Cimpagency",
    statusExpect: ["P006204","12/31/2006","\"status\":\"Closed\""],
  },
  { name: 'Joint School Boards and Popular Participation in Education', nameLocal: 'Órganos de Participación Popular en Educación', instrument: { type: 'decree', reference: 'Decreto Supremo 23949 de 1 de febrero de 1995' }, yearStart: 1995, active: false, types: ['governance'], pops: ['primary', 'secondary'], summary: 'Creates school, cluster and district boards of parents and community members with a say in school decisions, under the 1994 education reform.', yearExpect: ['23949 01 de febrero de 1995', 'organos de participacion popular'], yearUrl: GZ(23949), urls: [GV(17823)], note: "Held: DS 27670 amended DS 23949 in 2004. Searches of later participation provisions and gazettes found new bodies under Ley 070 but no explicit repeal or current citation of DS 23949. Second pass: Reviewed later education participation rules and the gazette records for school boards. The current annual rules recognize parent bodies, but do not cite DS 23949 or say which provisions survived the later system. Round 7: The search turned up the original gazette decree and a later constitutional-court compilation. It did not establish which school-board provisions remained operative under Law 070 or a date they ceased. Round 9: Article 23 of DS 25273 lists a partial repeal in 1999, while DS 27625 explicitly amended surviving provisions in 2004. The 2026 school norms still apply article 13 of DS 25273. The status of the remaining 1995 provisions after Ley 070 is unresolved." },
  { name: 'Solidarity School Support Program', nameLocal: 'Programa de Apoyo Solidario a las Escuelas', acronym: 'PASE', instrument: { type: 'decree', reference: 'Decreto Supremo 24445 de 18 de diciembre de 1996' }, yearStart: 1996, active: false, types: ['financing'], pops: ['primary'], summary: 'Creates a program of support to schools within the education reform improvement program.', yearExpect: ['24445 18 de diciembre de 1996', 'programa de apoyo solidario a las escuelas'], yearUrl: GZ(24445), note: "Held: Later decrees and education reform documents mention DS 24445 and its role in the wider reform. Searches for a closure, consolidation or current disbursement under the program did not identify one. Second pass: DS 25140 made PASE permanent with revised administration. Later education solidarity funds have distinct titles and no checked clause was found ending or taking over PASE. Round 7: The gazette search still identifies the program's original and later administrative provisions, without a closure or current funding under PASE. Round 9: The gazette copy of DS 24445 and the later decrees on balances from teacher payroll deductions establish the financing mechanism. The later measures do not identify a date ending PASE or demonstrate a recent PASE disbursement." },
  { name: 'National Literacy Plan for Life and Production', nameLocal: 'Plan Nacional de Alfabetización para la Vida y la Producción 1998-2002', instrument: { type: 'plan', reference: 'Decreto Supremo 25083 de 25 de junio de 1998' }, yearStart: 1998, active: false, types: ['adult-ed'], pops: ['all'], summary: 'Made the 1998-2002 literacy plan a national priority and linked adult literacy to livelihoods and poverty reduction.', yearExpect: ['25083 25 de junio de 1998', 'plan de alfabetizacion para la vida y la produccion'], yearUrl: GZ(25083), statusUrl: 'https://biblioteca.minedu.gob.bo/biblio/book/38814', statusExpect: ['Plan Nacional de Alfabetización para la Vida y la Producción 1998 - 2002'], note: 'The ministry library catalogs the original publication under its titled 1998-2002 term. Bolivia’s 2008 national report to UNESCO confirms these dates and describes the separate literacy program launched in 2006.', yearEnd: 2002 },
  { name: 'Parent Committees and School Boards Regulation', nameLocal: 'Reglamento de Comités de Padres de Familia y Juntas Educativas', instrument: { type: 'decree', reference: 'Decreto Supremo 25273 de 8 de enero de 1999' }, yearStart: 1999, active: true, types: ['governance'], pops: ['primary', 'secondary'], summary: 'Sets how parents elect a committee in each school that joins two community representatives to form a school board, and gives the board duties to oversee the school, staff attendance and resources.', yearExpect: ['25273 08 de enero de 1999', 'comite de padres de familia de la unidad educativa'], yearUrl: GZ(25273), statusExpect: ['25273, de 8 de enero de 1999', 'normas generales para la gestion educativa 2026'], statusUrl: NG26R, urls: [GV(9038)], note: 'Summary from articles 3, 7 and 13. The 2026 regular education rules let school boards coordinate school management under article 13 of DS 25273.' },
  { name: 'National Higher Education Accreditation Council Law', nameLocal: 'Ley del Consejo Nacional de Acreditación de la Educación Superior', acronym: 'CONAES', instrument: { type: 'law', reference: 'Ley 3009 de 24 de marzo de 2005' }, yearStart: 2005, yearEnd: 2010, active: false, types: ['assessment'], pops: ['tertiary'], summary: 'Created an independent national council to accredit higher education institutions and programs and oversee the external evaluations used for accreditation.', yearExpect: ['3009 24 de marzo de 2005', 'consejo nacional de acreditacion de la educacion superior'], yearUrl: GZ(3009), statusExpect: ['la ley 3009 del consejo nacional de acreditacion de educacion superior', 'LEY DE 20 DE DICIEMBRE DE 2010'], statusUrl: GV(138872), note: 'Ended: Ley 070 of 2010 repealed Ley 3009 by name.' },
  { name: 'National Education Quality Observatory', nameLocal: 'Observatorio Nacional de la Calidad Educativa', acronym: 'OCE', instrument: { type: 'decree', reference: 'Decreto Supremo 28569 de 22 de diciembre de 2005' }, yearStart: 2005, yearEnd: 2011, active: false, types: ['assessment'], pops: ['all'], summary: 'Creates a decentralized public body under the Ministry of Education that reports on student learning, teaching practice and teacher training, and on public satisfaction with education.', yearExpect: ['28569 22 de diciembre de 2005', 'Creación del Observatorio Nacional de la Calidad Educativa'], yearUrl: GZ(28569), statusExpect: ['Se establece el cierre del Observatorio de la Calidad Educativa', 'En la gestión 2011, el OPCE cubrirá sus gastos'], statusUrl: GV(139113), urls: [GZ(28248), GV(26074)], note: 'DS 28248 of July 2005 created the OCE as a unit of the ministry; DS 28569 of December 2005 repealed it and re-created the OCE as a decentralized body, so it governs. Ended: DS 0832 of 30 March 2011 ordered the OCE closed within 30 days and moved its assets and projects to the OPCE.' },
  { name: 'Plurinational Education Quality Observatory', nameLocal: 'Observatorio Plurinacional de la Calidad Educativa', acronym: 'OPCE', instrument: { type: 'law', reference: 'Ley 070 de 20 de diciembre de 2010, artículo 83' }, yearStart: 2010, active: true, types: ['assessment'], pops: ['all'], summary: 'Creates a decentralized public institution, independent in its evaluations, to monitor, measure, evaluate and accredit the quality of regular, alternative and special education.', yearExpect: ['LEY DE 20 DE DICIEMBRE DE 2010', 'Se crea el Observatorio Plurinacional de la Calidad Educativa'], yearUrl: GV(138872), statusExpect: ['observatorio plurinacional de la calidad educativa', '23/11/2026'], statusUrl: 'https://www.opce.gob.bo/', urls: [GV(139113)], note: 'Article 83 of Ley 070 created the OPCE; DS 0832 of 2011 regulates it and closed its predecessor, the OCE. Its site posts 2026 work, including the ERCE 2023 results in November 2026.' },
  { name: 'Free High School Diploma Law', nameLocal: 'Ley de gratuidad del trámite de obtención del Diploma de Bachiller', instrument: { type: 'law', reference: 'Ley 3991 de 18 de diciembre de 2008' }, yearStart: 2008, active: true, types: ['access'], pops: ['secondary'], summary: 'Makes the high school diploma free of charge for all graduates of public and private schools.', yearExpect: ['3991 18 de diciembre de 2008', 'gratuidad del tramite de obtencion del diploma de bachiller'], yearUrl: GZ(3991), statusExpect: ['recibirán su Diploma de Bachiller y fotocopia legalizada de forma gratuita', 'normas generales para la gestion educativa 2026'], statusUrl: NG26R, urls: [NG26A], note: 'Active: article 31 of the 2026 regular education rules gives graduates their diploma free of charge through the departmental directorates. The 2026 alternative education rules list Ley 3991 only in their annex of reference norms, which is not status evidence on its own. No later law that replaced it was found.' },
  { name: 'National Competency Certification System', nameLocal: 'Sistema Nacional de Certificación de Competencias', instrument: { type: 'decree', reference: 'Decreto Supremo 29876 de 24 de diciembre de 2008' }, yearStart: 2008, active: false, types: ['tvet', 'adult-ed'], pops: ['all'], summary: 'Created a national service under the Education Ministry to assess and formally certify people\'s work skills, however they learned them, until a 2023 decree repealed it.', yearExpect: ['29876 24 de diciembre de 2008', 'sistema nacional de certificacion de competencias'], yearUrl: GZ(29876), statusUrl: 'https://www.gacetaoficialdebolivia.gob.bo/normas/verGratis_gob/168993', statusExpect: ['DISPOSICIONES ABROGATORIAS', 'El Decreto Supremo N° 29876, de 24 de diciembre de 2008'], yearEnd: 2023, note: 'Decreto Supremo 4857 expressly repealed the 2008 decree in January 2023. The ministry\'s Resolución Ministerial 531/2023 identifies its continuing certification service as the Sistema Plurinacional de Certificación de Competencias.' },
  { name: 'Plurinational Teacher Training System', nameLocal: 'Sistema Plurinacional de Formación de Maestros', instrument: { type: 'decree', reference: 'Decreto Supremo 156 de 6 de junio de 2009' }, yearStart: 2009, active: true, types: ['teacher-reform'], pops: ['teachers', 'tertiary'], summary: 'Converts teacher colleges into higher schools for initial training and assigns continuing and postgraduate training for leaders, teachers and administrative staff to the Pedagogical University.', yearExpect: ['156 06 de junio de 2009', 'crea el sistema plurinacional de formacion de maestros'], yearUrl: GZ(156), statusExpect: ['escuelas superiores de formacion de maestros (esfm) y unidades academicas (ua)', 'para la gestion 2026', 'Publicado: 19 Diciembre 2025'], statusUrl: MA('8221:reglamento-de-graduacion-del-bachillerato-tecnico-huma'), note: 'Active: the ministry regulates admission to the Higher Schools of Teacher Training and their academic units, the bodies this decree set up, for 2026. That regulation does not cite DS 0156; the 2026 admission call lists it in its legal basis, but only a third-party copy of the call was found. No instrument that repealed or replaced DS 0156 was found.' },
  { name: 'Eradication of Violence against Students', nameLocal: 'Erradicación de la violencia, maltrato y abuso en el ámbito educativo', instrument: { type: 'decree', reference: 'Decreto Supremo 1302 de 1 de agosto de 2012' }, yearStart: 2012, active: true, types: ['governance'], pops: ['primary', 'secondary'], summary: 'Requires education authorities to report and assist in prosecuting crimes against students, sets a prevention plan and, as amended, suspends staff without pay during sexual violence prosecutions.', yearExpect: ['1302 01 de agosto de 2012', 'erradicacion de la violencia, maltrato y abuso'], yearUrl: GZ(1302), statusExpect: ['ds no. 1302', 'normas generales para la gestion educativa 2026'], statusUrl: NG26R, urls: [GV(140546), GV(140565)], note: 'Summary from articles 2 to 4 as amended: the duty to report falls on the ministry and the departmental directors, not on schools. DS 1320 of 2012 rewrote article 3.I so that suspension without pay applies to staff formally charged with sexual aggression and violence. The 2026 regular education rules cite DS 1302 and DS 1320.' },
  { name: 'General Regulation of Private Universities', nameLocal: 'Reglamento General de Universidades Privadas', instrument: { type: 'decree', reference: 'Decreto Supremo 1433 de 12 de diciembre de 2012' }, yearStart: 2012, active: true, types: ['governance'], pops: ['tertiary'], summary: 'Sets the rules for opening, running, supervising and closing private universities and their academic programs.', yearExpect: ['1433 12 de diciembre de 2012', 'reglamento general de universidades privadas'], yearUrl: GZ(1433), statusUrl: 'https://www.defensoria.gob.bo/uploads/files/informe-de-investigacion-defensorial-aprender-con-miedovulneracion-de-derechos-de-internos-y-medicos-residentes-en-el-sistema-nacional-de-salud-en-bolivia%E2%80%9D.pdf', statusExpect: ['Decreto Supremo N.º 1433', 'Reglamento General de Universidades Privadas en Bolivia', 'las universidades privadas deben adecuar'], note: 'The Ombudsman’s 2026 investigation applies Decreto Supremo 1433 when discussing the obligations of private universities with medical programs. An April 2026 announcement by Universidad Privada Domingo Savio also cites the decree as governing its authorization.' },
  { name: 'Presential, Distance, Virtual and Blended Education Modalities', nameLocal: 'Complementariedad de las modalidades de atención presencial, a distancia, virtual y semipresencial', instrument: { type: 'decree', reference: 'Decreto Supremo 4260 de 6 de junio de 2020' }, yearStart: 2020, yearEnd: 2021, active: false, types: ['digital-inclusion', 'access'], pops: ['all'], summary: 'Allowed schools and institutes across education subsystems to combine in-person, distance, online and blended instruction during the COVID-19 pandemic.', yearExpect: ['4260 06 de junio de 2020', 'modalidades de atencion presencial, a distancia, virtual y semipresencial'], yearUrl: GZ(4260), statusUrl: 'https://gacetaoficialdebolivia.gob.bo/normas/verGratis_gob/168425', statusExpect: ['DECRETO SUPREMO N° 4449', 'Se abroga el Decreto Supremo N° 4260'], note: 'Decreto Supremo 4449 expressly repealed Decreto Supremo 4260 in January 2021 and directed the Education Ministry to issue new rules for educational modalities.' },
  { name: 'School Breakfast Program', nameLocal: 'Programa del Desayuno Escolar', instrument: { type: 'program' }, yearStart: 1997, yearEnd: 2004, active: false, types: ['school-feeding'], pops: ['primary'], summary: 'Gave public school students breakfast through a national program run from the office of the First Lady, until municipalities took over school breakfast.', statusExpect: ['debiendo posteriormente realizar su cierre', 'cada uno de ellos es responsable del desayuno escolar'], statusUrl: GV(25159), note: "Held: DS 27605 and DS 27392 establish the closure and interim transfer. Searches of nutrition histories and gazettes did not locate a creating act for the national program run by the former first lady’s office, distinct from local school meals. Second pass: Reviewed older school nutrition histories and first lady office bibliographies. They show the program was operating before dissolution, without dating creation of the national scheme. Round 7: A contemporary 1995 account mentions school feeding at the time. It does not identify an act creating the national program later transferred from the first lady's office. Round 9: Contemporaneous ANF reporting and the FAO chronology trace the 1995 school-breakfast effort. The authorized national office’s start date and the continuity between the reported launch and the program transferred by DS 27605 still need confirmation." },
  { name: 'Technical-Humanistic Baccalaureate Regulation', nameLocal: 'Reglamento del Bachillerato Técnico Humanístico', acronym: 'BTH', instrument: { type: 'decree', reference: 'Resolución Ministerial 0244/2023' }, yearStart: 2023, active: true, types: ['tvet'], pops: ['secondary'], summary: 'Regulates the technical-humanistic baccalaureate in secondary schools and alternative education centers, with phased implementation of the mid-level technical qualification.', yearExpect: ['publicado: 14 septiembre 2023', 'reglamento del bachillerato tecnico humanistico'], yearUrl: MA('6916:resolucion-ministerial-n-0244-2024&catid=226&Itemid=8'), statusExpect: ['0244/2023, reglamento del bachillerato tecnico humanistico', 'normas generales para la gestion educativa 2026'], statusUrl: NG26A, note: 'The 2026 alternative education rules list RM 0244/2023 in their annex of reference norms with a link to its text; the 2026 regular education rules (article 10) still schedule delivery of the mid-level technical diploma it governs. A search for a later regulation that replaced it found none.' },
  { name: 'Classroom Management Bonus', nameLocal: 'Bono Gestión de Aula', instrument: { type: 'decree', reference: 'Decreto Supremo 5621 de 17 de mayo de 2026' }, yearStart: 2026, active: true, types: ['teacher-reform'], pops: ['teachers'], summary: 'Pays public school teachers and administrative staff an inflation-adjusted June bonus to recognize adherence to the school calendar and effective use of classroom time.', yearExpect: ['5621 17 de mayo de 2026', 'gestion de aula'], yearUrl: GZ(5621), statusExpect: ['5621, de 17 de mayo de 2026, establece el bono denominado'], statusUrl: 'https://www.minedu.gob.bo/files/DS_5622_Bono_Gestion_en_Aula.pdf', note: 'Active: DS 5622 of 2026 clarifies its scope and funding.' },
  { name: 'Bridge Program "Leveling for the Future"', nameLocal: 'Programa Puente "Nivelación para el Futuro"', instrument: { type: 'program' }, yearStart: 2026, active: true, types: ['tutoring'], pops: ['secondary'], summary: 'Gives secondary school graduates a blended remedial course of 120 hours in language and 120 in mathematics, with tutors and a ministry certificate.', yearExpect: ['20 de abril de 2026', 'programa puente'], yearUrl: MA('8297:rm-0001-2030&catid=93&Itemid=933'), note: "Held for status (round 9 second read). The ministry's 2026 pages show one cohort only: classes 20 April to 14 August 2026 and certificates 17 to 28 August 2026 (https://www.minedu.gob.bo/index.php?Itemid=470&id=256&option=com_content). By December 2026 that cohort has ended and no source shows a second intake or a standing program, so active is unsupported; ended needs a closure source, since a planned term is not one. Next reader: look for a 2027 call or a ministry report on the 2026 cohort." },
  { name: 'National Strategy to Strengthen Learning Achievement', nameLocal: 'Estrategia Nacional de Fortalecimiento de Logro de Aprendizajes', instrument: { type: 'plan' }, yearStart: 2026, active: true, types: ['tutoring', 'curriculum'], pops: ['early-childhood', 'primary', 'secondary'], summary: 'Sets methods to identify and close learning gaps in early, primary and secondary education, based on national and international test results.', yearExpect: ['publicado: 05 octubre 2026', 'estrategia nacional de fortalecimiento de logro de aprendizajes'], yearUrl: MA('8476:estrategia-nacional-de-fortalecimiento-de-logro-de-aprendizajes&catid=107&Itemid=719'), statusExpect: ['estrategia nacional de fortalecimiento de logro de aprendizajes', 'publicado: 05 octubre 2026'], statusUrl: MA('8476:estrategia-nacional-de-fortalecimiento-de-logro-de-aprendizajes&catid=107&Itemid=719'), note: 'Published by the ministry in October 2026.' },

  // National policies and founding instruments through 1969.
  {
    name: "Founding of the University of San Andrés",
    nameLocal: "Universidad Menor de San Andrés",
    instrument: { type: "decree", reference: "Decreto Supremo de 25 de octubre de 1830" },
    yearStart: 1830,
    yearEnd: 1831,
    active: false,
    types: ["higher-ed-access", "governance"],
    pops: ["tertiary"],
    summary: "Established a university in La Paz that the Constituent Assembly elevated to the rank of a major university the following year.",
    yearUrl: "https://www.umsa.bo/historia",
    yearExpect: ["1830", "Universidad Menor"],
    statusUrl: "https://usfx.bo/Documentos/Libro_400_anos_tomo_3.pdf",
    statusExpect: ["por ley del 13 de agosto la promovió", "categoría de Universidad Mayor", "1831"],
    note: "The 1830 decree created the institution as a minor university. The 1831 law conferred major university status and privileges.",
  },
  {
    name: "National Teacher Training School in Sucre",
    nameLocal: "Escuela Normal de Profesores y Preceptores de la República",
    instrument: { type: "decree", reference: "Orden Suprema de 28 de marzo de 1909" },
    yearStart: 1909,
    yearEnd: 1975,
    active: false,
    types: ["teacher-reform"],
    pops: ["teachers"],
    summary: "Founded a normal school in Sucre to train teachers recruited nationwide, including students supported by government scholarships.",
    yearUrl: "https://www.mariscalsucre.edu.bo/institucion/historia.html",
    yearExpect: ["Escuela Normal de Profesores y Preceptores de la República", "Orden Suprema de 28 de marzo de 1909"],
    statusUrl: "https://www.mariscalsucre.edu.bo/institucion/historia.html",
    statusExpect: ["1975", "convierte a la Normal en Escuela Normal Integrada Mariscal Sucre"],
    note: "The institution’s history dates the creation order to March and the opening to June. It identifies the 1975 conversion to an integrated normal school and subsequent changes in legal form.",
  },
  {
    name: "Public Education Statute",
    nameLocal: "Estatuto sobre Educación Pública",
    instrument: { type: "decree", reference: "Decreto Ley de 25 de julio de 1930" },
    yearStart: 1930,
    types: ["governance"],
    pops: ["all"],
    yearUrl: "https://www.lexivox.org/norms/BO-DL-19300725.html",
    yearExpect: ["Estatuto sobre Educación Pública", "25 de julio de 1930"],
    note: "The statute is digitized. The relationship between its university-autonomy clauses, later constitutional protection and the subsequent education statutes needs a verified disposition. Round 6 second read: neither the 1952 Estatuto de Educación Nacional nor the 1955 Code names it, and UMSA's history dates a semi-autonomous period from 1930 to 1936 without naming a successor instrument; it stays held. Round 7: The renewed search found the 1930 text and accounts of university autonomy, without a succeeding instrument that addressed the statute as a whole. Round 9: The educational legislation chronology and the 1930 text identify the autonomy statute and later constitutional framework. The 1937 education journal points to a new statute, whose date and operative relation to the 1930 provisions remain to be verified.",
  },
  {
    name: "Warisata Indigenous Community School",
    nameLocal: "Escuela Ayllu de Warisata",
    instrument: { type: "program" },
    yearStart: 1931,
    yearEnd: 1940,
    active: false,
    types: ["indigenous-ed", "access"],
    pops: ["indigenous", "rural"],
    summary: "Combined classroom instruction with agricultural and workshop training in a school organized with the local Aymara community.",
    yearUrl: "https://www.minedu.gob.bo/files/publicaciones/veaye/encuentro/1--Warisata-modelo-escuela-ayllu-1931-1940.pdf",
    yearExpect: ["Año 1931, en el Ayllu de Warisata", "donde se acuerda fundar una Escuela"],
    statusUrl: "https://www.minedu.gob.bo/files/publicaciones/veaye/encuentro/1--Warisata-modelo-escuela-ayllu-1931-1940.pdf",
    statusExpect: ["destrucción en 1940"],
    note: "This entry covers the original community school model that the Education Ministry study says was dismantled in 1940. The study distinguishes subsequent institutions operating in Warisata.",
  },
  {
    name: "Indigenous Education Regulation",
    nameLocal: "Reglamento de Educación Indigenal",
    instrument: { type: "decree" },
    yearStart: 1939,
    yearEnd: 1940,
    active: false,
    types: ["indigenous-ed", "governance"],
    pops: ["indigenous", "rural"],
    summary: "Established a national framework for Indigenous schools organized in rural clusters, drawing on the Warisata model.",
    yearUrl: "https://www.minedu.gob.bo/files/publicaciones/veaye/encuentro/1--Warisata-modelo-escuela-ayllu-1931-1940.pdf",
    yearExpect: ["Reglamento de Educación Indigenal de 1939"],
    statusUrl: "https://www.minedu.gob.bo/files/publicaciones/veaye/encuentro/1--Warisata-modelo-escuela-ayllu-1931-1940.pdf",
    statusExpect: ["se aprobó un estatuto para el funcionamiento de las Escuelas Indigenales", "Reglamento que en 1940"],
    note: "The study published by the ministry reports that the 1939 national regulation was abandoned during the 1940 government intervention.",
  },
  {
    name: "National Education Statute",
    nameLocal: "Estatuto de Educación Nacional",
    instrument: { type: "decree", reference: "Decreto Ley Nº 2987EE" },
    yearStart: 1952,
    yearEnd: 1955,
    active: false,
    types: ["governance", "teacher-reform"],
    pops: ["all"],
    summary: "Set a unified framework for education, specified rural and urban schooling, and established teaching as a professional career.",
    yearUrl: "https://www.lexivox.org/norms/BO-DL-2987EE.html",
    yearExpect: ["Estatuto de Educación Nacional", "4 de marzo de 1952"],
    statusUrl: "https://www.lexivox.org/norms/BO-DL-19550120.xhtml",
    statusExpect: ["Código de la Educación Boliviana", "Quedan derogadas todas las disposiciones contrarias al presente Código"],
    note: "The 1955 code provided a new general scheme for the same system and repealed contrary provisions.",
  },
  {
    name: "National Teachers’ Career Scale Regulation",
    nameLocal: "Reglamento del Escalafón Nacional del Servicio de Educación",
    instrument: { type: "decree", reference: "Decreto Supremo Nº 4688" },
    yearStart: 1957,
    active: true,
    types: ["teacher-reform"],
    pops: ["teachers"],
    summary: "Sets the public education service’s career grades and rules for teacher registration and promotion.",
    yearUrl: "https://www.derechoteca.com/legal-tech-bolivia-bo-d-lex-norma/decreto-supremo-4688-del-18-julio-1957",
    yearExpect: ["4688", "1957", "Escalafón Nacional"],
    statusUrl: "https://www.minedu.gob.bo/files/documentos-normativos/resoluciones-ministeriales/2024/03635726.pdf",
    statusExpect: ["4688", "Escalafón"],
    note: "The Education Ministry’s 2024 ministerial resolution cites the regulation in its operative legal context.",
  },
  // Round 8 landmark audit.
  {
    name: "University Councils Education Decree",
    nameLocal: "Decreto de 25 de agosto de 1845",
    instrument: { type: "decree", reference: "Decreto de 25 de agosto de 1845" },
    yearStart: 1845,
    yearEnd: 1874,
    active: false,
    types: ["governance"],
    pops: ["all"],
    summary: "Created university councils in Sucre, La Paz and Cochabamba to direct and inspect education at all levels in their districts.",
    yearUrl: "https://www.cambridge.org/core/journals/revista-de-historia-economica-journal-of-iberian-and-latin-american-economic-history/article/el-estado-docente-en-bolivia-durante-el-siglo-xix-razones-institucionales-del-fracaso-educativo/1872F30C17552771EAA9356FAE2D90B8",
    yearExpect: ["Decreto de 25 de agosto de 1845", "tres Consejos Universitarios"],
    statusUrl: "https://www.cambridge.org/core/journals/revista-de-historia-economica-journal-of-iberian-and-latin-american-economic-history/article/el-estado-docente-en-bolivia-durante-el-siglo-xix-razones-institucionales-del-fracaso-educativo/1872F30C17552771EAA9356FAE2D90B8",
    statusExpect: ["Estatuto de 1874", "Con el Estatuto desaparecieron los Consejos Universitarios"],
    note: "The education history traces the abolition of the councils to the General Teaching Statute of 1874.",
  },
  {
    name: "General Teaching Statute",
    nameLocal: "Estatuto General de Enseñanza",
    instrument: { type: "decree", reference: "Estatuto General de Enseñanza de 1874" },
    yearStart: 1874,
    yearEnd: 1884,
    active: false,
    types: ["governance"],
    pops: ["all"],
    summary: "Expanded the 1872 freedom of teaching law and replaced university councils with government inspectors and departmental instruction councils that oversaw public schools.",
    yearUrl: "https://www.cambridge.org/core/journals/revista-de-historia-economica-journal-of-iberian-and-latin-american-economic-history/article/el-estado-docente-en-bolivia-durante-el-siglo-xix-razones-institucionales-del-fracaso-educativo/1872F30C17552771EAA9356FAE2D90B8",
    yearExpect: ["Estatuto General de Enseñanza de 1874", "Consejos de Instrucción"],
    statusUrl: "https://www.cambridge.org/core/journals/revista-de-historia-economica-journal-of-iberian-and-latin-american-economic-history/article/el-estado-docente-en-bolivia-durante-el-siglo-xix-razones-institucionales-del-fracaso-educativo/1872F30C17552771EAA9356FAE2D90B8",
    statusExpect: ["ley de 1884 desapareció la figura de los inspectores", "Consejos Universitarios, nuevamente restituidos"],
    note: "The education history dates the governance succession to the 1882 law and its 1884 expansion, which removed the inspector structure.",
  },
  {
    name: "National Institute for Labor Training",
    nameLocal: "Decreto Supremo N.º 22105",
    instrument: { type: "decree", reference: "Decreto Supremo 22105" },
    yearStart: 1988,
    yearEnd: 1996,
    active: false,
    types: ["tvet", "governance"],
    pops: ["all"],
    summary: "Established a public institute to coordinate and provide technical and vocational training for workers.",
    yearUrl: "https://www.lexivox.org/norms/BO-DS-22105.html",
    yearExpect: ["22105", "29 de diciembre de 1988", "INFOCAL"],
    statusUrl: "https://www.lexivox.org/norms/BO-DS-24240.html",
    statusExpect: ["Se abroga", "22105", "1996"],
    acronym: "INFOCAL",
  },
  {
    name: "National Foundation for Labor Training",
    nameLocal: "Decreto Supremo N.º 24240",
    instrument: { type: "decree", reference: "Decreto Supremo 24240" },
    yearStart: 1996,
    active: true,
    types: ["tvet", "governance", "financing"],
    pops: ["all"],
    summary: "Approves the agreement establishing a privately funded nonprofit foundation to provide technical and vocational training.",
    yearUrl: "https://www.lexivox.org/norms/BO-DS-24240.html",
    yearExpect: ["24240", "14 de febrero de 1996", "FUNDACION NACIONAL PARA LA CAPACITACIÓN LABORAL"],
    statusUrl: "https://www.infocalcbba.edu.bo/inscripciones/",
    statusExpect: ["INFOCAL", "Inscripciones Gestión 2026"],
    note: "The successor decree abrogated the 1988 public institute decree and approved a nonprofit financed by voluntary employer contributions.",
    acronym: "INFOCAL",
  },

];

await author({ country: 'bolivia', label, dup: DUP, drop: DROP, kept: K, gaps: G });
