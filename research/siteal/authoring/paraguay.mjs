// Authoring table for Paraguay: node research/siteal/authoring/paraguay.mjs
// Writes research/siteal/{triage,entries,gaps,held}/paraguay.json through scripts/siteal/author.mjs,
// which refuses URLs that are not in research/siteal/sources/paraguay.json with status 200 and
// holds any row without a yearUrl or statusUrl.
import { author } from '../../../scripts/siteal/author.mjs';

// Presidential reports to Congress (Informe Presidencial), education chapter "Paraguay Estudia".
// IP26: third report, July 2026 (education chapter PDF). IP25: second report, July 2025 (full PDF, 32 MB).
// The Education Ministry site (mec.gov.py) timed out on every request, so these reports and the
// state news agency (IP) stand in for the ministry's own annual report.
const IP26 = 'https://d.mitic.gov.py/2026/Paraguay%20Estudia.pdf';
const IP25 = 'https://d.mitic.gov.py/Informe%20Presidencial%202025.pdf';

// Congressional library (BACN) law pages: promulgation date, full text, and amendment or repeal notes.
const BACN = (path) => `https://www.bacn.gov.py/leyes-paraguayas/${path}`;
const L1264 = BACN('3766/ley-n-1264-general-de-educacion');
const L1725 = BACN('769/ley-n-1725-establece-el-estatutodeleducador');
const L2507 = BACN('1881/ley-n-2507-establece-el-boleto-estudiantil');
const L3231 = BACN('3278/ley-n-3231-crea-la-direccion-general-de-educacion-escolar-indigena');
const L4088 = BACN('589/ley-n-4088-establece-la-gratuidad-de-la-educacion-inicial-y-de-la-educacion-media');
const L4633 = BACN('3112/ley-n-4633-contra-el-acoso-escolar-en-instituciones-educativas-publicas-privadas-o-privadas-subvencionadas');
const L4758 = BACN('3151/ley-n-4758-crea-el-fondo-nacional-de-inversion-publica-y-desarrollo-fonacide-y-el-fondo-para-la-excelencia-de-la-educacion-y-la-investigacion');
const L4842 = BACN('955/ley-n-4842-regula-las-becas-otorgadas-yo-administradas-por-el-estado-modifica-la-estructura-y-funciones-del-nuevo-consejo-nacional-de-becas-y-deroga-la-ley-n-139799-que-crea-el-consejo-nacional-de-becas');
const L4995 = BACN('4401/ley-n-4995-de-educacion-superior');
const L5136 = BACN('2698/ley-n-5136-educacion-inclusiva');
const L5210 = BACN('4636/ley-n-5210-de-alimentacion-escolar-y-control-sanitario-br');
const L5749 = BACN('5260/ley-n-5749-establece-la-carta-organica-del-ministerio-de-educacion-y-ciencias');
const L1652 = BACN('1733/ley-n-1652-crea-el-sistema-nacional-de-formacion-y-capacitacion-laboral');
const L6999 = BACN('10976/ley-n-6999-incorpora-la-educaci-n-cooperativa-a-la-malla-curricular-de-la-educaci-n-p-blica-y-privada-desde-el-primer-grado-de-la-educaci-n-escolar-b-sica-hasta-el-tercer-curso-de-la-educaci-n-media');
const L7264 = BACN('12338/ley-n-7264-que-crea-el-fondo-nacional-de-alimentacion-escolar-para-la-universalizacion-equitativa-de-la-alimentacion-escolar-hambre-cero-en-nuestras-escuelas-y-sistema-educativo-modifica-y-amplia-la-ley-n-52102014-de-alimentacion-escolar-y-control-sanitario-y-sus-posteriores-modificaciones-y-modifica-la-ley-n-66282020-que-establece-la-gratuidad-de-los-cursos-de-admision-y-de-grado-en-todas-las-universidades-publicas-del-pais-en-el-instituto-superior-de-bellas-artes-instituto-nacional-de-educacion-superior-en-institutos-de-formacion-docente-dependientes-del-ministerio-de-educacion-y-ciencias-y-en-el-instituto-nacional-de-salud-y-modifica-los-articulos-3-5-y-6-de-la-ley-n-47582012-que-crea-el-fondo-nacional-de-inversion-publica-y-desarrollo-fonacide-y-el-fondo-para-la-excelencia-de-la-educacion-y-la-investigacion-y-sus-modificatorias');
const L6628 = BACN('9418/ley-n-6628-establece-la-gratuidad-de-los-cursos-de-admision-y-de-grado-en-todas-las-universidades-publicas-del-pais-en-el-instituto-superior-de-bellas-artes-instituto-nacional-de-educacion-superior-en-institutos-de-formacion-docente-dependientes-del-ministerio-de-educacion-y-ciencias-y-en-el-instituto-nacional-de-salud-y-modifica-los-articulos-3-5-y-6-de-la-ley-n-47582012-que-crea-el-fondo-nacional-de-inversion-publica-y-desarrollo-fonacide-y-el-fondo-para-la-excelencia-de-la-educacion-y-la-investigacion-y-sus-modificatorias');
const L2408 = BACN('2263/ley-n-2408-aprueba-el-convenio-de-prestamo-n-7190-pa-proyecto-de-reforma-educativa-con-enfasis-en-la-educacion-media-education-reform-program-por-un-monto-equivalente-a-u-s-24-000-000-dolares-de-los-estados-unidos-de-america-veinticuatro-millones-suscrito-entre-la-republica-del-paraguay-y-el-banco-internacional-de-reconstruccion-y-fomento-birf-fechado-el-10-de-setiembre-de-2003-cuya-ejecucion-estara-a-cargo-del-ministerio-de-educacion-y-cultura-mec-y-que-amplia-el-presupuesto-general-de-la-nacion-para-el-ejercicio-fiscal-2004-aprobado-por-la-ley-n-2344-de-fecha-31-de-diciembre-de-2003-ministerio-de-educacion-y-cultura-br');
const L804 = BACN('11328/ley-n-804-aprueba-el-convenio-de-prestamo-no-3941-suscrito-entre-el-gobierno-de-la-republica-del-paraguay-y-el-banco-internacional-de-reconstruccion-y-fomento-birf-por-un-monto-de-us-24500000-veinte-y-cuatro-millones-quinientos-mil-dolares-estadounidenses-destinado-al-financiamiento-del-');

const WB = (id) => `https://search.worldbank.org/api/v2/projects?id=${id}&format=json&fl=id,project_name,boardapprovaldate,closingdate,status`;
const SITEAL_FILE = (name) => `https://siteal.iiep.unesco.org/sites/default/files/sit_accion_files/${name}`;

// Education excellence fund (FEEI) project pages: approval date, term, amending resolutions and
// quarterly progress, including closure notes.
const FEEI = (path) => `https://feei.gov.py/programas-y-proyectos/${path}/`;
const FEEI_ECE = FEEI('expansion-de-la-atencion-educativa-oportuna-para-el-desarrollo-integral-de-ninos-desde-la-gestacion-hasta-los-5-anos-a-nivel-nacional-alcance-ampliado');
const FEEI_TIC = FEEI('mejoramiento-de-las-condiciones-de-aprendizaje-y-la-gestion-educativa-mediante-la-incorporacion-de-tic-en-instituciones-educativas-y-unidades-de-gestion-en-paraguay');
const FEEI_PROCAD = FEEI('formacion-docente-2023-2026');
const FEEI_PROCEMA = FEEI('capacitacion-de-los-educadores-para-el-mejoramiento-de-los-aprendizajes-de-ninos-ninas-jovenes-y-adultos-a-nivel-nacional');

// 2025 and 2026 instruments that apply a law, used as current evidence for the law's status.
// R565: Education Ministry projects unit resolution of 2 December 2025, issued under Ley 5749/2017
// and Ley 1264/1998, that amends a contract of the early childhood expansion program.
const R565 = 'https://www.contrataciones.gov.py/api/ampliaciones/1f0cf883-0597-6c3c-a3ea-33d011bd1439/files/3afde42c-b00d-4ede-8308-6a904fa58c48/download';
// CONES47: higher education council resolution of 22 May 2025 issued under Ley 4995/2013 and Ley 7301.
const CONES47 = 'https://contrataciones.gov.py/api/convocatorias/1f039dde-fa27-6756-b112-e7bceecccaf4/files/9a0a9831-aa80-413f-b7f6-66c5e40a5642/download';
// RES376: Education Ministry Resolución 376/2025 on reasonable adjustments (UNICEF Paraguay copy).
const RES376 = 'https://www.unicef.org/paraguay/media/11426/file/Fasciculo%203%20Ajustes%20razonables%20Resol%20376.pdf.pdf';
// PGN27: 2027 budget bill (September 2026); article 65 assigns state scholarships under Ley 4842/2013.
const PGN27 = 'https://www.mef.gov.py/sites/default/files/2026-09/Proyecto_PGN_2027.pdf';

function label(url) {
  const h = new URL(url).hostname;
  if (h === 'books.google.com') return 'Google Books (1942 edition)';
  if (h === 'periodicos.uem.br') return 'Diálogos (Universidade Estadual de Maringá)';
  if (h === 'enef.edu.py') return 'Escuela Nacional de Educación Física';
  if (h === 'silpy.congreso.gov.py') return 'Congreso Nacional (legislative information system)';
  if (h === 'cultura.gov.py') return 'Secretaría Nacional de Cultura';
  if (h === 'realidad-de-la-ayuda.s3.amazonaws.com') return 'Evaluación final del Programa PRODEPA';
  if (h === 'bibliotecanacional.gov.py') return 'Biblioteca Nacional del Paraguay';
  if (h === 'www.snpp.edu.py') return 'Servicio Nacional de Promoción Profesional';
  if (h === 'upe.edu.py') return 'Universidad Privada del Este (copy of law)';
  if (h === 'digestolegislativo.gov.py') return 'Digesto Legislativo';
  if (h === 'www.pj.gov.py') return 'Corte Suprema de Justicia';
  if (h === 'portalguarani.com' || h === 'www.portalguarani.com') return 'Portal Guaraní (historical texts)';
  if (h === 'scielo.iics.una.py') return 'Academo (SciELO)';
  if (h === 'www.serpajpy.org.py') return 'Servicio Paz y Justicia Paraguay (SERPAJ-PY)';
  if (h === 'www.redalyc.org') return 'Fundamentos en Humanidades (Redalyc)';
  if (h === 'inaes.edu.py') return 'Instituto Nacional de Educación Superior Dr. Raúl Peña';
  if (h === 'periodicos.ufal.br') return 'Debates em Educação (Universidade Federal de Alagoas)';
  if (h === 'idbdocs.iadb.org') return 'Inter-American Development Bank';
  if (h === 'educacion.archivonacional.gov.py') return 'Archivo Nacional de Asunción';
  if (h === 'diputados.gov.py') return 'Cámara de Diputados del Paraguay';
  if (h === 'reference-global.com') return 'Middle Atlantic Review of Latin American Studies';
  if (h === 'revistas.uptc.edu.co') return 'Revista Historia de la Educación Latinoamericana';
  if (h === 'unves.edu.py') return 'Revista Científica de la Universidad Nacional de Villarrica del Espíritu Santo';
  if (h === 'investigacioninaes.edu.py' || h === 'www.investigacioninaes.edu.py') return 'Instituto Nacional de Educación Superior Dr. Raúl Peña';
  if (h === 'treaties.un.org') return 'United Nations Treaty Series';
  if (h === 'files.eric.ed.gov') return 'USAID evaluation (ERIC archive)';
  if (h === 'www.desarrollo.org.py') return 'Instituto Desarrollo';
  if (h === 'feei.gov.py') return 'Fondo para la Excelencia de la Educación y la Investigación';
  if (h.endsWith('una.py')) return 'Universidad Nacional de Asunción';
  if (h.endsWith('aneaes.gov.py')) return 'ANEAES';
  if (h.endsWith('mre.gov.py')) return 'Ministerio de Relaciones Exteriores';
  if (h === 'ojs.mec.gov.py') return 'Revista Paraguaya de Educación (MEC)';
  if (h === 'informacionpublica.paraguay.gov.py') return 'Ministerio de Educación y Ciencias';
  if (h.endsWith('incoop.gov.py')) return 'Instituto Nacional de Cooperativismo';
  if (h.endsWith('defensoriadelpueblo.gov.py')) return 'Defensoría del Pueblo';
  if (h === 'web.archive.org' && url.includes('iadb.org/')) return 'Inter-American Development Bank (archived)';
  if (h === 'digitallibrary.un.org') return 'Paraguay report to the United Nations';
  if (h.endsWith('contrataciones.gov.py')) return 'Dirección Nacional de Contrataciones Públicas';
  if (h === 'www.mef.gov.py') return 'Ministerio de Economía y Finanzas';
  if (h === 'www.abc.com.py') return 'ABC Color';
  if (h === 'www.unevaluation.org') return 'United Nations Evaluation Group';
  if (h === 'leap.unep.org') return 'FAOLEX (UNEP LEAP)';
  if (h === 'www.bacn.gov.py') return 'Biblioteca y Archivo Central del Congreso Nacional';
  if (h === 'bicameral.congreso.gov.py') return 'Congreso Nacional';
  if (h === 'd.mitic.gov.py') return 'Presidencia de la República (Informe Presidencial)';
  if (h === 'www.ip.gov.py') return 'Agencia de Información Paraguaya';
  if (h === 'www.unicef.org') return 'UNICEF Paraguay';
  if (h.endsWith('worldbank.org')) return 'World Bank';
  if (h === 'aulapyahu.una.py') return 'Universidad Nacional de Asunción (Aula Pyahu)';
  if (h === 'paraguay.justia.com') return 'Justia (copy of Paraguayan law)';
  if (h === 'oei.int') return 'Revista Paraguaya de Educación (MEC and OEI)';
  if (h === 'www.aneaes.gov.py') return 'Agencia Nacional de Evaluación y Acreditación de la Educación Superior';
  if (h === 'siteal.iiep.unesco.org') return 'SITEAL (IIEP-UNESCO)';
  throw new Error(`no label for ${url}`);
}

// ---------- triage ----------
// duplicateOf: an existing catalog id, or the nid of another kept SITEAL record.
const DUP = {
  2741: [3511, 'Decree that amends one article of the regulation of the education excellence fund; the fund is listed once under Ley 4758/2012 (nid 3511).'],
  2743: [2744, 'Decree 5055/2016 approves the IDB loan that finances the same project as nid 2744 (extended school day and rural student transport, loan 3660/OC-PR); kept once as nid 2744.'],
  3520: ['paraguay-escuela-viva', 'Reading strategy of Escuela Viva II; the existing documented Escuela Viva entry covers both phases.'],
  4960: ['paraguay-tekopora', 'Same program as the documented Tekoporã entry (SITEAL record is Decreto 1928/2009, which declared it a government priority).'],
};
const DROP = {
  4276: ['not-policy-instrument', 'The consultation draft was completed in 2022. Resolución MEC 1208/2023 approved the distinct Plan Nacional de Desarrollo Educativo 2040.'],
  404: ['incidental', 'Child protection law against corporal punishment by parents and caregivers; schools are one setting.'],
  405: ['incidental', 'Law on harmful internet content for children; obligations fall on internet providers.'],
  408: ['incidental', 'Ratification of an optional protocol to the Convention on the Rights of the Child (sale of children).'],
  412: ['not-policy-instrument', 'Ministerial resolution approving a case-handling protocol under Ley 4633/2012; a guideline, listed under that law.'],
  413: ['incidental', 'Law on violence against women; education is one area of prevention.'],
  415: ['not-policy-instrument', 'Resolution approving the list of schools in a donor-funded thematic classrooms project; an administrative list.'],
  416: ['incidental', 'Children and Adolescents Code; education is one of many rights it regulates.'],
  437: ['incidental', 'Institutional strategic plan of the youth secretariat; education is one line of action.'],
  444: ['incidental', 'National plan for equal opportunities between women and men 2008-2017.'],
  446: ['incidental', 'National science, technology and innovation policy; does not govern higher education.'],
  447: ['incidental', 'National childhood and adolescence policy 2014-2024; education is one area.'],
  448: ['incidental', 'Social development policy 2010-2020.'],
  449: ['incidental', 'Public sector ICT framework law that creates the ICT secretariat.'],
  456: ['incidental', 'Child health and quality of life plan 2010-2015.'],
  457: ['incidental', 'Institutional strategic plan of the children and adolescents secretariat 2014-2018.'],
  993: ['incidental', 'General national constitution of 1992.'],
  1141: ['not-policy-instrument', 'Design and management evaluation report of child protection programs.'],
  1149: ['not-policy-instrument', 'Rapid design and management evaluation report of a nutrition institute program.'],
  1152: ['not-policy-instrument', 'Report systematizing the main round of the UNESCO literacy assessment study (LAMP) in Paraguay.'],
  2496: ['incidental', 'Child protection plan against abuse and violence 2015-2020.'],
  2499: ['incidental', 'Ratification of an optional protocol to the Convention on the Rights of the Child (communications procedure).'],
  2500: ['incidental', 'Law that raises the children and adolescents secretariat to a ministry.'],
  2740: ['not-policy-instrument', 'Decree creating an internal unit of the Education Ministry to execute projects; administrative structure, not a policy.'],
  2742: ['not-policy-instrument', 'Decree creating an internal directorate of the Education Ministry to execute projects; administrative structure, not a policy.'],
  2754: ['budget-or-fiscal', 'General budget law for fiscal year 2018.'],
  2758: ['incidental', 'National youth plan; education is one area.'],
  2760: ['incidental', 'General science and technology law; does not govern higher education.'],
  3013: ['incidental', 'Second national plan against violence toward women 2015-2020.'],
  3015: ['incidental', 'National childhood and adolescence plan 2020-2024; education is one area.'],
  3509: ['incidental', 'Decree creating the inter-agency commission for the 2030 sustainable development goals.'],
  3515: ['incidental', 'General national development plan Paraguay 2030.'],
  3516: ['incidental', 'National action plan for the rights of persons with disabilities 2015-2030; education is one area.'],
  3517: ['incidental', 'Youth public policy Paraguay Joven; education is one priority.'],
  3630: ['not-policy-instrument', 'Resolution approving the updated regulation of early childhood education; operating rules for an existing level.'],
  4358: ['incidental', 'National equality plan 2018-2024.'],
  4414: ['not-policy-instrument', 'Resolution approving a teaching material on economics and finance; a curriculum resource.'],
  4568: ['incidental', 'Law promoting reading and the book industry; a culture law.'],
  4785: ['incidental', 'Languages law that regulates the official languages; bilingual education is one provision (the documented Guarani-Spanish bilingual education entry covers the school policy).'],
  4931: ['incidental', 'National adolescent health plan 2023-2030.'],
  4936: ['not-policy-instrument', 'Resolution creating a dialogue forum between student organizations and the ministry; no funding, staffing, service or access rule.'],
  4940: ['incidental', 'Drug abuse prevention plan; education is one axis.'],
  5240: ['incidental', 'National ICT plan 2022-2030 for connectivity and digital government.'],
  5241: ['incidental', 'General national development plan Paraguay 2050.'],
  5242: ['budget-or-fiscal', 'General budget law for fiscal year 2025.'],
};

