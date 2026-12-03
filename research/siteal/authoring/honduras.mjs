// Authoring table for Honduras: node research/siteal/authoring/honduras.mjs
// Writes research/siteal/{triage,entries,gaps,held}/honduras.json through scripts/siteal/author.mjs,
// which refuses URLs that are not in research/siteal/sources/honduras.json with status 200 and
// holds any row without a yearUrl or statusUrl.
//
// Source pattern: the Education Secretariat site (se.gob.hn), the Poder Judicial law center and the
// IAIP transparency portal did not answer from here (timeouts, Cloudflare challenge). Gazette copies
// come from the Tribunal Superior de Cuentas library (tsc.gob.hn/web/leyes). Current status comes from
// 2024-2026 gazette instruments that cite a law as in force, the 2026 approved budget of the Education
// Secretariat (SEFIN, institution 050) and SEFIN's 2025-2026 quarterly execution reports.
import { author } from '../../../scripts/siteal/author.mjs';

const TSC = 'https://www.tsc.gob.hn/web/leyes/';
const SITEAL = 'https://siteal.iiep.unesco.org/sites/default/files/sit_accion_files/';

// Fundamental Education Law, Revista de Derecho (UNAH) reprint with the gazette number and dates.
const LFE = 'https://camjol.info/index.php/LRD/article/download/1264/1091/4492';
// Decreto 53-2025 (La Gaceta 11/10/2025): cites the LFE and the Teacher Statute as in force.
const D53 = `${TSC}Decreto-53-2025.pdf`;
// Decreto 191-2026 (La Gaceta 13/10/2026): cites Decreto 262-2011 (LFE).
const D191 = `${TSC}Decreto-191-2026.pdf`;
// Education Secretariat approved 2026 budget, strategic and operating plan (SEFIN).
const B2026 = 'https://www.sefin.gob.hn/wp-content/uploads/Presupuesto/2026/Aprobado/index_html_files/R00822953_050.pdf';
// Higher Education Council agreements (La Gaceta 24/02/2026): cite the Higher Education Law and UNAH law.
const CES2026 = `${TSC}Acuerdos-Consejo-Educacion-Superior.pdf`;
// Education Secretariat Institutional Strategic Plan 2023-2026; its legal framework table lists laws with dates.
const PEI = `${SITEAL}-plan_estrategico_institucional_2023-2026.pdf`;
// Technical and vocational education policy; its legal framework lists laws with dates.
const EFTP = `${SITEAL}version-final-de-la-pp-eftp.pdf`;
// Higher Education Law with its regulation; its presentation gives approval and publication dates.
const LES = `${SITEAL}ley-de-educacion-superior.pdf`;
// School safety strategy (SEDUC); its reference list gives decree numbers and gazette numbers.
const SAFETY = `${SITEAL}11058.pdf`;
// Becas Solidarias decree PCM-09-2023, which also repeals PCM-013-2017 (Honduras 20/20).
const PCM09 = `${TSC}PCM-09-2023.pdf`;
// Scholarship regulation Acuerdo 0573-SE-2022, which repeals the 2006 rules of the earlier program.
const BECAS = `${TSC}Acuerdo-0573-SE-2022.pdf`;

function label(url) {
  const h = new URL(url).hostname;
  if (h === 'hdr.undp.org') return "United Nations Development Programme";
  if (h === 'www.fao.org') return "FAO";
  if (h === 'www.iadb.org' || h.endsWith('.iadb.org')) return "Inter-American Development Bank";
  if (h === 'leyes.hn') return "La Gaceta (transcription at Leyes.HN)";
  if (h.endsWith('.iaip.gob.hn')) return "Portal Único de Transparencia (IAIP)";
  if (h.endsWith('.worldbank.org')) return "World Bank project database";
  if (h === 'tzibalnaah.unah.edu.hn' && url.includes('/911/')) return 'Universidad Nacional Autónoma de Honduras (historical study)';
  if (h === 'tzibalnaah.unah.edu.hn' && url.includes('/20139/')) return 'Revista del Archivo y Biblioteca Nacionales (UNAH archive)';
  if (h === 'tzibalnaah.unah.edu.hn' && url.includes('/13659/')) return 'Anales del Archivo Nacional (UNAH archive)';
  if (h === 'www.tsc.gob.hn' && url.includes('002-2014-DARNA-PC-PRESIDENCIA')) return 'Tribunal Superior de Cuentas';
  if (h === 'blogs.unah.edu.hn' || h === 'cac.unah.edu.hn') return 'Universidad Nacional Autónoma de Honduras';
  if (h === 'www.unag.edu.hn') return 'Universidad Nacional de Agricultura';
  if (h.endsWith('tsc.gob.hn')) return 'Tribunal Superior de Cuentas (La Gaceta copy)';
  if (h.endsWith('sefin.gob.hn')) return 'Secretaría de Finanzas (SEFIN)';
  if (h === 'des.unah.edu.hn') return 'Dirección de Educación Superior (UNAH)';
  if (h === 'congresonacional.hn') return 'Congreso Nacional de Honduras';
  if (h === 'tnh.gob.hn') return 'Televisión Nacional de Honduras';
  if (h === 'hn.vlex.com' || h === 'lasfloreseduc.wordpress.com') return 'La Gaceta (copy)';
  if (h === 'camjol.info') return 'Revista de Derecho (UNAH)';
  if (h === 'sace.se.gob.hn') return 'Secretaría de Educación (SACE)';
  if (h === 'fhia.org.hn') return 'Fundación Hondureña de Investigación Agrícola';
  if (h === 'tzibalnaah.unah.edu.hn') return 'Universidad Nacional Autónoma de Honduras (La Gaceta copy)';
  if (h === 'faolex.fao.org') return 'FAOLEX (FAO)';
  if (h === 'siteal.iiep.unesco.org') return 'SITEAL (IIEP-UNESCO)';
  if (h === 'www.hch.tv') return 'HCH Televisión Digital';
  return 'Gobierno de Honduras';
}

// ---------- triage ----------
// duplicateOf: an existing catalog id, or the nid of another kept SITEAL record.
const DUP = {
  1233: ['honduras-bono-10000', 'Operations manual of Bono Vida Mejor, the later name of the documented Bono 10,000 entry.'],
  3360: [4918, 'Ministry document describing the Education Networks model; kept once as nid 4918.'],
  4100: ['honduras-proheco', 'Same program as the documented PROHECO entry.'],
};
const DROP = {
  322: ['incidental', 'General government strategic plan 2014-2018.'],
  324: ['incidental', 'Social protection policy; education is one area.'],
  325: ['incidental', 'Country Vision 2010-2038 and Nation Plan 2010-2022 (general development plan).'],
  327: ['incidental', 'Full constitution.'],
  328: ['incidental', 'General national digital agenda 2014-2018.'],
  789: ['incidental', 'General disability rights law; education is one chapter.'],
  792: ['incidental', 'Domestic violence law.'],
  797: ['incidental', 'Violence prevention policy for children and youth, issued by an NGO coalition.'],
  799: ['incidental', 'General disability rights policy.'],
  800: ['incidental', 'National youth policy 2007-2021.'],
  801: ['incidental', 'Gender equality plan 2010-2022.'],
  803: ['incidental', 'Science, technology and innovation law that does not govern higher education.'],
  807: ['incidental', 'Child and family welfare institute law (IHNFA) and its 2014 suppression.'],
  1223: ['incidental', 'Executive decree creating the child, adolescent and family directorate (DINAF).'],
  1227: ['incidental', 'Equal opportunity for women law; education is one area.'],
  1241: ['incidental', 'Teen pregnancy prevention strategy led by the Health Secretariat.'],
  1483: ['incidental', 'General government strategic plan 2018-2022.'],
  3338: ['incidental', 'Decree creating the national 2030 Agenda commission.'],
  3341: ['incidental', 'Human rights policy and action plan.'],
  3653: ['incidental', 'Reciprocal guarantee fund law for small firms, social housing and vocational education credit; education is one of three purposes.'],
  3657: ['incidental', 'Honduran Sign Language recognition law; education in sign language is one provision.'],
  3664: ['incidental', 'First national plan for equal opportunities for women 2002-2007.'],
  3666: ['not-policy-instrument', 'Indigenous and Afro-Honduran peoples plan, a safeguards document of a cash transfer project.'],
  3866: ['incidental', 'Ratification of the Convention on the Rights of the Child.'],
  4043: ['incidental', 'Children and adolescents code; education is one right among many.'],
  4054: ['not-policy-instrument', 'Institutional strategic plan of the child directorate DINAF (internal management plan).'],
  4106: ['incidental', 'Vaccination law and immunization program.'],
  4108: ['incidental', 'Child rights protection program of DINAF.'],
  4741: ['incidental', 'General government plan 2022-2026.'],
  4917: ['incidental', 'General national digital policy.'],
  4958: ['not-policy-instrument', 'Curriculum prioritization document for environmental education.'],
  5138: ['incidental', 'Red Solidaria poverty program; education is one axis among several.'],
  5139: ['not-policy-instrument', 'Institutional strategic plan of the children secretariat SENAF (internal management plan).'],
  5140: ['incidental', 'Policy for early childhood, childhood and adolescence 2024-2033; education is one of three goals.'],
  5142: ['budget-or-fiscal', 'General budget law for 2025.'],
  5144: ['incidental', 'Cash transfer to households hit by climate events.'],
  5146: ['not-policy-instrument', 'Institutional strategic plan of one university (UNAH).'],
  5147: ['not-policy-instrument', 'Institutional strategic plan of the non-formal education commission CONEANFO (internal management plan).'],
  5249: ['incidental', 'Youth public policy 2025-2035.'],
};

