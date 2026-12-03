// Authoring table for Peru: node research/siteal/authoring/peru.mjs
// Writes research/siteal/{triage,entries,gaps,held}/peru.json through scripts/siteal/author.mjs,
// which refuses URLs that are not in research/siteal/sources/peru.json with status 200 and
// holds any row without a yearUrl or statusUrl.
//
// Peru source pattern. Year: the MINEDU (or Congress) norm page on gob.pe, which prints the
// enactment date under the title, or the El Peruano notice of the creating decree. Status:
// a 2025 or 2026 norm that cites the instrument as its legal basis. MINEDU has no annual
// report online for 2025 (the 2024 Memoria anual sits behind a bot wall at
// repositorio.minedu.gob.pe); its August 2026 investment-gap diagnostic (DIAG) lists the
// sector policies in force. mef.gob.pe and repositorio.minedu.gob.pe refuse automated
// fetches, and most Congress law PDFs before 2015 are scans without text.
import { author } from '../../../scripts/siteal/author.mjs';

const gob = (path) => `https://www.gob.pe/institucion/minedu/normas-legales/${path}`;
const ep = (id) => `https://busquedas.elperuano.pe/dispositivo/NL/${id}`;

// RVM 015-2026-MINEDU (January 2026): its legal basis cites Laws 27558, 28044, 29600, 29719,
// 31224 and the 2012 regulation of the General Education Law as in force.
const RVM15 = 'https://cdn.www.gob.pe/uploads/document/file/9364682/7676266-rvm-n-015-2026-minedu.pdf?v=1769779814';
// MINEDU, diagnóstico de brechas 2028-2030 (August 2026): lists the sector policies in force.
const DIAG = 'https://www.minedu.gob.pe/programacion-multianual-inversiones/pdf/2026/agosto/diagnostico-brechas-2028-2030.pdf';
// MINEDU collection "Marco normativo de Educación Intercultural Bilingüe".
const EIB = 'https://www.gob.pe/institucion/minedu/colecciones/15148-marco-normativo-de-educacion-intercultural-bilingue';
// DS 009-2020-MINEDU (El Peruano): approves PEN 2036 and records the evaluation of PEN 2021.
const PEN36 = ep('1873877-3');
// RM 488-2024-MINEDU (El Peruano): approves REPAEDUCA al 2026 and recites RM 351-2016-MINEDU.
const REPA = ep('2330208-1');
// MINEDU, plan de consulta de la Política Nacional de EIB al 2040 (March 2026): DS 006-2016-MINEDU is the policy being updated.
const PNEIB = 'https://cdn.www.gob.pe/uploads/document/file/9711973/140138-plan-de-consulta.pdf';
// MINEDU POI 2021 (RM 078-2021-MINEDU): footnote 2 says RM 287-2016-MINEDU approved the 2016 PESEM.
const RM078 = 'https://www.minedu.gob.pe/transparencia/2021/pdf/RM-078-2021-MINEDU.pdf';
// RM 690-2023-MINEDU (El Peruano, 29/12/2023): approves the PESEM al 2030.
const PESEM30 = ep('2248784-1');
// Ley 29719 as published (gob.pe copy) and Ley 32289 enrollment guidance for 2026 (MINEDU).
const LEY29719 = 'https://cdn.www.gob.pe/uploads/document/file/105175/_29719_-_11-10-2012_11_42_55_-LEY_29719.pdf?v=1656977516';
const FAQ32289 = 'https://www.minedu.gob.pe/educacionbasicaespecial/pdf/matricula/2026/preguntas-frecuentes.pdf';
const LEY27818 = 'https://cdn.www.gob.pe/uploads/document/file/4049767/Ley%2027818%20-%20Educaci%C3%B3n%20Biling%C3%BCe%20Intercultural.pdf?v=1673978037';

function label(url) {
  const u = new URL(url);
  const h = u.hostname;
  if (h === "enlinea.unapiquitos.edu.pe") return "SUNEDU (copy at Universidad Nacional de la Amazonía Peruana)";
  if (h === "books.google.com") return "Official edition (Google Books catalog)";
  if (h === 'ugelsandia.gob.pe') return 'UGEL Sandia';
  if (h === 'ftanguis.edu.pe') return 'Colegio Fermín Tanguis';
  if (u.pathname.includes('resolucion-n-2815-2024-tce-s6')) return 'Tribunal de Contrataciones del Estado';
  if (h === 'tc.gob.pe') return 'Tribunal Constitucional';
  if (h === 'busquedas.elperuano.pe') return 'Diario Oficial El Peruano';
  if (h.endsWith('congreso.gob.pe') || u.pathname.includes('/congreso-de-la-republica/')) return 'Congreso de la República';
  if (u.pathname.includes('/institucion/midis/') || h.endsWith('midis.gob.pe')) return 'MIDIS';
  if (u.pathname.includes('/institucion/pronied/')) return 'PRONIED';
  if (u.pathname.includes('/institucion/sineace/')) return 'SINEACE';
  if (u.pathname.startsWith('/cne') || u.pathname.includes('peru-reformas-y-cambios-normativos')) return 'Consejo Nacional de Educación';
  if (h.endsWith('fondep.gob.pe')) return 'FONDEP';
  if (h === 'peip-eb.gob.pe') return 'PEIP Escuelas Bicentenario';
  if (h === 'umc.minedu.gob.pe') return 'MINEDU, Oficina de Medición de la Calidad de los Aprendizajes';
  if (h.endsWith('minedu.gob.pe') || u.pathname.includes('/institucion/minedu/')) return 'MINEDU';
  if (h === 'siteal.iiep.unesco.org') return 'SITEAL (IIEP-UNESCO)';
  return 'Plataforma del Estado Peruano (gob.pe)';
}

// ---------- triage ----------
// duplicateOf: an existing catalog id, or the nid of another kept SITEAL record.
const DUP = {
  468: ['peru-juntos', 'Same program as the documented Juntos entry (SITEAL record is its 2005 creation decree).'],
  502: ['peru-qali-warma', 'Same program as the documented Qali Warma entry.'],
  1331: [508, 'Budget program 0090 is the later name of PELA; kept once as nid 508.'],
  1337: [508, 'Second SITEAL record for PELA; kept once as nid 508.'],
  3134: ['peru-teacher-reform', 'Same law as the documented Ley de Reforma Magisterial entry.'],
  5191: ['peru-qali-warma', 'Wasi Mikuna is Qali Warma renamed by DS 010-2024-MIDIS (DS 006-2025-MIDIS says it was created by DS 008-2012-MIDIS); same program as the documented entry.'],
};
const DROP = {
  458: ['incidental', 'Children and Adolescents Code; education is one of many rights it covers.'],
  466: ['incidental', 'Multisector national action plan for children 2012-2021; education is one objective.'],
  469: ['incidental', 'General disability law (1998); education is one of several areas.'],
  477: ['incidental', 'General disability law (2012); education is one of several areas.'],
  487: ['incidental', 'Ratification of the Convention on the Rights of the Child.'],
  489: ['not-policy-instrument', 'Guidelines (lineamientos) for intersectoral early childhood management; the strategy they led to is nid 2006.'],
  505: ['not-policy-instrument', 'Budget evaluation report on PRONAMA, not the program itself (kept as nid 497).'],
  507: ['not-policy-instrument', 'Design and budget evaluation report on One Laptop per Child, not the program; the program is checked in the gap list.'],
  510: ['incidental', 'General national development plan to 2021 (Plan Bicentenario).'],
  512: ['incidental', 'National gender equality plan 2012-2017.'],
  515: ['incidental', 'Justice Ministry plan for human rights education across the state; the school system is one setting.'],
  524: ['incidental', 'Science and technology framework law that does not govern higher education.'],
  526: ['incidental', 'Information society plan (Agenda Digital 2.0); education is one component.'],
  528: ['incidental', 'Science, technology and innovation program for ICT.'],
  529: ['incidental', 'National broadband plan.'],
  1327: ['not-policy-instrument', 'Compilation of evaluation results for Juntos (report).'],
  1338: ['not-policy-instrument', 'Report on PELA performance indicators.'],
  1342: ['incidental', 'Health Ministry school health plan 2013-2016; health, not education, is its purpose.'],
  2023: ['not-policy-instrument', 'Statistical report on early childhood development indicators.'],
  2025: ['not-policy-instrument', 'Technical document that systematizes evidence on early childhood development.'],
  2043: ['incidental', 'National plan against gender violence 2016-2021.'],
  2109: ['incidental', 'Multisector plan to prevent teen pregnancy 2013-2021.'],
  2892: ['incidental', 'National gender equality policy (2019).'],
  2914: ['not-policy-instrument', 'Technical norm (norma técnica) on agreements with nonprofits that run public schools; an operating rule.'],
  3101: ['incidental', 'General constitution (1993).'],
  3105: ['incidental', 'The 35 state policies of the Acuerdo Nacional; education is one of them.'],
  3431: ['incidental', 'National vision to 2050.'],
  3881: ['incidental', 'General vaccination law.'],
  3884: ['incidental', 'Law on equal opportunities between women and men.'],
  4147: ['incidental', 'Multisector national policy for children and adolescents to 2030.'],
  4157: ['budget-or-fiscal', 'Results-based budget program that groups existing early childhood interventions across sectors.'],
  4626: ['incidental', 'Framework law on decentralization.'],
  4693: ['incidental', 'National strategic development plan to 2050.'],
  4694: ['incidental', 'Healthy eating law for children and adolescents; school kiosks are one provision.'],
  4695: ['incidental', 'National youth policy; education is one of several objectives.'],
  5031: ['incidental', 'National development and social inclusion policy to 2030.'],
  5032: ['incidental', 'General government policy 2021-2026.'],
  5192: ['budget-or-fiscal', 'Public sector budget law for 2026.'],
  5193: ['incidental', 'Law on the national science, technology and innovation system.'],
  5194: ['incidental', 'School mental health plan 2025-2026 led by the Health Ministry; health, not education, is its purpose.'],
  5196: ['incidental', 'National digital transformation policy to 2030.'],
  5201: ['incidental', 'National policy on physical activity, recreation and sport; physical education is one component.'],
  5237: ['incidental', 'General government policy for the 2023 presidential term.'],
};