// ---------- kept SITEAL records ----------
// yearUrl: creation instrument or official history showing yearStart. statusUrl: repeal or
// replacement for ended rows, or a fixed term stated in the instrument that has passed; for
// active rows the current law text on BACN or a 2025 or 2026 official report. A row without
// either is held.
const K = [
  { nid: 400, name: 'National Plan for Integral Early Childhood Development 2011-2020', nameLocal: 'Plan Nacional de Desarrollo Integral de la Primera Infancia 2011-2020', acronym: 'PNDIPI', instrument: { type: 'plan', reference: 'Decreto 7126/2011' }, yearStart: 2011, yearEnd: 2020, active: false, types: ['early-childhood', 'governance'], pops: ['early-childhood'], summary: 'Sets 2011-2020 national goals and strategic lines for the health, education and protection of young children and lets the children\'s council create a national early childhood commission.', yearUrl: 'https://www.unicef.org/paraguay/media/1751/file/plan-nacional-primera-infancia.pdf', yearExpect: ['Plan Nacional de Desarrollo Integral de la Primera Infancia 2011 - 2020'], statusUrl: 'https://www.unevaluation.org/member_publications/evaluacion-conjunta-final-estrategica-del-plan-nacional-de-desarrollo-integral', statusExpect: ['Evaluación Conjunta Final Estratégica del Plan Nacional de Desarrollo Integral de la Primera Infancia 2011-2020'], note: 'Approved by Decreto 7126/2011 (SITEAL holds only a scanned copy of the decree); the plan text is the copy UNICEF Paraguay hosts. Status: the 2020 joint final evaluation (UNICEF, listed by UNEG) closes the 2011-2020 term and recommends a new plan.' },
  { nid: 407, name: 'School Bullying Law', nameLocal: 'Ley contra el acoso escolar en instituciones educativas públicas, privadas o privadas subvencionadas', instrument: { type: 'law', reference: 'Ley 4633/2012' }, yearStart: 2012, active: true, types: ['governance'], pops: ['early-childhood', 'primary', 'secondary'], summary: 'Defines school bullying and requires public, private and subsidized schools to prevent and address it under coexistence rules approved by the Education Ministry, which regulates the law.', yearUrl: L4633, yearExpect: ['Fecha de Promulgación: 06-07-2012', 'Ley Nº 4633 / CONTRA EL ACOSO ESCOLAR'], statusUrl: "https://defensoriadelpueblo.gov.py/informes/Informe-primer-semestre-2026/INFORME%20PRIMER%20SEMESTRE%202026%20-%20%20DP.pdf", statusExpect: ["mecanismos establecidos en la Ley N.º 4633/12"], note: "The Defensoría del Pueblo applied Ley 4633 to a bullying complaint in its first-half 2026 report. Congress considered a bill to repeal the law in 2026." },
  { nid: 414, name: 'State Scholarships Law (National Scholarship Council)', nameLocal: 'Ley que regula las becas otorgadas y/o administradas por el Estado', instrument: { type: 'law', reference: 'Ley 4842/2013; Decreto 1362/2014 (Registro Único de Becas)' }, yearStart: 2013, active: true, types: ['higher-ed-access', 'governance'], pops: ['secondary', 'tertiary', 'low-income'], summary: 'Regulates the scholarships that public bodies grant or manage and reorganizes the National Scholarship Council under the Education Ministry to set scholarship policy and oversee them.', urls: [L4842], yearUrl: L4842, yearExpect: ['Fecha de Promulgación: 25-01-2013', 'Ley Nº 4842 / REGULA LAS BECAS OTORGADAS'], statusUrl: PGN27, statusExpect: ['EJERCICIO FISCAL 2027', 'Administración y otorgamiento de becas', 'Ley N° 4842/2013'], note: 'SITEAL titles the record "Sistema Nacional de becas" and dates it 2014 from Decreto 1362/2014, which created the single scholarship registry under this law. The law (promulgated 25 January 2013) is the creating instrument. It replaced Ley 1397/1999 (see gaps). Status: article 65 of the 2027 budget bill (September 2026) assigns state scholarships to the council under this law.' },
  { nid: 420, name: 'General Education Law', nameLocal: 'Ley General de Educación', instrument: { type: 'law', reference: 'Ley 1264/1998' }, yearStart: 1998, active: true, types: ['governance'], pops: ['all'], summary: 'Sets the principles, structure and levels of the national education system, from early childhood to higher education, and the rights and duties of students, teachers and the state.', urls: [L1264], yearUrl: L1264, yearExpect: ['Fecha de Promulgación: 26-05-1998', 'Ley N° 1264 / GENERAL DE EDUCACIÓN'], statusUrl: R565, statusExpect: ['RESOLUCIÓN UEPP N° 565/2025', '2 de diciembre de 2025', 'Ley N° 1264/98'], note: 'Status: a December 2025 resolution of the Education Ministry projects unit cites the law as the basis of the ministry\'s authority. The BACN page lists only article-level repeals (for example article 106 by Ley 2199/2003, and articles 8, 48, 49, 53 and 54 by Ley 4995/2013).' },
  { nid: 421, name: 'Indigenous School Education Law', nameLocal: 'Ley que crea la Dirección General de Educación Escolar Indígena', instrument: { type: 'law', reference: 'Ley 3231/2007' }, yearStart: 2007, active: true, types: ['indigenous-ed', 'governance'], pops: ['indigenous'], summary: 'Recognizes Indigenous education and creates a directorate in the Education Ministry, with a national council, to run early childhood, basic and secondary schooling that follows Indigenous peoples\' own customs.', yearUrl: L3231, yearExpect: ['Fecha de Promulgación: 29-06-2007', 'Ley Nº 3231 / CREA LA DIRECCIÓN GENERAL DE EDUCACIÓN ESCOLAR INDÍGENA'], statusUrl: "https://www.mre.gov.py/simoreplus/Adjuntos/Informes/Versi%C3%B3n%20preliminar%20-%20VII%20al%20X%20Informe%20Peri%C3%B3dico%20Combinado%20PARAGUAY%20-%20CERD.pdf", statusExpect: ["Ley N° 3231/07", "currículos propios de cada pueblo"], note: "Paraguay’s recent CERD report describes the law as the basis for Indigenous curricula and teacher training." },
  { nid: 426, name: 'Free Early Childhood and Upper Secondary Education Law', nameLocal: 'Ley que establece la gratuidad de la educación inicial y de la educación media', instrument: { type: 'law', reference: 'Ley 4088/2010' }, yearStart: 2010, active: true, types: ['access'], pops: ['early-childhood', 'secondary'], summary: 'Makes early childhood and upper secondary education free and compulsory in state-run public schools.', yearUrl: L4088, yearExpect: ['Fecha de Promulgación: 13-09-2010', 'Ley Nº 4088 / ESTABLECE LA GRATUIDAD DE LA EDUCACIÓN INICIAL Y DE LA EDUCACIÓN MEDIA'], statusUrl: "https://digitallibrary.un.org/nanna/record/4093738/files/E_C.12_PRY_5-ES.pdf?registerDownload=1&version=1&withMetadata=0&withWatermark=0", statusExpect: ["por Ley 4088/2010 se declara gratuita y obligatoria la educación inicial y media"], note: "Paraguay’s report to the UN committee on economic, social and cultural rights describes the law as current and specifies its public-school scope." },
  { nid: 430, name: 'PRODEPA Ko\'ẽ Pyahu Bilingual Basic and Secondary Education Program for Youth and Adults', nameLocal: 'Programa de Educación Básica Bilingüe y Media PRODEPA Ko\'ẽ Pyahu', acronym: 'PRODEPA', instrument: { type: 'program' }, yearStart: 2000, yearEnd: 2012, active: false, types: ['adult-ed'], pops: ['all'], summary: 'Offered literacy, bilingual basic education, upper secondary education and vocational training to young people and adults, with Spanish and OEI cooperation.', yearUrl: SITEAL_FILE('2013_rpb_prodepa_evaluacion_final_15_de_marzo_2013conanexo.pdf'), yearExpect: ['El programa PRODEPA se inició en Paraguay en el 2000', 'Evaluación Final del Programa PRODEPA'], statusUrl: SITEAL_FILE('2013_rpb_prodepa_evaluacion_final_15_de_marzo_2013conanexo.pdf'), statusExpect: ['Evaluación Final del Programa PRODEPA', 'implementado entre los años 2001 y 2012'], note: 'The SITEAL record is the program\'s final evaluation (March 2013). Its text says the program started in Paraguay in 2000; the report title says 2001-2012 and section 3 says 2002-2012. yearStart follows the explicit start statement. Status: the final evaluation reports the program as implemented through 2012, so the 2012 end rests on that closure report, not on the planned term. The 2015 ICT program document says the program was formally handed to the Education Ministry in November 2013. No official (non-SITEAL) copy was found.' },
  { nid: 431, name: 'Ñamyendy Tata Youth and Adult Education Policy 2011-2024', nameLocal: 'Ñamyendy tata. Política Pública de Educación de Personas Jóvenes y Adultas 2011-2024', instrument: { type: 'plan' }, yearStart: 2011, yearEnd: 2024, active: false, types: ['adult-ed'], pops: ['all'], summary: 'Sets 2011-2024 objectives, strategic axes, indicators and targets for literacy and continuing education of young people and adults.', yearUrl: SITEAL_FILE('800.pdf'), yearExpect: ['Ministerio de Educación y Cultura (2011) Ñamyendy tata'], statusUrl: SITEAL_FILE('800.pdf'), statusExpect: ['Política Pública de Educación de Personas Jóvenes y Adultas 2011-2024'], note: 'Ended by the fixed 2011-2024 term in the policy document. Only the SITEAL copy of the Education Ministry document was reachable.' },
  { nid: 442, name: 'National Education Plan 2024', nameLocal: 'Plan Nacional de Educación 2024 "Hacia el centenario de la Escuela Nueva de Ramón Indalecio Cardozo"', instrument: { type: 'plan' }, yearStart: 2009, yearEnd: 2024, active: false, types: ['governance'], pops: ['all'], summary: "Set three education priorities through 2024: equitable access and completion, quality at every level, and participatory and efficient education policy management.", statusUrl: "https://siteal.iiep.unesco.org/sites/default/files/sit_accion_files/plan_nacional_de_educacion_2024.pdf", statusExpect: ["Plan Nacional de Educación 2024"], note: "The original ministry plan cover is dated May 2009. The ministry journal confirms that the plan was already in use in 2009 as the basis for its ICT strategy. The plan’s titled term ended in 2024.", yearUrl: "https://ojs.mec.gov.py/index.php/rpe/article/download/104/194/708?inline=1", yearExpect: ["En el año 2009", "MEC elaboró un Plan Estratégico en base al Plan Nacional de Educación 2024"] },
  { nid: 443, name: 'National Plan for Human Rights Education', nameLocal: 'Plan Nacional de Educación en Derechos Humanos', acronym: 'PLANEDH', instrument: { type: 'plan' }, yearStart: 2012, active: true, types: ['curriculum'], pops: ['all'], summary: 'Sets how human rights education is taught at every level and modality of the education system.', yearUrl: SITEAL_FILE('id_812_-_plan_nac_de_educacion_ddhh.pdf'), yearExpect: ['Abril, 2012', 'Plan Nacional de Educación en Derechos Humanos'], note: "Held: the 2013 national human rights policy calls for implementing the education plan. Later human rights reviews discuss the subject, but the search did not find a recent government action applying the 2012 plan. The government’s combined report to the Committee on Economic, Social and Cultural Rights describes later human rights training. It does not identify delivery under PLANEDH. Round 7: The justice ministry's recent national human rights planning document cites PLANEDH in its legal framework. It does not document implementation under the 2012 education plan. Round 9: Decreto 10747/2013 and current ministry materials on human rights carry the plan or its objectives forward in reference lists. The revived search did not locate recent actions attributed to the 2012 plan or a dated replacement." },
  { nid: 451, name: 'ICT in the National Education System Project (2013-2014)', nameLocal: 'Incorporación de TIC en el Sistema Educativo Nacional', instrument: { type: 'program' }, yearStart: 2013, yearEnd: 2014, active: false, types: ['digital-inclusion'], pops: ['primary', 'secondary', 'teachers'], summary: 'Equipped public schools with information and communication technology and trained teachers to use it, to improve learning and narrow the digital divide.', yearUrl: SITEAL_FILE('proyecto_de_tic.pdf'), yearExpect: ['Fecha Prevista de inicio: Febrero de 2013', 'INCORPORACIÓN DE TIC EN EL SISTEMA EDUCATIVO'], note: "Held: the 2013 proposal gives planned dates, and the FEEI closure resolution refers to the separate 2015 ICT project. No execution or closure report was found for this proposal. CAF’s review of ICT projects lists the proposal and planned activities. It offers no dated account of this project’s completion. Round 7: ECLAC's repository describes the broader ICT incorporation policy. It does not give a dated closeout for the separate 2013-2014 project. Round 9: The current FEEI dashboard and project summary cover the later TIC-MEC program. ECLAC describes the broader policy, while the SITEAL proposal supplies only the planned dates of the 2013 project." },
  { nid: 1140, name: 'Decree regulating free and compulsory early childhood and upper secondary education', nameLocal: 'Decreto 6162/2011 que reglamenta la obligatoriedad y gratuidad de la educación', instrument: { type: 'decree', reference: 'Decreto 6162/2011' }, yearStart: 2011, active: true, types: ['financing', 'access'], pops: ['early-childhood', 'secondary'], summary: 'Phases in Ley 4088/2010 by transferring capital and operating funds to state-run schools according to their enrollment.', note: "Paraguay’s treaty report, submitted in December 2024 and published by the UN in 2025, identifies Decreto 6162/2011 as the regulation implementing Ley 4088 and describes ongoing ministry transfers under those rules.", yearUrl: "https://digitallibrary.un.org/nanna/record/4093738/files/E_C.12_PRY_5-ES.pdf?registerDownload=1&version=1&withMetadata=0&withWatermark=0", yearExpect: ["Decreto N.° 6162/2011"], statusUrl: "https://digitallibrary.un.org/nanna/record/4093738/files/E_C.12_PRY_5-ES.pdf?registerDownload=1&version=1&withMetadata=0&withWatermark=0", statusExpect: ["Decreto N.° 6162/2011", "el MEC transfiere recursos a las instituciones educativas de gestión oficial"] },
  { nid: 2497, name: 'Inclusive Education Law', nameLocal: 'Ley de Educación Inclusiva', instrument: { type: 'law', reference: 'Ley 5136/2013; Decreto 2837/2014' }, yearStart: 2013, active: true, types: ['inclusive-ed'], pops: ['all'], summary: 'Requires public, private and subsidized schools at every level to adopt an inclusive model that guarantees access, support, learning and completion for students with specific support needs.', urls: [L5136], yearUrl: L5136, yearExpect: ['Fecha de Promulgación: 23-12-2013', 'Ley Nº 5136 / EDUCACIÓN INCLUSIVA'], statusUrl: RES376, statusExpect: ['Resolución N° 376/2025', 'Ley N° 5136/13'], note: 'Status: Education Ministry Resolución 376/2025 on reasonable adjustments applies this law (copy hosted by UNICEF Paraguay).' },
  { nid: 2498, name: 'Organic Charter of the Ministry of Education and Sciences', nameLocal: 'Ley que establece la Carta Orgánica del Ministerio de Educación y Ciencias', instrument: { type: 'law', reference: 'Ley 5749/2017' }, yearStart: 2017, active: true, types: ['governance'], pops: ['all'], summary: 'Sets the structure, functions and bodies of the Education Ministry and renames it the Ministry of Education and Sciences.', urls: [L5749], yearUrl: L5749, yearExpect: ['Fecha de Promulgación: 24-01-2017', 'Ley Nº 5749 / ESTABLECE LA CARTA ORGÁNICA DEL MINISTERIO DE EDUCACIÓN Y CIENCIAS'], statusUrl: R565, statusExpect: ['RESOLUCIÓN UEPP N° 565/2025', '2 de diciembre de 2025', 'Ley N° 5749/2017'], note: 'Status: a December 2025 resolution of the Education Ministry projects unit quotes articles 3 and 17 of this law as the basis of its authority.' },
  { nid: 2739, name: 'Emergency declaration for school infrastructure (2019)', nameLocal: 'Decreto 1614/2019 que declara en situación de emergencia la infraestructura física de los establecimientos educativos', instrument: { type: 'decree', reference: 'Decreto 1614/2019' }, yearStart: 2019, active: false, types: ['infrastructure'], pops: ['primary', 'secondary'], summary: 'Declares an emergency in the physical infrastructure of state-run schools and lets the Education Ministry raise resources for urgent repairs.', yearUrl: "https://siteal.iiep.unesco.org/bdnp/2739/decreto-16142019-declara-situacion-emergencia-infraestructura-fisica-establecimientos", yearExpect: ["Decreto 1614/2019", "Declara en situación de emergencia la infraestructura física"], note: "Held for status: SITEAL identifies the decree and date. The decree scan has no text layer. Its recitals refer to a twelve-month request, but a checkable text or expiry instrument is still needed. The 2019 declaration appears in reporting on physical infrastructure. The available text still does not establish the effective expiry or any extension. Round 7: The refreshed search identified the SITEAL decree and records of earlier emergency measures. It yielded no checkable operative expiry provision or later status instrument for Decree 1614. Round 9: OCR of page 5 of the signed decree confirmed that article 6 sets an initial twelve-month term from its date, pointing to expiry in 2020. The official scan has no searchable text for the URL gate, and the search found no accessible transcription or extension instrument." },
  { nid: 2744, name: 'Extended School Day and Rural Student Transport Project', nameLocal: 'Proyecto PR-L1097', instrument: { type: 'program', reference: 'IDB loan 3660/OC-PR (PR-L1097), Decreto 5055/2016' }, yearStart: 2016, yearEnd: 2025, active: false, types: ['extended-day', 'access'], pops: ['primary', 'rural'], summary: 'Extended the school day in selected rural basic schools and piloted transport options for their students, with an IDB loan.', yearUrl: "https://web.archive.org/web/20250814212233/https://www.iadb.org/es/proyecto/PR-L1097", yearExpect: ["PR-L1097", "Fecha de aprobación Febrero 25, 2016", "Etapa del proyecto Implementación"], statusUrl: "https://web.archive.org/web/20251207044918/https://www.iadb.org/es/proyecto/PR-L1097", statusExpect: ["PR-L1097", "Etapa del proyecto Cerrado"], note: "The archived IDB August 2025 record gives the 2016 loan approval date and shows implementation. The December 2025 capture reports that it closed." },
  { nid: 2761, name: 'National Vocational Training System Law', nameLocal: 'Ley que crea el Sistema Nacional de Formación y Capacitación Laboral', acronym: 'SINAFOCAL', instrument: { type: 'law', reference: 'Ley 1652/2000' }, yearStart: 2000, active: true, types: ['tvet', 'governance'], pops: ['all'], summary: 'Creates the National System for Vocational Training and sets its principles, governing body, the duties of training institutions and its funding.', urls: [L1652], yearUrl: L1652, yearExpect: ['Fecha de Promulgación: 26-12-2000', 'Ley Nº 1652 / CREA EL SISTEMA NACIONAL DE FORMACION Y CAPACITACION LABORAL'], statusUrl: IP26, statusExpect: ['TERCER INFORME PRESIDENCIAL', 'capacitaciones de SINAFOCAL'], note: 'Status: the 2026 presidential report lists SINAFOCAL courses in the reporting period. Ley 6701 later amended article 7.' },
  { nid: 3011, name: 'Education Action Plan 2018-2023', nameLocal: 'Plan de Acción Educativa 2018-2023', instrument: { type: 'plan' }, yearStart: 2018, yearEnd: 2023, active: false, types: ['governance'], pops: ['all'], summary: 'Set 2018-2023 actions on three axes: equal access and timely completion, quality at every level, and participatory and efficient management of education policy.', yearUrl: "https://feei.gov.py/presentan-resultados-de-la-prueba-pisa-d-y-proximas-acciones-emblematicas/", yearExpect: ["MEC presentó el Plan de Acción Educativa 2018-2023", "viernes 14 de diciembre"], statusUrl: "https://feei.gov.py/presentan-resultados-de-la-prueba-pisa-d-y-proximas-acciones-emblematicas/", statusExpect: ["MEC presentó el Plan de Acción Educativa 2018-2023"], note: "FEEI records the ministry’s launch at the PISA-D presentation on 14 December 2018. The term stated in the plan’s title ended in 2023." },
  { nid: 3018, name: 'School Feeding and Health Control Law', nameLocal: 'Ley de Alimentación Escolar y Control Sanitario', instrument: { type: 'law', reference: 'Ley 5210/2014' }, yearStart: 2014, active: true, types: ['school-feeding'], pops: ['early-childhood', 'primary', 'secondary'], summary: 'Sets standards for school meals and health checks, with meals now financed by the national school feeding fund and overseen by the Ministry of Social Development.', urls: [L5210, 'https://leap.unep.org/en/countries/py/national-legislation/decreto-no-2366-por-el-cual-se-reglamenta-la-ley-no-521014-de'], yearUrl: 'https://leap.unep.org/en/countries/py/national-legislation/ley-no-5210-ley-de-alimentacion-escolar-y-control-sanitario', yearExpect: ['Ley Nº 5.210 - Ley de alimentación escolar y control sanitario', '20 Jun 2014'], statusUrl: L7264, statusExpect: ['MODIFICA Y AMPLÍA LA LEY Nº 5210/2014'], note: 'The SITEAL record holds 2018 technical guidelines of the school feeding program (PAEP) that this law created. Year: FAOLEX dates the law 20 June 2014. The BACN page shows promulgation 20-06-2015, but the same page records final passage by the Chamber of Deputies on 4 June 2014, and Decreto 2366 of 7 October 2014 already regulates Ley 5210/14, so the 2015 date cannot be the promulgation year. Status: Ley 7264/2024 amends and expands it, so it is in force.' },
  { nid: 3510, name: 'Higher Education Law', nameLocal: 'Ley de Educación Superior', instrument: { type: 'law', reference: 'Ley 4995/2013' }, yearStart: 2013, active: true, types: ['governance', 'higher-ed-access'], pops: ['tertiary'], summary: 'Regulates higher education as part of the national system, defines the types of institutions, creates the National Council of Higher Education and sets quality rules.', urls: [L4995], yearUrl: L4995, yearExpect: ['Fecha de Promulgación: 02-08-2013', 'Ley Nº 4995/2013 / DE EDUCACION SUPERIOR'], statusUrl: CONES47, statusExpect: ['RESOLUCIÓN INTERNA PARTICULAR N° 47/2025', '22 de mayo de 2025', 'Ley N° 4995/2013', 'Ley N° 7301'], note: 'Replaced the Universities Law, Ley 136/1993 (see gaps). Ley 7301/2024 amended article 15. Status: a May 2025 resolution of the National Council of Higher Education cites this law and Ley 7301 as its basis.' },
  { nid: 3511, name: 'FONACIDE and Education and Research Excellence Fund Law', nameLocal: 'Ley que crea el Fondo Nacional de Inversión Pública y Desarrollo (FONACIDE) y el Fondo para la Excelencia de la Educación y la Investigación', acronym: 'FONACIDE / FEEI', instrument: { type: 'law', reference: 'Ley 4758/2012' }, yearStart: 2012, active: true, types: ['financing', 'infrastructure'], pops: ['all'], summary: 'Created FONACIDE and the education and research excellence fund, with the articles establishing and governing FONACIDE repealed in 2024.', urls: [L4758], yearUrl: L4758, yearExpect: ['Fecha de Promulgación: 21-09-2012', 'CREA EL FONDO NACIONAL DE INVERSIÓN PÚBLICA Y DESARROLLO'], statusUrl: L7264, statusExpect: ['MODIFICA LOS ARTÍCULOS 3°, 5° Y 6° DE LA LEY Nº 4758/2012'], note: 'Status: Ley 7264/2024 amends articles 3, 5 and 6, so the law is in force.' },
  { nid: 3512, name: 'Teacher Statute', nameLocal: 'Estatuto del Educador', instrument: { type: 'law', reference: 'Ley 1725/2001' }, yearStart: 2001, active: true, types: ['teacher-reform'], pops: ['teachers'], summary: 'Regulates the teaching profession in early childhood, basic and secondary education, including entry, career, rights, duties and pay of public and private school teachers.', yearUrl: L1725, yearExpect: ['Fecha de Promulgación: 13-09-2001', 'Ley Nº 1725 / ESTABLECE EL ESTATUTO DEL EDUCADOR'], note: "MEC Resolución 1963/2024 applies article 7 of Ley 1725/2001 to set the official school calendar for 2025.", statusUrl: "https://informacionpublica.paraguay.gov.py/public/2025/1740418989_1_89.7691963-2024-RAMIREZ.pdf", statusExpect: ["correspondiente al año lectiao 2025", "1725/2001", "Que establece el Estatuto del Educador"] },
  { nid: 3514, name: 'Emergency declaration for school infrastructure (2016)', nameLocal: 'Decreto 5300/2016 de declaración de situación de emergencia de la infraestructura física de las instituciones educativas', instrument: { type: 'decree', reference: 'Decreto 5300/2016' }, yearStart: 2016, active: false, types: ['infrastructure'], pops: ['primary', 'secondary'], summary: 'Declares an emergency in the physical infrastructure of state-run schools at every level and sets rules for urgent repair works.', note: "Held: OCR confirmed that Decreto 5300/2016 gives the emergency an initial twelve-month term. An infrastructure project document refers to its vigencia in 2023, and the parliamentary and scanned copies did not provide checkable evidence of lapse or extension. The 2019 declaration describes another school-infrastructure emergency. Its available text does not establish when the 2016 emergency ceased or resolve later references to that decree. Round 7: The 2016 government release reports funding to address the emergency. It does not settle the expiry or explain the later reference to Decree 5300. Round 9: The procurement authority lists Decreto 5300/16 as vigente from 16 May 2016. The twelve-month term in the original decree and the new 2019 declaration leave the procurement listing unexplained. No extension text was located." },
  { nid: 3518, name: 'Student Fare Law', nameLocal: 'Ley que establece el boleto estudiantil', instrument: { type: 'law', reference: 'Ley 2507/2006' }, yearStart: 2006, active: true, types: ['access'], pops: ['primary', 'secondary'], summary: 'Sets a half-price fare on municipal, metropolitan, departmental and national public transport for students of public and state-subsidized schools.', urls: [L2507], yearUrl: L2507, yearExpect: ['Fecha de Promulgación: 29-05-2006', 'Ley Nº 2507 / ESTABLECE EL BOLETO ESTUDIANTIL'], statusUrl: 'https://www.abc.com.py/economia/2024/02/22/boleto-estudiantil-por-que-los-estudiantes-no-acceden-al-medio-pasaje/', statusExpect: ['Ley N° 2507/2006', 'boleto estudiantil'], note: 'Status: a February 2024 ABC Color report on the half fare cites the law as in force. No official 2024-2026 instrument was found.' },
  { nid: 3519, name: 'Expansion of Early Childhood Education for Integral Development', nameLocal: 'Expansión de la atención educativa oportuna para el desarrollo integral de niños y niñas desde la gestación hasta los 5 años a nivel nacional', instrument: { type: 'program', reference: 'Fondo para la Excelencia de la Educación y la Investigación, Resolución 18/2015 of its council' }, yearStart: 2015, active: true, types: ['early-childhood'], pops: ['early-childhood'], summary: 'Builds and equips early education spaces, supplies teaching materials and trains staff to expand formal and non-formal education for children from pregnancy to age 5, funded by the education excellence fund.', urls: [SITEAL_FILE('10325.pdf'), R565], yearUrl: FEEI_ECE, yearExpect: ['24 de abril de 2015', 'Expansión de la atención educativa oportuna para el desarrollo integral de niños desde la gestación hasta los 5 años'], statusUrl: FEEI_ECE, statusExpect: ['31/12/28', 'Avances a junio del 2026'], note: 'The fund council approved the program on 24 April 2015 and amended it eight times, most recently in August 2026. The FEEI page now runs it to 31 December 2028 under an expanded scope ("alcance ampliado") and reports progress to June 2026. The 31 March 2022 date in the 2018 SITEAL document was a planned end. A December 2025 contract resolution of the Education Ministry projects unit still runs under the program.' },
  { nid: 3521, name: 'ICT for Better Learning Conditions Program', nameLocal: 'Mejoramiento de las condiciones de aprendizaje mediante la incorporación de TIC en establecimientos educativos y unidades de gestión educativa', instrument: { type: 'program', reference: 'Fondo para la Excelencia de la Educación y la Investigación, Resolución 26/2015 of its council' }, yearStart: 2015, yearEnd: 2026, active: false, types: ['digital-inclusion'], pops: ['primary', 'secondary', 'teachers'], summary: 'Equipped public schools and education management offices with information and communication technology and trained teachers to use it, funded by the education excellence fund.', urls: [SITEAL_FILE('10327.pdf')], yearUrl: FEEI_TIC, yearExpect: ['25 de agosto del 2015', 'incorporación de TIC en instituciones educativas y unidades de gestión'], statusUrl: FEEI_TIC, statusExpect: ['Este programa finalizó el primer semestre del 2026'], note: 'The fund council approved the program on 25 August 2015 and extended it several times, last in August 2024. It approved a closing plan in December 2025, and the FEEI page records that the program ended in the first half of 2026. The December 2019 date in the program document was a planned end.' },
  { nid: 3522, name: 'Higher Education Quality Evaluation Program', nameLocal: 'Programa de evaluación de la calidad de la educación superior del Paraguay', instrument: { type: 'program', reference: 'Resolución CAFEEI 32/2016' }, yearStart: 2016, active: true, types: ['assessment'], pops: ['tertiary'], summary: 'Funds the higher education evaluation agency to evaluate and accredit more institutions, undergraduate programs and graduate programs.', yearUrl: "https://feei.gov.py/programas-y-proyectos/programa-de-evaluacion-de-la-calidad-de-la-educacion-superior-del-paraguay/", yearExpect: ["Programa de evaluación de la calidad de la educación superior del Paraguay", "27 de mayo de 2016"], statusUrl: "https://feei.gov.py/programas-y-proyectos/programa-de-evaluacion-de-la-calidad-de-la-educacion-superior-del-paraguay/", statusExpect: ["Programa modificado según Resolución Nº 3 del 18 de mayo de 2026"], note: "FEEI identifies Resolución 32 of May 2016 as the approval and Resolución 3 of May 2026 as the latest amendment." },
  { nid: 3523, name: 'Teacher Training Program for Better Learning', nameLocal: 'Programa de Capacitación de los Educadores para el Mejoramiento de los Aprendizajes de niños, niñas, jóvenes y adultos a nivel nacional', acronym: 'PROCEMA', instrument: { type: 'program', reference: 'Fondo para la Excelencia de la Educación y la Investigación, Resolución 14/2014 of its council' }, yearStart: 2014, yearEnd: 2023, active: false, types: ['teacher-reform'], pops: ['teachers'], summary: 'Trained public school teachers of every level and modality and expanded and upgraded teacher training institutes, funded by the education excellence fund.', yearUrl: FEEI_PROCEMA, yearExpect: ['30 de diciembre de 2014', '(PROCEMA)'], statusUrl: FEEI_PROCEMA, statusExpect: ['31/12/23', 'Informe final de cierre'], note: 'The SITEAL record is the 2017 baseline of the program evaluation. The FEEI page gives approval by Resolución 14 of 30 December 2014, a term from July 2015 to 31 December 2023 and a 2023 final closing report.' },
  { nid: 3524, name: 'Carlos Antonio López National Scholarship Program', nameLocal: 'Programa Nacional de Becas de Postgrado en el Exterior "Don Carlos Antonio López"', acronym: 'BECAL', instrument: { type: 'program', reference: 'Decreto 3726/2015; IDB loans 3491/OC-PR and 4895/OC-PR; Ley 7025/2022' }, yearStart: 2015, active: true, types: ['higher-ed-access'], pops: ['tertiary', 'teachers'], summary: 'Funds graduate study in Paraguay and abroad, undergraduate exchanges abroad and language study in Paraguay, with return and stay rules that vary by award.', yearUrl: 'https://www.ip.gov.py/ip/2021/09/14/becal-6-anos-generando-capital-humano-avanzado-para-el-paraguay/', yearExpect: ['nace en el 2015', 'BECAL'], statusUrl: IP26, statusExpect: ['(BECAL) consolidó su posicionamiento'] },
  { nid: 3525, name: 'National Reading Plan 2010-2015', nameLocal: 'Plan Nacional de Lectura 2010-2015', instrument: { type: 'plan' }, yearStart: 2010, yearEnd: 2015, active: false, types: ['curriculum'], pops: ['primary', 'secondary'], summary: 'Set 2010-2015 actions to build reading habits in schools and community spaces and raise the reading comprehension of young people aged 15 and older.', yearUrl: SITEAL_FILE('10331.pdf'), yearExpect: ['PLAN DE LECTURA 2010 - 2015'], statusUrl: SITEAL_FILE('10331.pdf'), statusExpect: ['PLAN DE ACCIÓN 2010 – 2015'], note: 'Ended by the fixed 2010-2015 term of its action plan; it followed a 2005-2010 reading plan.' },
  { nid: 4570, name: 'School Kits', nameLocal: 'Kits escolares', instrument: { type: 'program' }, yearStart: 2014, active: true, types: ['access'], pops: ['early-childhood', 'primary', 'secondary'], summary: 'Gives students of public schools a kit of basic school supplies and, since 2025, textbooks at the start of each school year.', statusUrl: 'https://www.ip.gov.py/ip/2026/01/09/arranco-operativo-de-distribucion-de-kits-escolares-a-mas-de-un-mes-del-inicio-del-ano-lectivo-2026/', statusExpect: ['2026', 'kits escolares'], note: "Held: a Comptroller audit documents school kit distribution in 2005, well before SITEAL’s 2014 date. The 2011 finance ministry evaluation describes changes in coverage without dating the start of the original program. The Social Cabinet’s protection-sector note traces kit distribution to presidential reports from 2004-2008 and records 2007 deliveries, without dating creation. Round 7: The Comptroller's audit identifies a 2005 distribution cycle, and the protection-sector note describes 2007 participation. Neither establishes first authorization. Round 9: The national audit gives the 2005 cycle and the finance ministry evaluation records the later geographic expansion. The early distributions and the 2008 contents resolution do not identify the national creating instrument." },
  { nid: 4786, name: 'Ñamombarete Tekombo\'e Program to Improve Paraguayan Education 2023-2028', nameLocal: 'Programa de Mejoramiento de la Educación Paraguaya "Ñamombarete Tekombo\'e" 2023-2028', instrument: { type: 'plan', reference: 'Resolución 825/2023' }, yearStart: 2023, active: true, types: ['governance'], pops: ['all'], summary: 'Sets the Education Ministry\'s priority actions for 2023-2028 around learning quality and modernized management of the ministry.', yearUrl: 'https://bicameral.congreso.gov.py/index.php/download_file/21749/375', yearExpect: ['2023-2028, QUE SE ENCUENTRA ALINEADO', 'PROGRAMA DE MEJORAMIENTO DE LA EDUCACIÓN PARAGUAYA'], statusUrl: 'https://bicameral.congreso.gov.py/index.php/download_file/21749/375', statusExpect: ['EJERCICIO FISCAL 2025', 'PROGRAMA DE MEJORAMIENTO DE LA EDUCACIÓN PARAGUAYA'], note: 'Source: the Education Ministry section of the 2025 budget bill names this program as its institutional strategic plan for 2023-2028.' },
  { nid: 4935, name: 'FORMACAP Aula Pyahu Initial Teacher Education and Professional Development Project', nameLocal: 'Formación Docente Inicial y Desarrollo de las Capacidades de los Profesionales de la Educación (FORMACAP) - Aula Pyahu', acronym: 'FORMACAP', instrument: { type: 'program' }, yearStart: 2021, yearEnd: 2024, active: false, types: ['teacher-reform'], pops: ['teachers'], summary: 'Designed new initial teacher education degree programs with a network of universities and gave over a thousand teachers postgraduate scholarships, with European Union support.', statusUrl: "https://www.una.py/aula-pyahu-proyecto-de-formacion-de-capacidades-docentes-cerro-con-un-99-de-objetivos-logrados", statusExpect: ["cierre del proyecto de Formación Inicial Docente y Desarrollo de Capacidades de los Profesionales de la Educación", "12 de diciembre del 2024"], yearUrl: "https://aulapyahu.una.py/noticias/renovada-propuesta-para-la-formacion-continua-de-docentes/", yearExpect: ["El Proyecto AULA PYAHU (también conocido como FORMACAP)", "Sus actividades comenzaron en julio del 2021"], note: "The implementing University of Asunción dates the start to July 2021 and reports the project's closure in its 2024 annual report." },
  { nid: 4938, name: 'National System of Professional Qualifications', nameLocal: 'Sistema Nacional de Cualificaciones Profesionales', acronym: 'SNCP', instrument: { type: 'program' }, yearStart: 2024, active: true, types: ['tvet'], pops: ['all'], summary: 'Links technical education and job training with employers through a national catalog of occupational profiles and the certification of workers\' competencies.', statusUrl: "https://www.mtess.gov.py/wp-content/uploads/2025/10/Informe_Gestion_2024_MTESS_Final2.pdf", statusExpect: ["Sistema Nacional de Cualificaciones profesionales", "Certificación de Competencias Laborales"], note: "Held for year: the labor ministry’s 2024 report describes the system’s certification work. EUROsociAL documents interministerial work in 2015, and the later resolutions govern profiles and methodology. A creating instrument for the whole system remains unverified. Article 28 of Ley 5749/2017 assigns the interministerial unit responsibility for installing the system. Earlier joint work and the assignment leave the date at which the system itself was established unclear. Round 7: The 2017 charter charges the interministerial council with installing the qualifications system. The text gives an institutional mandate rather than a date when the system was installed. Round 9: Article 28 of Ley 5749 assigns installation to the interministerial unit. The SINAFOCAL legal documents and 2024 qualification resolutions demonstrate certification work, without dating establishment of the whole system." },
  { nid: 4941, name: 'Zero Hunger in Schools', nameLocal: 'Hambre Cero en Nuestras Escuelas', instrument: { type: 'program', reference: 'Ley 7264/2024; Decreto 1584/2024' }, yearStart: 2024, active: true, types: ['school-feeding', 'financing'], pops: ['early-childhood', 'primary', 'secondary'], summary: 'Funds school meals in public and subsidized schools nationwide from preschool through grade 9 and also covers upper secondary students in 22 priority districts.', urls: ['https://www.abc.com.py/nacionales/2024/08/13/hambre-cero-aclaran-cuales-instituciones-educativas-seran-beneficiadas/'], yearUrl: L7264, yearExpect: ['Fecha de Promulgación: 05-04-2024', 'Créase el “Fondo Nacional de Alimentación Escolar”'], statusUrl: IP26, statusExpect: ['el Programa Hambre Cero contribuye'], note: 'Scope: Ley 7264 directs school feeding to students at high risk of food insecurity (new article on universality with equity). The national school feeding council notice of August 2024 limits meals to early childhood and basic education (up to 9th grade) except in 22 priority districts, where upper secondary students also receive them.' },
  { nid: 4942, name: 'Ñe\'ẽry National Reading, Writing and Oral Language Program', nameLocal: 'Programa Nacional de Lectura, Escritura y Oralidad Ñe\'ẽry', instrument: { type: 'program', reference: 'Resolución 398/2023' }, yearStart: 2023, active: true, types: ['curriculum', 'teacher-reform'], pops: ['early-childhood', 'primary', 'secondary', 'teachers'], summary: 'Gives schools classroom libraries and students reading and writing materials, and trains teachers, to strengthen bilingual reading, writing and oral skills.', yearUrl: 'https://www.ip.gov.py/ip/2025/06/14/programa-neery-vigente-hasta-el-2027-y-en-proceso-de-revision-constante/', yearExpect: ['Resolución ministerial N° 398/2023'], statusUrl: IP26, statusExpect: ['Programa Nacional de Lectura, Escritura y Oralidad'] },
  { nid: 4944, name: 'Education in Risk Management and Reduction', nameLocal: 'Educación en Gestión y Reducción de Riesgos', instrument: { type: 'program' }, yearStart: 2011, active: true, types: ['curriculum'], pops: ['all'], summary: 'Supports official, subsidized and private schools in preparing for and reducing the risk of natural and human-made emergencies.', note: "Held: the 2018 emergency-management policy identifies the earlier national education risk plan. The SITEAL materials and later emergency-policy documents do not settle the start and status of the specific program represented by the row. The ministry’s education plan and subsequent risk-management materials address related work. The 2024 Encarnación authorization found under the same search terms is for an unrelated technical degree. Round 7: The National Plan for Education in Risk Management and Reduction was located in a specialist repository. The file does not link the SITEAL program to an approval or provide a status for the specific program. Round 9: The ministry’s 2016 PNEGER text describes implementation of a 2011 plan. The national emergency plan mentions education work, without dating approval or ongoing delivery of the distinct SITEAL program." },
  { nid: 4946, name: 'Weaving Supports for Educational Excellence (TAPE)', nameLocal: 'Tejiendo Apoyos para la Excelencia Educativa en Paraguay', acronym: 'TAPE', instrument: { type: 'program', reference: 'World Bank loan 9517-PY (P180015); Ley 7433/2025' }, yearStart: 2023, active: true, types: ['infrastructure'], pops: ['primary', 'secondary', 'teachers'], summary: 'Improves selected public schools and teacher training institutes through works, equipment and connectivity, and supports teacher training and student assessment.', urls: ['https://www.ip.gov.py/ip/?p=449068'], yearUrl: WB('P180015'), yearExpect: ['2023-04-25', 'P180015'], statusUrl: WB('P180015'), statusExpect: ['"status":"Active"'], note: 'SITEAL titles the record by its budget project name, "Mejoramiento de los entornos de aprendizaje en establecimientos escolares e institutos de formación docente de gestión oficial del Paraguay". World Bank board approval 25 April 2023, closing 31 December 2028, status active.' },
  { nid: 4948, name: 'Teacher Professional Skills Program (PROCAD)', nameLocal: 'Capacitación para el fortalecimiento de las competencias profesionales de los educadores de instituciones educativas del sector oficial', acronym: 'PROCAD', instrument: { type: 'program', reference: 'Fondo para la Excelencia de la Educación y la Investigación, Resolución 1/2023 of its council' }, yearStart: 2022, active: true, types: ['teacher-reform'], pops: ['teachers'], summary: 'Funds training for public educators and changes teacher training institute governance, with revised targets for specific training and specialization courses.', urls: [IP25], yearUrl: 'https://www.ip.gov.py/ip/?p=442868', yearExpect: ['30 de diciembre de 2022', 'Capacitación para el fortalecimiento de las competencias profesionales de los educadores'], statusUrl: FEEI_PROCAD, statusExpect: ['PROCAD', 'Avances a septiembre de 2026'], note: 'The fund council approved the project at its session of 29 December 2022 (reported 30 December 2022; formalized by Resolución 1 of 20 January 2023) for 2023-2026. The FEEI page now runs it to 30 June 2028 and reports progress to September 2026.' },
  { nid: 4949, name: 'Technical Secondary Schools Infrastructure and Equipment Project', nameLocal: 'Proyecto de Mejoramiento de infraestructura y equipamiento de colegios técnicos de Educación Media del sector oficial', acronym: 'ProMIE', instrument: { type: 'program', reference: 'Resolución CAFEEI 1/2022' }, yearStart: 2022, active: true, types: ['infrastructure', 'tvet'], pops: ['secondary'], summary: 'Builds classrooms, workshops and laboratories and supplies equipment for public technical upper secondary schools, funded by the education excellence fund.', yearUrl: "https://feei.gov.py/programas-y-proyectos/proyecto-de-mejoramiento-de-infraestructura-y-equipamiento-de-colegios-tecnicos-de-educacion-media-del-sector-oficial-a-nivel-pais-promie/", yearExpect: ["ProMIE", "28 de enero de 2022"], statusUrl: "https://feei.gov.py/programas-y-proyectos/proyecto-de-mejoramiento-de-infraestructura-y-equipamiento-de-colegios-tecnicos-de-educacion-media-del-sector-oficial-a-nivel-pais-promie/", statusExpect: ["ProMIE", "Programa modificado según Resolución Nº5 del 18 de mayo de 2026"], note: "FEEI records the approved project under Resolución 1 of January 2022 and the current amendment under Resolución 5 of May 2026." },
  { nid: 4962, name: 'Open Upper Secondary Education', nameLocal: 'Educación Media Abierta', acronym: 'EMA', instrument: { type: 'program' }, yearStart: 2007, active: true, types: ['access', 'adult-ed'], pops: ['secondary'], summary: 'Offers a flexible modular upper secondary program for people aged 15 to 20 who cannot attend regular in-person school because of work, family or distance.', note: "Held: the 2020 assessment resolution applies EMA, and a scan of Resolución 94/2024 reports expansion and cites a 2010 authorization. No checkable copy establishes the original authorization or current status. A 2026 circular reproduced outside the ministry is a possible implementation lead. An authoritative copy of the authorizing resolution and checkable current evidence remain outstanding. Round 7: The expansion resolution located outside the ministry refers back to an authorization in 2010. An authoritative checked copy of that authorization and recent implementation evidence remain outstanding. Round 9: The 2024 expansion resolution reproduced outside government cites Resolución 25 of 15 January 2010, and the statistical compendium records 2010 enrollment. The original authorizing resolution and an authoritative copy of the expansion still need verification." },
  { nid: 5236, name: 'Cooperative Education Law', nameLocal: 'Ley que incorpora la educación cooperativa a la malla curricular de la educación pública y privada', instrument: { type: 'law', reference: 'Ley 6999/2022' }, yearStart: 2022, active: true, types: ['curriculum'], pops: ['primary', 'secondary'], summary: 'Adds cooperative education to the curriculum of public and private schools from the first grade of basic education to the last year of upper secondary.', yearUrl: L6999, yearExpect: ['Fecha de Promulgación: 17-10-2022', 'Ley Nº 6999 / INCORPORA LA EDUCACIÓN COOPERATIVA'], note: "In August 2024 the cooperative regulator reported that the bicameral committee presented progress on implementing Ley 6999/2022 at an event with the education minister.", statusUrl: "https://www.incoop.gov.py/?p=13312", statusExpect: ["1 de agosto de 2024", "presentación de avances para la implementación de la Ley 6.999/22"] },
  { nid: 5243, name: 'Higher Education Evaluation Agency Strategic Plan 2021-2030', nameLocal: 'Plan Estratégico Institucional de la Agencia Nacional de Evaluación y Acreditación de la Educación Superior 2021-2030', instrument: { type: 'plan' }, yearStart: 2021, active: true, types: ['assessment'], pops: ['tertiary'], summary: 'Sets three objectives for the higher education evaluation agency for 2021-2030: evaluate quality for improvement, produce evidence for policy and strengthen its management.', yearUrl: SITEAL_FILE('plan_estrategico_institucional_aneaes_2021_2030_comp.pdf'), yearExpect: ['Plan Estratégico Institucional 2021-2030'], statusUrl: "https://www.aneaes.gov.py/transparencia/", statusExpect: ["Plan Estratégico Institucional 2021-2030", "Inventario 2005 al 2026"], note: "The agency's current transparency portal publishes the 2021-2030 plan under institutional planning." },
];