// ---------- kept SITEAL records ----------
// yearUrl: creation instrument or official history showing yearStart. statusUrl: repeal, replacement
// or fixed term for ended rows; a 2024-2026 instrument citing the law, the 2026 budget or a 2025-2026
// SEFIN report for active rows. A row without either is held.
const K = [
  { nid: 320, name: 'Fundamental Education Law (2012)', nameLocal: 'Ley Fundamental de Educación', acronym: 'LFE', instrument: { type: 'law', reference: 'Decreto 262-2011, La Gaceta 32,754 (22/02/2012)' }, yearStart: 2012, active: true, types: ['governance', 'access'], pops: ['all'], summary: 'Sets education as a human right, organizes the national education system by level and makes public education free and compulsory from one year of pre-primary through upper secondary.', urls: [D53], yearUrl: LFE, yearExpect: ['262-2011', 'Tegucigalpa, M.D.C. 22 de febrero de 2012'], statusUrl: D191, statusExpect: ['DECRETO No. 191-2026', '262-2011'], note: 'Congress approved Decreto 262-2011 on 19/01/2012 and the executive promulgated it on 22/02/2012; SITEAL gives 2011 from the decree number. Decreto 191-2026 and Decreto 53-2025 cite it as in force.' },
  { nid: 326, name: 'Integrated Risk Management Plan for the Education Sector 2011-2021', nameLocal: 'Plan Nacional de Gestión Integral del Riesgo del Sector Educación 2011-2021', instrument: { type: 'plan' }, yearStart: 2011, yearEnd: 2021, active: false, types: ['governance', 'curriculum'], pops: ['all'], summary: 'Sets the education sector plan for disaster risk reduction in schools, with lines on school safety, risk education for students and teachers, and sector management.', yearUrl: `${SITEAL}plannacionalriesgo_n1dexfd.pdf`, yearExpect: ['Sector Educación 2011', '2011- 2021'], statusUrl: `${SITEAL}plannacionalriesgo_n1dexfd.pdf`, statusExpect: ['Sector Educación 2011', '2011- 2021'], note: 'Year and end from the plan itself; no approving instrument found. The plan title states its 2011-2021 term, and no extension or successor plan was found, so it counts as ended in 2021.' },
  { nid: 330, name: 'Law to Strengthen Public Education and Community Participation', nameLocal: 'Ley de Fortalecimiento a la Educación Pública y la Participación Comunitaria', instrument: { type: 'law', reference: 'Decreto 35-2011, La Gaceta 32,524' }, yearStart: 2011, active: true, types: ['governance'], pops: ['all'], summary: 'Gives parents and communities formal roles in public school management to support education quality.', yearUrl: SAFETY, yearExpect: ['35-2011, Ley de Fortalecimiento', '32524, 2011'], note: "The 2024 school-governance circular reportedly applies Decree 35-2011. The transparency copy does not pass the checker, and the later municipal participation records found did not establish independent operative use." },
  { nid: 796, name: 'Public Policy for Integral Early Childhood Development', nameLocal: 'Política Pública para el Desarrollo Integral de la Primera Infancia', instrument: { type: 'plan', reference: 'Decreto Ejecutivo PCM-031-2012' }, yearStart: 2012, active: true, types: ['early-childhood'], pops: ['early-childhood'], summary: 'Sets strategic objectives and lines of action across health, nutrition, education, protection and recreation to guarantee the rights of children in early childhood.', yearUrl: `${SITEAL}honduras._politica_publica_para_el_desarrollo_a_la_primera_infancia_-_2012_0.pdf`, yearExpect: ['PCM 031-2012', '21 de agosto del 2012'], note: "The 2024 childhood and adolescence decree instructs agencies to implement a broader national policy. It does not name PCM-031-2012 in its repeal provision, and the operative status of that early childhood policy is still unverified." },
  { nid: 804, name: 'ICT Literacy Law', nameLocal: 'Ley de Alfabetización en Tecnologías de Información y Comunicación', instrument: { type: 'law', reference: 'Decreto 96-2013, La Gaceta 33,181' }, yearStart: 2013, active: true, types: ['digital-inclusion'], pops: ['all'], summary: 'Declares ICT literacy a human right and sets the principles, objectives, management and financing of ICT literacy programs, as a complement to the Fundamental Education Law.', yearUrl: `${TSC}Ley_alfabetizacion_TICS_2013.pdf`, yearExpect: ['Alfabetización en Tecnologías de Información y Comunicación', '96-2013', '10 de julio de 2013'], note: "The national legal library carries the original 2013 law. The later digital strategy and current digital-skills initiatives did not provide a current operative reference to Decree 96-2013 or a repeal." },
  { nid: 1230, name: 'Strategic Development Plan for the Higher Education System 2014-2023', nameLocal: 'Plan de Desarrollo Estratégico del Sistema de Educación Superior de Honduras 2014-2023', instrument: { type: 'plan', reference: 'Acuerdo CES 2837-278-2014' }, yearStart: 2014, yearEnd: 2023, active: false, types: ['governance', 'higher-ed-access'], pops: ['tertiary'], summary: 'Set higher education goals for 2014-2023, including wider coverage with regional and social equity, more graduate programs, research and university outreach.', statusUrl: `${SITEAL}11177.pdf`, statusExpect: ['PLAN DE DESARROLLO ESTRATÉGICO DEL SISTEMA DE EDUCACIÓN SUPERIOR', '2014-2023'], yearUrl: 'https://des.unah.edu.hn/dmsdocument/874-acta-ctc-280', yearExpect: ['2837-278-2014', '21 de febrero de 2014', 'Plan de Desarrollo Estratégico del Sistema de Educación Superior'], note: 'The Higher Education Technical Advisory Council\'s 2014 minutes identify the Higher Education Council agreement on the plan and its date. The plan\'s stated term ended in 2023.' },
  { nid: 1236, name: 'Healthy Schools Program', nameLocal: 'Programa Escuelas Saludables', instrument: {"type":"program","reference":"Decreto Ejecutivo PCM-001-2000"}, yearStart: 2000, active: false, types: ['school-feeding'], pops: ['primary'], summary: 'Provides school meals, health brigades and healthy school environments to reduce malnutrition, dropout and repetition.', note: "FAO’s national study dates the Healthy Schools technical unit to 2000 and identifies its decree. La Gaceta No. 34,897 names PCM-001-2000 as creating the wider program and shows it absorbing Iluminando Sonrisas in 2019. A current source or formal closure for the wider program is still needed.", yearUrl: "https://www.fao.org/4/as510s/as510s.pdf", yearExpect: ["Programa de Escuelas Saludables (PES) en el año 2000","PCM-001-2000"] },
  { nid: 1248, name: 'School for Parents Program', nameLocal: 'Programa Escuela para Padres, Madres de Familia, Tutores y/o Encargados', instrument: { type: 'program', reference: 'Acuerdo 2113-SE-2014' }, yearStart: 2014, active: true, types: ['governance'], pops: ['primary', 'secondary'], summary: 'Has teachers run regular sessions with parents and guardians on family relations and their children\'s schooling to reduce absenteeism, dropout and grade repetition.', yearUrl: 'https://lasfloreseduc.wordpress.com/wp-content/uploads/2017/07/acuerdo-de-creacic3b3n-de-escuela-para-padres-y-madres-de-familia.pdf', yearExpect: ['16 DE DICIEMBRE, DEL 2014', 'Crear el Programa de Escuela para Padres'], statusUrl: "https://sace.se.gob.hn/centro-educativo/descargar/recursos/epp/", statusExpect: ["Aquí encontrará las normativas, formatos, guías y manuales necesarios para la Escuela Para Padres y Madres de Familia, Tutores y/o Encargados.", "Formato Plan de Trabajo", "Formato Informe"], note: "The Education Secretariat’s live school administration system supplies current program forms for school work plans and reporting. The 2024 operating circular corroborates the reporting requirement, but its transparency portal copy still returns HTTP 403." },
  { nid: 2614, name: 'Higher Education Law (1989)', nameLocal: 'Ley de Educación Superior', instrument: { type: 'law', reference: 'Decreto 142-89, La Gaceta 25,961 (17/10/1989)' }, yearStart: 1989, active: true, types: ['governance'], pops: ['tertiary'], summary: 'Regulates higher education under the National Autonomous University and gives the Higher Education Council decision-making authority over public and private higher education institutions.', urls: [LFE], yearUrl: LES, yearExpect: ['Ley de Educación Superior', '142-89', '21 de septiembre de 1989'], statusUrl: CES2026, statusExpect: ['24 DE FEBRERO DEL 2026', 'Ley de Educación Superior'], note: 'Promulgated 21/09/1989. The Fundamental Education Law (2012) repealed its Chapter VI on the national education system; the rest is in force (Higher Education Council agreements, La Gaceta 24/02/2026).' },
  { nid: 2621, name: 'Education Sector Strategic Plan 2005-2015', nameLocal: 'Plan Estratégico Sectorial de Educación Período 2005-2015', instrument: { type: 'plan' }, yearStart: 2005, yearEnd: 2015, active: false, types: ['governance', 'access'], pops: ['all'], summary: 'Sets national education goals for 2015, tied to the poverty reduction strategy and the Millennium Development Goals, with strategic objectives and programs by level.', yearUrl: `${SITEAL}plan_sectorial_de_educacion_2005-2015.pdf`, yearExpect: ['Plan Estratégico Sectorial de Educación', 'Período 2005 - 2015', 'junio de 2005'], statusUrl: `${SITEAL}plan_sectorial_de_educacion_2005-2015.pdf`, statusExpect: ['Plan Estratégico Sectorial de Educación', 'Período 2005 - 2015'], note: 'Plan dated June 2005; ended by its own 2005-2015 term.' },
  { nid: 3037, name: 'National School Prevention and Safety Strategy', nameLocal: 'Estrategia Nacional de Prevención y Seguridad Escolar: aprendiendo seguros para nuestro futuro', instrument: { type: 'plan' }, yearStart: 2019, active: true, types: ['governance'], pops: ['primary', 'secondary'], summary: 'Sets five-year objectives for preventing violence and protecting students and teachers in schools, with local coordination among schools, municipalities and civil society.', note: "Honduras’s official launch release dates the strategy to 14 February 2019, corroborated by the SUMMA country review. The five-year implementation horizon is outside the strategy title and no closure or current program-specific use was found.", yearUrl: "https://summaedu.org/wp-content/uploads/2025/05/Country_review-HONDURAS_.pdf", yearExpect: ["en el año 2019 publicó la","Estrategia Nacional de Prevención y Seguridad Escolar"] },
  { nid: 3038, name: 'Education Sector Strategic Plan 2018-2030', nameLocal: 'Plan Estratégico del Sector Educación 2018-2030', acronym: 'PESE', instrument: { type: 'plan', reference: 'Decreto Ejecutivo PCM-030-2019' }, yearStart: 2019, active: true, types: ['governance', 'access'], pops: ['all'], summary: 'Sets national education policies, goals and strategies to 2030 on three axes: inclusive access, relevant learning, and institutional decentralization and democratization.', urls: [`${SITEAL}11059.pdf`], yearUrl: `${TSC}Acuerdo-Ejecutivo-CNE-002-2021.pdf`, yearExpect: ['PCM-030-2019', 'Plan Estratégico del Sector Educación 2018-2030'], statusUrl: `${TSC}Acuerdo-4235-SE-2024.pdf`, statusExpect: ['4235-SE-2024', '2018-2030 (PESE)', '7 DE ENERO DEL 2025'], note: 'The National Education Council approved it on 09/04/2019 and PCM-030-2019 adopted it. Acuerdo 4235-SE-2024 (La Gaceta 07/01/2025) applies it.' },
  { nid: 3340, name: 'School Feeding Law', nameLocal: 'Ley de Alimentación Escolar', instrument: { type: 'law', reference: 'Decreto 125-2016, La Gaceta 34,380 (03/07/2017)' }, yearStart: 2016, active: true, types: ['school-feeding'], pops: ['early-childhood', 'primary'], summary: 'Creates the school meals program for public pre-primary, basic and special education, with phased expansion to upper secondary and food suited to local and Indigenous communities.', yearUrl: 'https://faolex.fao.org/docs/pdf/hon174256.pdf', yearExpect: ['DECRETO No. 125-2016', '07 de octubre de 2016'], statusUrl: `${TSC}Acuerdo-1896-SE-2025.pdf`, statusExpect: ['1896-SE-2025', 'Ley de Alimentación Escolar', '29 DE JULIO DEL 2025'], note: 'Promulgated 07/10/2016, published 03/07/2017; SITEAL gives 2017. Acuerdo 1896-SE-2025 (La Gaceta 29/07/2025) applies it.' },
  { nid: 3350, name: 'National Compulsory Literacy Plan 2014-2017', nameLocal: 'Plan Nacional de Alfabetización Obligatoria, Atención del Rezago Escolar y la Educación Popular Honduras 2014-2017', instrument: { type: 'plan', reference: 'Acuerdo Ministerial 0407-SE-2014' }, yearStart: 2014, yearEnd: 2017, active: false, types: ['adult-ed'], pops: ['all'], summary: 'Declared literacy for people over 15 of high national interest and set 2014 to 2017 rules for youth and adult basic education and student literacy service.', urls: [`${SITEAL}11179.pdf`], yearUrl: `${SITEAL}11179.pdf`, yearExpect: ['0407-SE-2014', 'Dos Mil Catorce'], statusUrl: 'https://www.hch.tv/2018/09/08/para-el-2021-se-proyecta-reducir-a-cero-el-analfabetismo-en-honduras/', statusExpect: ['nuevo Plan Nacional de Alfabetización', 'entre el 2018 y el 2021'], note: 'Agreement dated 14/03/2014 for the 2014-2017 government term. In 2018 the Education Secretariat launched a new Plan Nacional de Alfabetización for 2018-2021 (HCH, 08/09/2018), which is the plan La Prensa reports running in 2018 and 2019. The 2014 plan ended with its term in 2017.' },
  { nid: 3352, name: 'Honduran Teacher Statute', nameLocal: 'Estatuto del Docente Hondureño', instrument: { type: 'law', reference: 'Decreto 136-97' }, yearStart: 1997, active: true, types: ['teacher-reform'], pops: ['teachers'], summary: 'Sets employment and career rules for teachers in public, semi-public and private education, including hiring, pay, rights and duties, and replaces the former pay-scale law.', yearUrl: `${SITEAL}11181.pdf`, yearExpect: ['DECRETO No 136-97', '29 de septiembre de 1997', 'ESTATUTO DEL DOCENTE HONDUREÑO'], statusUrl: D53, statusExpect: ['DECRETO No. 53-2025', 'Estatuto del Docente Hondureño', '11 DE OCTUBRE DEL 2025'], note: 'Promulgated 29/09/1997; amended by Decreto 256-2000. Decreto 53-2025 applies it to hiring in specialized schools.' },
  { nid: 3353, name: 'Student Transport Bonus', nameLocal: 'Bono de transporte estudiantil', instrument: { type: 'program', reference: 'Acuerdo 046-PE-2005, as amended by Acuerdos 4100-SE-2006 and 14996-SE-2012' }, yearStart: 2005, yearEnd: 2022, active: false, types: ['access'], pops: ['secondary', 'low-income'], summary: 'Provided a transport supplement under the public scholarship program for students with financial need and good grades.', yearUrl: "https://tzibalnaah.unah.edu.hn/bitstream/handle/123456789/947/20120814.pdf?isAllowed=y&sequence=2", yearExpect: ["se instituyó el Bono de Transporte Estudiantil", "de julio de 2005"], statusUrl: "https://www.tsc.gob.hn/web/leyes/Acuerdo-0573-SE-2022.pdf", statusExpect: ["28 DE SEPTIEMBRE DEL 2022", "deroga el Reglamento del Programa de", "14996-SE-2013 de fecha 9 de julio del 2012"], note: "The 2012 amending accord identifies the transport bonus in the 2005 rules and raises its amount. The 2022 rules repeal the amended regulations and omit the bonus. The repeal text prints 14996-SE-2013 alongside the accord’s correct date of 9 July 2012." },
  { nid: 3366, name: 'Open Classrooms for Culture, Arts and Life Skills', nameLocal: 'Aulas abiertas para la educación cultural, artística y de habilidades para la vida en jóvenes entre 15 a 24 años de edad', instrument: { type: 'program' }, yearStart: 2019, active: false, types: ['curriculum'], pops: ['secondary'], summary: 'Opens schools in education networks to arts, culture and life skills activities for vulnerable youth aged 15 to 24.', note: "The original project description and 2018 launch coverage document creation activities and 2019 continuation. No checkable instrument tying those materials to the exact start date or establishing closure or current operation was located." },
  { nid: 3645, name: 'Connectivity Subsidy for Vulnerable Households', nameLocal: 'Programa Subsidio de Conectividad para Hogares Vulnerables', instrument: { type: 'program', reference: 'Decreto Ejecutivo PCM-034-2021' }, yearStart: 2021, active: false, types: ['digital-inclusion'], pops: ['low-income'], summary: 'Creates a five-year program under the telecommunications regulator that subsidizes home broadband for poor households to support teaching and digital education.', yearUrl: `${TSC}PCM-034-2021.pdf`, yearExpect: ['PCM-034-2021', '13 DE ABRIL DEL 2021', 'Subsidio de Conectividad para Hogares Vulnerables'], note: "The municipal transparency register reproduces PCM-034-2021. Recent searches found no operative current account of subsidy payments, extension or closure after its five-year horizon." },
  { nid: 3646, name: 'National Digital Education Transformation Program', nameLocal: 'Programa Nacional de Transformación Educativa Digital', instrument: { type: 'program', reference: 'Decreto Ejecutivo PCM-132-2020' }, yearStart: 2020, active: false, types: ['digital-inclusion', 'teacher-reform'], pops: ['primary', 'secondary', 'teachers'], summary: 'Creates a program under the government coordination secretariat to connect schools, train teachers in digital pedagogy and promote virtual learning platforms.', yearUrl: `${TSC}PCM-132-2020.pdf`, yearExpect: ['PCM-132-2020', 'mes de diciembre del año dos mil veinte (2020)'], note: "The audit and IDB technical cooperation establish activity tied to the pandemic initiative. The later digital strategy does not establish whether PCM-132-2020 was closed, transferred or still applies." },
  { nid: 3652, name: 'Glass of Milk Law for School Meals', nameLocal: 'Ley del Vaso de Leche para el Fortalecimiento a la Merienda Escolar', instrument: { type: 'law', reference: 'Decreto 54-2010' }, yearStart: 2010, active: true, status: 'pilot', types: ['school-feeding'], pops: ['primary'], summary: 'Declares children\'s nutrition of national interest and provides 200 ml of milk a day with public school meals; it went largely unfunded until the 2026 budget paid for a pilot.', yearUrl: PEI, yearExpect: ['Ley del Vaso de Leche', '54-2010 del 16 de junio de 2010'], statusUrl: 'https://tnh.gob.hn/television/tras-16-anos-gobierno-destina-l200-millones-al-plan-vaso-de-leche', statusExpect: ['13 de mayo de 2026', 'Decreto Legislativo No. 54-2010', '200 mililitros de leche'], note: 'The state broadcaster\'s May 2026 account of the funded milk pilot explicitly identifies Decreto 54-2010 as its legal basis and describes the daily milk entitlement in that law.' },
  { nid: 3655, name: 'Law on Evaluation, Accreditation and Certification of Education Quality and Equity', nameLocal: 'Ley de Evaluación, Acreditación y Certificación de la Calidad y Equidad de la Educación', instrument: { type: 'law', reference: 'Decreto 265-2013, La Gaceta 33,357 (17/02/2014)' }, yearStart: 2014, active: true, types: ['assessment'], pops: ['all'], summary: 'Creates the national system that evaluates, accredits and certifies the quality and equity of education at every level from pre-primary to university.', yearUrl: `${TSC}Ley_evaluacion_acred_certif_calidad_equidad_educacion_2014.pdf`, yearExpect: ['LEY DE EVALUACION, ACREDITACIÓN Y CERTIFICACIÓN', '24 de enero de 2014', '17 DE FEBRERO DEL 2014'], statusUrl: `${TSC}Acuerdo-2943-SE-2024.pdf`, statusExpect: ['2943-SE-2024', 'Ley de Evaluación, Certificación y Acreditación de la Calidad y Equidad de la Educación', '10 DE DICIEMBRE DEL 2024'], note: 'Promulgated 24/01/2014; SITEAL gives 2013 from the decree number. Acuerdo 2943-SE-2024 (La Gaceta 10/12/2024), the rules for the 2025 school year, requires applying it.' },
  { nid: 3658, name: 'Law against School Bullying', nameLocal: 'Ley Contra el Acoso Escolar', instrument: { type: 'law', reference: 'Decreto 96-2014, La Gaceta 33,637 (21/01/2015)' }, yearStart: 2014, active: true, types: ['governance'], pops: ['primary', 'secondary'], summary: 'Requires schools to prevent, sanction and eliminate bullying and violence among students and sets the disciplinary measures that apply.', yearUrl: `${TSC}Ley_contra_acoso_escolar.pdf`, yearExpect: ['Ley Contra el Acoso Escolar', '96-2014', '19 de diciembre de 2014'], statusUrl: 'https://congresonacional.hn/en-US/noticias/6a7dfc8f5e1df684a42baf60', statusExpect: ['CN conoce iniciativa para fortalecer la Ley contra el Acoso Escolar'], note: 'In August 2026 the National Congress identified this law as the existing law a proposal would reform. The announcement reports a proposal and does not change the law\'s provisions.' },
  { nid: 3659, name: 'Law Regulating the Use of School Buildings', nameLocal: 'Ley para Regular el Uso de los Establecimientos Escolares', instrument: { type: 'law', reference: 'Decreto 7-2014, La Gaceta 34,225' }, yearStart: 2014, active: true, types: ['infrastructure'], pops: ['all'], summary: 'Declares school buildings open and protected premises available every day for teaching, school meals, health, sports, civic and community education activities.', yearUrl: "https://tzibalnaah.unah.edu.hn/bitstream/handle/123456789/4712/20161229.pdf?isAllowed=y&sequence=2", yearExpect: ["DECRETO No. 7-2014", "ESTABLECIMIENTOS ESCOLARES", "04 de abril de 2014"], note: "The current Tribunal Superior de Cuentas index links the original 2014 Gazette without identifying its status. Later school administration and use searches did not produce a current operative citation." },
  { nid: 3662, name: 'Criando con Amor Early Childhood Care System', nameLocal: 'Sistema de Atención Integral para la Primera Infancia "Criando con Amor"', instrument: { type: 'program', reference: 'Decreto Ejecutivo PCM-020-2015' }, yearStart: 2015, active: false, types: ['early-childhood'], pops: ['early-childhood'], summary: 'Creates a community-based system of integral care for young children with health, nutrition, education, protection and recreation subsystems.', yearUrl: `${SITEAL}sistema_de_atencion_primera_infancia_criando_con_amor_pcm_020-2015.pdf`, yearExpect: ['PCM-020-2015', '24 DE JUNIO DEL 2015', 'Criando con Amor'], note: "The 2025 SENAF strategy applies the newer broad childhood framework. It does not name an operative transfer, expiry or continuing use of Criando con Amor." },
  { nid: 3870, name: 'Law for the Development of Non-Formal Alternative Education', nameLocal: 'Ley para el Desarrollo de la Educación Alternativa No Formal', instrument: { type: 'law', reference: 'Decreto 313-98' }, yearStart: 1998, active: true, types: ['adult-ed'], pops: ['all'], summary: 'Creates the non-formal education commission CONEANFO to coordinate literacy, alternative basic education and job training for children, youth and adults outside the formal school system.', yearUrl: 'https://documents1.worldbank.org/curated/en/564561468185649490/pdf/103606-WP-SPANSIH-PUBLIC-Honduras-inter-agency-report-01102015-for-printing20151008-130731.pdf', yearExpect: ['313-98, de 29 de diciembre de 1998', 'Comisión Nacional para el Desarrollo de la Educación Alternativa no Formal'], note: "The commission’s 2026 transparency register lists Decree 313-98 and its amendments as binding, and minutes cite its Article 15. The register returned 403 and the minutes host did not resolve through the catalog checker." },
  { nid: 4102, name: 'Pre-primary Education Quality Improvement Project', nameLocal: 'Proyecto Mejoramiento de la Calidad en la Educación Prebásica en Honduras', instrument: { type: 'program', reference: 'IDA credit 6560-HN, approved by Decreto 89-2020' }, yearStart: 2020, active: true, types: ['early-childhood', 'infrastructure'], pops: ['early-childhood', 'teachers'], summary: 'Supports pre-primary education management, teaching and learning spaces through a World Bank credit and a Global Partnership for Education grant.', yearUrl: `${SITEAL}honduras_decreto_89_27_de_julio_2020_gaceta_35326.pdf`, yearExpect: ['89-2020', '6560-HN', '27 DE JULIO DEL 2020'], statusUrl: 'https://www.sefin.gob.hn/wp-content/uploads/2026/08/3-Informe-Trimestral-II-Trimestre-2026-SEDUC.pdf', statusExpect: ['Mejoramiento de la Calidad en la Educación Prebásica en Honduras (IDA 6560-HN)', 'II Trimestre 2026'], note: 'Financing agreement approved by Decreto 89-2020 (La Gaceta 27/07/2020); SEFIN reports execution in the second quarter of 2026, with closing date 30/04/2027.' },
  { nid: 4374, name: 'Plan to Protect Students\' Educational Trajectories 2021-2023', nameLocal: 'Plan de Atención para la Protección de las Trayectorias Educativas de los educandos de Prebásica, Básica y Media: Trienio 2021-2023', instrument: { type: 'plan' }, yearStart: 2020, yearEnd: 2023, active: false, types: ['access'], pops: ['early-childhood', 'primary', 'secondary'], summary: 'Sets the Education Secretariat\'s 2021-2023 actions to keep students enrolled through compulsory schooling, covering school infrastructure, sanitation, staff, technology and financing.', yearUrl: `${SITEAL}vf_plan_de_atencion_educativa_trienio_2021-2023_11_de_enero_5.17.pdf`, yearExpect: ['Protección de las Trayectorias Educativas', 'noviembre 2020', 'Trienio 2021-2023'], statusUrl: `${SITEAL}vf_plan_de_atencion_educativa_trienio_2021-2023_11_de_enero_5.17.pdf`, statusExpect: ['Protección de las Trayectorias Educativas', 'Trienio 2021-2023'], note: 'The plan is dated November 2020; SITEAL gives 2021. Its title states the 2021-2023 term, and no extension or successor plan was found, so it counts as ended in 2023.' },
  { nid: 4588, name: 'Public Education Financing Regulation', nameLocal: 'Reglamento de Financiamiento de la Educación Pública', instrument: { type: 'decree', reference: 'Acuerdo Ejecutivo 1369-SE-2014' }, yearStart: 2014, active: true, types: ['financing'], pops: ['all'], summary: 'Sets the rules for allocating and managing public education funds from all sources under the Fundamental Education Law.', yearUrl: "https://siteal.iiep.unesco.org/sites/default/files/sit_accion_files/reglamento_1369_de_2014._financiamiento_de_la_educ._publica_0.pdf", yearExpect: ["1369-SE-2014", "REGLAMENTO DEL FINANCIAMIENTO DE LA EDUCACIÓN PÚBLICA"], note: "The decentralization route quotes Article 7 of the 2014 regulation. Its own planning horizon and recent finance search did not establish current application of Acuerdo 1369-SE-2014." },
  { nid: 4776, name: 'Private Universities Law', nameLocal: 'Ley de Universidades Particulares', instrument: { type: 'law', reference: 'Decreto 577 (27/01/1978)' }, yearStart: 1978, active: true, types: ['governance'], pops: ['tertiary'], summary: 'Lets the state authorize private universities and sets that they are governed by this law and by the statutes approved in their authorization.', yearUrl: LES, yearExpect: ['Ley de las Universidades Particulares', '27 de enero de 1978'], note: "The 1989 Higher Education Law repeals the portions in conflict. Recent university and council sources did not identify which surviving provisions of Decree 577 remain operative." },
  { nid: 4777, name: 'Education Secretariat Institutional Strategic Plan 2023-2026', nameLocal: 'Plan Estratégico Institucional Para la Refundación de la Educación (PEI) 2023-2026', acronym: 'PEI', instrument: { type: 'plan' }, yearStart: 2023, active: true, types: ['governance', 'access'], pops: ['early-childhood', 'primary', 'secondary'], summary: 'Sets the Education Secretariat\'s 2023-2026 goals on inclusive access, retention and promotion of students from pre-primary to upper secondary, and transparent management.', yearUrl: PEI, yearExpect: ['Plan Estratégico Institucional', '2023-2026'], note: "The education ministry’s publicly available 2023-2026 plan copy says versión preliminar. Later budget and strategic planning material did not establish delivery or formal replacement of that named plan." },
  { nid: 4778, name: 'Technical and Vocational Education and Training Policy', nameLocal: 'Política Pública de Educación y Formación Técnico Profesional (EFTP)', instrument: { type: 'plan' }, yearStart: 2021, active: true, types: ['tvet'], pops: ['secondary', 'all'], summary: 'Sets a national policy to build a technical and vocational education and training system tied to the labor market for young people and the workforce.', note: "The Labor Secretariat’s 2025-hosted technical and vocational policy update describes review of the financing framework. It does not identify dated final approval or the current operative version." },
  { nid: 4909, name: 'National Scholarship Program for Public School Students', nameLocal: 'Programa de Becas a Estudiantes en Condiciones de Pobreza y Buen Índice Académico', instrument: { type: 'program', reference: 'Acuerdo 046-PE-2005; rules in Acuerdo 0573-SE-2022, reformed by Acuerdo 0687-SE-2023' }, yearStart: 2005, active: true, types: ['access'], pops: ['primary', 'secondary', 'low-income'], summary: 'Gives merit and need-based scholarships to eligible public school students, with minimum grades for both categories, annual rotation of social awards and separate court-ordered aid.', urls: [BECAS], yearUrl: 'https://siteal.iiep.unesco.org/bdnp/3353/bono-transporte-estudiantil-acuerdo-14996-se2012', yearExpect: ['Programa de becas a estudiantes en condiciones de pobreza y buen índice académico', '046-PE-2005', '2 de julio de 2005'], statusUrl: B2026, statusExpect: ['EJERCICIO: 2026', 'programa de becas sociales'], note: 'Acuerdo 046-PE-2005 (La Gaceta 02/07/2005) approved the program under this name, as the SITEAL record of the 2012 transport bonus quotes it; no other copy of the 2005 agreement loaded (se.gob.hn timed out). Acuerdo 0573-SE-2022 repeals the 2006 program rules (Acuerdo 4100-SE-06), not the 2005 agreement, and regulates the same social and academic excellence scholarships under the name Programa Nacional de Becas, which is the SITEAL record. The 2026 Education Secretariat budget funds the program of social scholarships at pre-primary, basic and upper secondary level. This row replaces the 2022 regulation entry and the 2005 gap row.' },
  { nid: 4913, name: 'National Network of Agricultural Schools', nameLocal: 'Red Nacional de Escuelas Agrícolas de Honduras', acronym: 'RNEAH', instrument: { type: 'program', reference: 'Acuerdo 1020-SE-2023' }, yearStart: 2023, active: true, types: ['tvet'], pops: ['secondary', 'rural'], summary: 'Links agricultural schools under the Education Secretariat to teach food production and agribusiness, with technical training and practical placements.', yearUrl: `${TSC}Acuedo-1020-SE-2023.pdf`, yearExpect: ['1020-SE-2023', 'Red de Escuelas Agrícolas', '1 DE MARZO DEL 2024'], statusUrl: "https://fhia.org.hn/wp-content/uploads/Informe-Tecnico-2025-Centro-de-Comunicacion-y-Servicios-Agricolas-FHIA.pdf", statusExpect: ["Convenio de cooperación interinstitucional FHIA", "apoyo a la Red Nacional de Escuelas Agrícolas (RedAgro)"], note: "The agricultural research foundation FHIA reports signing a 2025 agreement with the Education Secretariat to support the named network through technical training, placements and school site diagnostics." },
  { nid: 4915, name: 'Football in Schools Program', nameLocal: 'Programa fútbol en la escuela', instrument: { type: 'program' }, yearStart: 2024, active: true, types: ['curriculum'], pops: ['primary', 'secondary'], summary: 'Uses football practice in public schools, under an agreement with the national football federation, to build student values and school attachment.', note: "The federation’s cooperation records describe the Football for Schools rollout. A checkable record connecting it to the exact SITEAL program’s first approval and national status remains open." },
  { nid: 4916, name: 'Bilingual Normal Schools', nameLocal: 'Escuelas Normales Bilingües', instrument: { type: 'program', reference: 'Decreto 53-2025' }, yearStart: 2023, active: true, types: ['teacher-reform'], pops: ['teachers'], summary: 'Trains new teachers in bilingual Spanish and English teaching in specialized normal schools so that English can be taught as a second language.', statusUrl: D53, statusExpect: ['DECRETO No. 53-2025', 'Escuelas Normales Bilingües'], yearUrl: 'https://hn.vlex.com/vid/certificacion-acuerdo-no-35-1079877552', yearExpect: ['SE-2023, de fecha 10 de marzo de 2023', 'MAGISTERIO EN', 'EDUCACIÓN BÁSICA BILINGÜE I Y II CICLO'], note: 'Acuerdo 0441-SE-2025 identifies Acuerdo 0298-SE-2023 as approving the original bilingual teaching curriculum for the schools\' first year. Decreto 53-2025 recognizes the schools as specialized education centers.' },
  { nid: 4918, name: 'Education Networks', nameLocal: 'Redes Educativas', instrument: { type: 'program', reference: 'Acuerdo 0250-SE-04; Reglamento, Acuerdo 1359-SE-2024' }, yearStart: 2004, active: true, types: ['governance'], pops: ['primary', 'secondary'], summary: 'Groups neighboring public schools into networks with their own boards that share teaching, training and management work, as a decentralized way to run schools.', urls: [`${SITEAL}20210901_manual_de_redes_educativas_final_final_26.10.2021.pdf`], yearUrl: `${TSC}Acuerdo-1359-SE-2024.pdf`, yearExpect: ['1359-SE-2024', '0250-SE-04', '22 de enero de 2004'], statusUrl: B2026, statusExpect: ['EJERCICIO: 2026', 'Redes Educativas organizadas y operando'], note: 'Acuerdo 1359-SE-2024 says Acuerdo 0250-SE-04 of 22/01/2004 legalized the networks and replaces the 2011 regulation. SITEAL gives 2021. The 2026 budget sets a target for networks in operation.' },
  { nid: 4920, name: 'School Reconstruction Project', nameLocal: 'Proyecto de Reconstrucción Escolar en Honduras', instrument: { type: 'program' }, yearStart: 2024, active: true, types: ['infrastructure'], pops: ['all'], summary: 'Rebuilds and equips public schools, including those of the Red Solidaria, ethnic communities, the agricultural network and technical high schools.', note: "The ministry presented the six-component project to China on 11 January 2024. Later infrastructure announcements cover individual agreements and do not establish approval and delivery of the full named project." },
  { nid: 4924, name: 'Solidarity Scholarships Program', nameLocal: 'Programa Becas Solidarias', instrument: { type: 'program', reference: 'Decreto Ejecutivo PCM-09-2023; Reglamento, Acuerdo 020-B-SEDESOL-2023' }, yearStart: 2023, active: true, types: ['higher-ed-access'], pops: ['tertiary', 'low-income'], summary: 'Offers domestic higher education scholarships, international master’s scholarships and academic support for eligible people ages 15 to 45, prioritizing groups facing poverty or exclusion.', urls: [`${SITEAL}acuerdo-ministerial-020-b-sedesol-2023.pdf`], yearUrl: PCM09, yearExpect: ['Se crea el nuevo programa de', 'Becas Solidarias', '9 DE FEBRERO DEL 2023'], statusUrl: 'https://www.sefin.gob.hn/wp-content/uploads/2026/presupuesto/01-trim/usb/index_html_files/Evaluacion412.pdf', statusExpect: ['2026', 'Becas Solidarias'], note: 'Article 5 of PCM-09-2023 (09/02/2023) creates it. Its regulation covers higher education only. SEFIN reports scholarships paid in the first quarter of 2026.' },
  { nid: 5143, name: 'Digital Education Strategy', nameLocal: 'Estrategia de Educación Digital. Lineamiento para una Política Pública en Educación Digital en Honduras', instrument: { type: 'plan' }, yearStart: 2025, active: true, types: ['digital-inclusion'], pops: ['all'], summary: 'Sets standards for digital education in schools across five components: connectivity, devices, teacher training, platforms and content, and teaching innovation.', note: "The SITEAL 2025 date identifies the lineamientos publication. Later technology initiatives do not date national adoption or confirm continuing operation of that exact strategy." },
  { nid: 5145, name: 'Inclusive Education Policy', nameLocal: 'Política Pública de Educación Inclusiva', instrument: { type: 'plan', reference: 'Decreto Ejecutivo PCM-054-2019' }, yearStart: 2019, active: true, types: ['inclusive-ed'], pops: ['all'], summary: 'Approves a policy to remove barriers that keep vulnerable groups, including people with disabilities, out of education, so the national system reaches them at every stage of life.', yearUrl: `${TSC}PCM-054-2019.pdf`, yearExpect: ['PCM-054-2019', 'EDUCACIÓN INCLUSIVA', '12 DE NOVIEMBRE DEL 2019'], note: "The inclusive education subdirectorate describes delivering services under PCM-054-2019. The official page’s indexed text was available but direct URL verification has not succeeded." },
];