// ---------- kept SITEAL records ----------
const K = [
  { nid: 459, name: 'General Education Law (2003)', nameLocal: 'Ley General de Educación', acronym: 'LGE', instrument: { type: 'law', reference: 'Ley 28044' }, yearStart: 2003, active: true, types: ['governance'], pops: ['all'], summary: 'Sets the principles, stages, levels and modalities of the national education system and the duties of the state, schools, teachers and families.', yearUrl: gob('3844908-28044'), yearExpect: ['Ley N.° 28044 Ley General de Educación', '17 de julio de 2003'], statusUrl: gob('8843725-190-2026-minedu'), statusExpect: ['en el marco de la Ley N.° 28044, Ley General de Educación', '190-2026-MINEDU'], urls: [RVM15] },
  { nid: 460, name: 'National Education for All Plan 2005-2015', nameLocal: 'Plan Nacional de Educación Para Todos 2005-2015, Perú. Hacia una educación de calidad con equidad', instrument: { type: 'plan', reference: 'Resolución Ministerial 0592-2005-ED' }, yearStart: 2005, yearEnd: 2015, active: false, types: ['governance', 'access'], pops: ['all'], summary: 'Sets national goals and actions for 2005-2015 to meet the six Education for All objectives, drawn up by the National Education for All Forum.', yearUrl: 'https://www.minedu.gob.pe/normatividad/directivas/DirNormasReflexionAnalisisProyEdNac-EPT.php', yearExpect: ['Resolución Ministerial No0592-2005 ED, que oficializa el Plan Nacional de Educación Para Todos 2005', 'RM No 0592 –2005 ED'], statusUrl: 'https://www.minedu.gob.pe/normatividad/directivas/DirNormasReflexionAnalisisProyEdNac-EPT.php', statusExpect: ['Plan Nacional de Educación Para Todos 2005 - 2015'], note: 'Ended on its titled term under the plan-status rule (lead, 2026-12-01). Earlier note: the 2005-2015 term is in the plan\'s own title, and the plan\'s own text cannot show that it ended. No successor plan, repeal or closure instrument was found.' },
  { nid: 467, name: 'Cuna Más National Program', nameLocal: 'Programa Nacional Cuna Más', instrument: { type: 'program', reference: 'Decreto Supremo 003-2012-MIDIS' }, yearStart: 2012, active: true, types: ['early-childhood'], pops: ['early-childhood', 'low-income'], summary: 'Provides day care mainly for children aged 6 to 36 months and home visits and group support for pregnant women and families with children under 36 months in poor areas.', yearUrl: ep('2574082-1'), yearExpect: ['Decreto Supremo Nº 003-2012-MIDIS, se crea el Programa Nacional Cuna Más'], statusUrl: ep('2574082-1'), statusExpect: ['Designan Directora Ejecutiva del Programa Nacional Cuna Más', 'Fecha de publicación: 12/11/2026'], note: 'Year and status from a November 2026 MIDIS resolution that recites the 2012 creation decree.' },
  { nid: 495, name: 'National Permanent Teacher Training Program', nameLocal: 'Programa Nacional de Formación y Capacitación Permanente', instrument: { type: 'program', reference: 'Decreto Supremo 007-2007-ED' }, yearStart: 2007, active: false, types: ['teacher-reform'], pops: ['teachers'], summary: 'Provides in-service training for public basic education teachers through universities and other training institutions.', note: "Decreto Supremo 007-2007-ED created PRONAFCAP. The SITEAL document describes its 2012 edition. The archive contains implementation studies, but formal closure of the overall program remains unverified. The statute and later training framework identify subsequent forms of professional development without expressly ending the specific PRONAFCAP program.", yearUrl: 'https://cdn.www.gob.pe/uploads/document/file/104887/_007-2007-ED_-_16-10-2012_11_47_52_-DS-007-2007-ED.pdf', yearExpect: ['007-2007-ED', 'Crean el Programa Nacional de Formación y Capacitación Permanente'] },
  { nid: 497, name: 'National Literacy Mobilization Program', nameLocal: 'Programa Nacional de Movilización por la Alfabetización', acronym: 'PRONAMA', instrument: { type: 'program', reference: 'Decreto Supremo 022-2006-ED' }, yearStart: 2006, active: false, types: ['adult-ed'], pops: ['all'], summary: 'Ran a national literacy campaign for young people and adults through social mobilization with regional and local governments.', note: 'The ministry’s 2012 transfer plan cites the September 2006 creating decree and the March 2012 decree that repealed it.', yearUrl: 'https://www.minedu.gob.pe/DeInteres/xtras/plan_transferencia_2012.pdf', yearExpect: ['9 de setiembre de 2006', 'Programa Nacional de Movilización por la Alfabetización', '022-2006-ED'], statusUrl: 'https://www.minedu.gob.pe/DeInteres/xtras/plan_transferencia_2012.pdf', statusExpect: ['006-2012-ED', 'se derogó el Decreto Supremo', 'Programa Nacional de Movilización por la Alfabetización'], yearEnd: 2012 },
  { nid: 498, name: 'Regulation of Alternative Basic Education (2004)', nameLocal: 'Reglamento de Educación Básica Alternativa', instrument: { type: 'decree', reference: 'Decreto Supremo 015-2004-ED' }, yearStart: 2004, active: false, types: ['adult-ed'], pops: ['all'], summary: 'Regulated the alternative basic education modality for young people and adults who did not finish basic education at the usual age.', note: 'The gazette’s 2012 regulation specifically identifies the 2004 approving decree and expressly repeals it. The Arequipa education authority’s procedures compilation also dates the 2004 text.', yearUrl: 'https://busquedas.elperuano.pe/api/visor_html/811432-2', yearExpect: ['015-2004-ED'], statusUrl: 'https://busquedas.elperuano.pe/api/visor_html/811432-2', statusExpect: ['015-2004-ED', '011-2012-ED', 'DEROGATORIA'], yearEnd: 2012 },
  { nid: 508, name: 'Learning Achievement Program (PELA)', nameLocal: 'Programa Estratégico Logros de Aprendizaje', acronym: 'PELA', instrument: { type: 'program', reference: 'Programa presupuestal 0090' }, yearStart: 2008, active: true, types: ['teacher-reform', 'financing'], pops: ['early-childhood', 'primary', 'secondary', 'teachers'], summary: 'Funds teaching staff and classroom supplies through a results-based budget program that helps public basic education schools deliver required teaching hours.', note: 'MINEDU’s statistical office identifies 2008 as the start of PELA. The 2026 regional education budget allocates funds to its national budget line 0090.', yearUrl: 'https://escale.minedu.gob.pe/documents/inicio/Analisis/Edudatos/Edudatos%2006%20diciembre%202013.pdf', yearExpect: ['Desde 2008 se viene llevando a cabo', 'Programa Estratégico de Logros de Aprendizaje'], statusUrl: 'https://ugelsucre.gob.pe/download/647/?tmstv=1772042774', statusExpect: ['0090', 'LOGROS DE APRENDIZAJE', '2026'] },
  { nid: 511, name: 'Education Sector Multiannual Strategic Plan 2016-2026', nameLocal: 'Plan Estratégico Sectorial Multianual, PESEM 2016-2026 del Sector Educación', acronym: 'PESEM', instrument: { type: 'plan', reference: 'Resolución Ministerial 287-2016-MINEDU' }, yearStart: 2016, yearEnd: 2023, active: false, types: ['governance'], pops: ['all'], summary: 'Set the education sector\'s strategic objectives on learning, teacher quality, infrastructure and management from 2016, later extended to 2026.', urls: [ep('2048350-1')], yearUrl: RM078, yearExpect: ['Aprobado mediante Resolución Ministerial Nº 287-2016-MINEDU', 'Plan Estratégico Sectorial Multianual (PESEM) 2016-2023'], statusUrl: PESEM30, statusExpect: ['Aprueban el Plan Estratégico Sectorial Multianual - PESEM al 2030 del Sector Educación', 'Fecha de publicación: 29/12/2023'], note: 'Approved by RM 287-2016-MINEDU (RM 078-2021-MINEDU, footnote 2); horizon extended by RM 252-2020, RM 122-2021 and RM 118-2022-MINEDU, the last renaming it PESEM 2016-2026. Ended: replaced by the PESEM al 2030 (RM 690-2023-MINEDU, El Peruano 29/12/2023).' },
  { nid: 513, name: 'Multiannual Education Reparations Plan for Victims of Violence 2016-2021', nameLocal: 'Plan Multianual de Reparaciones en Educación para las Víctimas de la Violencia en el Perú 2016-2021', acronym: 'REPAEDUCA', instrument: { type: 'plan', reference: 'Resolución Ministerial 351-2016-MINEDU' }, yearStart: 2016, yearEnd: 2021, active: false, types: ['access', 'higher-ed-access'], pops: ['all'], summary: 'Set 2016 to 2021 education measures for eligible victims of Peru\'s 1980 to 2000 violence, specified children of victims and eligible descendants who received a transfer.', yearUrl: gob('169307-351-2016-minedu'), yearExpect: ['Resolución Ministerial N.° 351-2016-MINEDU', '27 de julio de 2016', 'REPAEDUCA 2016-2021'], statusUrl: REPA, statusExpect: ['Resolución Ministerial N° 351-2016-MINEDU, se aprueba el Plan Multianual de Reparaciones en Educación', 'Aprueban el Plan de Reparaciones en Educación al 2026'], note: 'Ended: fixed 2016-2021 term; replaced by the Plan de Reparaciones en Educación al 2026 (RM 488-2024-MINEDU).' },
  { nid: 517, name: 'National Intercultural Bilingual Education Plan to 2021', nameLocal: 'Plan Nacional de Educación Intercultural Bilingüe al 2021', instrument: { type: 'plan', reference: 'Resolución Ministerial 629-2016-MINEDU' }, yearStart: 2016, yearEnd: 2021, active: false, types: ['indigenous-ed'], pops: ['indigenous'], summary: 'Set targets, strategies and indicators through 2021 to expand access to intercultural bilingual education for Indigenous people from early childhood through older adulthood.', yearUrl: ep('1463613-4'), yearExpect: ['629-2016-MINEDU', 'Fecha de publicación: 15/12/2016', 'Plan Nacional de Educación Intercultural Bilingüe al 2021'], statusUrl: ep('1463613-4'), statusExpect: ['Plan Nacional de Educación Intercultural Bilingüe al 2021'], note: 'Ended on its titled term under the plan-status rule (lead, 2026-12-01). Earlier note: the term to 2021 is in the plan\'s own title, which cannot show that it ended. No successor plan was approved: MINEDU\'s March 2026 consultation plan for the Política Nacional de EIB al 2040 lists only the 2016 policy, and a 2025 Congress note still cites this plan.' },
  { nid: 525, name: 'Full School Day Model for Public Secondary Schools', nameLocal: 'Jornada Escolar Completa', acronym: 'JEC', instrument: { type: 'program', reference: 'Resolución Ministerial 451-2014-MINEDU' }, yearStart: 2014, active: true, types: ['extended-day'], pops: ['secondary'], summary: 'Lengthens the school day in selected public secondary schools and adds tutoring, pedagogical support staff and technology.', yearUrl: ep('2471796-1'), yearExpect: ['Resolución Ministerial N° 451-2014-MINEDU, se crea el modelo de servicio educativo'], statusUrl: ep('2471796-1'), statusExpect: ['Resolución Ministerial N° 575-2025-MINEDU', 'Lima, 23 de diciembre de 2025'], note: 'Year and status from RM 575-2025-MINEDU (December 2025), which recites the 2014 creating resolution and changes the list of participating schools.' },
  { nid: 531, name: 'Law on Higher Education Institutes and Schools', nameLocal: 'Ley de Institutos y Escuelas de Educación Superior y de la Carrera Pública de sus Docentes', instrument: { type: 'law', reference: 'Ley 30512' }, yearStart: 2016, active: true, types: ['tvet', 'governance', 'teacher-reform'], pops: ['tertiary', 'teachers'], summary: 'Regulates the creation, licensing, academic rules and oversight of non-university higher education institutes and schools and the career of their public teachers.', yearUrl: gob('118500-30512'), yearExpect: ['LEY DE INSTITUTOS Y ESCUELAS DE EDUCACIÓN SUPERIOR Y DE LA CARRERA PÚBLICA DE SUS DOCENTES', '2 de noviembre de 2016'], statusUrl: gob('8637452-577-2026-minedu'), statusExpect: ['a la Ley N° 30512, Ley de Institutos y Escuelas de Educación Superior', '577-2026-MINEDU'] },
  { nid: 532, name: 'University Law (2014)', nameLocal: 'Ley Universitaria', instrument: { type: 'law', reference: 'Ley 30220' }, yearStart: 2014, active: true, types: ['governance'], pops: ['tertiary'], summary: 'Regulates the creation, operation, oversight and closure of universities and creates SUNEDU to license them.', yearUrl: gob('118482-30220'), yearExpect: ['Ley N.° 30220 Ley Universitaria', '9 de julio de 2014'], statusUrl: ep('2475358-2'), statusExpect: ['Ley que modifica la Ley 30220, Ley Universitaria', 'Fecha de publicación: 09/01/2026'] },
  { nid: 2006, name: 'First Childhood Territorial Management Strategy', nameLocal: 'Estrategia de Gestión Territorial Primero la Infancia', instrument: { type: 'plan', reference: 'Decreto Supremo 003-2019-MIDIS' }, yearStart: 2019, active: true, types: ['early-childhood', 'governance'], pops: ['early-childhood'], summary: 'Coordinates national, regional and local governments to deliver a package of early childhood development services to children under six and pregnant women.', note: 'Decreto Supremo 003-2019-MIDIS approved the strategy. A 2026 decree applies its territorial and individual monitoring provisions in the new early-childhood monitoring instrument.', yearUrl: 'https://www.gob.pe/institucion/midis/normas-legales/285219-003-2019-midis', yearExpect: ['003-2019-MIDIS', 'Primero la Infancia'], statusUrl: 'https://busquedas.elperuano.pe/dispositivo/NL/2578189-3', statusExpect: ['003-2019-MIDIS', 'Estrategia de Gestión Territorial', 'seguimiento nominal', '2026'] },
  { nid: 2009, name: 'National Educational Infrastructure Plan 2017-2028', nameLocal: 'Plan Nacional de Infraestructura Educativa (PNIE) 2017-2028 del Ministerio de Educación', acronym: 'PNIE', instrument: { type: 'plan', reference: 'Resolución Ministerial 153-2017-MINEDU' }, yearStart: 2017, active: true, types: ['infrastructure'], pops: ['all'], summary: 'Sets the plan to close gaps in public infrastructure for basic education and for pedagogical, technological and technical-productive higher education, extended in 2026 to run through 2028.', yearUrl: ep('2485487-1'), yearExpect: ['Resolución Ministerial N° 153-2017-MINEDU', 'Plan Nacional de Infraestructura Educativa al 2025 - PNIE del Ministerio de Educación', 'la educación superior pedagógica, tecnológica y técnico-productiva'], statusUrl: ep('2485487-1'), statusExpect: ['Plan Nacional de Infraestructura Educativa (PNIE) 2017-2028 del Ministerio de Educación', 'Fecha de publicación: 11/02/2026'], note: 'Approved by RM 153-2017-MINEDU as the PNIE al 2025. RM 076-2026-MINEDU (February 2026) extends it to 2028 and renames it PNIE 2017-2028.' },
  { nid: 2011, name: 'Sectoral Policy on Intercultural and Intercultural Bilingual Education', nameLocal: 'Política Sectorial de Educación Intercultural y Educación Intercultural Bilingüe', instrument: { type: 'plan', reference: 'Decreto Supremo 006-2016-MINEDU' }, yearStart: 2016, active: true, types: ['indigenous-ed'], pops: ['indigenous', 'all'], summary: 'Sets intercultural education policy for all students and bilingual education for Indigenous students who speak their ancestral language or are reclaiming it.', yearUrl: EIB, yearExpect: ['8 de julio de 2016 Decreto Supremo N.° 006-2016-MINEDU Se aprueba la Política Sectorial de Educación Intercultural y Educación Intercultural Bilingüe'], statusUrl: PNEIB, statusExpect: ['Mediante Decreto Supremo N.º 006-2016-MINEDU, se aprueba la Política Sectorial de Educación Intercultural y de Educación Intercultural Bilingüe', 'propuesta de actualización de la Política Sectorial de Educación Intercultural y Educación Intercultural Bilingüe', '13 de marzo de 2026'], note: 'Status from MINEDU\'s March 2026 consultation plan for the Política Nacional de EIB al 2040, the proposed update of this policy; no approval of the 2040 policy found.' },
  { nid: 2038, name: 'Law on Promoting the Education of Rural Girls and Adolescents', nameLocal: 'Ley de Fomento de la Educación de las Niñas y Adolescentes Rurales', instrument: { type: 'law', reference: 'Ley 27558' }, yearStart: 2001, active: true, types: ['access'], pops: ['women-girls', 'rural', 'primary', 'secondary'], summary: 'Requires the state to promote equal access, retention and quality in preschool, primary and secondary education for rural girls and adolescents.', yearUrl: gob('118371-27558'), yearExpect: ['LEY DE FOMENTO DE LA EDUCACION DE LAS NIÑAS Y ADOLESCENTES RURALES', '23 de noviembre de 2001'], statusUrl: RVM15, statusExpect: ['Ley N.° 27558, Ley de Fomento de la Educación de las Niñas y Adolescentes Rurales', '015-2026-MINEDU'] },
  { nid: 2039, name: 'Education Policy for Rural Populations', nameLocal: 'Política de Atención Educativa para la Población de Ámbitos Rurales', instrument: { type: 'plan', reference: 'Decreto Supremo 013-2018-MINEDU' }, yearStart: 2018, active: true, types: ['access', 'governance'], pops: ['rural'], summary: 'Sets priority objectives and guidelines to improve access, teaching, school trajectories and well-being for students and teachers in rural areas.', yearUrl: ep('1723311-1'), yearExpect: ['DECRETO SUPREMO Nº 013-2018-MINEDU', 'Fecha de publicación: 14/12/2018'], statusUrl: DIAG, statusExpect: ['Política de Atención Educativa para la Población de Ámbitos Rurales, aprobada mediante Decreto Supremo Nº 013-2018-MINEDU', '2028-2030'] },
  { nid: 2112, name: 'Law Promoting School Reentry after Pregnancy', nameLocal: 'Ley que fomenta la reinserción escolar por embarazo', instrument: { type: 'law', reference: 'Ley 29600' }, yearStart: 2010, active: true, types: ['access'], pops: ['women-girls', 'secondary'], summary: 'Bars schools from restricting pregnant students\' or student mothers\' access and requires adapted services and aid for those who excel academically and cannot afford their education.', urls: [ep('555861-3')], yearUrl: gob('118430-29600'), yearExpect: ['LEY QUE FOMENTA LA REINSERCIÓN ESCOLAR POR EMBARAZO', '15 de octubre de 2010'], statusUrl: RVM15, statusExpect: ['Ley N.° 29600, Ley que fomenta la reinserción escolar por embarazo', '015-2026-MINEDU'], note: 'Summary from the law text (El Peruano 15/10/2010): it amends article 18 g) and h) of Ley 28044 and bars schools from expelling pregnant students or mothers; it covers pregnant students and student mothers only.' },
  { nid: 2890, name: 'National Education Project to 2036', nameLocal: 'Proyecto Educativo Nacional al 2036: El reto de la ciudadanía plena', acronym: 'PEN 2036', instrument: { type: 'plan', reference: 'Decreto Supremo 009-2020-MINEDU' }, yearStart: 2020, active: true, types: ['governance'], pops: ['all'], summary: 'Sets the long-term strategic framework to 2036 that guides education at national, regional and local levels for public bodies, the private sector and citizens.', yearUrl: PEN36, yearExpect: ['DECRETO SUPREMO Nº 009-2020-MINEDU', 'Fecha de publicación: 29/07/2020', 'orienta el desarrollo de nuestra educación a nivel nacional, regional y local'], statusUrl: 'https://www.gob.pe/cne', statusExpect: ['Proyecto Educativo Nacional al 2036', '332-2026-MINEDU', 'Observatorio del Proyecto Educativo Nacional'] },
  { nid: 3102, name: 'Legislative Decree on Technical-Productive Education', nameLocal: 'Decreto Legislativo 1375', instrument: { type: 'decree', reference: 'Decreto Legislativo 1375' }, yearStart: 2018, active: true, types: ['tvet'], pops: ['secondary', 'all'], summary: 'Defines technical and vocational education in the General Education Law and sets rules for its objectives, cycles and providers, with later amendments to recognition of prior learning.', note: 'The 2018 decree revised the technical education chapter of Law 28044. The 2026 amendment quotes the still-operative article 40-A and modifies articles 41 and 45.', yearUrl: 'https://www.leyes.congreso.gob.pe/Documentos/2016_2021/Decretos/Legislativos/2018/DL137520180814.PDF', yearExpect: ['DECRETO LEGISLATIVO', '1375', '2018', 'educación técnico-productiva'], statusUrl: 'https://busquedas.elperuano.pe/dispositivo/NL/2480387-7', statusExpect: ['artículo 40-A de la Ley', 'Educación Técnico-Productiva', '24/01/2026'] },
  { nid: 3104, name: 'National Fund for the Development of Peruvian Education Law', nameLocal: 'Ley del Fondo Nacional de Desarrollo de la Educación Peruana', acronym: 'FONDEP', instrument: { type: 'law', reference: 'Ley 28332' }, yearStart: 2004, active: true, types: ['financing'], pops: ['all'], summary: 'Organizes a national fund that finances innovation and education development projects proposed and run by schools.', yearUrl: gob('118386-28332'), yearExpect: ['LEY DEL FONDO NACIONAL DE DESARROLLO DE LA EDUCACION PERUANA', '16 de agosto de 2004'], statusUrl: 'https://www.fondep.gob.pe/red2/themes/red/assets/cnpie2026/file/bases-cnpie-2026.pdf', statusExpect: ['Ley Nº 28332, Ley del Fondo Nacional de Desarrollo de la Educación Peruana (FONDEP), modificada por la Tercera Disposición Complementaria Modificatoria de la Ley Nº 31224', '2026'] },
  { nid: 3137, name: 'Law on the National System for Evaluation, Accreditation and Certification of Educational Quality', nameLocal: 'Ley del Sistema Nacional de Evaluación, Acreditación y Certificación de la Calidad Educativa', acronym: 'SINEACE', instrument: { type: 'law', reference: 'Ley 28740' }, yearStart: 2006, active: true, types: ['assessment', 'governance'], pops: ['all'], summary: 'Creates the national system for education quality and skills certification, whose institutional provisions were largely restored in 2022 after a partial repeal.', urls: ['https://www.gob.pe/institucion/sineace/normas-legales/8540787-000137-2026-sineace-cosusineace-p'], yearUrl: gob('118393-28740'), yearExpect: ['LEY DEL SISTEMA NACIONAL DE EVALUACION, ACREDITACION Y CERTIFICACION DE LA CALIDAD EDUCATIVA', '2006'], statusUrl: 'https://cdn.www.gob.pe/uploads/document/file/9332145/7652697-resolucion-jefatural-000003-2026-cs-p-gg-oa.pdf', statusExpect: ['artículo 5 de la Ley n.° 28740, Ley del Sineace', '000003-2026-SINEACE/CS-P-GG-OA', '21 de Enero de 2026'], note: 'Status from a January 2026 SINEACE resolution that cites article 5 of Ley 28740 as in force; SINEACE still grants accreditations in August 2026. Ley 30220 repealed parts of the law in 2014.' },
  { nid: 3876, name: 'National Education Project to 2021', nameLocal: 'Proyecto Educativo Nacional al 2021: La educación que queremos para el Perú', acronym: 'PEN 2021', instrument: { type: 'plan', reference: 'Resolución Suprema 001-2007-ED' }, yearStart: 2007, yearEnd: 2020, active: false, types: ['governance'], pops: ['all'], summary: 'Set six long-term strategic objectives for Peruvian education to 2021 as state policy, drawn up by the National Education Council.', yearUrl: 'https://www.minedu.gob.pe/normatividad/resoluciones/rs_001-2007ed.php', yearExpect: ['Resolución Suprema Nº 001-2007-ED', 'Lima, 6 de enero de 2007'], statusUrl: PEN36, statusExpect: ['Proyecto Educativo Nacional al 2021: La Educación que queremos para el Perú', 'Derogar la Resolución Suprema Nº 001-2007-ED'], note: 'SITEAL dates the CNE document 2006; RS 001-2007-ED approved it in January 2007. DS 009-2020-MINEDU (El Peruano 29/07/2020) repealed RS 001-2007-ED and approved PEN 2036.' },
  { nid: 3882, name: 'National Scholarship and Education Loan Program', nameLocal: 'Programa Nacional de Becas y Crédito Educativo', acronym: 'PRONABEC', instrument: { type: 'law', reference: 'Ley 29837' }, yearStart: 2012, active: true, types: ['higher-ed-access'], pops: ['tertiary', 'low-income'], summary: 'Creates a national scholarship and loan program for higher education that prioritizes low-income, high-achieving students and also funds special awards under separate eligibility rules.', yearUrl: gob('118454-29837'), yearExpect: ['LEY QUE CREA EL PROGRAMA NACIONAL DE BECAS Y CREDITO EDUCATIVO', '13 de febrero de 2012'], statusUrl: 'https://cdn.www.gob.pe/uploads/document/file/10770730/8704555-rde1752026_basesbeca182027-1635-09102026-093719.pdf?v=1791600160', statusExpect: ['la Ley N° 29837 crea el Programa Nacional de Becas y Crédito Educativo', 'Beca 18', '2026-MINEDU/VMGI-PRONABEC'], note: 'Kept apart from the documented Beca 18 entry: PRONABEC runs Beca 18 and other scholarships and loans.' },
  { nid: 3885, name: 'Law Promoting Coexistence without Violence in Schools', nameLocal: 'Ley que promueve la convivencia sin violencia en las instituciones educativas', instrument: { type: 'law', reference: 'Ley 29719' }, yearStart: 2011, active: true, types: ['governance'], pops: ['primary', 'secondary'], summary: 'Prohibits bullying among students, requires schools to keep an incident register and report cases, and declares a psychologist in every school a need, to be phased in as budget allows.', urls: [LEY29719, ep('2226137-5')], yearUrl: 'https://www.gob.pe/institucion/congreso-de-la-republica/normas-legales/118447-29719', yearExpect: ['Ley que promueve la convivencia sin violencia en las instituciones educativas', '25 de junio de 2011'], statusUrl: RVM15, statusExpect: ['Ley N.° 29719, Ley que promueve la convivencia sin violencia en las instituciones educativas', '015-2026-MINEDU'], note: 'Article 3 declares a psychologist in every school "de necesidad", phased in as budget allows; Ley 31902 (2023) kept that wording and added a CCTV provision (article 14).' },
  { nid: 3886, name: 'National Educational Infrastructure Program', nameLocal: 'Programa Nacional de Infraestructura Educativa', acronym: 'PRONIED', instrument: { type: 'program', reference: 'Decreto Supremo 004-2014-MINEDU' }, yearStart: 2014, active: true, types: ['infrastructure'], pops: ['all'], summary: 'Builds, expands, repairs, maintains and equips public facilities for basic education and higher teacher, technological and technical training.', yearUrl: 'https://cdn.www.gob.pe/uploads/document/file/1018766/DS-004-2014-MINEDU-2014.pdf', yearExpect: ['Crean el Programa Nacional de Infraestructrura Educativa - PRONIED', 'DECRETO SUPREMO Nº 004-2014-MINEDU', '31 de mayo de 2014'], statusUrl: ep('2476992-1'), statusExpect: ['Programa de Mantenimiento para el año fiscal 2026', '000006-2026 -MINEDU-VMGI-PRONIED-DE'] },
  { nid: 4378, name: 'National Policy on Higher and Technical-Productive Education', nameLocal: 'Política Nacional de Educación Superior y Técnico-Productiva', acronym: 'PNESTP', instrument: { type: 'plan', reference: 'Decreto Supremo 012-2020-MINEDU' }, yearStart: 2020, active: true, types: ['higher-ed-access', 'tvet', 'governance'], pops: ['tertiary'], summary: 'Sets national objectives to 2030 to widen equitable access to relevant, quality higher and technical-productive education.', yearUrl: ep('2503732-1'), yearExpect: ['aprobada por Decreto Supremo N° 012-2020-MINEDU'], urls: [DIAG], statusUrl: ep('2503732-1'), statusExpect: ['aprobada por Decreto Supremo N° 012-2020-MINEDU', 'Fecha de publicación: 08/04/2026'] },
  { nid: 4380, name: 'National Emergency Plan for the Peruvian Education System', nameLocal: 'Plan Nacional de Emergencia del Sistema Educativo Peruano', instrument: { type: 'plan', reference: 'Resolución Ministerial 368-2021-MINEDU' }, yearStart: 2021, yearEnd: 2022, active: false, types: ['governance'], pops: ['all'], summary: 'Set measures to recover and consolidate learning in basic, higher and technical education during the COVID-19 education emergency.', yearUrl: ep('1993612-1'), yearExpect: ['RESOLUCIÓN MINISTERIAL N° 368-2021-MINEDU', 'Lima, 20 de septiembre de 2021'], statusUrl: ep('1983908-4'), statusExpect: ['durante el segundo semestre del año 2021 y el primer semestre del año 2022'], note: 'Ended: DS 014-2021-MINEDU declared the emergency for the second half of 2021 and the first half of 2022 only.' },
  { nid: 4383, name: 'Digital Gap Closure Plan', nameLocal: 'Plan de Cierre de Brecha Digital', instrument: { type: 'plan', reference: 'Resolución Ministerial 438-2022-MINEDU' }, yearStart: 2022, active: true, types: ['digital-inclusion'], pops: ['primary', 'secondary'], summary: 'Sets how public basic education schools get, use and manage digital devices to close the digital gap.', yearUrl: gob('3607788-438-2022-minedu'), yearExpect: ['Resolución Ministerial N.° 438-2022-MINEDU', '18 de octubre de 2022', 'Plan de Cierre de Brecha Digital'], note: "The Sandia education unit’s April 2025 circular directs schools to continue training and update digital teaching materials. It identifies this work as part of MINEDU’s nationwide deployment under the plan.", statusUrl: "https://ugelsandia.gob.pe/archivos/2025/OFICIOS/OFICIO%20M%C3%9ALTIPLE%200014%20-%20ACTUALIZACION%20DE%20TABLETAS.pdf", statusExpect: ["Acciones Formativas", "para el año 2025 en el marco del Plan de Cierre de Brecha Digital", "Actualización de los materiales educativos digitales 2025"] },
  { nid: 4699, name: 'Literacy and Educational Continuity Program', nameLocal: 'Programa de Alfabetización y Continuidad Educativa', acronym: 'PACE', instrument: { type: 'program' }, yearStart: 2020, active: true, types: ['adult-ed'], pops: ['all'], summary: 'Teaches literacy and basic skills to young people and adults within alternative basic education.', note: "MINEDU’s 2021 and 2022 norms describe adult literacy provision. The 2022 norm approves directions for implementation and cites the named program, but neither text dates its creation. Later local implementation circulars give instructions to literacy and alternative basic education programs. They do not identify the creating act for PACE or its current nationwide status." },
  { nid: 4700, name: 'Art to Grow in Community Strategy', nameLocal: 'Estrategia Arte para Crecer en Comunidad', instrument: { type: 'program', reference: 'Resolución Viceministerial 115-2022-MINEDU' }, yearStart: 2022, active: true, types: ['curriculum'], pops: ['primary', 'secondary'], summary: 'Uses collective art activities in open spaces to build students\' social-emotional well-being and civic skills.', note: 'MINEDU approved the strategy’s guidelines in 2022. A 2025 local education unit circular directs schools to implement the named national strategy.', yearUrl: 'https://cdn.www.gob.pe/uploads/document/file/3606114/RVM%20115-2022-MINEDU.pdf.pdf?v=1662571716', yearExpect: ['115-2022-MINEDU', 'Arte para Crecer en Comunidad'], statusUrl: 'https://ugelazangaro.gob.pe/wp-content/uploads/2025/05/OFICIO-ARTE-PARA-CRECER-EN-COMUNIDAD-Y-SEA-2025.pdf', statusExpect: ['579 -2025', 'Arte para Crecer en Comunidad', 'corresponde implementar'] },
  { nid: 4701, name: 'Destaca Docente Program', nameLocal: 'Programa Destaca Docente', instrument: { type: 'program' }, yearStart: 2022, active: true, types: ['teacher-reform'], pops: ['teachers'], summary: 'Recognizes teachers with strong classroom practice and documents what makes their teaching work.', note: "The ministry maintains a Destaca Docente campaign page and a 2022 local bulletin refers to an implementation circular. The separate 2026 destaque process concerns staff transfers, and a dated creating record for this recognition program remains unverified. The ministry’s current campaign directory retains the recognition campaign. The available materials did not establish a launch date or show recent awards under the same initiative." },
  { nid: 5033, name: 'Education Sector Multiannual Strategic Plan to 2030', nameLocal: 'Plan Estratégico Sectorial Multianual - PESEM al 2030 del Sector Educación', acronym: 'PESEM', instrument: { type: 'plan', reference: 'Resolución Ministerial 690-2023-MINEDU' }, yearStart: 2023, active: true, types: ['governance'], pops: ['all'], summary: 'Sets four objectives through 2030 for learning in basic, community, higher and technical education, sport and physical activity, and education management.', urls: [RVM15], yearUrl: PESEM30, yearExpect: ['Aprueban el Plan Estratégico Sectorial Multianual - PESEM al 2030 del Sector Educación', 'N° 690-2023-MINEDU', 'Fecha de publicación: 29/12/2023'], statusUrl: DIAG, statusExpect: ['PESEM al 2030 del Sector Educación', '2028-2030'] },
  { nid: 5035, name: 'School Maintenance Program', nameLocal: 'Programa de Mantenimiento de Locales Educativos', instrument: { type: 'program', reference: 'Decreto de Urgencia 004-2008; Resolución Ministerial 0008-2008-ED' }, active: true, yearStart: 2008, types: ['infrastructure', 'financing'], pops: ['all'], summary: 'Transfers grants to public school directors each year to maintain school buildings in safe and usable condition.', statusUrl: 'https://www.gob.pe/institucion/pronied/campa%C3%B1as/134853-programa-de-mantenimiento-de-locales-educativos-2026', statusExpect: ['Programa de Mantenimiento de Locales Educativos 2026'], note: 'The first grant round was authorized in 2008 under emergency decree 004-2008. The ministerial resolution issues the first implementation directions, and PRONIED publishes the 2026 round.', yearUrl: 'https://cdn.www.gob.pe/uploads/document/file/147764/_0008-2008-ED_-_16-10-2012_10_37_39_-RM-0008-2008-ED.pdf', yearExpect: ['004-2008', 'Programa de Mantenimiento de Locales Escolares'] },
  { nid: 5036, name: 'School Sports and Para-Sports Games', nameLocal: 'Juegos Escolares Deportivos y Paradeportivos', instrument: { type: 'program', reference: "Resolución Viceministerial 099-2022-MINEDU" }, yearStart: 2022, active: true, types: ['curriculum'], pops: ['primary', 'secondary'], summary: 'Organizes national school sports and para-sports competitions as a learning activity beyond the classroom.', note: "Resolución Viceministerial 099-2022-MINEDU approves the national rules for the combined sports and para-sports games. MINEDU reports the 2025 games under the same title.", statusUrl: 'https://www.gob.pe/institucion/minedu/noticias/1285599-carlos-diaz-lecca-el-aquaman-piurano-que-brilla-en-los-jedpa-2025', statusExpect: ['JEDPA 2025', 'deportivos y paradeportivos'], yearUrl: "https://www.gob.pe/institucion/minedu/normas-legales/3318024-099-2022-minedu", yearExpect: ["099-2022-MINEDU", "5 de agosto de 2022", "Aprobar las Bases Generales y Específicas de los Juegos Escolares Deportivos y Paradeportivos"] },
  { nid: 5037, name: 'MineduLAB', nameLocal: 'MineduLAB', instrument: { type: 'program', reference: 'Directiva 005-2017-MINEDU/SG-SPE' }, yearStart: 2014, active: true, types: ['governance'], pops: ['all'], summary: 'Designs, runs and evaluates low-cost pilots of education interventions inside the Education Ministry.', note: 'MINEDU dates the pilot’s launch to 2014. The Presidency of the Council of Ministers lists MineduLAB as a tool for testing public-sector projects.', yearUrl: 'https://www.gob.pe/42106-minedulab', yearExpect: ['Con su lanzamiento, en 2014', 'MineduLAB'], statusUrl: 'https://www.gob.pe/64757-minedulab', statusExpect: ['MineduLAB', 'ejecución de proyectos de innovación'] },
  { nid: 5038, name: 'Non-School Early Education Programs', nameLocal: 'Programas No Escolarizados de Educación Inicial', acronym: 'PRONOEI', instrument: { type: 'program' }, yearStart: 1973, active: true, types: ['early-childhood', 'access'], pops: ['early-childhood', 'rural', 'low-income'], summary: 'Provides early education to children under six through community educators and family participation in rural and underserved urban areas.', note: 'The Education Ministry’s Lima office dates the start of its pilot to 17 July 1973. The 2025 regulation governs implementation, evaluation and renewal.', yearUrl: 'https://www.gob.pe/institucion/regionlima-drelm/noticias/806492-los-pronoei-cumplen-48-anos-de-atencion-a-ninas-y-ninos-menores-de-seis-anos', yearExpect: ['Un 17 de julio, de 1973', 'iniciándose los PRONOEI'], statusUrl: 'https://www.gob.pe/institucion/minedu/normas-legales/7008320-081-2025-minedu', statusExpect: ['081-2025-MINEDU', 'Programas No Escolarizados de Educación Inicial'] },
  { nid: 5195, name: 'Law on the Organization and Functions of the Ministry of Education', nameLocal: 'Ley de Organización y Funciones del Ministerio de Educación', instrument: { type: 'law', reference: 'Ley 31224' }, yearStart: 2021, active: true, types: ['governance'], pops: ['all'], summary: 'Defines the Education Ministry\'s competences, functions and basic structure, including its role over sport and recreation.', yearUrl: ep('1964885-1'), yearExpect: ['LEY Nº 31224', 'Fecha de publicación: 19/06/2021'], statusUrl: RVM15, statusExpect: ['Ley N.° 31224, Ley de Organización y Funciones del Ministerio de Educación', '015-2026-MINEDU'] },
  { nid: 5197, name: 'Education Reparations Plan to 2026', nameLocal: 'Plan de Reparaciones en Educación al 2026', acronym: 'REPAEDUCA', instrument: { type: 'plan', reference: 'Resolución Ministerial 488-2024-MINEDU' }, yearStart: 2024, active: true, types: ['access', 'higher-ed-access'], pops: ['all'], summary: 'Sets education and scholarship measures through 2026 for eligible victims of the 1980 to 2000 violence, specified children of victims and eligible descendants who receive a transfer.', yearUrl: REPA, yearExpect: ['Resolución Ministerial N° 488-2024-MINEDU', 'Aprueban el Plan de Reparaciones en Educación al 2026'], statusUrl: REPA, statusExpect: ['Resolución Ministerial N° 488-2024-MINEDU', 'Aprueban el Plan de Reparaciones en Educación al 2026'], note: 'Active: the plan\'s own term runs through 2026.' },
  { nid: 5198, name: 'Permanent Teacher Training Program 2025', nameLocal: 'Programa de Formación y Capacitación Permanente - Docentes competentes para el aprendizaje y bienestar de los estudiantes 2025', instrument: { type: 'program', reference: "Resolución Viceministerial 035-2025-MINEDU" }, yearStart: 2025, active: false, types: ['teacher-reform'], pops: ['teachers'], summary: 'Offers in-service training to public school teachers based on identified needs and the national teaching performance framework.', note: "MINEDU’s repository holds the 2025 training document and separate rules exist for the 2023 program. A matching approval instrument and evidence on completion or succession were not located. Resolución Viceministerial 035-2025-MINEDU approved the 2025 technical rules on 7 April. A 2026 local plan lists the rules in its legal background, which leaves actual continuation or completion of the 2025 edition unverified.", yearUrl: "https://cdn.www.gob.pe/uploads/document/file/7892492/6646663-rvm_n-_035-2025-minedu.pdf?v=1744124199", yearExpect: ["035-2025-MINEDU", "7 de abril de 2025", "Docentes competentes para el aprendizaje y bienestar de los estudiantes 2025"] },
  { nid: 5199, name: 'Inclusive Education Law (2025)', nameLocal: 'Ley 32289', instrument: { type: 'law', reference: 'Ley 32289' }, yearStart: 2025, active: true, types: ['inclusive-ed'], pops: ['primary', 'secondary', 'teachers'], summary: 'Requires public and private regular and alternative basic schools to reserve at least two places per classroom yearly for students with disabilities and declares inclusive teacher training of national interest.', yearUrl: ep('2387534-3'), yearExpect: ['LEY Nº 32289', 'Fecha de publicación: 04/04/2025', 'asignan en cada año lectivo dos vacantes como mínimo por aula', 'Se declara de interés nacional la promoción de la capacitación en educación inclusiva'], statusUrl: FAQ32289, statusExpect: ['Matrícula de estudiantes con discapacidad - 2026', 'N.° 32289, ley que garantiza y promueve el acceso'], note: 'Status from MINEDU\'s 2026 enrollment guidance for students with disabilities, which applies the law\'s two-place minimum.' },
  { nid: 5200, name: 'Teacher Revaluation Policy', nameLocal: 'Política de revalorización docente', instrument: { type: 'plan' }, yearStart: 2016, active: false, types: ['teacher-reform'], pops: ['teachers'], summary: 'Set measures to attract and keep good teachers in public schools through pay, incentives, training and evaluation.', note: "Searched ministerial instruments and recent teacher policy reporting. The 2025 reporting describes pay increases and benefits without identifying a creating instrument for the 2016 policy document. The ministry’s repository holds the policy account. The later public reports describe pay, training and career reforms without identifying the act approving the named policy or its succession." },
];