// ---------- gaps (national policies SITEAL lacks) ----------
const G = [
  {
    name: "Your School at Home pandemic education plan",
    nameLocal: "Plan de educación en tiempos de pandemia “Tu escuela en casa”",
    instrument: {"type": "plan", "reference": "Ministerio de Educación y Ciencias, April 2020 plan"},
    yearStart: 2020,
    yearEnd: 2022,
    active: false,
    types: ["access", "digital-inclusion"],
    pops: ["early-childhood", "primary", "secondary"],
    summary: "Organized distance education during pandemic school closures through an online platform, radio, television and printed materials.",
    yearUrl: "https://siteal.iiep.unesco.org/sites/default/files/sit_accion_files/plan_de_educacion_en_tiempos_de_pandemia_tu_escuela_en_casa_2020.pdf",
    yearExpect: ["Tu escuela en casa", "Abril 2020"],
    statusUrl: "https://informacionpublica.paraguay.gov.py/public/17438039-88-2022-PROTOCOLODERETORNOSEGUROpdf-88-2022-PROTOCOLODERETORNOSEGURO.pdf",
    statusExpect: ["2022", "Protocolo de retorno seguro a clases presenciales"],
    note: "The Education Ministry defined this emergency distance-education plan in April 2020. Resolution 88/2022 set the schedule and procedures for nationwide in-person classes, which Agencia IP reported fully restored in March 2022. The record covers the emergency education plan.",
    urls: ["https://siteal.iiep.unesco.org/bdnp/2861/plan-educacion-tiempos-pandemia-tu-escuela-casa-2020", "https://www.ip.gov.py/ip/2022/03/07/escuelas-y-colegios-retomaron-100-las-clases-presenciales-a-partir-de-hoy/"],
  },
  // Round 7.
  {
    name: "Education Development Plan 1969-1980",
    nameLocal: "Plan de Desarrollo Educacional 1969-1980",
    instrument: { type: "plan", reference: "Ministerio de Educación y Culto" },
    yearStart: 1970,
    yearEnd: 1980,
    active: false,
    types: ["governance","teacher-reform","infrastructure"],
    pops: ["all"],
    summary: "Set national priorities for teacher preparation, modernization of school curricula and improvements to education administration and facilities.",
    yearUrl: "https://aulapyahu.una.py/wp-content/uploads/2022/04/DiagnosticoAulaPyahu.pdf",
    yearExpect: ["Programa de Desarrollo Educativo Nacional 1969 -1980","1970"],
    statusUrl: "https://documents1.worldbank.org/curated/en/943421468057264535/pdf/multi-page.pdf",
    statusExpect: ["Plan de Desarrollo","1969-1980 (1970)"],
    note: "The national teacher education study dates preparation to 1970. The World Bank’s contemporary appraisal cites the ministry plan under its printed 1969-1980 title.",
  },
  {
    name: "First Education Project",
    nameLocal: "Primer Proyecto de Educación",
    instrument: { type: "program", reference: "World Bank P007857" },
    yearStart: 1972,
    yearEnd: 1979,
    active: false,
    types: ["infrastructure","tvet"],
    pops: ["secondary","teachers"],
    summary: "Funded technical and multipurpose secondary schools, a vocational training center and fellowships to help teachers deliver technical subjects.",
    yearUrl: "https://search.worldbank.org/api/v2/projects?id=P007857&format=json&fl=id%2Cproject_name%2Cboardapprovaldate%2Cclosingdate%2Cstatus%2Cproject_abstract%2Cloan_numbers%2Cimpagency",
    yearExpect: ["P007857","Education Project","1972-12-12","multilateral co-educational secondary schools"],
    statusUrl: "https://search.worldbank.org/api/v2/projects?id=P007857&format=json&fl=id%2Cproject_name%2Cboardapprovaldate%2Cclosingdate%2Cstatus%2Cproject_abstract%2Cloan_numbers%2Cimpagency",
    statusExpect: ["P007857","12/31/1979","\"status\":\"Closed\""],
  },
  {
    name: "Educational Innovations Reform",
    nameLocal: "Innovaciones Educacionales",
    instrument: { type: "program", reference: "Reforma Innovaciones Educacionales, Ministerio de Educación y Culto (1973); Decreto del Poder Ejecutivo de 1974 que crea el Sistema de Formación Docente (número no identificado)" },
    yearStart: 1973,
    active: false,
    types: ["governance","teacher-reform"],
    pops: ["primary","secondary","teachers"],
    summary: "Reorganized teacher preparation by replacing normal schools with a national training system, and introduced changes to school curricula.",
    yearUrl: "https://aulapyahu.una.py/wp-content/uploads/2022/04/DiagnosticoAulaPyahu.pdf",
    yearExpect: ["En el año 1973 se aplica una nueva Reforma Educacional","Innovaciones Educacionales","Sistema de Formación Docente"],
    statusUrl: "https://aulapyahu.una.py/wp-content/uploads/2022/04/DiagnosticoAulaPyahu.pdf",
    statusExpect: ["La Reforma Educativa de 1993","un nuevo Sistema Educativo Nacional","innovaciones educacionales del año 1973"],
    note: "The national teacher-training study identifies the reform launched by Law 258 of 1993 as the successor. That law scheduled implementation from 1994. 1973 is the year the reform was put into effect (the study's text and its chronology agree); the same study's chronology dates the executive decree that suspended the normal schools and created the teacher-training system to 1974, and its number was not found. Round 14 second read: instrument corrected from a 1973 to a 1974 decree.",
    yearEnd: 1994,
    urls: ["https://paraguay.justia.com/nacionales/leyes/ley-258-nov-18-1993/gdoc/"],
  },
  {
    name: "First Vocational Training Project",
    nameLocal: "Primer Proyecto de Formación Profesional",
    instrument: { type: "program", reference: "World Bank P007861" },
    yearStart: 1976,
    yearEnd: 1980,
    active: false,
    types: ["infrastructure","tvet"],
    pops: ["all"],
    summary: "Funded new and expanded vocational training centers, mobile training units and assistance for regional supervisors and on-the-job training.",
    yearUrl: "https://search.worldbank.org/api/v2/projects?id=P007861&format=json&fl=id%2Cproject_name%2Cboardapprovaldate%2Cclosingdate%2Cstatus%2Cproject_abstract%2Cloan_numbers%2Cimpagency",
    yearExpect: ["P007861","Vocational Training Project","1976-05-04","mobile training units"],
    statusUrl: "https://search.worldbank.org/api/v2/projects?id=P007861&format=json&fl=id%2Cproject_name%2Cboardapprovaldate%2Cclosingdate%2Cstatus%2Cproject_abstract%2Cloan_numbers%2Cimpagency",
    statusExpect: ["P007861","12/31/1980","\"status\":\"Closed\""],
  },
  {
    name: "Third Education Project",
    nameLocal: "Tercer Proyecto de Educación",
    instrument: { type: "program", reference: "World Bank P007865" },
    yearStart: 1976,
    yearEnd: 1982,
    active: false,
    types: ["infrastructure","teacher-reform"],
    pops: ["primary","secondary","rural","teachers"],
    summary: "Funded rural learning centers and primary schools, secondary workshops and laboratories, in-service training, and textbooks and teachers’ guides.",
    yearUrl: "https://search.worldbank.org/api/v2/projects?id=P007865&format=json&fl=id%2Cproject_name%2Cboardapprovaldate%2Cclosingdate%2Cstatus%2Cproject_abstract%2Cloan_numbers%2Cimpagency",
    yearExpect: ["P007865","Education Project (03)","1976-12-07","rural community learning centers"],
    statusUrl: "https://search.worldbank.org/api/v2/projects?id=P007865&format=json&fl=id%2Cproject_name%2Cboardapprovaldate%2Cclosingdate%2Cstatus%2Cproject_abstract%2Cloan_numbers%2Cimpagency",
    statusExpect: ["P007865","2/28/1982","\"status\":\"Closed\""],
  },
  {
    name: "Rural Primary Education Project",
    nameLocal: "Proyecto de Educación Primaria Rural",
    instrument: { type: "program", reference: "World Bank P007873" },
    yearStart: 1981,
    yearEnd: 1988,
    active: false,
    types: ["infrastructure","teacher-reform","access"],
    pops: ["primary","rural","teachers"],
    summary: "Financed rural school clusters, multigrade teaching, adult education and in-service training and retention incentives for rural teachers.",
    yearUrl: "https://search.worldbank.org/api/v2/projects?id=P007873&format=json&fl=id%2Cproject_name%2Cboardapprovaldate%2Cclosingdate%2Cstatus%2Cproject_abstract%2Cloan_numbers%2Cimpagency",
    yearExpect: ["P007873","Rural Primary Education Project","1981-05-12","multigrade teaching techniques"],
    statusUrl: "https://search.worldbank.org/api/v2/projects?id=P007873&format=json&fl=id%2Cproject_name%2Cboardapprovaldate%2Cclosingdate%2Cstatus%2Cproject_abstract%2Cloan_numbers%2Cimpagency",
    statusExpect: ["P007873","12/31/1988","\"status\":\"Closed\""],
  },
  {
    name: "Second Vocational Training Project",
    nameLocal: "Segundo Proyecto de Formación Profesional",
    instrument: { type: "program", reference: "World Bank P007880" },
    yearStart: 1984,
    yearEnd: 1993,
    active: false,
    types: ["tvet","adult-ed"],
    pops: ["rural"],
    summary: "Funded agricultural and trade skills courses for farmers and rural workers, with a credit fund for equipment, tools and working capital for graduates.",
    yearUrl: "https://search.worldbank.org/api/v2/projects?id=P007880&format=json&fl=id%2Cproject_name%2Cboardapprovaldate%2Cclosingdate%2Cstatus%2Cproject_abstract%2Cloan_numbers%2Cimpagency",
    yearExpect: ["P007880","Vocational Training Project (02)","1984-01-03","artisan occupations"],
    statusUrl: "https://search.worldbank.org/api/v2/projects?id=P007880&format=json&fl=id%2Cproject_name%2Cboardapprovaldate%2Cclosingdate%2Cstatus%2Cproject_abstract%2Cloan_numbers%2Cimpagency",
    statusExpect: ["P007880","1/31/1993","\"status\":\"Closed\""],
  },
  {
    name: "Law Declaring 1994 the Year of Education Reform",
    nameLocal: "Ley N.º 258/1993",
    instrument: { type: "law", reference: "Ley 258, 18/11/1993" },
    yearStart: 1993,
    yearEnd: 1994,
    active: false,
    types: ["governance","access"],
    pops: ["primary"],
    summary: "Declared 1994 the Year of Education Reform, put the ministry in charge of implementation and prioritized school-based basic education and basic education for all.",
    yearUrl: "https://paraguay.justia.com/nacionales/leyes/ley-258-nov-18-1993/gdoc/",
    yearExpect: ["LEY N( 258","18 de noviembre de 1993"],
    statusUrl: "https://paraguay.justia.com/nacionales/leyes/ley-258-nov-18-1993/gdoc/",
    statusExpect: ["Establécese el año 1994 como","prioridades de la Reforma","año 1994"],
    note: "The priorities and declaration applied to 1994. This is the time-limited law, distinct from the documented bilingual education program.",
  },
  {
    name: "National System for Evaluating the Education Process",
    nameLocal: "Sistema Nacional de Evaluación del Proceso Educativo",
    instrument: { type: "program", reference: "Ministerio de Educación y Culto (SNEPE)" },
    yearStart: 1995,
    active: true,
    types: ["assessment"],
    pops: ["primary","secondary"],
    summary: "Measures student achievement and school conditions through national assessments to inform education policy and school improvement.",
    yearUrl: "https://oei.int/wp-content/uploads/2026/01/revista-paraguaya-de-educacion-vol-15-n1.pdf",
    yearExpect: ["en 1995, se creó el Sistema Nacional de Evaluación del Proceso Educativo","SNEPE"],
    statusUrl: "https://oei.int/wp-content/uploads/2026/01/revista-paraguaya-de-educacion-vol-15-n1.pdf",
    statusExpect: ["1995-2025","SNEPE","2025"],
    note: "The ministry and OEI study establishes creation in 1995 and describes continuity and implementation in 2025.",
  },
  { name: 'National Professional Promotion Service Law', nameLocal: 'Ley que crea el Servicio Nacional de Promoción Profesional', acronym: 'SNPP', instrument: { type: 'law', reference: 'Ley 253/1971' }, yearStart: 1971, active: true, types: ['tvet'], pops: ['all'], summary: 'Creates the National Professional Promotion Service, which under amended rules trains workers across all levels and sectors and offers free instruction except in advanced courses.', urls: [BACN('2379/ley-n-253-crea-el-servicio-nacional-de-promocion-profesional')], yearUrl: BACN('2379/ley-n-253-crea-el-servicio-nacional-de-promocion-profesional'), yearExpect: ['Fecha de Promulgación: 02-07-1971', 'Ley Nº 253 / CREA EL SERVICIO NACIONAL DE PROMOCIÓN PROFESIONAL'], statusUrl: IP26, statusExpect: ['el SNPP finalizó'], note: 'Status: the 2026 presidential report reports SNPP courses. Ley 1265/1987 reorganized the service.' },
  { name: 'Universities Law', nameLocal: 'Ley de Universidades', instrument: { type: 'law', reference: 'Ley 136/1993' }, yearStart: 1993, yearEnd: 2013, active: false, types: ['governance'], pops: ['tertiary'], summary: 'Regulated public and private universities, required a law to create each one and created the Council of Universities to oversee them.', yearUrl: BACN('717/ley-n-136-de-universidades'), yearExpect: ['Fecha de Promulgación: 29-03-1993', 'Ley Nº 136 / DE UNIVERSIDADES'], statusUrl: L4995, statusExpect: ['al 23 de la Ley'], note: 'Ended: article 97 of Ley 4995/2013 repeals articles 1 to 23 of Ley 136/93, the whole law.' },
  { name: 'School Nutrition Supplement Program Law', nameLocal: 'Ley que crea el Programa de Complemento Nutricional Escolar', instrument: { type: 'law', reference: 'Ley 806/1995' }, yearStart: 1995, yearEnd: 2014, active: false, types: ['school-feeding'], pops: ['primary'], summary: 'Created a fund to give free milk to preschool and primary students in public schools serving low-income rural and outlying urban communities.', yearUrl: BACN('733/ley-n-806-crea-el-programa-de-complemento-nutricional-escolar'), yearExpect: ['Fecha de Promulgación: 28-12-1995', 'Créase el Fondo de Complemento Nutricional Escolar'], statusUrl: L5210, statusExpect: ['Quedan derogadas la Ley', '806/95'], note: 'Ended: article 13 of Ley 5210/2014 repeals Ley 806/95 and its amendments.' },
  { name: 'National Scholarship Council Law (1999)', nameLocal: 'Ley que crea el Consejo Nacional de Becas', instrument: { type: 'law', reference: 'Ley 1397/1999' }, yearStart: 1999, yearEnd: 2013, active: false, types: ['higher-ed-access', 'governance'], pops: ['tertiary'], summary: 'Created a council to award and oversee scholarships funded by the state or offered by foreign governments and organizations, and to seek new scholarships.', yearUrl: BACN('1627/ley-n-1397-crea-el-consejo-nacional-de-becas-br'), yearExpect: ['Fecha de Promulgación: 29-06-1999', 'Ley Nº 1397 / CREA EL CONSEJO NACIONAL DE BECAS'], statusUrl: L4842, statusExpect: ['DEROGA LA LEY N° 1397/99'], note: 'Ended: Ley 4842/2013 repeals it.' },
  { name: 'School Nutrition Supplement and Health Control System Law', nameLocal: 'Ley que crea el Sistema de Complemento Nutricional y Control Sanitario en las Escuelas', instrument: { type: 'law', reference: 'Ley 1443/1999' }, yearStart: 1999, yearEnd: 2014, active: false, types: ['school-feeding'], pops: ['primary'], summary: 'Created a system of nutrition supplements and health checks for students in the first level of public schools.', yearUrl: BACN('1593/ley-n-1443-crea-el-sistema-de-complemento-nutricional-y-control-sanitario-en-las-escuelas'), yearExpect: ['Fecha de Promulgación: 29-06-1999', 'Créase el “Sistema de Complemento Nutricional y Control Sanitario en las Escuelas”'], statusUrl: L5210, statusExpect: ['Quedan derogadas la Ley', '1443/99, la Ley'], note: 'Ended: article 13 of Ley 5210/2014 repeals it as an amendment of Ley 806/95.' },
  { name: 'Secondary Education Improvement Project', nameLocal: 'Proyecto de Mejoramiento de la Educación Secundaria', instrument: { type: 'program', reference: 'World Bank loan 3941-PA (P007923); Ley 804/1996' }, yearStart: 1995, yearEnd: 2001, active: false, types: ['curriculum', 'infrastructure', 'teacher-reform'], pops: ['secondary', 'teachers'], summary: 'Funded textbooks, teacher and principal training, school upgrades and the Education Ministry\'s information systems for secondary education, with a World Bank loan.', urls: [L804], yearUrl: WB('P007923'), yearExpect: ['1995-09-14', 'P007923'], statusUrl: WB('P007923'), statusExpect: ['"status":"Closed"', '12/31/2001'], note: 'World Bank board approval 14 September 1995, closed 31 December 2001. Congress approved the loan by Ley 804, promulgated 11 January 1996.' },
  { name: 'National Agency for the Evaluation and Accreditation of Higher Education Law', nameLocal: 'Ley de creación de la Agencia Nacional de Evaluación y Acreditación de la Educación Superior', acronym: 'ANEAES', instrument: { type: 'law', reference: 'Ley 2072/2003' }, yearStart: 2003, active: true, types: ['assessment', 'governance'], pops: ['tertiary'], summary: 'Creates the National Agency for the Evaluation and Accreditation of Higher Education to assess and accredit the academic quality of higher education institutions and programs.', urls: [BACN('2636/ley-n-2072-creacion-de-la-agencianacional-de-evaluacion-y-acreditacion-de-la-educacion-superior')], yearUrl: BACN('2636/ley-n-2072-creacion-de-la-agencianacional-de-evaluacion-y-acreditacion-de-la-educacion-superior'), yearExpect: ['Fecha de Promulgación: 13-02-2003', 'Créase la Agencia Nacional de Evaluación y Acreditación de la Educación Superior'], statusUrl: IP26, statusExpect: ['la ANEAES registró'], note: 'Status: the 2026 presidential report reports the agency\'s accreditations in the period.' },
  { name: 'Education Reform Project with Emphasis on Secondary Education', nameLocal: 'Proyecto de Reforma Educativa con Énfasis en la Educación Media', instrument: { type: 'program', reference: 'World Bank loan 7190-PA (P073526); Ley 2408/2004' }, yearStart: 2003, yearEnd: 2009, active: false, types: ['governance', 'access'], pops: ['secondary', 'low-income'], summary: 'Funded better planning and management of the education system and, in secondary education, teacher training, materials and scholarships for poor students, with a World Bank loan.', urls: [L2408], yearUrl: WB('P073526'), yearExpect: ['2003-07-31', 'P073526'], statusUrl: WB('P073526'), statusExpect: ['"status":"Closed"', '12/30/2009'], note: 'World Bank board approval 31 July 2003, closed 30 December 2009. Congress approved the loan by Ley 2408/2004.' },
  { name: 'Free Public Higher Education Admission and Undergraduate Studies Law (Arancel Cero)', nameLocal: 'Ley que establece la gratuidad de los cursos de admisión y de grado en todas las universidades públicas del país', instrument: { type: 'law', reference: 'Ley 6628/2020; Decreto 4734/2021' }, yearStart: 2020, active: true, types: ['higher-ed-access', 'financing'], pops: ['tertiary', 'low-income'], summary: 'Waives admission and degree course fees at public universities and designated institutes for graduates of public or subsidized secondary schools and people who meet vulnerability criteria.', urls: [L6628], yearUrl: L6628, yearExpect: ['Fecha de Promulgación: 19-10-2020', 'ESTABLECE LA GRATUIDAD DE LOS CURSOS DE ADMISIÓN'], statusUrl: L7264, statusExpect: ['MODIFICA LA LEY Nº 6628/2020'], note: 'Status: Ley 7264/2024 amends it, so it is in force.' },
  { name: 'Paraguay Government Scholarships Program', nameLocal: 'Programa Becas Gobierno del Paraguay', instrument: { type: 'program' }, yearStart: 2024, active: true, types: ['higher-ed-access'], pops: ['tertiary', 'low-income'], summary: 'Gives university, technical and teacher training scholarships to high-achieving young people from low-income families, merging awards that Itaipú, Yacyretá and government agencies ran separately.', yearUrl: 'https://www.ip.gov.py/ip/gobierno-otorga-casi-1-000-ofertas-universitarias-tecnicas-y-de-formacion-docente/', yearExpect: ['En la convocatoria 2024, el Gobierno del Paraguay ofrece un total de 5.000 becas a través del Programa Nacional de Becas'], statusUrl: IP26, statusExpect: ['Programa Becas Gobierno del Paraguay'], note: 'Launched in December 2023 with its first call for the 2024 academic year; yearStart is the first year it funds, as for programs that start with operating rules. No creating decree was found.' },

  // Historical national policies and institutions, promulgated or approved by 1969.
  { name: "National College of the Capital", nameLocal: "Colegio Nacional de la Capital", instrument: { type: "law", reference: "Ley de 4 de enero de 1877" }, yearStart: 1877, active: true, types: ["access", "governance", "financing"], pops: ["secondary"], summary: "Creates the National College of the Capital, a public secondary school in Asunción, funded at its founding by an additional 4 percent customs duty.", urls: ["https://www.portalguarani.com/2376_flavio_florentin/17273_historia_de_la_educacion_en_el_paraguay_de_postguerra_1870_a_1920__por_flavio_florentin_.html"], yearUrl: "https://educacion.archivonacional.gov.py/index.php/seccion-educacion?sf_culture=es", yearExpect: ["Colegio Nacional", "4 de enero de 1877"], note: "The National Archive confirms the founding law. The 2026 congressional declaration identifies the present-day school as the same institution. Round 13 second read (present-wrong flag): the instrument is the founding law, not a program; Florentín reproduces the August 1877 law on the college commission, whose article 1 cites the 4 percent customs surcharge set by the law of 4 January 1877 for the college's creation and upkeep.", statusUrl: "https://diputados.gov.py/noticias/noticias/1564", statusExpect: ["Colegio Nacional de la Capital, fundado el 4 de enero de 1877", "2026-03-11"] },
  { name: "Foundation of the National University of Asunción", nameLocal: "Universidad Nacional de Asunción", acronym: "UNA", instrument: {"type": "law", "reference": "Ley de Enseñanza Secundaria y Superior de 24 de septiembre de 1889"}, yearStart: 1889, yearEnd: 1929, active: false, types: ["higher-ed-access", "governance"], pops: ["tertiary"], summary: "Created the National University of Asunción with faculties of law, medicine and mathematics, under a law that also set up a council for secondary and higher education.", yearUrl: "https://www.una.py/la-una-la-primera", yearExpect: ["24 de septiembre del año 1889", "Universidad Nacional de Asunción"], statusUrl: "https://www.una.py/wp-content/uploads/2024/11/Guia-Academica-2023-01-01-2024.pdf", statusExpect: ["Se reforma el régimen universitario, otorgándose autonomía a la Universidad", "1048 del 25 de junio de 1929"], note: "Round 6 second read: the row records the 1889 founding law, not the present university. UNA's own chronology says Ley 1.048 of 25 June 1929 reformed the university regime (autonomy and legal personality); that law has its own row. The National Archive records that the 1889 law created both the Consejo Nacional de Enseñanza Secundaria y Superior and the university. The mathematics faculty did not open at the time." },
  { name: "University Autonomy Law of 1929", nameLocal: "Ley 1.048", instrument: { type: "law", reference: "Ley 1.048" }, yearStart: 1929, yearEnd: 1956, active: false, types: ["governance"], pops: ["tertiary"], summary: "Granted the National University of Asunción autonomy and recognized its legal personality.", yearUrl: "https://www.una.py/wp-content/uploads/2024/11/Guia-Academica-2023-01-01-2024.pdf", yearExpect: ["1048 del 25 de junio de 1929", "Se reforma el régimen universitario"], statusUrl: "https://www.bacn.gov.py/leyes-paraguayas/2613/establece-la-carta-organica-de-la-", statusExpect: ["es una entidad autónoma, de derecho público con personería jurídica", "conforme a la Ley Nº 1048", "Quedan derogadas todas las disposiciones legales que se opongan a la presente Ley"], note: "The 1956 charter recast the university as an autonomous public entity, established its governing bodies and provided for staff transitioning from Law 1.048." },
  { name: "Separation of the Education Ministry", nameLocal: "Decreto-Ley 19.392", instrument: { type: "decree", reference: "Decreto-Ley 19.392/1943; Decreto-Ley 387/1943" }, yearStart: 1943, active: false, types: ["governance"], pops: ["all"], summary: "Created a separate Ministry of Education for the 1943 to 1948 presidential term and assigned it responsibilities previously held with justice and worship.", yearUrl: "https://bicameral.congreso.gov.py/application/files/4716/9362/0297/M12-07.pdf", yearExpect: ["19.392 DEL 13 DE AGOSTO DE 1943", "SE REORGANIZAN LAS SECRETARÍAS DE ESTADO"], note: "The Ministry of Economy and Finance identifies the 1943 reorganization and distribution of duties. The end of the presidential term alone does not date the instrument’s replacement. Round 7: The search found later ministry organization instruments without one naming the 1943 decree-law as the instrument they superseded. Round 9: The MEF institutional report and the 2016 ministry profile reproduce the 1943 origin. The later MEC organic charter supplies a new framework without identifying a provision or effective date superseding the 1943 general reorganization." },
  { name: "National University of Asunción Charter of 1956", nameLocal: "Carta Orgánica de la Universidad Nacional de Asunción", instrument: { type: "law", reference: "Ley 356/1956" }, yearStart: 1956, yearEnd: 1987, active: false, types: ["governance"], pops: ["tertiary"], summary: "Established the National University of Asunción as an autonomous public entity and regulated its governing bodies and faculties.", yearUrl: "https://www.bacn.gov.py/leyes-paraguayas/2613/establece-la-carta-organica-de-la-", yearExpect: ["1956", "CARTA ORGANICA DE LA UNIVERSIDAD NACIONAL DE ASUNCION"], statusUrl: "https://www.bacn.gov.py/leyes-paraguayas/725/ley-n-1291-modifica-amplia-y-deroga-disposiciones-de-la-ley-n-356-de-fecha-9-de-julio-de-1956-y-establece-nueva-carta-organica-de-la-universidad-nacional-de-asuncion-br", statusExpect: ["9 DE JULIO DE 1956", "ESTABLECE NUEVA CARTA ORGANICA"], note: "Ley 1.291 issued the successor organic charter while modifying, extending or repealing provisions of Ley 356." },
  { name: "Secondary Education Reform of 1956", nameLocal: "Decreto 24.063", instrument: { type: "decree", reference: "Decreto 24.063/1956" }, yearStart: 1956, yearEnd: 1973, active: false, types: ["governance"], pops: ["secondary"], summary: "Divided secondary education into a three-year basic cycle followed by a three-year upper secondary cycle and provided for phased implementation.", yearUrl: "https://reference-global.com/download/article/10.23870/marlas.492.pdf", yearExpect: ["24.063 de 1956", "Enseñanza Media"], statusUrl: "https://revistas.uptc.edu.co/index.php/historia_educacion_latinamerican/article/download/4372/10506/47780", statusExpect: ["La reforma de 1973 de Innovaciones Educacionales", "introdujo nuevas modalidades de"], note: "Promulgated in 1956 with phased implementation starting in 1957. The education history identifies Innovaciones Educacionales as the successor secondary framework in 1973. An express repeal was not located." },
  { name: "Preprimary and Primary Education Reform of 1957", nameLocal: "Decreto 29.594", instrument: { type: "decree", reference: "Decreto 29.594/1957" }, yearStart: 1957, active: false, types: ["governance", "early-childhood"], pops: ["early-childhood", "primary"], summary: "Approved a new national education plan for preschool and primary school.", yearUrl: "https://reference-global.com/download/article/10.23870/marlas.492.pdf", yearExpect: ["29.594 de 27 de", "septiembre de 1957", "Plan de Actividades Educativas"], note: "The decree is documented in the research literature. The 1973 reform chiefly changed secondary education, so it does not establish the end of the 1957 primary framework. Round 7: The national teacher training history compares the 1973 reforms with the later basic education reforms. It does not identify when the 1957 decree itself ceased to govern preschool and primary education. Round 9: The MEC’s historical journal discusses the curricular changes and the later basic-education reform. Neither it nor the General Education Law dates the end of the 1957 primary and preschool framework." },
  { statusUrl: "https://www.aneaes.gov.py/nomina-de-universidades-del-sector-oficial-y-privado-con-marco-legal-de-aprobacion-para-su-funcionamiento/", statusExpect: ["Universidad Católica","Decreto del P. E. N° 9.350/60","22 de marzo de 1960"], name: "Catholic University Recognition", nameLocal: "Decreto 9.350", instrument: { type: "decree", reference: "Decreto 9.350/1960" }, yearStart: 1960, active: true, types: ["higher-ed-access", "governance"], pops: ["tertiary"], summary: "Recognizes the Catholic University of Our Lady of the Assumption and authorizes it to conduct university studies.", yearUrl: "https://ojs.mec.gov.py/index.php/rpe/article/download/24/267/778?inline=1", yearExpect: ["9350/60", "1960"], note: "The national accreditation agency’s register of legal authorizations continues to list the recognition decree as the university’s authorization to operate." },
  { name: "Paraguay-Brazil Experimental School", nameLocal: "Colegio Experimental Paraguay-Brasil", acronym: "CEPB", instrument: { type: "program", reference: "Convenio Cultural Paraguay-Brasil de 20 de enero de 1964" }, yearStart: 1964, active: true, types: ["access", "governance"], pops: ["primary", "secondary"], summary: "Provides school education through an experimental institution attached to the National University of Asunción and established through cooperation with Brazil.", yearUrl: "https://www.una.py/wp-content/uploads/2024/11/Guia-Academica-2023-01-01-2024.pdf", yearExpect: ["20 de enero de 1964", "Colegio Experimental Paraguay-Brasil"], statusUrl: "https://www.cepb.una.py/web/index.php/home", statusExpect: ["Colegio Experimental Paraguay", "2026"] },
  // Round 8 landmark audit.
  {
    name: "Higher Institute of Education Founding Decree",
    nameLocal: "Decreto Ley N.º 31.003",
    instrument: { type: "decree", reference: "Decreto Ley 31.003" },
    yearStart: 1968,
    yearEnd: 2018,
    active: false,
    types: ["teacher-reform", "governance"],
    pops: ["teachers", "tertiary"],
    summary: "Established a state institute to prepare secondary teachers and education specialists and provide in-service training.",
    yearUrl: "https://inaes.edu.py/institucional/historia/",
    yearExpect: ["31.003", "16 de enero de 1968"],
    statusUrl: "https://inaes.edu.py/institucional/historia/",
    statusExpect: ["Ley Nº 6.223/18", "autonomía y autarquía"],
    note: "The institute history traces the founding decree to the 2018 charter that recast the institute as an autonomous public legal entity.",
  },
  {
    name: "Paraguay 2020 Education Strategy",
    nameLocal: "Paraguay 2020. Enfrentemos el Desafío Educativo",
    instrument: { type: "plan", reference: "Ministerio de Educación y Culto, Paraguay 2020. Enfrentemos el Desafío Educativo" },
    yearStart: 1996,
    yearEnd: 2008,
    active: false,
    types: ["governance", "access", "teacher-reform"],
    pops: ["primary", "secondary", "teachers"],
    summary: "Set objectives for school management, teacher training, infrastructure and learning resources in basic education.",
    yearUrl: "https://idbdocs.iadb.org/wsdocs/getdocument.aspx?docnum=37967667",
    yearExpect: ["Enfrentemos el Desafío Educativo (1996)"],
    statusUrl: "https://idbdocs.iadb.org/wsdocs/getdocument.aspx?docnum=37967667",
    statusExpect: ["actualizando el Plan Paraguay 2020", "(2008)"],
    note: "The IDB completion report describes the 2008 strategic plan as the update to the original education strategy.",
  },
  {
    name: "Higher Education Recognition of the Raúl Peña Institute",
    nameLocal: "Ley N.º 1692",
    instrument: { type: "law", reference: "Ley 1692/2001, amended by Ley 6223/2018" },
    yearStart: 2001,
    active: true,
    types: ["teacher-reform", "governance"],
    pops: ["teachers", "tertiary"],
    summary: "Recognizes the Raúl Peña institute as a state higher education institution, made the autonomous INAES by a 2018 amendment, and lets it offer undergraduate and postgraduate programs in education.",
    yearUrl: "https://www.bacn.gov.py/leyes-paraguayas/10063/ley-n-1692-reconoce-al-instituto-superior-de-educacion-",
    yearExpect: ["1692", "2001", "INSTITUTO SUPERIOR DE EDUCACIÓN"],
    statusUrl: "https://inaes.edu.py/wp-content/uploads/2024/12/ResINAESNro529_ApruebaNormograma.pdf",
    statusExpect: ["1692", "6223", "2024"],
    note: "The 2001 law first granted degree-awarding authority. Ley 6223, promulgated 21 November 2018, amends it: the institute becomes the Instituto Nacional de Educación Superior (INAES), with autonomy, legal personality and its own assets. Round 8 second read: the separate Ley 6223 row was folded into this one as an amending law.",
    acronym: "INAES",
    urls: ["https://inaes.edu.py/institucional/historia/", "https://www.bacn.gov.py/leyes-paraguayas/8913/ley-n-6223-modifica-y-amplia-la-ley-n-169201-que-reconoce-al-instituto-superior-de-educacion-dr-raul-pena-de-la-ciudad-de-asuncion-como-una-institucion-de-educacion-superior"],
  },
  {
    name: "Initial and Preschool Education Improvement Program",
    nameLocal: "Programa de Mejoramiento de la Educación Inicial y Preescolar",
    instrument: { type: "program", reference: "IDB loan 1467/OC-PR (PR0124)" },
    yearStart: 2003,
    yearEnd: 2011,
    active: false,
    types: ["early-childhood", "teacher-reform", "infrastructure"],
    pops: ["early-childhood", "teachers"],
    summary: "Expanded preschool access and supported early childhood teaching, materials and school facilities.",
    yearUrl: "https://idbdocs.iadb.org/wsdocs/getdocument.aspx?docnum=37967667",
    yearExpect: ["PR0124", "02 de julio de 2003", "Programa de Mejoramiento de la Educación Inicial y Preescolar"],
    statusUrl: "https://idbdocs.iadb.org/wsdocs/getdocument.aspx?docnum=37967667",
    statusExpect: ["Fecha actual desembolso final: 26 de junio de 2011", "1467/OC-PR"],
    note: "The IDB project completion report gives the final disbursement date of the closed operation, distinct from the 2013 publication date of the report.",
    acronym: "PMEIP",
  },
  {
    name: "Updated Paraguay 2020 Strategic Education Plan",
    nameLocal: "Plan Estratégico de Educación Paraguay 2020. La Educación Sigue Siendo Compromiso de Todos",
    instrument: { type: "plan", reference: "Ministerio de Educación y Cultura, Plan Estratégico de Educación Paraguay 2020" },
    yearStart: 2008,
    yearEnd: 2009,
    active: false,
    types: ["governance", "access"],
    pops: ["early-childhood", "primary", "secondary"],
    summary: "Updated the education strategy and reset national goals for preschool enrollment, primary school entry and completion of basic and secondary education.",
    yearUrl: "https://idbdocs.iadb.org/wsdocs/getdocument.aspx?docnum=37967667",
    yearExpect: ["La Educación Sigue Siendo Compromiso de Todos (2008)"],
    statusUrl: "https://idbdocs.iadb.org/wsdocs/getdocument.aspx?docnum=37967667",
    statusExpect: ["Plan Nacional de Educación 2024", "Indalecio Cardozo (2009)"],
    note: "The IDB completion report identifies the 2009 Plan Nacional de Educación 2024 as the next approved update to Paraguay’s education strategy.",
  },
  {
    name: "Education Agenda 2013-2018",
    nameLocal: "Agenda Educativa 2013-2018",
    instrument: { type: "plan", reference: "Ministerio de Educación y Cultura, Agenda Educativa 2013-2018" },
    yearStart: 2014,
    yearEnd: 2018,
    active: false,
    types: ["governance", "inclusive-ed", "early-childhood"],
    pops: ["all"],
    summary: "Set national priorities for early childhood, quality assurance, inclusion, higher education and ministry management.",
    yearUrl: "https://periodicos.ufal.br/debateseducacao/article/download/17880/11870/72941",
    yearExpect: ["Agenda Educativa 2013-2018 (MEC, 2014)", "Agenda Educativa"],
    statusUrl: "https://periodicos.ufal.br/debateseducacao/article/download/17880/11870/72941",
    statusExpect: ["Agenda Educativa 2013-2018"],
    note: "The study cites the ministry’s published plan as 2014. Its 2013-2018 term is part of the official title.",
  },
  {
    name: "Upper Secondary Textbooks and Teaching Guides Project",
    nameLocal: "Dotación de textos a estudiantes y guías didácticas a docentes de la educación media",
    instrument: { type: "program", reference: "Fondo para la Excelencia de la Educación y la Investigación, Resolución CAFEEI 29/2015" },
    yearStart: 2015,
    yearEnd: 2021,
    active: false,
    types: ["access"],
    pops: ["secondary", "teachers"],
    summary: "Supplied textbooks, teaching guides and school library materials to public and subsidized private upper secondary schools.",
    yearUrl: "https://feei.gov.py/programas-y-proyectos/dotacion-de-textos-a-estudiantes/",
    yearExpect: ["Dotación de textos a estudiantes", "10 de diciembre de 2015"],
    statusUrl: "https://feei.gov.py/programas-y-proyectos/dotacion-de-textos-a-estudiantes/",
    statusExpect: ["2021", "se aprueba el cierre del proyecto"],
    note: "Round 8 second read: nameLocal is the program title, shortened from the FEEI title (over 150 characters), which continues “de instituciones de gestión oficial y privada subvencionada del Paraguay”. The council resolution is the approving instrument.",
  },
  {
    name: "School Telecommunications Network Project",
    nameLocal: "Construcción de una red de telecomunicaciones para la implementación de las TIC",
    instrument: { type: "program", reference: "Fondo para la Excelencia de la Educación y la Investigación, Resolución CAFEEI 02/2020; executed by MITIC" },
    yearStart: 2020,
    active: true,
    types: ["digital-inclusion", "infrastructure"],
    pops: ["primary", "secondary", "teachers"],
    summary: "Finances school network infrastructure, internet service, technical support and digital skills training.",
    yearUrl: "https://feei.gov.py/programas-y-proyectos/construccion-de-una-red-de-telecomunicaciones-para-el-mejoramiento-de-las-condiciones-de-aprendizaje-y-la-gestion-en-instituciones-educativas-del-paraguay/",
    yearExpect: ["Construcción de una red de telecomunicaciones", "16 de abril de 2020"],
    statusUrl: "https://feei.gov.py/programas-y-proyectos/construccion-de-una-red-de-telecomunicaciones-para-el-mejoramiento-de-las-condiciones-de-aprendizaje-y-la-gestion-en-instituciones-educativas-del-paraguay/",
    statusExpect: ["Avances a septiembre de 2026", "761 establecimientos educativos cuentan con servicio de internet"],
    note: "Round 8 second read: nameLocal is the program title, shortened from the FEEI title (over 150 characters), which continues “en el mejoramiento de las condiciones de aprendizaje y la gestión en instituciones educativas del Paraguay”.",
  },


  // Round 12 period landmark audit.
  {
    name: "Amendment of the Organic Law of the Teaching Profession",
    nameLocal: "Decreto-Ley Nº 6.436",
    instrument: {"type": "decree", "reference": "Decreto-Ley Nº 6.436"},
    yearStart: 1941,
    yearEnd: 2001,
    active: false,
    types: ["teacher-reform", "governance"],
    pops: ["teachers", "primary"],
    summary: "Amended the organic teaching statute, classified primary and normal-school teaching staff and set rules on their employment and retirement.",
    yearUrl: "https://unves.edu.py/application/files/8916/0614/3745/Revista_Cientifica_de_la_UNVES_N_1.pdf",
    yearExpect: ["6.436/41", "25 de abril de 1941"],
    statusUrl: "https://www.bacn.gov.py/leyes-paraguayas/769/establece-el-estatuto-del-educador",
    statusExpect: ["Deróganse el Decreto Ley N° 6436 de fecha 25 de abril de 1941", "Fecha de Promulgación: 13-09-2001"],
    note: "The UNVES history quotes the classification in article 2. Article 66 of the 2001 Education Workers Statute expressly repealed the decree-law. Round 12 second read: the UNVES history and its legislation list describe the decree-law as modifying and extending the Ley Orgánica del Magisterio of 1921, so the name says amendment.",
  },
  {
    name: "Inter-American Cooperative Education Service",
    nameLocal: "Servicio Cooperativo Interamericano de Educación",
    instrument: {"type": "program", "reference": "Decreto-Ley Nº 8.635/1945"},
    yearStart: 1945,
    yearEnd: 1962,
    active: false,
    types: ["tvet", "teacher-reform", "infrastructure"],
    pops: ["primary", "rural", "teachers"],
    summary: "Supported vocational schools, rural teacher training, curriculum materials and school construction through cooperation between Paraguay and the United States.",
    yearUrl: "https://treaties.un.org/doc/publication/unts/volume%20162/v162.pdf",
    yearExpect: ["8635 de fecha 10 de Mayo de 1945", "programa cooperativo de educaci6n en el Paraguay"],
    statusUrl: "https://www.desarrollo.org.py/admin/app/webroot/pdf/publications/01-10-2015-10-50-19-1849350728.pdf",
    statusExpect: ["El SCIDE finalizó en", "1962 y un nuevo proyecto, Desarrollo de la Educación Rural (REDP) tomó su lugar"],
    note: "The UN treaty series identifies the decree-law approving the basic agreement. USAID’s retrospective evaluation reports the service ended in 1962.",
    acronym: "SCIDE",
    urls: ["https://files.eric.ed.gov/fulltext/ED250138.pdf"],
  },
  {
    name: "Rural Education Development Project",
    nameLocal: "Proyecto de Desarrollo de la Educación Rural",
    instrument: {"type": "program", "reference": "Programa de cooperación educativa Paraguay–Estados Unidos (1962)"},
    yearStart: 1962,
    yearEnd: 1967,
    active: false,
    types: ["teacher-reform", "infrastructure", "curriculum"],
    pops: ["primary", "rural", "teachers"],
    summary: "Supported regional education centers, rural classrooms, teacher training and instructional materials under a cooperative agreement with the United States.",
    yearUrl: "https://www.desarrollo.org.py/admin/app/webroot/pdf/publications/01-10-2015-10-50-19-1849350728.pdf",
    yearExpect: ["1962 y un nuevo proyecto, Desarrollo de la Educación Rural (REDP) tomó su lugar"],
    statusUrl: "https://files.eric.ed.gov/fulltext/ED250138.pdf",
    statusExpect: ["Development Project (REDP), a successor", "en 1962' and' 1967", "After dissolution of REDP"],
    note: "Round 12 second read: USAID’s impact evaluation (scanned, OCR text) says the United States funded the REDP from 1962 to 1967 and that cooperation lapsed after its dissolution until 1968, so the row ends in 1967, not with the 1970 loan program. The historical study dates the start to SCIDE’s end in 1962. The 1970 to 1976 USAID loan (526-L-021) that the evaluation is named after is a later project.",
    acronym: "REDP",
    urls: ["https://files.eric.ed.gov/fulltext/ED250138.pdf"],
  },
  {
    name: "National University of Asunción Expansion Project",
    nameLocal: "Proyecto de Expansión de la Universidad Nacional de Asunción",
    instrument: {"type": "program", "reference": "IDB loan 106/TF-PR (PR0062)"},
    yearStart: 1965,
    yearEnd: 1971,
    active: false,
    types: ["infrastructure", "governance"],
    pops: ["tertiary"],
    summary: "Financed university buildings, laboratory and library equipment, and technical assistance for academic and administrative reforms at the National University of Asunción.",
    yearUrl: "https://web.archive.org/web/20240605211206id_/https://publications.iadb.org/publications/english/document/Inter-American-Development-Bank-Sixth-Annual-Report-1965.pdf",
    yearExpect: ["loan of April 8, 1965", "UNIVERSIDAD NACIONAL DE ASUNCION", "provide scientific equipment"],
    statusUrl: "https://web.archive.org/web/20240530094659id_/https://publications.iadb.org/publications/english/document/Inter-american-development-bank-annual-report-1971.pdf",
    statusExpect: ["the projects completed in 1971 were", "University of Asunción in Para"],
    note: "The IDB’s 1965 annual report gives the approval date and components. Its 1971 annual report lists the expansion among the projects completed that year.",
  },

  // Round 13: education instruments of 1800 to 1899.
  {
    name: "Compulsory Primary Schooling Order under Francia",
    nameLocal: "Bando de 1828",
    instrument: { type: "decree", reference: "Bando de 1828 sobre la obligatoriedad de la educación primaria" },
    yearStart: 1828,
    active: false,
    types: ["access", "governance"],
    pops: ["primary"],
    summary: "Made primary education compulsory up to age fourteen and tasked local authorities with checking compliance.",
    yearUrl: "https://scielo.iics.una.py/scielo.php?lang=es&pid=S2414-89382023000100075&script=sci_arttext",
    yearExpect: ["En 1828 emite un Bando", "educación primaria en obligatoria"],
    statusUrl: "https://portalguarani.com/detalles_museos_exposiciones.php?id=27&id_exposicion=335",
    statusExpect: ["1870", "La educación primaria será obligatoria"],
    note: "The period study identifies the 1828 bando. Compulsion was subsequently governed by the 1870 Constitution and 1887 education law. No source identifies the date the order itself ceased to apply.",
  },
  {
    name: "Postwar Reconstruction of Primary Schools",
    nameLocal: "Decreto de 7 de marzo de 1870",
    instrument: { type: "decree", reference: "Decreto de 7 de marzo de 1870 sobre reorganización de las escuelas de instrucción primaria" },
    yearStart: 1870,
    active: false,
    types: ["access", "governance"],
    pops: ["primary"],
    summary: "Ordered the political chiefs to create primary schools in the departments and towns of the Republic and to use state-owned houses for them.",
    yearUrl: "https://www.portalguarani.com/2376_flavio_florentin/17273_historia_de_la_educacion_en_el_paraguay_de_postguerra_1870_a_1920__por_flavio_florentin_.html",
    yearExpect: ["Decreto del 7 de marzo de 1870", "las casas de propiedad fiscal"],
    statusUrl: "https://www.portalguarani.com/2376_flavio_florentin/17273_historia_de_la_educacion_en_el_paraguay_de_postguerra_1870_a_1920__por_flavio_florentin_.html",
    statusExpect: ["REGLAMENTO GENERAL PARA LAS ESCUELAS PÚBLICAS", "23 de Diciembre de 1881", "La Instrucción Primaria y Pública constará de tres grados"],
    note: "Florentín reproduces the 1881 general regulations, which established a school and district-council structure after the postwar emergency regime. No source identifies a formal repeal date for the 1870 decree.",
  },
  {
    name: "Compulsory Primary Education Provision of the 1870 Constitution",
    nameLocal: "Constitución de 1870, art. 8",
    instrument: { type: "law", reference: "Constitución promulgada el 25 de noviembre de 1870, art. 8" },
    yearStart: 1870,
    yearEnd: 1940,
    active: false,
    types: ["access", "governance"],
    pops: ["primary"],
    summary: "Made primary education compulsory and directed Congress to hear annual reports from the responsible minister.",
    yearUrl: "https://portalguarani.com/detalles_museos_exposiciones.php?id=27&id_exposicion=335",
    yearExpect: ["25 de Noviembre de 1870", "La educación primaria será obligatoria"],
    statusUrl: "https://www.bacn.gov.py/leyes-paraguayas/2302/ley-n-2242-promulgacion-de-la-nueva-constitucion-nacional",
    statusExpect: ["2242/1940", "caducidad de la Constitución de 1870"],
    note: "The compilation reproduces the 1870 Constitution and identifies its November promulgation. The 1940 promulgation decree records the termination of the 1870 constitution.",
  },
  {
    name: "Department of Justice, Worship and Public Instruction",
    nameLocal: "Departamento de Justicia, Culto e Instrucción Pública",
    instrument: { type: "law", reference: "Constitución de 1870, art. 104; establecimiento del Departamento de 28 de noviembre de 1870" },
    yearStart: 1870,
    active: false,
    types: ["governance"],
    pops: ["all"],
    summary: "Established the department with responsibility for public instruction alongside justice and religious affairs.",
    yearUrl: "https://educacion.archivonacional.gov.py/index.php/seccion-educacion?sf_culture=es",
    yearExpect: ["Departamento de Justicia, Culto e Instrucción Pública, creado el 28 de noviembre de 1870"],
    statusUrl: "https://www.serpajpy.org.py/upload/pdf/pdf-0a4-Autoritarismo-y-Educacio%CC%81n-Vol.II_.pdf",
    statusExpect: ["Decreto-Ley del 13 de agosto de 1943, que crea el Ministerio de Educación", "Ministerio de Instrucción Pública, Justicia y Culto, primero"],
    note: "The archive dates establishment of the department and the education history traces later reorganizations, including the separate education ministry in 1943. No instrument was located that dates the end of the 1870 departmental organization.",
  },
  {
    name: "Council of Public Instruction",
    nameLocal: "Decreto de 23 de abril de 1872",
    instrument: { type: "decree", reference: "Decreto de 23 de abril de 1872" },
    yearStart: 1872,
    active: false,
    types: ["governance"],
    pops: ["primary", "secondary"],
    summary: "Created a council to direct and standardize primary and secondary education, inspect schools and propose reforms to the government.",
    yearUrl: "https://www.portalguarani.com/2376_flavio_florentin/17273_historia_de_la_educacion_en_el_paraguay_de_postguerra_1870_a_1920__por_flavio_florentin_.html",
    yearExpect: ["23 de Abril de 1872", "El Consejo de Instrucción Pública, creado por Decreto del Gobierno"],
    statusUrl: "https://educacion.archivonacional.gov.py/index.php/seccion-educacion?sf_culture=es",
    statusExpect: ["Consejo de Educación y el Departamento General de Educación", "24 de octubre de 1887", "Consejo Nacional de Educación y la Dirección General de Escuelas", "15 de julio de 1899"],
    note: "The archive traces later governing bodies to the laws of 1887 and 1899. No definitive date for the end of the 1872 council was located.",
  },
  {
    name: "General Regulations for Public Primary Schools",
    nameLocal: "Reglamento General para las Escuelas Públicas",
    instrument: { type: "decree", reference: "Reglamento General para las Escuelas Públicas de 23 de diciembre de 1881" },
    yearStart: 1881,
    active: false,
    types: ["governance", "access"],
    pops: ["primary"],
    summary: "Organized public primary teaching in three grades, made schooling compulsory from age six to fourteen for boys and to twelve for girls, and set admission, method and teacher rules.",
    yearUrl: "https://www.portalguarani.com/2376_flavio_florentin/17273_historia_de_la_educacion_en_el_paraguay_de_postguerra_1870_a_1920__por_flavio_florentin_.html",
    yearExpect: ["REGLAMENTO GENERAL PARA LAS ESCUELAS PÚBLICAS", "23 de Diciembre de 1881", "La Instrucción Primaria y Pública constará de tres grados"],
    statusUrl: "https://www.serpajpy.org.py/upload/pdf/pdf-3b1-Autoritarismo-y-Educacio%CC%81n.-Volumen-I.pdf",
    statusExpect: ["A fines de 1887, entonces, se re-organiza el sistema educativo", "Departamento General de Educación"],
    note: "The 1887 reform reorganized primary administration, including school councils and inspection. No formal repeal date was located for the 1881 regulations.",
  },
  {
    name: "Law School Attached to the National College",
    nameLocal: "Ley de 12 de julio de 1882",
    instrument: { type: "law", reference: "Ley de 12 de julio de 1882" },
    yearStart: 1882,
    yearEnd: 1889,
    active: false,
    types: ["higher-ed-access"],
    pops: ["tertiary"],
    summary: "Created a law school attached to the National College.",
    yearUrl: "https://www.portalguarani.com/efemerides/1406_el_12_de_julio_se_funda_la_escuela_de_derecho_bajo_la_direccion_de_benjamin_aceval.html",
    yearExpect: ["12 de julio de 1882", "Escuela de Derecho"],
    statusUrl: "https://www.serpajpy.org.py/upload/pdf/pdf-0a4-Autoritarismo-y-Educacio%CC%81n-Vol.II_.pdf",
    statusExpect: ["base a la Facultad de Derecho y a la Universidad Nacional de Asunción", "Ley del 24 de setiembre de 1889"],
    note: "Velázquez Seiferheld identifies the school as the basis of the Law Faculty of the National University founded by the law of 24 September 1889.",
  },
  {
    name: "Compulsory Primary Instruction Law",
    nameLocal: "Ley de 10 de junio de 1887",
    instrument: { type: "law", reference: "Ley de 10 de junio de 1887" },
    yearStart: 1887,
    active: false,
    types: ["access"],
    pops: ["primary"],
    summary: "Required primary schooling.",
    yearUrl: "https://portalguarani.com/1059_celsa_speratti__.html",
    yearExpect: ["1887 (junio, 10)", "Se dicta la ley de obligatoriedad de la instrucción primaria"],
    statusUrl: "https://portalguarani.com/1059_celsa_speratti__.html",
    statusExpect: ["precepto modificado y ampliado por la de", "Educación Obligatoria", "1909"],
    note: "The historical chronology dates the original law. Round 13 second read: it says the 1909 Compulsory Education Law modified and extended the precept (precepto modificado y ampliado), not that it repealed or replaced the 1887 law, so 1909 is not used as an end year and yearEnd is left out.",
  },
  {
    name: "General Education Department and School Funding Law",
    nameLocal: "Ley de 24 de octubre de 1887",
    instrument: { type: "law", reference: "Ley de 24 de octubre de 1887" },
    yearStart: 1887,
    active: false,
    types: ["governance", "financing"],
    pops: ["primary"],
    summary: "Centralized school administration, established school councils and inspections, and directed ten percent of proceeds from sales of public lands and yerba mate groves to public instruction.",
    yearUrl: "https://educacion.archivonacional.gov.py/index.php/seccion-educacion?sf_culture=es",
    yearExpect: ["Consejo de Educación y el Departamento General de Educación", "24 de octubre de 1887"],
    statusUrl: "https://educacion.archivonacional.gov.py/index.php/seccion-educacion?sf_culture=es",
    statusExpect: ["Consejo Nacional de Educación y la Dirección General de Escuelas", "15 de julio de 1899"],
    note: "The 1899 law established successor administrative bodies. Velázquez Seiferheld documents the funding and inspection provisions of the 1887 law. No source identifies when all its funding provisions ended.",
    urls: ["https://www.serpajpy.org.py/upload/pdf/pdf-3b1-Autoritarismo-y-Educacio%CC%81n.-Volumen-I.pdf"],
  },
  {
    name: "National Normal School for Male Teachers",
    nameLocal: "Escuela Normal de Maestros",
    instrument: { type: "decree", reference: "Resolución del Consejo de Educación de 21 de febrero de 1896 (planes de estudio y apertura de la Escuela Normal de Maestros)" },
    yearStart: 1896,
    active: false,
    types: ["teacher-reform", "access"],
    pops: ["teachers"],
    summary: "Created a national normal school for male teachers in Asunción with 40 scholarships, under study plans approved by the Education Council.",
    yearUrl: "https://www.portalguarani.com/672_mary_monte_de_lopez_moreira/14369_adela_y_celsa_speratti__pioneras_del_magisterio_nacional_2011__autora_mary_monte_de_lopez_moreira.html",
    yearExpect: ["21 de febrero de 1896", "Escuela Normal de Maestros", "40 becas"],
    statusUrl: "https://www.redalyc.org/pdf/184/18426920002.pdf",
    statusExpect: ["Ambas escuelas fueron unificadas en un único instituto en 1909"],
    note: "Monte de López Moreira cites the approval and creation in February. García dates the merger in 1909 without naming the merger instrument, so no end year is assigned.",
  },
  {
    name: "National Normal School for Women Teachers",
    nameLocal: "Escuela Normal de Maestras",
    instrument: { type: "decree", reference: "Aprobación del Poder Ejecutivo de 7 de marzo de 1896" },
    yearStart: 1896,
    active: false,
    types: ["teacher-reform", "access"],
    pops: ["teachers", "women-girls"],
    summary: "Established a national normal school to prepare women for the teaching profession.",
    yearUrl: "https://www.portalguarani.com/672_mary_monte_de_lopez_moreira/14369_adela_y_celsa_speratti__pioneras_del_magisterio_nacional_2011__autora_mary_monte_de_lopez_moreira.html",
    yearExpect: ["7 de marzo de ese mismo año", "fundación de la Escuela Normal de Maestras", "21 de febrero de 1896"],
    statusUrl: "https://www.redalyc.org/pdf/184/18426920002.pdf",
    statusExpect: ["Ambas escuelas fueron unificadas en un único instituto en 1909"],
    note: "Monte de López Moreira distinguishes executive approval from a formal decree-law. García dates the merger in 1909 without naming the merger instrument.",
  },
  {
    name: "National Education Council and Schools Directorate",
    nameLocal: "Ley de 15 de julio de 1899",
    instrument: { type: "law", reference: "Ley de 15 de julio de 1899" },
    yearStart: 1899,
    active: false,
    types: ["governance"],
    pops: ["primary"],
    summary: "Created the National Education Council and the General Directorate of Schools to direct and administer primary education.",
    yearUrl: "https://educacion.archivonacional.gov.py/index.php/seccion-educacion?sf_culture=es",
    yearExpect: ["Consejo Nacional de Educación y la Dirección General de Escuelas", "15 de julio de 1899"],
    statusUrl: "https://www.serpajpy.org.py/upload/pdf/pdf-0a4-Autoritarismo-y-Educacio%CC%81n-Vol.II_.pdf",
    statusExpect: ["Decreto No. 3422 del 6 de agosto de 1936", "las funciones del Consejo Nacional de Educación, estructura que finalmente desaparecería", "se suprimió definitivamente el Consejo Nacional de Educación"],
    note: "Decree 3.422 suppressed the council in 1936 and Decree 2.707 restored its functions in 1937. The study ties final suppression to measures in 1942 and separately to the creation of the ministry in 1943. It does not give one final date for both offices.",
  },

  // Round 14: education landmarks and founding instruments.
  { name: "Teaching Career Scale Law", nameLocal: "Ley Nº 416 de 1973", instrument: { type: "law", reference: "Ley Nº 416, de 2 de noviembre de 1973"}, yearStart: 1973, yearEnd: 2001, active: false, types: ["teacher-reform", "governance"], pops: ["teachers"], summary: "Set a new salary scale for teachers that tied pay increases to in-service training, rural or frontier service and community activities, until the 2001 Educator Statute repealed it.", urls: ["https://documents1.worldbank.org/curated/en/943421468057264535/pdf/multi-page.pdf"],
    yearUrl: "https://documents1.worldbank.org/curated/en/671961468914135452/pdf/multi-page.pdf", yearExpect: ["Law 416", "1973", "Docente"],
    statusUrl: "https://www.bacn.gov.py/leyes-paraguayas/769/ley-n-1725-establece-el-estatuto-del-educador", statusExpect: ["Deróganse el Decreto Ley", "Ley N° 416", "dos mil uno"],
    note: "Article 66 of the 2001 Educator Statute expressly repealed Law 416/1973." },
  { name: "National Institute for Persons with Disabilities Founding Law", nameLocal: "Instituto Nacional de Protección a Personas Excepcionales", instrument: { type: "law", reference: "Ley Nº 780/1979"}, yearStart: 1979, acronym: "INPRO", yearEnd: 2012, active: false, types: ["governance", "inclusive-ed"], pops: ["all"], summary: "Created an institute under the education ministry to coordinate education, rehabilitation and employment services for people with disabilities.", urls: ["https://www.bacn.gov.py/leyes-paraguayas/3133/ley-n-780-crea-el-instituto-nacional-de-proteccion-a-personas"],
    yearUrl: "https://www.pj.gov.py/ebook/libros_files/Digesto%20normativo%20de%20Derecho%20de%20Familia%20-%20Tomo%20II%20volumen%20I.pdf", yearExpect: ["LEY N° 780/79", "Instituto Nacional de Protección a Personas Excepcionales", "1979"],
    statusUrl: "https://www.bacn.gov.py/leyes-paraguayas/3132/crea-la-secretaria-nacional-por-los-derechos-humanos-de-las-personas-con-discapacidad-senadis", statusExpect: ["expresamente la Ley N° 780/79", "pasará a depender"],
    note: "Law 4.720/2012 created SENADIS, transferred INPRO’s personnel and property, and expressly repealed Law 780/1979." },
  { name: "Universities Law of 1980", nameLocal: "Ley Nº 828 de 1980", instrument: { type: "law", reference: "Ley Nº 828, de 18 de noviembre de 1980"}, yearStart: 1980, yearEnd: 1993, active: false, types: ["governance", "higher-ed-access"], pops: ["tertiary"], summary: "Set the national rules for establishing universities and defined their autonomy, purposes and oversight.", urls: ["https://upe.edu.py/docs/marco_legal/ley-828-de-universidades.pdf"],
    yearUrl: "https://digestolegislativo.gov.py/detalles&id=4656", yearExpect: ["Ley Nº 828", "18 de noviembre de 1980"],
    statusUrl: "https://www.bacn.gov.py/leyes-paraguayas/717/de-universidades", statusExpect: ["Derógase la Ley Nº 828/80", "mil novecientos noventa y tres"],
    note: "Article 22 of Law 136/1993 expressly repealed Law 828/1980." },
  { name: "National Literacy Plan 1983-1994", nameLocal: "Plan Nacional de Alfabetización Por un Paraguay sin analfabetos", instrument: { type: "plan", reference: "Plan Nacional de Alfabetización 1983-1994, Ministerio de Educación y Culto"}, yearStart: 1983, yearEnd: 1994, active: false, types: ["adult-ed", "tvet"], pops: ["all"], summary: "Framed adult literacy as the initial stage of a broader adult education process, under a national plan for 1983 to 1994.", urls: [],
    yearUrl: "https://siteal.iiep.unesco.org/sites/default/files/sit_accion_files/800.pdf", yearExpect: ["1983-1994", "Por un Paraguay sin analfabetos"],
    statusUrl: "https://realidad-de-la-ayuda.s3.amazonaws.com/uploads/document/file/296/2013_rpb_prodepa_evaluacion_final_15_de_marzo_2013conanexo.pdf", statusExpect: ["Plan Nacional de Alfabetización 1983/1994", "Por un Paraguay sin analfabetos"],
    note: "The ministry’s adult-education chronology places the plan in 1983–1994, and the bilateral PRODEPA evaluation identifies those years as the plan’s term." },
  { name: "Education Development Plan 1983-1994", nameLocal: "Plan de Desarrollo Educacional 1983-1994", instrument: { type: "plan", reference: "Plan de Desarrollo Educacional 1983-1994, Ministerio de Educación y Culto, edición de 1984"}, yearStart: 1984, yearEnd: 1994, active: false, types: ["governance", "access"], pops: ["all"], summary: "Stated the aims and general objectives of Paraguayan education for each level and proposed regionalizing its administration, a reform that was not carried out.", urls: ["https://portalguarani.com/590_dionisio_gonzalez_torres__/20072_la_reforma_del_sistema_educacional__por_dionisio_m_gonzalez_torres__ano_1990.html"],
    yearUrl: "https://bibliotecanacional.gov.py/wp-content/uploads/2016/06/Libro-washington-ashwell.pdf", yearExpect: ["Plan de Desarrollo Educacional 1983-1994", "MEC, 1984"],
    statusUrl: "https://portalguarani.com/590_dionisio_gonzalez_torres__/20072_la_reforma_del_sistema_educacional__por_dionisio_m_gonzalez_torres__ano_1990.html", statusExpect: ["Plan de Desarrollo Educacional", "1983-1994"],
    note: "The national library bibliography lists the ministry’s plan as a 1984 preliminary edition; González Torres (1990) also calls it the plan of 1983, and no approval instrument was found, so the year is the earliest dated edition. The preceding decree of 1983 approved system objectives. The titled term ended in 1994." },
  // Round 14 second read: Ley 1265/1987 (SNPP) removed as a duplicate. It amends Ley 253/1971, which
  // created the same service with the same mandate; the 1971 entry already covers SNPP under its amended rules.

  // Round 16 recoveries.
  {
    name: "Secondary and Commercial Education Regulations",
    nameLocal: "Decreto Nº 11.089",
    instrument: {"type": "decree", "reference": "Decreto Nº 11.089 de 1942"},
    yearStart: 1942,
    active: false,
    types: ["governance", "tvet"],
    pops: ["secondary"],
    summary: "Regulated secondary and commercial schooling, including school administration, teachers’ duties, and student discipline.",
    yearUrl: "https://books.google.com/books/about/Decreto_no_11_089_por_el_cual_se_estable.html?id=vHS7AAAAIAAJ",
    yearExpect: ["Decreto no. 11.089", "1942"],
    statusUrl: "https://periodicos.uem.br/ojs/index.php/Dialogos/article/download/45760/pdf/",
    statusExpect: ["El decreto que lo derogó, en 2003", "derogación del decreto 11089/42"],
    note: "The digitized official publication dates the decree to 1942. Velázquez Seiferheld documents its repeal in 2003 after continued application in the early 2000s, but does not name the repealing decree, and none was found (Decree 468/2003, which regulates Law 1725, was not shown to repeal it). The end year is left out until the repealing decree is named.",
  },
  {
    name: "National School of Physical Education",
    nameLocal: "Escuela Nacional de Educación Física",
    instrument: {"type": "decree", "reference": "Decreto-Ley Nº 22.458, de 9 de octubre de 1947"},
    yearStart: 1947,
    active: true,
    types: ["governance", "teacher-reform", "tvet"],
    pops: ["tertiary", "teachers"],
    summary: "Creates the National School of Physical Education as a higher education institution for physical education teachers and sports technicians, within a reorganization of the ministry’s physical education offices.",
    yearUrl: "https://enef.edu.py/v2/index.php/la-institucion/",
    yearExpect: ["22.458 del 9 de octubre de 1947", "establecimiento de Enseñanza Superior"],
    statusUrl: "https://enef.edu.py/v2/index.php/historia/",
    statusExpect: ["En 1947, mediante el Decreto Ley N° 22.458", "Actualmente, la ENEF es una institución de educación superior"],
    note: "The school was founded on 28 August 1943 by the armed forces; Decree-Law 22.458 of 9 October 1947 reorganized the ministry’s physical education, sports and scouting offices and created the school as a higher education establishment, so it is the creating public instrument. No consolidated text is online: active status rests on the school’s current pages and a congressional technical report that cite the decree-law as its founding instrument, and on the school’s operation under the Education Ministry (since 2005 under the Higher Education Directorate).",
    urls: ["https://silpy.congreso.gov.py/web/descarga/informetecnicojuridico-101804?preview="],
  },
  {
    name: "Public Instruction Mandate of the Literary Patriotic Society",
    nameLocal: "Sociedad Patriótica Literaria",
    instrument: {"type": "decree", "reference": "Bando de 6 de enero de 1812 y acuerdo de 8 de enero de 1812 de la Junta Superior Gubernativa"},
    yearStart: 1812,
    active: false,
    types: ["governance"],
    pops: ["all"],
    summary: "Entrusted the Literary Patriotic Society with directing public instruction under Paraguay’s first governing junta.",
    yearUrl: "https://cultura.gov.py/2011/05/el-bando-del-6-de-enero-de-1812/",
    yearExpect: ["8 de enero de 1812", "corporación a la que se encomendó la dirección de la instrucción pública"],
    statusUrl: "https://cultura.gov.py/2011/05/el-bando-del-6-de-enero-de-1812/",
    statusExpect: ["La Sociedad Patriótica Literaria tuvo vida efímera"],
    note: "The bando set out the Junta’s project and the subsequent meeting founded the society. The National Secretariat of Culture documents its brief existence but gives no dissolution date.",
  },
];

await author({ country: 'paraguay', label, dup: DUP, drop: DROP, kept: K, gaps: G });