// ---------- national policies SITEAL lacks ----------
const G = [
  // Historical gaps through 1969.
  // The 1966 Organic Education Law is already in this gaps table.
  {
    name: "University of Honduras founding decree",
    nameLocal: "Decreto de 13 de septiembre de 1847",
    instrument: {"type": "decree", "reference": "Decreto de 13/09/1847"},
    yearStart: 1847,
    yearEnd: 1881,
    active: false,
    types: ["governance"],
    pops: ["tertiary"],
    summary: "Converted the Literary Academy of Tegucigalpa into the University of the State of Honduras.",
    yearUrl: "https://cac.unah.edu.hn/gavia/exposiciones/permanentes/hitos-historicos-de-la-unah/",
    yearExpect: ["1847 el presidente, Juan Lindo, emitió un acuerdo", "Universidad del Estado de Honduras"],
    statusUrl: "https://cac.unah.edu.hn/gavia/exposiciones/permanentes/hitos-historicos-de-la-unah/",
    statusExpect: ["consignada en el Código de Instrucción Pública de 1881", "reorganizar la universidad por facultades"],
    note: "Recovered (round 6 second read): UNAH's official milestones say the 1881 Public Instruction Code, which governed all levels including professional instruction, made higher education secular and reorganized the university by faculties; the 1906 and 1923 codes kept that framework. The 2005 law dates conversion to a September decree, and the university archive describes a preceding August agreement; both are from 1847.",
  },
  {
    name: "Public Instruction Code (1881)",
    nameLocal: "Código de Instrucción Pública",
    instrument: {"type": "law", "reference": "Código de Instrucción Pública de diciembre de 1881"},
    yearStart: 1881,
    yearEnd: 1906,
    active: false,
    types: ["governance"],
    pops: ["all"],
    summary: "Organized public education into primary, secondary and professional instruction and set rules for primary schools.",
    yearUrl: "https://tzibalnaah.unah.edu.hn/handle/123456789/4034?show=full",
    yearExpect: ["Código de Instrucción Pública", "1881-12-31"],
    statusUrl: "https://tzibalnaah.unah.edu.hn/bitstream/handle/123456789/911/Ts-00015.pdf?isAllowed=y&sequence=2",
    statusExpect: ["El segundo Código fue emitido en febrero de 1906"],
    note: "UNAH’s archive catalogs the first code. Its historical study identifies the 1906 code as the next general framework.",
  },
  {
    name: "Public Instruction Code (1906)",
    nameLocal: "Código de Instrucción Pública",
    instrument: {"type": "law", "reference": "Código de Instrucción Pública de febrero de 1906"},
    yearStart: 1906,
    yearEnd: 1923,
    active: false,
    types: ["governance"],
    pops: ["all"],
    summary: "Revised the national framework for public instruction.",
    yearUrl: "https://tzibalnaah.unah.edu.hn/bitstream/handle/123456789/911/Ts-00015.pdf?isAllowed=y&sequence=2",
    yearExpect: ["Código de Instrucción Pública", "El segundo Código fue emitido en febrero de 1906"],
    statusUrl: "https://tzibalnaah.unah.edu.hn/bitstream/handle/123456789/911/Ts-00015.pdf?isAllowed=y&sequence=2",
    statusExpect: ["el tercer Código de Instrucción Pública, emitido por el Congreso Nacional el 29 de marzo de 1923"],
    note: "UNAH’s historical study identifies the 1923 code as the successor to the second code.",
  },
  {
    name: "Public Instruction Code (1923)",
    nameLocal: "Código de Instrucción Pública",
    instrument: {"type": "law", "reference": "Código de Instrucción Pública de 29/03/1923"},
    yearStart: 1923,
    yearEnd: 1947,
    active: false,
    types: ["governance"],
    pops: ["primary", "secondary", "teachers", "tertiary"],
    summary: "Organized public instruction into primary, teacher-training, secondary and professional education.",
    yearUrl: "https://tzibalnaah.unah.edu.hn/bitstream/handle/123456789/911/Ts-00015.pdf?isAllowed=y&sequence=2",
    yearExpect: ["el tercer Código de Instrucción Pública, emitido por el Congreso Nacional el 29 de marzo de 1923"],
    statusUrl: "https://tzibalnaah.unah.edu.hn/bitstream/handle/123456789/20139/A%C3%B1o11.No.101y102ene-feb1950.pdf?isAllowed=y&sequence=1",
    statusExpect: ["Código de Educación Pública", "91 de 13 de marzo de 1947"],
    note: "The contemporary account identifies Decree 91 as the replacement national code. The 1923 instrument is the preceding public instruction code.",
  },
  {
    name: "Public Education Code (1947)",
    nameLocal: "Código de Educación Pública",
    instrument: {"type": "law", "reference": "Decreto Legislativo 91 de 13/03/1947"},
    yearStart: 1947,
    yearEnd: 1967,
    active: false,
    types: ["governance"],
    pops: ["all"],
    summary: "Reorganized public education and set provisions for technical education.",
    urls: ["https://www.tsc.gob.hn/wp-content/uploads/002-2014-DARNA-PC-PRESIDENCIA-A.pdf"],
    yearUrl: "https://tzibalnaah.unah.edu.hn/bitstream/handle/123456789/20139/A%C3%B1o11.No.101y102ene-feb1950.pdf?isAllowed=y&sequence=1",
    yearExpect: ["Código de Educación Pública", "91 de 13 de marzo de 1947"],
    statusUrl: "https://tzibalnaah.unah.edu.hn/bitstream/123456789/13659/2/Raanh19671001.pdf",
    statusExpect: ["quedará derogado el Código de Educación Pública, emitido el 13 de marzo de 1947"],
    note: "Article 152 repealed the 1947 code upon gazette publication. The Court of Accounts dates that publication to January 1967.",
  },
  {
    name: "Demonstration Farm School founding decree",
    nameLocal: "Decreto Legislativo Número 35 de 1950",
    instrument: {"type": "decree", "reference": "Decreto Legislativo 35 de 20/01/1950"},
    yearStart: 1950,
    active: false,
    types: ["tvet"],
    pops: ["secondary", "rural"],
    summary: "Established the Demonstration Farm School to provide agricultural training.",
    yearUrl: "https://www.unag.edu.hn/acerca/historia/",
    yearExpect: ["Escuela Granja Demostrativa creada mediante Decreto Legislativo No. 35 del 20 de enero de 1950"],
    yearEnd: 2001,
    statusUrl: "https://faolex.fao.org/docs/pdf/hon33935.pdf",
    statusExpect: ["Quedan derogadas en todo aquello que se oponga al","35, de! 20de enero de 1950","DECRETO No. 192-2001"],
    urls: ["https://des.unah.edu.hn/dmsdocument/441-acta-ces-145"],
    note: "Article 8 of Decree 192-2001 expressly lists Decree 35 among the inconsistent provisions it repeals. The same instrument converts the successor National School of Agriculture into a university and takes effect upon publication on 6 December 2001, as confirmed by the Higher Education Council.",
  },
  {
    name: "Higher Teacher Training School creation decree",
    nameLocal: "Decreto-Ley Número 24 de 1956",
    instrument: {"type": "decree", "reference": "Decreto Ley 24 de 15/12/1956"},
    yearStart: 1956,
    yearEnd: 1989,
    active: false,
    types: ["teacher-reform"],
    pops: ["teachers"],
    summary: "Established a higher education school to train teachers.",
    yearUrl: "https://www.tsc.gob.hn/web/leyes/Acuerdo-5215-389-2024.pdf",
    yearExpect: ["Escuela Superior del Profesorado Francisco Morazán", "creada mediante Decreto Ley No. 24 del 15 de diciembre de 1956"],
    statusUrl: "https://www.tsc.gob.hn/web/leyes/Acuerdo-5215-389-2024.pdf",
    statusExpect: ["para todos los efectos legales, sustituye a la Escuela Superior del Profesorado Francisco Morazán", "14 de diciembre de 1989"],
    note: "The current UPNFM statute identifies Decree-Law 24 and confirms that the pedagogical university legally replaced the school in 1989.",
  },
  {
    name: "National Autonomous University of Honduras organic law (1957)",
    nameLocal: "Ley Orgánica de la Universidad Nacional Autónoma de Honduras",
    acronym: "UNAH",
    instrument: {"type": "law", "reference": "Decreto 170 de 15/10/1957"},
    yearStart: 1957,
    yearEnd: 2005,
    active: false,
    types: ["governance"],
    pops: ["tertiary"],
    summary: "Granted the national university autonomy and set the terms of its governance.",
    yearUrl: "https://blogs.unah.edu.hn/presencia-universitaria/11-de-febrero-de-2005-termina-la-vigencia-de-la-primera-ley-organica-de-la-universidad/",
    yearExpect: ["15 de octubre de 1957", "Decreto N° 170", "primera Ley Orgánica"],
    statusUrl: "https://blogs.unah.edu.hn/presencia-universitaria/11-de-febrero-de-2005-termina-la-vigencia-de-la-primera-ley-organica-de-la-universidad/",
    statusExpect: ["Dicha normativa fue sucedida por la nueva Ley Orgánica", "12 de febrero de 2005"],
    note: "The repeal is in Article 71 of Decree 209-2004, which took effect the day after publication in February 2005.",
  },
  { name: 'Organic Education Law (1966)', nameLocal: 'Ley Orgánica de Educación', instrument: { type: 'law', reference: 'Decreto 79 (14/11/1966)' }, yearStart: 1966, yearEnd: 2012, active: false, types: ['governance'], pops: ['all'], summary: 'Organized the national school system until the 2012 Fundamental Education Law repealed it, except its chapters on libraries, national archives and historic monuments and its Article 150.', yearUrl: LFE, yearExpect: ['Ley Orgánica de Educación contenida en el Decreto No. 79', '14 de Noviembre de 1966'], statusUrl: LFE, statusExpect: ['Quedan derogadas las siguientes Leyes', 'Ley Orgánica de Educación contenida en el Decreto No. 79', 'Tegucigalpa, M.D.C. 22 de febrero de 2012'], note: 'Year and repeal from Article 90 of the Fundamental Education Law (Decreto 262-2011, promulgated 22/02/2012).' },
  { name: 'National Vocational Training Institute Law', nameLocal: 'Ley del Instituto Nacional de Formación Profesional', acronym: 'INFOP', instrument: { type: 'law', reference: 'Decreto 10-72 (28/12/1972)' }, yearStart: 1972, active: true, types: ['tvet'], pops: ['all'], summary: 'Creates the autonomous vocational training institute INFOP to oversee training nationwide and run programs for employed, underemployed and unemployed workers.', yearUrl: EFTP, yearExpect: ['Instituto Nacional de Formación Profesional', '10-72, de 28 de diciembre de 1972'], statusUrl: 'https://www.sefin.gob.hn/wp-content/uploads/2026/presupuesto/01-trim/usb/index_html_files/Evaluacion503.pdf', statusExpect: ['2026', 'INFOP', 'se crea según el Decreto Ley No.10', 'Conforme a lo estipulado en el Decreto de Creación'], note: 'Year from the TVET policy legal framework. The SEFIN evaluation of INFOP for the first quarter of 2026 cites Decreto Ley 10 of 28/12/1972 as its creating decree and sets its functions under it.' },
  { name: 'Compulsory Literacy Law', nameLocal: 'Ley de Alfabetización Obligatoria', instrument: { type: 'law', reference: 'La Gaceta 23,070 (01/04/1980)' }, yearStart: 1980, active: true, types: ['adult-ed'], pops: ['all'], summary: 'Makes literacy teaching compulsory as a national effort to reduce adult illiteracy.', yearUrl: PEI, yearExpect: ['Ley de Alfabetización Obligatoria', '23070 de fecha 1 de abril de 1980'], note: "The decree schedules an eight-month 1980 campaign. The plan’s old legal inventory mentions the law, but closure of the campaign and repeal or current application of the law itself remain unverified." },
  { name: 'Organic Law of the National Autonomous University of Honduras', nameLocal: 'Ley Orgánica de la Universidad Nacional Autónoma de Honduras', acronym: 'UNAH', instrument: { type: 'law', reference: 'Decreto 209-2004, La Gaceta (12/02/2005)' }, yearStart: 2004, active: true, types: ['governance'], pops: ['tertiary'], summary: 'Sets the autonomy, governing bodies and finances of the national autonomous university, which the Constitution charges with organizing and directing higher education.', yearUrl: `${TSC}Decreto-88-2018.pdf`, yearExpect: ['209-2004'], statusUrl: CES2026, statusExpect: ['24 DE FEBRERO DEL 2026', 'Ley Orgánica de la UNAH'], note: 'Approved 17/12/2004 and promulgated 31/12/2004 (read from the TSC scan of the gazette); Decreto 88-2018 amends it. Higher Education Council agreements of 24/02/2026 apply it.' },
  { name: 'Free Enrollment Program', nameLocal: 'Programa Matrícula Gratis', instrument: { type: 'program', reference: 'Decreto Ejecutivo PCM-01-2006; reactivated by Acuerdo 1905-SE-2022' }, yearStart: 2006, active: true, types: ['access', 'financing'], pops: ['early-childhood', 'primary', 'secondary'], summary: 'Pays public pre-primary, basic and secondary schools a transfer so they stop charging enrollment fees to families.', statusUrl: B2026, statusExpect: ['EJERCICIO: 2026', 'Matricula Gratis'], yearUrl: 'https://www.tsc.gob.hn/wp-content/uploads/003-2014-DDISP-PMGFM-SE-A.pdf', yearExpect: ['PCM-01-2006', '30 de enero del año 2006', 'Programa Matrícula Gratis'], note: 'A Tribunal Superior de Cuentas audit identifies the 30 January 2006 enabling decree and documents first disbursements that year. Acuerdo 1905-SE-2022 reactivated the program and the 2026 budget funds it.' },
  { name: 'Honduras 20/20 Presidential Scholarship Program', nameLocal: 'Programa Presidencial de Becas Honduras 20/20', instrument: { type: 'program', reference: 'Decreto Ejecutivo PCM-013-2017' }, yearStart: 2017, yearEnd: 2023, active: false, types: ['higher-ed-access'], pops: ['tertiary'], summary: 'Created presidential scholarships run through the educational credit institute EDUCRÉDITO, including grants for study abroad, until PCM-09-2023 repealed the decree.', yearUrl: PCM09, yearExpect: ['PCM 013-2017', '04 de febrero de 2017', 'Honduras 20/20'], statusUrl: PCM09, statusExpect: ['PCM 013-2017', 'Honduras 20/20', '9 DE FEBRERO DEL 2023'], note: 'PCM-09-2023 states PCM-013-2017 (La Gaceta 04/02/2017) created the program, repeals it in Article 3 and orders the liquidation of its trust.' },
  { name: 'Education Decentralization Route Agreement', nameLocal: 'Acuerdo de Institucionalización de la Ruta hacia la Descentralización en Educación', instrument: { type: 'decree', reference: 'Acuerdo 0516-SE-2018' }, yearStart: 2018, active: true, types: ['governance'], pops: ['all'], summary: 'Sets the gradual process, priorities and timelines for decentralizing education management to departments, municipalities and schools.', yearUrl: `${TSC}Acuerdo-0516-SE-2018.pdf`, yearExpect: ['0516-SE-2018', 'RUTA HACIA LA DESCENTRALIZACIÓN', '23 DE AGOSTO DEL 2018'], note: "The SEDUC and GIZ route describes intended government transfers. Neither an extension of its timeline nor implementation or closure of the named agreement was established from recent sources." },
  { name: 'Law on the Life Skills and Entrepreneurship Education Plan', nameLocal: 'Ley del Plan de Formación para la Vida y para el Emprendimiento', instrument: { type: 'law', reference: 'Decreto 80-2024' }, yearStart: 2024, active: true, types: ['curriculum'], pops: ['primary', 'secondary'], summary: 'Orders the Education Secretariat to design and add to the national basic curriculum a plan that teaches life skills and entrepreneurship.', yearUrl: `${TSC}Decreto-80-2024.pdf`, yearExpect: ['DECRETO No. 80-2024', 'FORMACIÓN PARA LA VIDA', '20 de agosto de 2024'], note: "The Gazette text orders a ministry plan and its incorporation into the national curriculum. Recent curriculum and education ministry searches did not locate the implementing instrument or operative evidence under Decree 80-2024." },
  { name: 'Law on a Suicide Prevention Protocol in Schools', nameLocal: 'Ley para la Creación del Protocolo de Prevención y Atención de casos en Riesgo de Suicidio en los Centros Educativos', instrument: { type: 'law', reference: 'Decreto 66-2024' }, yearStart: 2024, active: true, types: ['governance'], pops: ['primary', 'secondary'], summary: "Directs the authorities to create a protocol for suicide prevention and response in schools.", yearUrl: `${TSC}Decreto-66-2024.pdf`, yearExpect: ['DECRETO No. 66-2024', '23 de julio de 2024'], note: "Decree 66-2024 orders a protocol. Searches for a subsequent official protocol or application of the decree did not identify one." },
  { name: 'Specialized Education Centers Decree', nameLocal: 'Créase los Centros Educativos Especializados', instrument: { type: 'law', reference: 'Decreto 53-2025' }, yearStart: 2025, active: true, types: ['tvet', 'teacher-reform', 'inclusive-ed'], pops: ['secondary', 'teachers'], summary: 'Creates specialized public schools with a longer school day, dedicated teaching posts and separate hiring competitions, replacing the 2019 decree for these schools.', yearUrl: D53, yearExpect: ['DECRETO No. 53-2025', '14 de agosto de 2025'], statusUrl: D53, statusExpect: ['DECRETO No. 53-2025'], urls: [D53], note: 'Published (lead, 2026-12-01): a 2025-2026 instrument with no repeal counts as current on its own text. Earlier note: promulgated 14/08/2025 and in force on publication (La Gaceta 11/10/2025); Article 9 repeals Decreto 63-2019. Under the law status rule its original text is not current evidence, and no 2025-2026 instrument or budget line that cites it was found.' },
  { name: 'Law on Compulsory CPR and First Aid Training in Schools', nameLocal: 'Ley de Capacitación y Enseñanza Obligatoria en Reanimación Cardiopulmonar (RCP) y Primeros Auxilios en el Sistema Educativo Nacional', instrument: { type: 'law', reference: 'Decreto 191-2026' }, yearStart: 2026, active: true, types: ['curriculum'], pops: ['secondary', 'teachers'], summary: 'Phases in CPR, first aid and choking response training for school staff and students from ninth grade, and requires certification for upper secondary graduation where training is available.', yearUrl: D191, yearExpect: ['DECRETO No. 191-2026', '01 de septiembre de 2026'], statusUrl: D191, statusExpect: ['DECRETO No. 191-2026'], urls: [D191], note: 'Published (lead, 2026-12-01): a 2025-2026 instrument with no repeal counts as current on its own text. Earlier note: promulgated 01/09/2026, published 13/10/2026. Under the law status rule its original text is not current evidence, and no later instrument that cites it was found; it was published seven weeks before this check.' },
  // Round 7 national policies.
  {
    name: "Teachers’ Retirement and Pensions Law",
    nameLocal: "Ley de Jubilaciones y Pensiones del Magisterio Nacional",
    instrument: {"type":"law","reference":"Decreto 84 de 1970"},
    yearStart: 1970,
    yearEnd: 1980,
    active: false,
    types: ["teacher-reform","financing"],
    pops: ["teachers"],
    summary: "Established a public retirement and pension system for teachers.",
    yearUrl: "https://www.tsc.gob.hn/wp-content/uploads/06-2012-DFBN.pdf",
    yearExpect: ["Decreto No.84 de 10 de diciembre de 1970","Ley de Jubilaciones y Pensiones del Magisterio Nacional"],
    statusUrl: "https://www.sefin.gob.hn/wp-content/uploads/2026/presupuesto/01-trim/usb/index_html_files/Evaluacion603.pdf",
    statusExpect: ["ésta Ley fue derogada con la creación del Instituto Nacional de Previsión del Magisterio","del 1980"],
    note: "Decree 247-2011 and the audit court identify Decree 84. A later set of INPREMA financial statements gives a conflicting instrument number.",
  },
  {
    name: "First Education Project",
    nameLocal: "Primer Proyecto de Educación",
    instrument: {"type":"program","reference":"World Bank project P007346"},
    yearStart: 1973,
    yearEnd: 1981,
    active: false,
    types: ["infrastructure","teacher-reform","tvet"],
    pops: ["primary","secondary","teachers","rural"],
    summary: "Built and equipped teacher training schools, rural practice schools and vocational and agricultural training facilities.",
    yearUrl: "https://search.worldbank.org/api/v2/projects?format=json&id=P007346&fl=id,project_name,boardapprovaldate,closingdate,projectstatusdisplay",
    yearExpect: ["P007346","Education Project","1973-12-20"],
    statusUrl: "https://search.worldbank.org/api/v2/projects?format=json&id=P007346&fl=id,project_name,boardapprovaldate,closingdate,projectstatusdisplay",
    statusExpect: ["P007346","\"projectstatusdisplay\":\"Closed\"","\"closingdate\":\"6/30/1981"],
  },
  {
    name: "Second Education Project",
    nameLocal: "Segundo Proyecto de Educación",
    instrument: {"type":"program","reference":"World Bank project P007353"},
    yearStart: 1978,
    yearEnd: 1984,
    active: false,
    types: ["infrastructure","teacher-reform","tvet"],
    pops: ["primary","teachers","rural"],
    summary: "Improved rural primary school facilities and teaching materials and supported teacher training and agricultural technical education.",
    yearUrl: "https://search.worldbank.org/api/v2/projects?format=json&id=P007353&fl=id,project_name,boardapprovaldate,closingdate,projectstatusdisplay",
    yearExpect: ["P007353","Education Project (02)","1978-03-14"],
    statusUrl: "https://search.worldbank.org/api/v2/projects?format=json&id=P007353&fl=id,project_name,boardapprovaldate,closingdate,projectstatusdisplay",
    statusExpect: ["P007353","\"projectstatusdisplay\":\"Closed\"","\"closingdate\":\"12/31/1984"],
  },
  {
    name: "National Teachers’ Pension Institute law",
    nameLocal: "Ley del Instituto Nacional de Previsión del Magisterio",
    instrument: {"type":"law","reference":"Decreto 1026"},
    yearStart: 1980,
    yearEnd: 2012,
    active: false,
    types: ["teacher-reform","financing"],
    pops: ["teachers"],
    summary: "Reorganized the teachers’ pension institute and provided benefits for disability, retirement and death.",
    yearUrl: "https://www.tsc.gob.hn/wp-content/uploads/002-2018-FBN.pdf",
    yearExpect: ["15 de julio de 1980","decreto de la Ley N° 1026"],
    statusUrl: "https://www.tsc.gob.hn/wp-content/uploads/024-2012-DPC-DCSD.pdf",
    statusExpect: ["nueva Ley del INPREMA contenida en el Decreto N° 247-2011","entró en vigencia el 12 de enero de 2012"],
    acronym: "INPREMA",
    note: "The new law took effect in January 2012. It repealed the prior substantive regime and preserved the article establishing the institute.",
    urls: ["https://inprema.gob.hn/wp-content/uploads/2024/06/Leyes-INPREMA.pdf"],
  },
  {
    name: "Rural Primary Education Management Project",
    nameLocal: "Proyecto de Administración de la Educación Primaria Rural",
    instrument: {"type":"program","reference":"World Bank project P007373"},
    yearStart: 1987,
    yearEnd: 1995,
    active: false,
    types: ["governance","infrastructure"],
    pops: ["primary","rural"],
    summary: "Tested rural school planning and administration through school networks and strengthened education ministry management.",
    yearUrl: "https://search.worldbank.org/api/v2/projects?format=json&id=P007373&fl=id,project_name,boardapprovaldate,closingdate,projectstatusdisplay",
    yearExpect: ["P007373","Rural Primary Education Management Project","1987-05-05"],
    statusUrl: "https://search.worldbank.org/api/v2/projects?format=json&id=P007373&fl=id,project_name,boardapprovaldate,closingdate,projectstatusdisplay",
    statusExpect: ["P007373","\"projectstatusdisplay\":\"Closed\"","\"closingdate\":\"12/31/1995"],
  },
  {
    name: "National Program for Education of Indigenous and Afro-Caribbean Peoples",
    nameLocal: "Programa Nacional de Educación para las Etnias Autóctonas de Honduras",
    instrument: {"type":"program","reference":"Acuerdo Ejecutivo 0719-EP-94, 03/08/1994"},
    yearStart: 1994,
    yearEnd: 2013,
    active: false,
    types: ["indigenous-ed","governance"],
    pops: ["primary","indigenous"],
    summary: "Established a ministry program to coordinate intercultural bilingual education for Indigenous and Afro-Caribbean communities and support their languages.",
    yearUrl: "https://ccarcresearch.org/wp-content/uploads/2020/07/Informe-final-CCARC-Diciembre-2011_Buen-Vivir-Educaci%C3%B3n-Empoderamiento.pdf",
    yearExpect: ["3 de agosto de 1994","No.0719-EP-94","mediante el cual se crea el Programa Nacional de Educación Para las Etnias Autóctonas de Honduras"],
    statusUrl: "https://siteal.iiep.unesco.org/sites/default/files/sit_informe_pdfs/honduras_dpe_-_25_09_19.pdf",
    statusExpect: ["puesta en funcionamiento a partir de enero de 2013","antes Programa Nacional de Educación para las Etnias Autóctonas y Afroantillanas de Honduras"],
    acronym: "PRONEEAAH",
    note: "The 1994 executive agreement formally instituted the program. The successor directorate was provided for earlier but took over in 2013, per UNESCO and Honduras’s report to the UN.",
  },
  {
    name: "Basic Education Project",
    nameLocal: "Proyecto de Educación Básica",
    instrument: {"type":"program","reference":"World Bank project P007399"},
    yearStart: 1995,
    yearEnd: 2001,
    active: false,
    types: ["teacher-reform","indigenous-ed","infrastructure"],
    pops: ["primary","teachers","indigenous"],
    summary: "Financed teacher training, textbooks, bilingual education, school infrastructure and student assessment, and supported decentralization.",
    yearUrl: "https://search.worldbank.org/api/v2/projects?format=json&id=P007399&fl=id,project_name,boardapprovaldate,closingdate,projectstatusdisplay",
    yearExpect: ["P007399","Basic Education Project","1995-03-28"],
    statusUrl: "https://search.worldbank.org/api/v2/projects?format=json&id=P007399&fl=id,project_name,boardapprovaldate,closingdate,projectstatusdisplay",
    statusExpect: ["P007399","\"projectstatusdisplay\":\"Closed\"","\"closingdate\":\"12/31/2001"],
  },
  {
    name: "Education for All Program (EDUCATODOS)",
    nameLocal: "Programa de Educación para Todos",
    instrument: {"type":"program","reference":"Convenio 522-0388, Secretaría de Educación and USAID"},
    yearStart: 1995,
    active: true,
    types: ["adult-ed","access"],
    pops: ["all","rural"],
    summary: "Provides alternative basic and secondary schooling for youth and adults through supported distance learning.",
    yearUrl: "https://hdr.undp.org/system/files/documents/indhhonduras2008-2009.pdf",
    yearExpect: ["EDUCATODOS es un programa de la Secretaría de Educación que se inició en el año de 1995"],
    statusUrl: "https://www.sefin.gob.hn/wp-content/uploads/2026/01/ESTRATEGIA-PARA-LA-REDUCCION-DE-LA-POBREZA.pdf",
    statusExpect: ["ISEMED, IHER, EDUCATODOS, ALFASIC","Programa Matrícula Gratis correspondiente al año 2025"],
    acronym: "EDUCATODOS",
  },
  {
    name: "Interactive Environmental Learning and Science Promotion Project",
    nameLocal: "Proyecto de Aprendizaje Interactivo Ambiental y Promoción Científica",
    instrument: {"type":"program","reference":"World Bank project P057350"},
    yearStart: 1999,
    yearEnd: 2005,
    active: false,
    types: ["curriculum","infrastructure"],
    pops: ["primary","secondary","teachers"],
    summary: "Supported an interactive center and education on science, the environment and Honduran cultural diversity.",
    yearUrl: "https://search.worldbank.org/api/v2/projects?format=json&id=P057350&fl=id,project_name,boardapprovaldate,closingdate,projectstatusdisplay",
    yearExpect: ["P057350","Interactive Environmental Learning & Science Promotion Project","1999-06-17"],
    statusUrl: "https://search.worldbank.org/api/v2/projects?format=json&id=P057350&fl=id,project_name,boardapprovaldate,closingdate,projectstatusdisplay",
    statusExpect: ["P057350","\"projectstatusdisplay\":\"Closed\"","\"closingdate\":\"10/31/2005"],
    acronym: "PROFUTURO",
  },
  {
    name: "Third Cycle of Basic Education Transformation Program",
    nameLocal: "Programa de Transformación de la Educación Nacional (Tercer Ciclo de la Educación Básica y Educación Media)",
    instrument: {"type":"program","reference":"IDB operation HO0141 (1069/SF-HO)"},
    yearStart: 2000,
    yearEnd: 2009,
    active: false,
    types: ["access","governance"],
    pops: ["primary","secondary"],
    summary: "Supported the expansion of lower secondary schooling and reforms to the organization and delivery of basic and upper secondary education.",
    yearUrl: "https://idbdocs.iadb.org/wsdocs/getdocument.aspx?docnum=35789286",
    yearExpect: ["HO0141","06/12/2000"],
    statusUrl: "https://idbdocs.iadb.org/wsdocs/getdocument.aspx?docnum=35789286",
    statusExpect: ["HO0141","19/12/2009"],
  },
  {
    name: "Community-Based Education Project",
    nameLocal: "Proyecto de Educación Comunitaria",
    instrument: {"type":"program","reference":"World Bank project P007397"},
    yearStart: 2001,
    yearEnd: 2007,
    active: false,
    types: ["access","indigenous-ed","teacher-reform"],
    pops: ["early-childhood","primary","rural","indigenous","teachers"],
    summary: "Supported rural preschool and primary education through teacher training, bilingual and multigrade teaching, and expansion of PROHECO.",
    yearUrl: "https://search.worldbank.org/api/v2/projects?format=json&id=P007397&fl=id,project_name,boardapprovaldate,closingdate,projectstatusdisplay",
    yearExpect: ["P007397","Community Based Education Project","2001-04-10"],
    statusUrl: "https://search.worldbank.org/api/v2/projects?format=json&id=P007397&fl=id,project_name,boardapprovaldate,closingdate,projectstatusdisplay",
    statusExpect: ["P007397","\"projectstatusdisplay\":\"Closed\"","\"closingdate\":\"12/31/2007"],
    note: "This loan-financed project covered PROHECO expansion and separate rural school components. The 1999 entry records the creation of PROHECO itself.",
  },
  {
    name: "Education Quality, Governance and Institutional Strengthening Project",
    nameLocal: "Proyecto de Calidad de la Educación, Gobernabilidad y Fortalecimiento Institucional",
    instrument: {"type":"program","reference":"World Bank project P101218"},
    yearStart: 2008,
    yearEnd: 2013,
    active: false,
    types: ["governance","access"],
    pops: ["early-childhood","primary","rural","teachers"],
    summary: "Supported preschool expansion in disadvantaged communities and strengthened community participation, education management and accountability.",
    yearUrl: "https://search.worldbank.org/api/v2/projects?format=json&id=P101218&fl=id,project_name,boardapprovaldate,closingdate,projectstatusdisplay",
    yearExpect: ["P101218","Honduras Education Quality, Governance, & Institutional Strengthening","2008-01-24"],
    statusUrl: "https://search.worldbank.org/api/v2/projects?format=json&id=P101218&fl=id,project_name,boardapprovaldate,closingdate,projectstatusdisplay",
    statusExpect: ["P101218","\"projectstatusdisplay\":\"Closed\"","\"closingdate\":\"6/30/2013"],
  },
  {
    name: "National Teachers’ Pension Institute law (2011)",
    nameLocal: "Ley del Instituto Nacional de Previsión del Magisterio",
    instrument: {"type":"law","reference":"Decreto 247-2011, La Gaceta No. 32,701"},
    yearStart: 2011,
    active: true,
    types: ["teacher-reform","financing"],
    pops: ["teachers"],
    summary: "Regulates the teachers’ pension institute and sets rules for contributions, eligibility and benefits.",
    yearUrl: "https://inprema.gob.hn/wp-content/uploads/2024/06/Leyes-INPREMA.pdf",
    yearExpect: ["DECRETO No. 247-2011","LEY DEL INSTITUTO NACIONAL DE PREVISIÓN DEL MAGISTERIO"],
    statusUrl: "https://inprema.gob.hn/wp-content/uploads/2026/03/Estados-Financieros-INPREMA-2025.pdf",
    statusExpect: ["AL 31 DE DICIEMBRE DE 2025","Mediante el Decreto No. 247-2011"],
    acronym: "INPREMA",
  },
  // Round 8 landmark audit.
  {
    name: "National School of Agriculture higher education decree",
    nameLocal: "Decreto Ejecutivo No. 587",
    instrument: {"type":"decree","reference":"Decreto Ejecutivo 587 de 28/02/1978"},
    yearStart: 1978,
    yearEnd: 2001,
    active: false,
    types: ["tvet","higher-ed-access"],
    pops: ["tertiary"],
    summary: "Raised agricultural training at the National School of Agriculture to the non-university higher education level and required a secondary diploma for admission.",
    yearUrl: "https://www.unag.edu.hn/acerca/historia/",
    yearExpect: ["En febrero de 1978, mediante Decreto No. 587","elevar el nivel académico de la ENA"],
    statusUrl: "https://faolex.fao.org/docs/pdf/hon33935.pdf",
    statusExpect: ["Quedan derogadas en todo aquello que se oponga al","587, de! 28 de febrero de 1978"],
    urls: ["https://des.unah.edu.hn/dmsdocument/441-acta-ces-145"],
    note: "The university history dates the higher-level mandate to 1978. The 2001 university conversion expressly supersedes incompatible provisions of Decree 587.",
  },
  {
    name: "Creation of the Francisco Morazán National Pedagogical University",
    nameLocal: "Acuerdo número dos del Consejo de Educación Superior",
    instrument: {"type":"decree","reference":"Acuerdo 2 del 14/12/1989 (Consejo de Educación Superior)"},
    yearStart: 1989,
    active: true,
    types: ["teacher-reform","higher-ed-access"],
    pops: ["teachers","tertiary"],
    summary: "Converts the Higher Teacher Training School into a public pedagogical university for the preparation of teachers.",
    yearUrl: "https://des.unah.edu.hn/dmsdocument/305-acta-ces-010",
    yearExpect: ["14 de diciembre de 1989","creación de la Universidad Pedagógica Nacional “Francisco Morazán”"],
    statusUrl: "https://www.tsc.gob.hn/web/leyes/Acuerdo-5215-389-2024.pdf",
    statusExpect: ["4 DE MAYO DEL 2024","Reforma al Estatuto de la Universidad Pedagógica Nacional"],
    acronym: "UPNFM",
    note: "The Council approved creation in December 1989 and authorized start of operations on 31 January 1990; its 2024 statute establishes current operation.",
  },
  {
    name: "Conversion of the National School of Agriculture to a university",
    nameLocal: "Decreto Legislativo No. 192-2001",
    instrument: {"type":"law","reference":"Decreto 192-2001, La Gaceta 29,650 (06/12/2001)"},
    yearStart: 2001,
    active: true,
    types: ["tvet","higher-ed-access","governance"],
    pops: ["tertiary"],
    summary: "Converts the National School of Agriculture into a public university to train professionals in agricultural sciences and related fields.",
    yearUrl: "https://faolex.fao.org/docs/pdf/hon33935.pdf",
    yearExpect: ["DECRETO No. 192-2001","ARTICULO 1.-Convertir la Escuela Nacional de Agricultura"],
    statusUrl: "https://www.tsc.gob.hn/web/leyes/Decreto-9-2026.pdf",
    statusExpect: ["Legislativo Nº. 192-2001","Universidad Nacional de Agricultura"],
    acronym: "UNAG",
    note: "Promulgated on 30 November 2001. In force from 6 December 2001; the higher education council’s 2002 resolution is a subsequent authorization.",
  },
];

await author({ country: 'honduras', label, dup: DUP, drop: DROP, kept: K, gaps: G });