// ---------- gaps (national policies SITEAL lacks) ----------
const G = [
  { name: 'General Education Law (1982)', nameLocal: 'Ley General de Educación', instrument: { type: 'law', reference: 'Ley 23384' }, yearStart: 1982, yearEnd: 2003, active: false, types: ['governance'], pops: ['all'], summary: 'Regulated the national education system until the 2003 General Education Law repealed it.', statusUrl: 'https://www.minedu.gob.pe/p/ley_general_de_educacion_28044.pdf', statusExpect: ['Derógase la Ley Nº 23384, Ley General de Educación'], note: 'Congress catalogs Law 23384 as the 1982 education law. Law 28044 repealed it in 2003.', yearUrl: 'https://cdn.www.gob.pe/uploads/document/file/7448916/6344256-documento-cne-carrera-publica-magisterial-avances-riesgos-y-recomendaciones%282%29.pdf', yearExpect: ['Ley General de Educación N° 23384', 'promulgada el 18 de mayo de 1982'] },
  { name: 'University Law (1983)', nameLocal: 'Ley Universitaria', instrument: { type: 'law', reference: 'Ley 23733' }, yearStart: 1983, yearEnd: 2014, active: false, types: ['governance'], pops: ['tertiary'], summary: 'Governed public and private universities and university autonomy until the 2014 University Law replaced it.', statusUrl: ep('2475358-2'), statusExpect: ['derogada Ley 23733, Ley Universitaria'], note: 'The Comptroller dates promulgation to 9 December 1983. Congress’s compilation gives the 17 December gazette date. Law 30220 repealed Law 23733 in 2014.', yearUrl: 'https://www2.congreso.gob.pe/sicr/cendocbib/con2_uibd.nsf/02D29FC91555DC05052578160006A727/%24FILE/Ley23733_modificaciones.pdf', yearExpect: ['17 de diciembre de 1983', '23733'] },
  { name: 'Teachers Law (1984)', nameLocal: 'Ley del Profesorado', instrument: { type: 'law', reference: 'Ley 24029' }, yearStart: 1984, yearEnd: 2012, active: false, types: ['teacher-reform'], pops: ['teachers'], summary: 'Regulated the public teaching career and private teaching practice, setting teachers\' rights and duties until the 2012 Teacher Reform Law repealed it.', yearUrl: gob('118361-24029'), yearExpect: ['LEY DEL PROFESORADO (DEROGADA)', '15 de diciembre de 1984'], statusUrl: gob('118361-24029'), statusExpect: ['LEY DEL PROFESORADO (DEROGADA)'] },
  { name: 'Private Schools Law', nameLocal: 'Ley de los Centros Educativos Privados', instrument: { type: 'law', reference: 'Ley 26549' }, yearStart: 1995, active: true, types: ['governance'], pops: ['primary', 'secondary'], summary: 'Regulates the founding, management and fees of private schools.', yearUrl: gob('118368-26549'), yearExpect: ['LEY DE LOS CENTROS EDUCATIVOS PRIVADOS', '1 de diciembre de 1995'], note: 'MINEDU’s 2026 resolution opens consultation on regulations under the existing private schools law, confirming continued application.', statusUrl: 'https://www.gob.pe/institucion/minedu/normas-legales/8176577-307-2026-minedu', statusExpect: ['307-2026-MINEDU', 'Reglamento de la Ley N.° 26549'] },
  { name: 'Law Promoting Investment in Education', nameLocal: 'Ley de Promoción de la Inversión en la Educación', instrument: { type: 'decree', reference: 'Decreto Legislativo 882' }, yearStart: 1996, active: true, types: ['governance', 'financing'], pops: ['all'], summary: "Allows private individuals and organizations, including for-profit providers, to establish and operate private schools.", yearUrl: gob('118067-882'), yearExpect: ['LEY DE PROMOCION DE LA INVERSION EN LA EDUCACION', '9 de noviembre de 1996'], note: "The Fermín Tanguis school’s 2026 operating regulation applies Decreto Legislativo 882 to private basic education. The Constitutional Tribunal records that Ley 30220 superseded the university provisions and Ley 30512 repealed the application to higher institutes and schools.", statusUrl: "https://ftanguis.edu.pe/reglamento-interno-2026.pdf", statusExpect: ["Ley de Promoción de la Inversión en la Educación Decreto Legislativo 882", "servicio educativo para el Año Escolar 2026"], urls: ["https://tc.gob.pe/jurisprudencia/2024/03555-2017-AA.htm"] },
  { name: 'Law on Intercultural Bilingual Education', nameLocal: 'Ley para la Educación Bilingüe Intercultural', instrument: { type: 'law', reference: 'Ley 27818' }, yearStart: 2002, active: true, types: ['indigenous-ed'], pops: ['indigenous'], summary: 'Requires the Education Ministry to design a national bilingual intercultural education plan and provides for appointing or hiring Indigenous teachers who speak the local language.', urls: [LEY27818], yearUrl: gob('3844933-27818'), yearExpect: ['Ley para la Educación Bilingüe Intercultural', '16 de agosto de 2002'], statusUrl: EIB, statusExpect: ['Ley N.° 27818 Ley para la Educación Bilingüe Intercultural', '1 de agosto de 2025 Resolución Ministerial N.° 331-2025-MINEDU'], note: 'Status from MINEDU\'s collection of the intercultural bilingual education legal framework, which lists norms through August 2025. Article 1 provides for incorporating Indigenous teachers who speak the local language "por nombramiento o contrato".' },
  { name: 'Law on Parent Associations in Public Schools', nameLocal: 'Ley que regula la participación de las Asociaciones de Padres de Familia en las Instituciones Educativas Públicas', acronym: 'APAFA', instrument: { type: 'law', reference: 'Ley 28628' }, yearStart: 2005, active: true, types: ['governance'], pops: ['primary', 'secondary'], summary: 'Regulates how parent associations take part in the management of public schools and handle their funds.', yearUrl: gob('118389-28628'), yearExpect: ['LEY QUE REGULA LA PARTICIPACION DE LAS ASOCIACIONES DE PADRES DE FAMILIA EN LAS INSTITUCIONES EDUCATIVAS PUBLICAS', '25 de noviembre de 2005'], note: 'MINEDU’s June 2026 decree updates the regulations implementing Law 28628 on parent associations.', statusUrl: 'https://www.gob.pe/institucion/minedu/normas-legales/8265447-007-2026-minedu', statusExpect: ['007-2026-MINEDU', 'Reglamento de la Ley Nº 28628'] },
  { name: 'Public Teaching Career Law (2007)', nameLocal: 'Ley que modifica la Ley del Profesorado en lo referido a la Carrera Pública Magisterial', instrument: { type: 'law', reference: 'Ley 29062' }, yearStart: 2007, yearEnd: 2012, active: false, types: ['teacher-reform'], pops: ['teachers'], summary: 'Created a merit-based public teaching career with evaluations for entry, promotion and tenure, until the 2012 Teacher Reform Law repealed it.', yearUrl: gob('118400-29062'), yearExpect: ['LEY QUE MODIFICA LA LEY DEL PROFESORADO EN LO REFERIDO A LA CARRERA PUBLICA MAGISTERIAL (DEROGADA POR LEY 29944)', '12 de julio de 2007'], statusUrl: gob('118400-29062'), statusExpect: ['LEY QUE MODIFICA LA LEY DEL PROFESORADO EN LO REFERIDO A LA CARRERA PUBLICA MAGISTERIAL (DEROGADA POR LEY 29944)'] },
  { name: 'Law on Higher Education Institutes and Schools (2009)', nameLocal: 'Ley de Institutos y Escuelas de Educación Superior', instrument: { type: 'law', reference: 'Ley 29394' }, yearStart: 2009, yearEnd: 2016, active: false, types: ['tvet', 'governance'], pops: ['tertiary'], summary: 'Regulated public and private non-university higher education institutes and schools until Ley 30512 repealed most of it in 2016.', yearUrl: gob('118412-29394'), yearExpect: ['LEY DE INSTITUTOS Y ESCUELAS DE EDUCACION SUPERIOR', '5 de agosto de 2009'], statusUrl: 'https://www.minedu.gob.pe/reforma-magisterial/pdf-ley-reforma-magisterial/ley-30512-institutos-escuelas-de-educacion-superior.pdf', statusExpect: ['la Ley 29394, Ley de Institutos y Escuelas de Educación Superior, excepto los artículos'] },
  { name: 'Regulation of the General Education Law (2012)', nameLocal: 'Reglamento de la Ley General de Educación', instrument: { type: 'decree', reference: 'Decreto Supremo 011-2012-ED' }, yearStart: 2012, active: true, types: ['governance'], pops: ['all'], summary: 'Sets the detailed rules for basic, technical-productive and community education under the 2003 General Education Law.', yearUrl: gob('118256-0011-2012-ed'), yearExpect: ['REGLAMENTO DE LA LEY N° 28044', '2012'], statusUrl: RVM15, statusExpect: ['Decreto Supremo N.° 011-2012-ED , que aprueba el Reglamento de la Ley N.° 28044', '015-2026-MINEDU'] },
  { name: 'Escuelas Bicentenario Special Public Investment Project', nameLocal: 'Proyecto Especial de Inversión Pública Escuelas Bicentenario', instrument: { type: 'decree', reference: 'Decreto Supremo 011-2020-MINEDU' }, yearStart: 2020, active: true, types: ['infrastructure'], pops: ['primary', 'secondary'], summary: 'Builds and equips a portfolio of 75 public schools through a special investment project with government-to-government technical assistance.', yearUrl: 'https://peip-eb.gob.pe/marco-legal/', yearExpect: ['Decreto Supremo N° 011-2020-MINEDU, Decreto Supremo que crea el Proyecto Especial de Inversión Pública Escuelas Bicentenario'], statusUrl: 'https://peip-eb.gob.pe/marco-legal/', statusExpect: ['DECRETO SUPREMO N° 020-2026-MINEDU'], note: 'Status from DS 020-2026-MINEDU, which amends the 2020 creating decree.' },
  { name: 'School Feeding Program (PAE)', nameLocal: 'Programa de Alimentación Escolar', acronym: 'PAE', instrument: { type: 'program', reference: 'Decreto Supremo 008-2025-MIDIS' }, yearStart: 2025, active: true, types: ['school-feeding'], pops: ['early-childhood', 'primary', 'secondary'], summary: 'Provides meals in public education to preschoolers aged three and up, primary pupils and eligible secondary students, including in designated school models, replacing Wasi Mikuna.', yearUrl: 'https://www.gob.pe/institucion/midis/normas-legales/7062809-008-2025-midis', yearExpect: ['Decreto Supremo N.° 008-2025-MIDIS', '16 de agosto de 2025', 'Se crea el Programa de Alimentación Escolar (PAE)'], statusUrl: 'https://cdn.www.gob.pe/uploads/document/file/9947162/8115863-resolucion-de-unidad-n-000195-2026-midispae-uean.pdf', statusExpect: ['2026-MIDIS/PAE', '008-2025-MIDIS'] },
  { name: 'Performance Commitments', nameLocal: 'Compromisos de Desempeño', instrument: { type: 'program', reference: 'Resolución Ministerial 057-2026-MINEDU (2026 edition)' }, yearStart: 2014, active: true, types: ['financing', 'governance'], pops: ['all'], summary: 'Transfers extra funds to regional education offices and local education units that meet targets on school management indicators.', statusUrl: gob('7681782-057-2026-minedu'), statusExpect: ['Compromisos de Desempeño 2026', '057-2026-MINEDU'], note: 'The ministry’s official chronology begins with the 2014 round. The current round is governed by Resolución Ministerial 057-2026-MINEDU.', yearUrl: 'https://www.gob.pe/77883-ministerio-de-educacion-compromisos-por-desempeno-2014-2024', yearExpect: ['Compromisos de Desempeño 2014'] },
  { name: 'National Census Evaluation of Students', nameLocal: 'Evaluación Censal de Estudiantes', acronym: 'ECE', instrument: { type: 'program' }, yearStart: 2007, active: true, types: ['assessment'], pops: ['primary', 'secondary'], summary: 'Tests all students in selected grades of public and private schools in reading and mathematics and returns results to schools and families.', note: "MINEDU’s procurement terms date the start of ECE to 2007. The later national assessments changed the sampling design, but the available sources do not explicitly date closure of ECE.", yearUrl: "https://www.minedu.gob.pe/DeInteres/pdf/documentos-licitacion-plan-de-medios-campanas.pdf", yearExpect: ["Evaluación Censal de Estudiantes (ECE) se lleva a cabo desde el año 2007"] },
  { name: 'One Laptop per Child', nameLocal: 'Programa Una Laptop por Niño', instrument: { type: 'program' }, yearStart: 2007, active: false, types: ['digital-inclusion'], pops: ['primary', 'rural'], summary: 'Distributed XO laptops to students and teachers in public primary schools, starting with small rural multigrade schools.', note: "Evaluations distinguish 2007 pilot implementation from the 2008 school-year rollout. No creation instrument or dated closure was located. The candidate year source did not pass the catalog URL check. Congressional budget and oversight records discuss rollout and implementation, without giving a founding act or a dated program closeout." },

  // National policies and founding instruments through 1969.
  {
    name: "General Public Instruction Regulation of 1850",
    nameLocal: "Reglamento General de Instrucción Pública",
    instrument: { type: "decree", reference: "Decreto de 14 de junio de 1850" },
    yearStart: 1850,
    yearEnd: 1855,
    active: false,
    types: ["governance"],
    pops: ["all"],
    summary: "Separated public and private instruction and placed public education under state oversight.",
    yearUrl: "https://leyes.congreso.gob.pe/LeyNoNume.aspx?xBusqueda=Por_Texto&xOrden=F_DACION&xTexto=reglamento+general+de+instrucci%C3%B3n+p%C3%BAblica",
    yearExpect: ["14/06/1850", "Aprobando el Reglamento General de Instrucción Pública"],
    statusUrl: "https://leyes.congreso.gob.pe/LeyNoNume.aspx?xBusqueda=Por_Texto&xOrden=F_DACION&xTexto=reglamento+general+de+instrucci%C3%B3n+p%C3%BAblica",
    statusExpect: ["07/04/1855", "Reglamento General de Instrucción Pública"],
    note: "Castilla issued a replacement regulation in April 1855.",
  },
  {
    name: "General Public Instruction Regulation of 1855",
    nameLocal: "Reglamento General de Instrucción Pública",
    instrument: { type: "decree", reference: "Decreto de 7 de abril de 1855" },
    yearStart: 1855,
    yearEnd: 1876,
    active: false,
    types: ["governance"],
    pops: ["all"],
    summary: "Reorganized education into primary, secondary and higher instruction and set rules for public and private schools.",
    yearUrl: "https://leyes.congreso.gob.pe/LeyNoNume.aspx?xBusqueda=Por_Texto&xOrden=F_DACION&xTexto=reglamento+general+de+instrucci%C3%B3n+p%C3%BAblica",
    yearExpect: ["07/04/1855", "Reglamento General de Instrucción Pública"],
    statusUrl: "https://leyes.congreso.gob.pe/LeyNoNume.aspx?xBusqueda=Por_Texto&xOrden=F_DACION&xTexto=reglamento+general+de+instrucci%C3%B3n+p%C3%BAblica",
    statusExpect: ["18/03/1876", "Reglamento General de Instrucción Pública"],
    note: "The congressional archive lists Pardo’s 1876 successor regulation for the same field.",
  },
  {
    name: "General Public Instruction Regulation of 1876",
    nameLocal: "Reglamento General de Instrucción Pública",
    instrument: { type: "decree", reference: "Reglamento de 18 de marzo de 1876" },
    yearStart: 1876,
    yearEnd: 1901,
    active: false,
    types: ["governance", "access"],
    pops: ["all"],
    summary: "Set a national instruction framework and assigned municipalities a role in providing primary education.",
    yearUrl: "https://leyes.congreso.gob.pe/LeyNoNume.aspx?xBusqueda=Por_Texto&xOrden=F_DACION&xTexto=reglamento+general+de+instrucci%C3%B3n+p%C3%BAblica",
    yearExpect: ["18/03/1876", "Reglamento General de Instrucción Pública"],
    statusUrl: "https://www.gob.pe/institucion/minedu/informes-publicaciones/1307864-cronologia-historica-del-ministerio-de-educacion",
    statusExpect: ["9 de marzo de 1901", "Ley Orgánica de Instrucción Pública"],
    note: "Congress records restorations and amendments to the 1876 regulation in 1879 and 1888. The 1901 organic law replaced its general framework.",
  },
  {
    name: "Organic Public Instruction Law",
    nameLocal: "Ley Orgánica de Instrucción Pública",
    instrument: { type: "law", reference: "Ley de 9 de marzo de 1901" },
    yearStart: 1901,
    yearEnd: 1920,
    active: false,
    types: ["governance"],
    pops: ["all"],
    summary: "Organized public instruction and established a Higher Council of Public Instruction.",
    yearUrl: "https://www.gob.pe/institucion/minedu/informes-publicaciones/1307864-cronologia-historica-del-ministerio-de-educacion",
    yearExpect: ["9 de marzo de 1901", "Ley Orgánica de Instrucción Pública"],
    statusUrl: "https://cdn.www.gob.pe/uploads/document/file/5888279/5217289-peru-reformas-y-cambios-normativos-en-la-educacion-secundaria-en-los-siglos-xx-y-xxi%282%29.pdf",
    statusExpect: ["En 1920, durante el gobierno de Leguía", "Ley Orgánica de Instrucción"],
    note: "The National Education Council history records the succession of organic education frameworks. The 1905 elementary instruction reform intervened before the 1920 general law.",
  },
  {
    name: "Elementary Instruction Reform",
    nameLocal: "Ley N.º 162",
    instrument: { type: "law", reference: "Ley N.º 162" },
    yearStart: 1905,
    types: ["governance", "access"],
    pops: ["primary"],
    summary: "Made elementary instruction compulsory and free in official schools for designated ages and transferred primary education administration to the executive.",
    yearUrl: "https://www.leyes.congreso.gob.pe/DetLeyNume_1p.aspx?xNorma=6&xNumero=162&xTipoNorma=0",
    yearExpect: ["162", "05/12/1905"],
    note: "The Congress archive confirms the 1905 law and its promulgation. Later organic education laws covered elementary schooling, but the first verified replacement of this particular law is still uncertain.",
  },
  {
    name: "Organic Teaching Law",
    nameLocal: "Ley Orgánica de Enseñanza",
    instrument: { type: "law", reference: "Ley Orgánica de Enseñanza, promulgada en ejecución de la Ley N.º 4004" },
    yearStart: 1920,
    yearEnd: 1941,
    active: false,
    types: ["governance"],
    pops: ["all"],
    summary: "Reorganized teaching and distinguished general and vocational pathways in secondary education.",
    urls: ["https://books.google.com/books/about/Ley_org%C3%A1nica_de_ense%C3%B1anza_promulgada_p.html?id=obYtswEACAAJ"],
    yearUrl: "https://cdn.www.gob.pe/uploads/document/file/5888279/5217289-peru-reformas-y-cambios-normativos-en-la-educacion-secundaria-en-los-siglos-xx-y-xxi%282%29.pdf",
    yearExpect: ["En 1920, durante el gobierno de Leguía", "Ley Orgánica de Instrucción"],
    statusUrl: "https://cdn.www.gob.pe/uploads/document/file/5888279/5217289-peru-reformas-y-cambios-normativos-en-la-educacion-secundaria-en-los-siglos-xx-y-xxi%282%29.pdf",
    statusExpect: ["Ley No 9359", "Ley Orgánica de Educación Pública", "1941"],
    note: "The official edition identifies this as the executive’s organic law under the authority of Law 4004. Congress dates the enabling Law 4004 to 1919. The National Education Council dates the new framework to 1920 and its successor to 1941.",
  },
  {
    name: "Creation of the Ministry of Public Education",
    nameLocal: "Ley N.º 8124",
    instrument: { type: "law", reference: "Ley N.º 8124" },
    yearStart: 1935,
    types: ["governance"],
    pops: ["all"],
    summary: "Separated education from justice and religious affairs and created a dedicated public education ministry.",
    yearUrl: "https://cdn.www.gob.pe/uploads/document/file/5888279/5217289-peru-reformas-y-cambios-normativos-en-la-educacion-secundaria-en-los-siglos-xx-y-xxi%282%29.pdf",
    yearExpect: ["Ley No 8124, de 1935", "Ministerio de Educación Pública"],
    note: "The present ministry operates under later organization laws. A source that identifies when the 1935 creating law itself ceased to apply is needed. Round 6 second read: the Congress archive record carries no status note and no source names a successor with its year; it stays held.",
  },
  {
    name: "Organic Public Education Law",
    nameLocal: "Ley N.º 9359",
    instrument: { type: "law", reference: "Ley N.º 9359" },
    yearStart: 1941,
    yearEnd: 1972,
    active: false,
    types: ["governance"],
    pops: ["all"],
    summary: "Organized public education under the education ministry and provided for both state and private instruction.",
    urls: ["https://www.leyes.congreso.gob.pe/Documentos/Leyes/19326.pdf"],
    yearUrl: "https://www.leyes.congreso.gob.pe/DetLeyNume_1p.aspx?xNorma=6&xNumero=9359&xTipoNorma=0",
    yearExpect: ["9359", "01/04/1941"],
    statusUrl: "https://cdn.www.gob.pe/uploads/document/file/5888279/5217289-peru-reformas-y-cambios-normativos-en-la-educacion-secundaria-en-los-siglos-xx-y-xxi%282%29.pdf",
    statusExpect: ["19326, de 1972", "educación básica regular", "educación básica laboral"],
    note: "Article 383 of the 1972 General Education Law expressly repealed Law 9359. The Congress PDF is image-only on the relevant page, and the National Education Council history identifies the two successive laws and describes the replacement structure.",
  },
  {
    name: "University Law of 1960",
    nameLocal: "Ley N.º 13417",
    instrument: { type: "law", reference: "Ley N.º 13417" },
    yearStart: 1960,
    yearEnd: 1969,
    active: false,
    types: ["governance", "higher-ed-access"],
    pops: ["tertiary"],
    summary: "Regulated the creation and operation of public and private universities and required provisional institutions to seek definitive authorization.",
    yearUrl: "https://www.leyes.congreso.gob.pe/DetLeyNume_1p.aspx?xNorma=6&xNumero=13417&xTipoNorma=0",
    yearExpect: ["13417", "08/04/1960"],
    statusUrl: "https://enlinea.unapiquitos.edu.pe/enlinea/unap/licenciamiento-unap/descargas/El-Modelo-de-Licenciamiento-y-su-Implementacion-en-el-Sistema-Universitario-Peruano.pdf",
    statusExpect: ["El Decreto Ley Nº 17437, Ley Orgánica de la Universidad Peruana, que deroga La ley Nº 13417"],
    note: "The official SUNEDU history identifies the 1969 decree-law as the express repeal and explains the 1960 law’s authorization process.",
  },
  {
    name: "National Industrial Apprenticeship and Labor Service",
    nameLocal: "Servicio Nacional de Aprendizaje y Trabajo Industrial",
    acronym: "SENATI",
    instrument: { type: "law", reference: "Ley N.º 13771" },
    yearStart: 1961,
    yearEnd: 1994,
    active: false,
    types: ["tvet", "adult-ed"],
    pops: ["all"],
    summary: "Created the National Industrial Apprenticeship and Labor Service (SENATI) as an autonomous public-law body with its own assets.",
    urls: ["https://cdn.www.gob.pe/uploads/document/file/6875958/5945201-resolucion-n-2815-2024-tce-s6.pdf"],
    yearUrl: "https://www.leyes.congreso.gob.pe/DetLeyNume_1p.aspx?xNorma=6&xNumero=13771&xTipoNorma=0",
    yearExpect: ["13771", "19/12/1961", "Creándose el Servicio Nacional de Aprendizaje y Trabajo Industrial (SENATI)"],
    statusUrl: "https://leyes.congreso.gob.pe/Documentos/Leyes/26272.pdf",
    statusExpect: ["La presente Ley entrará en vigencia a partir del 01 de enero de 1994", "Deróganse todas las normas que se opongan a la presente Ley"],
    note: "Round 6 second read: the row records the 1961 founding law, which used the name Servicio Nacional de Aprendizaje y Trabajo Industrial. Ley 26272, the new SENATI law in force from 1 January 1994, set the body's full regime and repealed contrary norms; Congress's archive marks Ley 13771 as declared no longer in force by Ley 29477. SENATI continues under Ley 26272 (cited by the procurement tribunal in 2024). Replaces peru-servicio-nacional-de-adiestramiento-en-trabajo-1961.",
  },
  {
    name: "Free Education Law",
    nameLocal: "Ley N.º 14693",
    instrument: { type: "law", reference: "Ley N.º 14693" },
    yearStart: 1963,
    types: ["access", "governance"],
    pops: ["all"],
    yearUrl: "https://cdn.www.gob.pe/uploads/document/file/5888279/5217289-peru-reformas-y-cambios-normativos-en-la-educacion-secundaria-en-los-siglos-xx-y-xxi%282%29.pdf",
    yearExpect: ["Ley No 14693 o Ley de la Gratuidad", "Enseñanza, de 1963"],
    note: "The National Education Council documents the original fee guarantee and later interruption. The effective replacement or continuing force of the specific 1963 instrument is still unverified. Round 6 second read: Congress marks it declared no longer in force by Ley 29477 (2009), a declaratory law that does not date the loss of force, and no source names its successor (likely the 1972 General Education Law); it stays held.",
  },
  {
    name: "Organic Law of Peruvian Universities",
    nameLocal: "Decreto Ley N.º 17437",
    instrument: { type: "law", reference: "Decreto Ley N.º 17437" },
    yearStart: 1969,
    types: ["governance", "higher-ed-access"],
    pops: ["tertiary"],
    yearUrl: "https://enlinea.unapiquitos.edu.pe/enlinea/unap/licenciamiento-unap/descargas/El-Modelo-de-Licenciamiento-y-su-Implementacion-en-el-Sistema-Universitario-Peruano.pdf",
    yearExpect: ["El Decreto Ley Nº 17437, Ley Orgánica de la Universidad Peruana", "Ley Universitaria vigente los años 1960 y 1969"],
    note: "SUNEDU identifies this law as the 1969 successor to Law 13417. The precise effective date and disposition of the next governing law were not verified.",
  },
  {
    name: "Public secondary school fee decree",
    nameLocal: "Decreto Supremo N.º 006-69-EP",
    instrument: { type: "decree", reference: "Decreto Supremo N.º 006-69-EP" },
    yearStart: 1969,
    yearEnd: 1969,
    active: false,
    types: ["access", "financing"],
    pops: ["secondary", "teachers"],
    summary: "Imposed monthly fees on public secondary and teacher-training students who failed at least one subject, including students who had failed before the decree.",
    yearUrl: "https://cdn.www.gob.pe/uploads/document/file/5888279/5217289-peru-reformas-y-cambios-normativos-en-la-educacion-secundaria-en-los-siglos-xx-y-xxi%282%29.pdf",
    yearExpect: ["En 1969, una de las medidas del gobierno fue promulgar el Decreto Supremo No 006-69-EP"],
    statusUrl: "https://cdn.www.gob.pe/uploads/document/file/5888279/5217289-peru-reformas-y-cambios-normativos-en-la-educacion-secundaria-en-los-siglos-xx-y-xxi%282%29.pdf",
    statusExpect: ["el decreto fue", "derogado y restituido el derecho a la enseñanza gratuita"],
    note: "The National Education Council records the 1969 decree, its retroactive application, and its repeal following protests in Ayacucho.",
  },
];

await author({ country: 'peru', label, dup: DUP, drop: DROP, kept: K, gaps: G });
