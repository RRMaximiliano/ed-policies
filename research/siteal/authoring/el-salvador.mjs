// Authoring table for El Salvador: node research/siteal/authoring/el-salvador.mjs
// Writes research/siteal/{triage,entries,gaps,held}/el-salvador.json through scripts/siteal/author.mjs,
// which refuses URLs that are not in research/siteal/sources/el-salvador.json with status 200 and
// holds any row without a yearUrl or statusUrl.
//
// Source notes for this country:
// - www.mined.gob.sv, diariooficial.gob.sv, presidencia.gob.sv, mh.gob.sv and transparenciafiscal.gob.sv
//   answered 403 to every request from this run, so no MINED web page or gazette PDF is cited directly.
//   A Wayback Machine copy (web.archive.org) of a ministry document is cited by its archive URL.
// - The Asamblea Legislativa has a page per law (asamblea.gob.sv/leyes-y-decretos/view/<n>) with the
//   issue date and gazette, and a consolidated text whose "Indice legislativo" ends with the date of
//   its last update. The page is the year source; the consolidated text is the status source.
// - transparencia.gob.sv serves institution documents at descarga_archivo.php?id=<base64 of the
//   document number>. Old links of the form /institutions/<inst>/documents/<n>/download now 404, but
//   the same <n> works through the new URL.
// - MINEDUCYT has not posted an annual report (Memoria de Labores) after 2018-2019 on that portal. The
//   current-status sources are its Plan Operativo Institucional 2026 (POI26, December 2025), which
//   names the programs it funds in 2026, and the Instituto Crecer Juntos documents of 2025-2026.
import { author } from '../../../scripts/siteal/author.mjs';

const AL = (n) => `https://www.asamblea.gob.sv/leyes-y-decretos/view/${n}`;
const ALPDF = (id) => `https://www.asamblea.gob.sv/sites/default/files/documents/decretos/${id}.pdf`;
const TR = (b64) => `https://transparencia.gob.sv/descarga_archivo.php?id=${b64}`;
const SF = (file) => `https://siteal.iiep.unesco.org/sites/default/files/sit_accion_files/${file}`;

// Consolidated law texts (Asamblea Legislativa).
const LGE96 = ALPDF('286AEF6E-8543-4202-85E2-6A8EDFEC8C24'); // Ley General de Educacion, updated 12/03/2025
const LCD96 = ALPDF('C9B2876B-7B3D-4C4D-BA54-D9A6398C81E6'); // Ley de la Carrera Docente, updated 20/01/26
const LES04 = ALPDF('70AF207C-8530-4D66-B71C-6C599C212FC9'); // Ley de Educacion Superior, updated 29/09/26
const ISBM07 = ALPDF('B2D833B7-FFFB-426E-AF96-EFB1E586DCAC'); // Ley del ISBM (Art. 85 repeals the 1971 assistance law)
const INCAF23 = ALPDF('100EA274-AEDC-4F78-BEAE-FEC6B39EDE23'); // Ley del INCAF (Art. 31 repeals the 1993 law)
const CJ22 = ALPDF('4170219E-AF5B-458E-98AA-F6F69730A982'); // Ley Crecer Juntos (Art. 288 repeals LEPINA and the salas cuna law)
const VASO13 = ALPDF('7B0681A1-EA9F-4677-BA6A-B5AD2CB532FA'); // Ley del Programa de Vaso de Leche Escolar, indexed 19/03/21
const UES99 = ALPDF('6030A8A7-31CB-4340-993C-6886B6AC2F45'); // Ley Organica de la Universidad de El Salvador

// Other sources.
const AG1924 = 'https://icj.gob.sv/wp-content/uploads/2025/01/AG50B31.pdf'; // Agenda Nacional de Primera Infancia 2019-2024
const FLA25 = 'https://www.fairlabor.org/wp-content/uploads/2025/10/Issue-Brief_El-Salvador-childcare-requirements_Espanol_10.2.25.pdf';
// MINEDUCYT AVANZO 2025 information document; mined.gob.sv answers 403, so the Wayback Machine copy is cited.
const AV25 = 'https://web.archive.org/web/20251027225816/https://www.mined.gob.sv/avanzo/2025/Documento%20Informativo%20AVANZO%202025_VF.pdf';

// Current documents on transparencia.gob.sv.
const POI26 = TR('NjUzOTI3'); // MINEDUCYT Plan Operativo Institucional 2026 (December 2025)
const ICJ_PEI = TR('NjQ1MDgy'); // Instituto Crecer Juntos, Plan Estrategico Institucional 2025-2029
const ICJ_AGENDA = TR('NjI5ODY2'); // Agenda Nacional de Primera Infancia 2025-2029
const ICJ_JUEGO = TR('NTY3Mjc1'); // Estrategia Nacional del Juego, first edition August 2023
const CES_ACTA = TR('MzgwODU0'); // MINED: Consejo de Educacion Superior minutes 20-21 (January 2020)
const CDA_SERVICE = TR('NjYxMzc3'); // MINEDUCYT service sheet of the accreditation commission (listed 2026)
const DE54 = TR('NTI2MTE5'); // Casa Presidencial: Decreto Ejecutivo 54 (Becas Presidenciales Roque Dalton)

function label(url) {
  const h = new URL(url).hostname;
  if (h === 'uca.edu.sv' && url.includes('/historia/el-desarrollo/')) return "Universidad Centroamericana José Simeón Cañas";
  if (h === 'portal.amelica.org' && url.includes('/5394252024/')) return "Revista de História da Educação Matemática (AmeliCA)";
  if (h === 'www.jurisprudencia.gob.sv' && /\/(88942|888CA|89037)\.PDF$/.test(url)) return "Órgano Judicial de El Salvador";
  if (h === "escuela.fgr.gob.sv") return "Diario Oficial (copy hosted by the Fiscalía General)";
  if (h === "fusades.org") return "Fundación Salvadoreña para el Desarrollo Económico y Social";
  if (h === "www.laprensagrafica.com") return "La Prensa Gráfica (contemporaneous report of the ministry launch)";
  if (h === 'www.iadb.org') return 'Inter-American Development Bank';
  if (h === 'www.mangofetch.com') return "MINEDUCYT procurement notice (MangoFetch copy)";
  if (h === 'www.unicef.org') return "UNICEF";
  if (h === "www.camjol.info") return "Realidad y Reflexión (Universidad Francisco Gavidia)";
  if (h === "revistas.uniandes.edu.co") return "Voces y Silencios (Universidad de los Andes)";
  if (h === "documents1.worldbank.org") return "World Bank Documents and Reports";
  if (h === "search.worldbank.org") return "World Bank Projects and Operations";
  if (h === 'memoria.ues.edu.sv' || h === 'genero.ues.edu.sv' || h === 'sites.google.com' && url.includes('/ues.edu.sv/')) return 'Universidad de El Salvador';
  if (h.endsWith('jurisprudencia.gob.sv') && (url.endsWith('/88A30.PDF') || url.includes('number=559664'))) return 'Órgano Judicial de El Salvador';
  if (h === 'es.wikisource.org') return 'Diario Oficial (Wikisource transcription)';
  if (h === 'www.itca.edu.sv') return 'Escuela Especializada en Ingeniería ITCA-FEPADE';
  if (h === 'rd.udb.edu.sv') return 'Universidad Don Bosco (historical study)';
  if (h === 'www.cambridge.org') return 'Journal of Latin American Studies';
  if (h.endsWith('asamblea.gob.sv')) return 'Asamblea Legislativa de El Salvador';
  if (h.endsWith('jurisprudencia.gob.sv') && /\/(F4CA8|BB6D0)\.PDF$/.test(url)) return 'Órgano Judicial de El Salvador';
  if (h === 'transparencia.mh.gob.sv' && url.includes('700-UAIP-IF-2026-15944')) return 'Ministerio de Hacienda';
  if (h === 'www.ungm.org') return 'UNICEF (United Nations Global Marketplace)';
  if (h === 'repositorio.ues.edu.sv') return 'Universidad de El Salvador';
  if (h.endsWith('diarioelsalvador.com')) return 'Diario El Salvador';
  if (h === 'siteal.iiep.unesco.org') return 'SITEAL (IIEP-UNESCO)';
  if (h === 'icj.gob.sv') return 'Instituto Crecer Juntos';
  if (h === 'www.fairlabor.org') return 'Fair Labor Association';
  if (h === 'web.archive.org' && url.includes('mined.gob.sv')) return 'MINEDUCYT (Wayback Machine copy)';
  if (h === 'transparencia.gob.sv') {
    if ([ICJ_PEI, ICJ_AGENDA, ICJ_JUEGO].includes(url)) return 'Instituto Crecer Juntos (Portal de Transparencia)';
    if (url === DE54) return 'Presidencia de la República (Portal de Transparencia)';
    return 'MINEDUCYT (Portal de Transparencia)';
  }
  return 'Gobierno de El Salvador';
}

// ---------- triage ----------
// duplicateOf: an existing catalog id, or the nid of another kept SITEAL record.
const DUP = {
  739: ['el-salvador-comunidades-solidarias', 'Same program as the documented Comunidades Solidarias entry.'],
  3399: [5148, 'The 2018 proposal of the National Higher Education Policy, adopted with updates in 2021; kept once as nid 5148.'],
  3958: [4423, 'Same document as nid 4423 (the 2020 gender equity policy and its 2020-2025 implementation plan); kept once as nid 4423.'],
};
const DROP = {
  295: ['incidental', 'General child protection law (LEPINA); education is one right among many.'],
  298: ['incidental', 'Action plan of the general child protection policy.'],
  299: ['incidental', 'General child protection policy 2013-2023.'],
  301: ['incidental', 'General five-year national development plan 2014-2019.'],
  304: ['incidental', 'Full national constitution.'],
  733: ['incidental', 'Gender violence program; education is one area.'],
  737: ['incidental', 'Domestic violence law.'],
  1035: ['incidental', 'Parenting and violence prevention program of the child protection institute (ISNA); it does not provide education or care services.'],
  2546: ['incidental', 'Health ministry norm on care for victims of violence.'],
  2547: ['incidental', 'Teen pregnancy prevention strategy; education is one line of action.'],
  2548: ['not-policy-instrument', 'The attached document is a diagnostic and proposal text tied to the 2019 Plan Cuscatlan campaign platform; no adopted plan with this name was found.'],
  2989: ['incidental', 'Science and technology law that does not govern higher education.'],
  3380: ['incidental', 'Open government action plan 2018-2020.'],
  3381: ['not-policy-instrument', 'Annual institutional operating plan of the education ministry for 2020.'],
  3383: ['incidental', 'Regional policy of the Central American education ministers council (SICA), not a national instrument.'],
  3385: ['incidental', 'Internal gender equality plan of the child protection institute (ISNA).'],
  3400: ['incidental', 'National policy on violence against women.'],
  3401: ['incidental', 'General disability plan; education is one area.'],
  3406: ['incidental', 'Reading and libraries plan of the culture secretariat (cultural policy).'],
  3910: ['incidental', 'National innovation, science and technology policy.'],
  4296: ['incidental', 'General youth law.'],
  4363: ['incidental', 'Law on violence against women.'],
  4370: ['not-policy-instrument', 'Internal quality management policy of the higher education directorate.'],
  4405: ['not-policy-instrument', 'Assessment guidance document for teachers from the mid-2000s (competency-based evaluation), not a program; the 2021 year in SITEAL is not supported by the document.'],
  4560: ['incidental', 'General child protection law (Ley Crecer Juntos) that replaced LEPINA; education is one right among many. Its repeal of the 2018 workplace day-care law is used in the gap check.'],
  4561: ['not-policy-instrument', 'Annual institutional operating plan of the education ministry for 2023.'],
  4562: ['incidental', 'National women\'s policy 2011-2014.'],
  5149: ['incidental', 'General national digital agenda 2020-2030.'],
  5152: ['budget-or-fiscal', 'National budget law for 2025.'],
  5153: ['incidental', 'Community centers for reading, art, culture and technology run by the social fabric directorate; the attached files are user surveys.'],
  5154: ['incidental', 'Decree creating a general national development council.'],
  5155: ['not-policy-instrument', 'Annual institutional operating plan of the education ministry for 2025.'],
  5158: ['not-policy-instrument', 'EU Erasmus+ capacity-building project (DUALELS, 2024-2028) coordinated by the University of Novi Sad, not a government program.'],
  5177: ['incidental', 'Equal opportunity policy for women 2024-2034; education is one of 15 areas.'],
};

// ---------- kept SITEAL records ----------
const K = [
  { nid: 296, name: 'General Education Law (1996)', nameLocal: 'Ley General de Educación', instrument: { type: 'law', reference: 'Decreto Legislativo 917, D.O. 242, Tomo 333, 21/12/1996' }, yearStart: 1996, active: true, types: ['governance'], pops: ['all'], summary: 'Sets the aims of national education, defines its levels and modalities, and regulates education provided by public and private institutions.', yearUrl: AL(3309), yearExpect: ['LEY GENERAL DE EDUCACIÓN', '21/12/1996'], statusUrl: LGE96, statusExpect: ['LEY GENERAL DE EDUCACIÓN', '12/03/2025'], note: 'Status: the Asamblea consolidated text was last updated 12/03/2025.' },
  { nid: 300, name: 'National Education Plan in Function of the Nation 2014-2019', nameLocal: 'Plan Nacional de Educación en Función de la Nación 2014-2019', instrument: { type: 'plan' }, yearStart: 2015, yearEnd: 2019, active: false, types: ['governance', 'teacher-reform'], pops: ['all'], summary: 'Set nine strategic lines for 2014-2019, including a national teacher training system, early childhood education, a national evaluation system and adult education.', statusUrl: SF('plan_nacional_de_educacion_en_funcion_de_la_nacion_2014-2019.pdf'), statusExpect: ['Plan Nacional de Educación en Función de la Nación', 'Gestión 2014 2019'], yearUrl: "https://www.laprensagrafica.com/elsalvador/MINED-presenta-el-Plan-Nacional-de-Educacion-20150701-0032.html", yearExpect: ["MINED presenta el Plan Nacional de Educación", "01 de Julio de 2015", "su plan nacional de educación"], note: "Round 9: The contemporaneous report records the education minister launching the national plan on 1 July 2015 and identifies its nine axes and the teacher training system. The ministry edition gives its 2014-2019 term." },
  { nid: 302, name: 'National Policy on Education and Integral Development for Early Childhood (2010)', nameLocal: 'Política Nacional de Educación y Desarrollo Integral para la Primera Infancia', instrument: { type: 'plan' }, yearStart: 2010, active: false, types: ['early-childhood'], pops: ['early-childhood'], summary: 'Sets ten strategies for education and integral development of children from gestation to age seven, shared by families, communities and state institutions.', yearUrl: SF('politica_nacional_de_educacion_y_desarrollo_integral_para_la_primera_infancia.pdf'), yearExpect: ['Política Nacional de Educación y Desarrollo Integral para la Primera Infancia', 'Primera edición, 2010'], note: "The updated Crecer Juntos policy and the ministry’s early childhood curriculum describe the 2010 policy among predecessor initiatives. Neither explicitly establishes when the earlier policy stopped applying. Second pass: The 2024 Crecer Juntos update places the 2010 policy in its historical account. OECD and early childhood policy reviews describe the transition without dating the replacement of this specific text. Round 7: The ministry's early childhood curriculum groups the 2010 and Crecer Juntos policies as milestones, without dating the retirement of the former. Round 9: The updated 2024 Crecer Juntos policy and MINED curriculum identify the 2010 policy in their chronology. The published transition provisions name the child-protection institutes and laws but give no disposition date for the 2010 education policy." },
  { nid: 303, name: 'Educated El Salvador Plan (2016)', nameLocal: 'Plan El Salvador Educado', instrument: { type: 'plan' }, yearStart: 2016, active: false, types: ['governance'], pops: ['all'], summary: 'Proposes actions on six challenges: school safety, teacher quality, early childhood, universal schooling, higher education and school infrastructure.', yearUrl: SF('plan_el_salvador_educado_2016.pdf'), yearExpect: ['Plan El Salvador Educado', 'Coned 2016'], note: "Searched recent ministry plans, CONED references and the UNESCO project inventory. Later sector plans have a different scope and approval process, and no replacement or recent implementation of the named 2016 plan was located. Second pass: The OECD country review cites a 2016-2026 planning horizon. The title has no fixed term, and no CONED closure or institutionally approved successor for this plan was found. Round 7: UNICEF documents CONED handing over the plan in 2016. The later education-sector reviews do not date its withdrawal or establish current implementation. Round 9: The OECD chronology puts CONED’s last progress report in December 2018. The mining of progress reports and the 2019-2024 ministry plan found no formal transfer of the 2016 plan or later progress under its name." },
  { nid: 726, name: 'School Milk Program Law', nameLocal: 'Ley del Programa de Vaso de Leche Escolar', instrument: { type: 'law', reference: 'Decreto Legislativo 304, D.O. 43, Tomo 398, 04/03/2013' }, yearStart: 2013, active: true, types: ['school-feeding'], pops: ['early-childhood', 'primary', 'secondary'], summary: 'Sets a minimum of two glasses of Salvadoran milk a week for public preschool and basic education students, with the 2026 ministry plan targeting provision from early childhood through upper secondary.', urls: [POI26], yearUrl: AL(1407), yearExpect: ['LEY DEL PROGRAMA DE VASO DE LECHE ESCOLAR', '04/03/2013'], statusUrl: VASO13, statusExpect: ['PROGRAMA DE VASO DE LECHE ESCOLAR', '19/03/21'], note: 'Year: D.O. 43 of 04/03/2013; promulgated 4 March 2013. Status: the Asamblea consolidated text, last indexed 19/03/21, shows no repeal; the MINEDUCYT operating plan for 2026 targets 407,723 students from early childhood to upper secondary with liquid milk.' },
  { nid: 744, name: 'Integrated System of Full-Time Inclusive Schools', nameLocal: 'Sistema Integrado de Escuela Inclusiva de Tiempo Pleno', acronym: 'SI-EITP', instrument: { type: 'program' }, yearStart: 2015, active: false, types: ['extended-day', 'inclusive-ed'], pops: ['primary', 'secondary'], summary: 'Groups nearby schools into integrated systems that extend the school day and adapt the curriculum to include all students.', note: "Searched the World Bank’s project completion record and official gazette. The 2011 cooperation agreement covers a related project and the Bank reports closure of its own financing. The system-wide rollout and closure remain unverified. Second pass: The technical overview and a UTEC study point to pilot implementation from 2011 and later expansion. FOMILENIO and World Bank project timelines do not date authorization or the end of the integrated model. Round 7: UNESCO distinguishes the inclusive school model from the later integrated systems. The World Bank's 2011 loan is a separately dated and closed project, and its closure does not establish the national model's end. Round 9: MINED’s 2014-2015 annual report dates the model’s origins to the prior social plan and describes expansion. It gives neither a distinct establishment date nor closure for the national model, which outlasted several pilot and financing phases." },
  { nid: 745, name: 'Presidential Program for School Uniforms, Shoes and Supplies', nameLocal: 'Programa Presidencial de Dotación de Uniformes, Zapatos y Útiles Escolares', instrument: { type: 'program' }, yearStart: 2009, active: true, types: ['access'], pops: ['early-childhood', 'primary', 'secondary'], summary: 'Gives students in public schools, from early education to upper secondary, uniforms, shoes and a school supplies package each year.', yearUrl: SF('programa_presidencial_de_dotacion_de_uniformes_zapatos_y_utiles_escolares.pdf'), yearExpect: ['Paquete Escolar', 'implementado desde 2009'], statusUrl: POI26, statusExpect: ['paquetes escolares'], note: 'Year: Technical Secretariat of the Presidency evaluation (2014) says the program has run since 2009; MINEDUCYT says it was created in response to the 2008 crisis and reached upper secondary in 2015. Status: POI 2026 target of 100% of students with school packages.' },
  { nid: 746, name: 'Social Education Plan "Let\'s Go to School" 2009-2014', nameLocal: 'Plan Social Educativo 2009-2014 "Vamos a la Escuela"', instrument: { type: 'plan' }, yearStart: 2009, active: false, types: ['governance'], pops: ['all'], summary: 'Set the education priorities of the 2009-2014 government, including full-time inclusive schools, school meals, school packages and a new curriculum.', yearEnd: 2014, yearUrl: "https://fusades.org/publicaciones/segundo_ano_de_gobierno_del_presidente_funes_apreciacion_general.pdf", yearExpect: ["octubre de 2009", "“Vamos a la Escuela” 2009-2014"], statusUrl: "https://escuela.fgr.gob.sv/wp-content/uploads/Leyes/Leyes-2/Decreto_60.pdf", statusExpect: ["Plan Social Educativo 2009 - 2014", "Vamos a la Escuela"], note: "Round 9: FUSADES records the ministry’s October 2009 launch and the Gazette identifies the 2009-2014 plan. The later ministry plan ran under a different name. Continued delivery of individual programs does not change the term of the 2009-2014 umbrella plan." },
  { nid: 1018, name: 'Closing the Knowledge Gap Program', nameLocal: 'Programa Cerrando la Brecha del Conocimiento', acronym: 'CBC', instrument: { type: 'program' }, yearStart: 2010, active: false, types: ['digital-inclusion'], pops: ['primary', 'secondary', 'teachers'], summary: 'Equips public schools with technology and trains teachers to use it, starting with the schools with the lowest results.', note: "Searched archived ministry and IDB accounts for the creating instrument and closure. The 2010 vice-ministry material covers a pilot, while later technology provision has a different program name. Second pass: El Salvador’s report to the OAS lists a pilot and its first group of schools. It does not date creation of the wider program or report its closure. Round 7: The searches for the program by title surfaced legacy pilot material and later digital programs with different names. The national launch and closure remain unverified. Round 9: MINED’s 2014-2015 annual report documents implementation beyond the initial pilot. The CIPPEC digital education mapping distinguishes the successor period of computer distribution from CBC but gives no decision closing the named program." },
  { nid: 1029, name: 'National ICT in Education Policy (2014)', nameLocal: 'Política Nacional de TIC en Educación', instrument: { type: 'plan' }, yearStart: 2014, active: false, types: ['digital-inclusion'], pops: ['all'], summary: 'Sets guidelines for technology infrastructure and connectivity, digital curriculum content and teacher training in information technology.', note: "UNESCO’s technology profile dates the policy to 2014, and the original file name suggests a May approval. The policy text does not date approval and the search found no operative repeal or current status source. Second pass: Reviewed the OAS innovation reports and national science and technology reviews. They describe adjacent ICT initiatives and do not date approval or replacement of this specific education policy. Round 7: The UNESCO-hosted policy uses a May 2014 approval date in the filename. The date does not appear as approval in the policy text, and no successor or current use was verified. Round 9: UNESCO’s technology profile links the 2014 policy text and the later digital agenda. The policy PDF file name suggests approval on 23 May, but the document and later agenda do not verify that date or state whether the 2014 instrument still applies." },
  { nid: 1128, name: 'Vocational Training Law (INSAFORP)', nameLocal: 'Ley de Formación Profesional', instrument: { type: 'law', reference: 'Decreto Legislativo 554, D.O. 143, Tomo 320, 29/07/1993' }, yearStart: 1993, yearEnd: 2023, active: false, types: ['tvet'], pops: ['all'], summary: 'Created the Salvadoran Vocational Training Institute (INSAFORP) to direct the national vocational training system until a 2023 law repealed it and created INCAF.', yearUrl: INCAF23, yearExpect: ['Decreto Legislativo n.° 554, de fecha 2 de junio del año 1993'], statusUrl: INCAF23, statusExpect: ['Derogatorias Art. 31', 'Ley de Formación Profesional'], note: 'Year and end: Art. 31 of the 2023 INCAF law repeals Decreto Legislativo 554 of 2 June 1993.' },
  { nid: 2775, name: 'National Teacher Training Institute (creation law)', nameLocal: 'Ley de Creación del Instituto Nacional de Formación Docente', acronym: 'INFOD', instrument: { type: 'law', reference: 'Decreto Legislativo 913, D.O. 42, Tomo 418, 01/03/2018' }, yearStart: 2018, active: true, types: ['teacher-reform'], pops: ['teachers'], summary: 'Creates a public higher education institute attached to the education ministry to train teachers and run teacher evaluation, certification and research.', yearUrl: AL(3352), yearExpect: ['INSTITUTO NACIONAL DE FORMACIÓN DOCENTE', '01/03/2018'], note: "Searched the judiciary’s legal database, legislative records and recent budgets for implementation or repeal of Decreto 913. The original law remains accessible, but current operation of the institute remains unverified. Second pass: A UCA education study reports that the institute’s functions passed to the National Directorate of Teacher Training, which is in the 2026 ministry work plan. The study gives the administration period but no repeal or transfer instrument for Decreto 913. Round 7: Searches for Decreto 913 in legislative and teaching-agency records did not identify a clause ending it or a current instrument applying it. Round 9: The judiciary’s CA50B copy confirms Decree 913. The budget and ministry directory describe teacher training under a directorate. Neither assigns a legal end date or identifies an activity operated by the institute under Decree 913." },
  { nid: 2784, name: 'National In-Service Teacher Training Plan 2015-2019', nameLocal: 'Plan Nacional de Formación de Docentes en Servicio en el Sector Público 2015-2019', instrument: { type: 'plan' }, yearStart: 2015, yearEnd: 2019, active: false, types: ['teacher-reform'], pops: ['teachers'], summary: 'Trained public school teachers in service through specialization courses by subject and level as a first step toward a national teacher training system.', note: 'The 2017 budget report dates launch to January 2015. The ministry’s experience report gives the plan’s titled 2015-2019 term. Searches found no extension of the named plan.', yearUrl: 'https://transparencia.mh.gob.sv/downloads/pdf/700-DGCG-IF-2017-0001.pdf', yearExpect: ['inició en enero de 2015', 'Plan Nacional de Formación de Docentes en Servicio del Sector Público'], statusUrl: 'https://siteal.iiep.unesco.org/sites/default/files/sit_accion_files/11._experiencia_plan_de_formacion_docente_el_salvador_2018.pdf', statusExpect: ['Nacional de Formación de Docentes en Servicio en el Sector Público 2015-2019'] },
  { nid: 2990, name: 'National Strategy for Integral Early Childhood Development (2018)', nameLocal: 'Estrategia Nacional para el Desarrollo Integral de la Primera Infancia', instrument: { type: 'plan' }, yearStart: 2018, active: false, types: ['early-childhood'], pops: ['early-childhood'], summary: 'Sets ten-year goals to coordinate families, the state and society so that children up to age nine get integrated health, education and protection services.', yearUrl: SF('10033.pdf'), yearExpect: ['Estrategia Nacional para el Desarrollo Integral de la Primera Infancia', '31 de mayo de 2018'], note: "The ministry’s curriculum timeline gives the strategy a 2018-2028 horizon. Crecer Juntos and the 2025-2029 early childhood agenda have related aims, but the reviewed texts do not replace the named strategy explicitly or show continued application. Second pass: The OECD country review reports that CONNA implemented the strategy in 2018 and describes the later Crecer Juntos framework. It does not say the named strategy was withdrawn. Round 7: The ministry curriculum and UNICEF early childhood case studies provide a sequence of initiatives, without naming a replacement date for this strategy. Round 9: The 2023 Crecer Juntos implementation model and the 2024 policy update describe the earlier strategy in their background. The Crecer Juntos legislation and 2025-2029 action agenda do not date withdrawal of the 2018 strategy." },
  { nid: 2991, name: 'Let\'s Keep Studying Program', nameLocal: 'Programa Sigamos Estudiando', instrument: { type: 'program' }, yearStart: 2010, active: false, types: ['access', 'tvet'], pops: ['secondary'], summary: 'Gives vocational guidance to students in ninth grade and the last year of upper secondary to help them choose further study.', yearUrl: 'https://fedisal.org.sv/wp-content/uploads/2024/02/Memoria-de-labores-2010.pdf', yearExpect: ['“Sigamos Estudiando”', 'se genera bajo el convenio MINED - FEDISAL', 'agosto a diciembre del 2010'], note: "FEDISAL’s 2010 annual report identifies the MINED-FEDISAL agreement and the first pilot of the named program. Subsequent ministry accounts cover wider implementation, and no closure or later national call was found. Round 7: The 2025–2026 FEDISAL and ministry searches did not yield a program call or a closure instrument for Sigamos Estudiando. Round 9: The FEDISAL and ministry searches found early partner reporting and related vocational guidance. The latest ministry material reviewed did not document deliveries under the program name or a formal close." },
  { nid: 3372, name: 'Higher Education Law (2004)', nameLocal: 'Ley de Educación Superior', instrument: { type: 'law', reference: 'Decreto Legislativo 468, D.O. 216, Tomo 365, 19/11/2004' }, yearStart: 2004, active: true, types: ['governance', 'assessment'], pops: ['tertiary'], summary: 'Regulates higher education and the creation and operation of public and private higher education institutions, including their evaluation and accreditation.', yearUrl: AL(4494), yearExpect: ['LEY DE EDUCACIÓN SUPERIOR', '19/11/2004'], statusUrl: LES04, statusExpect: ['LEY DE EDUCACIÓN SUPERIOR', '29/09/26'], note: 'Status: the Asamblea consolidated text was last updated 29/09/26.' },
  { nid: 3373, name: 'Teaching Career Law', nameLocal: 'Ley de la Carrera Docente', instrument: { type: 'law', reference: 'Decreto Legislativo 665, D.O. 58, Tomo 330, 22/03/1996' }, yearStart: 1996, active: true, types: ['teacher-reform'], pops: ['teachers'], summary: 'Regulates public teaching careers, including pay by training and seniority, and applies to private school teachers in matters outside labor law, with limited application of the teaching register.', yearUrl: AL(3509), yearExpect: ['LEY DE LA CARRERA DOCENTE', '22/03/1996'], statusUrl: LCD96, statusExpect: ['LEY DE LA CARRERA DOCENTE', '20/01/26'], note: 'Status: the Asamblea consolidated text was last updated 20/01/26.' },
  { nid: 3375, name: 'National Teachers\' Assistance Law (1971)', nameLocal: 'Ley de Asistencia del Magisterio Nacional', instrument: { type: 'law', reference: 'Decreto Legislativo 379, D.O. 131, Tomo 232, 18/07/1971' }, yearStart: 1971, yearEnd: 2008, active: false, types: ['teacher-reform'], pops: ['teachers'], summary: 'Provided state aid and unpaid leave to eligible teachers with specified illnesses or other disabling conditions, with private school aid limited to topping up other statutory benefits when applicable.', urls: [SF('10226.pdf')], yearUrl: ISBM07, yearExpect: ['Decreto Legislativo Nº 379, de fecha 6 de julio de 1971'], statusUrl: ISBM07, statusExpect: ['Ley de Asistencia del Magisterio Nacional', 'uno de abril del año dos mil ocho'], note: 'SITEAL titles the record Decreto 379/2007, but the decree is of 6 July 1971 (D.O. of 18 July 1971). Art. 1 of the text SITEAL holds covers tuberculosis, cancer, mental illness, total blindness and any other illness that disables the teacher. Art. 85 of the 2007 Teachers\' Welfare Institute law repealed it from 1 April 2008.' },
  { nid: 3382, name: 'National Education Plan 2021', nameLocal: 'Plan Nacional de Educación 2021', instrument: { type: 'plan' }, yearStart: 2005, yearEnd: 2021, active: false, types: ['governance'], pops: ['all'], summary: 'Set long-term education objectives and policy lines to 2021, linking education to poverty reduction, productive capacity and democracy.', yearUrl: SF('10233.pdf'), yearExpect: ['Plan Nacional de Educación 2021', 'MARZO DE 2005'], statusUrl: SF('10233.pdf'), statusExpect: ['Objetivos educativos de cara al año 2021'], note: 'Year: dated March 2005. Status: the plan\'s own objectives run to 2021.' },
  { nid: 3384, name: 'National Policy for School Coexistence and a Culture of Peace', nameLocal: 'Política Nacional para la Convivencia Escolar y Cultura de Paz', instrument: { type: 'plan' }, yearStart: 2018, active: true, types: ['governance'], pops: ['primary', 'secondary'], summary: 'Sets guidelines for students, teachers, principals and families to prevent violence and build peaceful coexistence in schools.', yearUrl: 'https://siteal.iiep.unesco.org/sites/default/files/sit_accion_files/10235.pdf', yearExpect: ['Política Nacional para la Convivencia Escolar y Cultura de Paz', 'Salvador, El Salv. : MINED, 2018.'], statusUrl: 'https://www.ungm.org/Public/Notice/295783', statusExpect: ['LRPS-2026-9203079', 'actualización de la Política Nacional para la Convivencia Escolar y Cultura de Paz'], note: 'The ministry’s original text has a 2018 first-edition imprint. UNICEF’s April 2026 procurement commissions an update of this exact policy for MINEDUCYT. A 2025 school manual also applies its action areas.' },
  { nid: 3407, name: 'Roque Dalton Presidential Scholarships', nameLocal: 'Becas Presidenciales Roque Dalton', instrument: { type: 'program', reference: 'Decreto Ejecutivo 54, 05/12/2022' }, yearStart: 2022, active: true, types: ['higher-ed-access'], pops: ['tertiary'], summary: 'Gives scholarships to outstanding students and professionals to study higher education in El Salvador or abroad, replacing the FANTEL scholarships.', yearUrl: 'https://www.jurisprudencia.gob.sv/DocumentosBoveda/D/2/2020-2029/2022/12/F4CA8.PDF', yearExpect: ['DECRETO No. 54', 'cinco días del mes de diciembre de dos mil veintidós', '2022', 'Roque Dalton'], statusUrl: 'https://transparencia.mh.gob.sv/downloads/pdf/700-UAIP-IF-2026-15944.pdf', statusExpect: ['PROGRAMA ANUAL DE INVERSIÓN PÚBLICA 2026', 'Presidenciales Roque Dalton 2023-2027'], note: 'Executive Decree 54 was signed in December 2022 and replaced the previous FANTEL scholarship regulation. The finance ministry’s April 2026 public investment execution report lists current spending for the named Roque Dalton scholarships.' },
  { nid: 3741, name: 'Special Regulation of the Higher Education Accreditation Commission', nameLocal: 'Reglamento Especial de la Comisión de Acreditación de la Calidad de la Educación Superior', instrument: { type: 'decree', reference: 'Decreto Ejecutivo 15, D.O. 33, Tomo 378, 18/02/2008' }, yearStart: 2008, active: true, types: ['assessment'], pops: ['tertiary'], summary: 'Regulates the membership and operation of the higher education accreditation commission and the rules to accredit and reaccredit institutions and degree programs.', yearUrl: CES_ACTA, yearExpect: ['Reglamento Especial de la CdA', '29/01/2008'], statusUrl: CDA_SERVICE, statusExpect: ['Reglamento Especial de la Comisión de Acreditación de la Calidad de la Educación Superior'], note: 'SITEAL gives 2018; the decree is dated 29 January 2008 and repealed Decreto Ejecutivo 15 of 2000. Status: the commission\'s service sheet, listed for 2026 on the transparency portal, applies Art. 20 of this regulation.' },
  { nid: 3742, name: 'Education Ministry Strategic Plan 2019-2024', nameLocal: 'Plan Estratégico Institucional 2019-2024', instrument: { type: 'plan' }, yearStart: 2019, yearEnd: 2024, active: false, types: ['governance'], pops: ['all'], summary: 'Set five-year targets for 2019-2024 on learning, teacher training, science and technology, school infrastructure, inclusive schools and ministry reform.', statusUrl: POI26, statusExpect: ['PEI MINEDUCYT 2025-2029'], note: "JICA’s completion report independently dates publication to 2021, but the April 2021 version and cited ministry materials do not establish approval. The 2026 operating plan documents the successor PEI. Second pass: The ministry’s plan credits date the revised text January 2021 and say it was adjusted after the 2020 emergency. That is a dated revision, and no record of the initial approval was found. Round 7: The MINED planning guidance treats the PEI as an existing planning document. It does not identify the date of initial approval. Round 9: La Prensa Gráfica dates the presentation to 11 December 2019. A contemporaneous follow-up from GatoEncerrado says the presentation preceded circulation of the full plan, and the April 2021 version is revised. An adoption date for the operative plan is still missing." },
  { nid: 3743, name: 'Gender Equity and Equality Policy of the Education Ministry (2016)', nameLocal: 'Política de Equidad e Igualdad de Género', instrument: { type: 'decree', reference: 'Acuerdo 15-1257/2016' }, yearStart: 2016, active: false, types: ['inclusive-ed'], pops: ['women-girls'], summary: 'Set education ministry policy on non-discrimination and gender equity through institutional changes, non-sexist education and prevention of gender violence.', statusUrl: 'https://siteal.iiep.unesco.org/sites/default/files/sit_accion_files/politicas_de_genero_mined_editada_0.pdf', statusExpect: ['la presente actualización de la PEIG, para el período septiembre 2020 - octubre 2025', 'Acuerdo No.151257'], note: 'The 2020 ministry text identifies the 2016 authorization and sets out the updated policy that superseded the 2016 edition. This dates the end of the edition, without claiming a separate repeal of its authorizing agreement.', yearUrl: 'https://www.jurisprudencia.gob.sv/DocumentosBoveda/D/2/2010-2019/2016/09/BB6D0.PDF', yearExpect: ['Política de Equidad e Igualdad de Género', 'septiembre 2016'], yearEnd: 2020 },
  { nid: 3745, name: 'Inclusive Education Policy (2010)', nameLocal: 'Política de Educación Inclusiva', instrument: { type: 'plan' }, yearStart: 2010, active: false, types: ['inclusive-ed'], pops: ['all'], summary: 'Sets a policy to make schools receptive to differences and to serve groups that face segregation or exclusion in the education system.', yearUrl: 'https://openjicareport.jica.go.jp/pdf/1000058541.pdf', yearExpect: ['Política de Educación Inclusiva', 'Año de implementación', '2010'], note: "JICA’s 2026 disability profile dates implementation to 2010. The profile summarizes the strategy but does not identify a current activity under it or a formal replacement. Round 7: The 2026 Revista Jiboa article reports replacement by Mi Nueva Escuela but attributes that claim to a 2010 work, which predates the successor. No independently dated replacement of this specific policy was verified. Round 9: The government’s report to the UN Committee on the Rights of the Child describes the policy’s principles and places it in the legal framework. The 2025 UES study treats it as an antecedent and does not establish a current government measure under the 2010 policy." },
  { nid: 3909, name: 'Crecer Juntos National Early Childhood Development Policy 2020-2030', nameLocal: 'Política Nacional de Apoyo al Desarrollo Infantil Temprano Crecer Juntos', instrument: { type: 'plan' }, yearStart: 2020, active: true, types: ['early-childhood'], pops: ['early-childhood'], summary: 'Sets the state\'s policy for care, stimulation, education, health, nutrition and protection of young children, with shared responsibility across sectors.', yearUrl: POI26, yearExpect: ['Política Nacional de Apoyo al Desarrollo Infantil Temprano "Crecer Juntos"', 'Crecer Juntos", 2020'], statusUrl: ICJ_PEI, statusExpect: ['Fortalecer la gestión e implementación de la Política Crecer Juntos'], note: 'Year: the 2026 MINEDUCYT operating plan cites the policy as of 2020. Status: the Instituto Crecer Juntos plan for 2025-2029 sets an objective to strengthen its implementation.' },
  { nid: 3954, name: 'School Feeding and Health Program', nameLocal: 'Programa de Alimentación y Salud Escolar', acronym: 'PASE', instrument: { type: 'program' }, yearStart: 1984, active: true, types: ['school-feeding'], pops: ['early-childhood', 'primary', 'secondary'], summary: 'Provides school meals to students in public schools, from early education to upper secondary, and runs health promotion in schools.', yearUrl: SF('els156751.pdf'), yearExpect: ['Programa de Alimentación y Salud Escolar', 'inició en 1984'], statusUrl: POI26, statusExpect: ['alimentación escolar'], note: 'Year: the ministry\'s 2009-2014 program document says it began in 1984 with World Food Programme support. Status: POI 2026 target of 100% of students with school meals.' },
  { nid: 4093, name: 'Integral Early Childhood Care Program (ISNA)', nameLocal: 'Programa de Atención Integral a la Primera Infancia', instrument: { type: 'program' }, yearStart: 2005, active: false, types: ['early-childhood'], pops: ['early-childhood'], summary: 'Runs early childhood care with health, nutrition, stimulation, education and protection components through the child protection institute (ISNA).', note: "The Crecer Juntos transitional provisions transfer selected centers, staff and ongoing early education projects. They do not date creation or identify the disposition of the named ISNA program. Second pass: The ISNA manual traces the CDI and CBI models and links the named program to the then-current LEPINA. The manual does not date formal launch, and later legislative records do not settle when this program transferred or closed. Round 7: ISNA's archived service sheet specifies the beneficiaries and services. Its operating norm and the transfer provisions still do not establish the launch or the end of this program. Round 9: Crecer Juntos transitional provisions transfer centers and projects. The 2023 implementation model and ISNA service material do not identify a dated launch or transfer for the named ISNA program." },
  { nid: 4423, name: 'Gender Equity and Equality Policy of the Education Ministry (2020 update)', nameLocal: 'Política de Equidad e Igualdad de Género (actualización 2020)', instrument: { type: 'plan' }, yearStart: 2020, yearEnd: 2025, active: false, types: ['inclusive-ed'], pops: ['women-girls'], summary: 'Updates the 2016 policy and sets an implementation plan for 2020-2025 that makes gender equity a cross-cutting priority of the education system.', yearUrl: SF('politicas_de_genero_mined_editada_0.pdf'), yearExpect: ['Política de Equidad e Igualdad de Género', 'El Salvador, 2020'], note: "The 2020 update has a dated implementation plan through 2025. Searched ministry and ISDEMU records for evidence of continuation or replacement of the policy after the implementation plan’s term. Second pass: The updated text distinguishes the policy from its time-limited implementation plan. Checked a University of El Salvador study and institutional records for a later renewal or an explicit end of the policy. Round 7: Searches by the ministry policy's full title returned general gender documents and the prior assessment. No renewal or closure of the update was verified. Round 9: The ministry’s policy directory, SITEAL’s policy files, and the 2020-2025 implementation plan identify the update. The plan’s expiry does not end the parent policy, and the later gender and rights materials reviewed do not apply that version explicitly." },
  { nid: 4519, name: 'ESMATE Mathematics Learning Project', nameLocal: 'Proyecto de Mejoramiento de los Aprendizajes de Matemática en Educación Básica y Educación Media', acronym: 'ESMATE', instrument: { type: 'program' }, yearStart: 2015, active: false, types: ['curriculum'], pops: ['primary', 'secondary', 'teachers'], summary: 'Developed primary and secondary mathematics textbooks, workbooks and teaching guides with JICA technical support.', note: 'JICA’s follow-up project and completion report place the first phase in 2015-2019 and distinguish it from ESMATE 2.', yearUrl: 'https://openjicareport.jica.go.jp/pdf/1000054898.pdf', yearExpect: ['(ESMATE)” de 2015 a 2019', 'Proyecto de Mejoramiento de los Aprendizajes'], statusUrl: 'https://www.jica.go.jp/spanish/overseas/elsalvador/activities/002.html', statusExpect: ['proyecto que antecede a esta cooperación técnica', '2019', 'ESMATE'], yearEnd: 2019 },
  { nid: 4762, name: 'My New School Education Reform', nameLocal: 'Reforma Educativa Mi Nueva Escuela', instrument: { type: 'program' }, yearStart: 2022, active: true, types: ['infrastructure', 'curriculum', 'teacher-reform'], pops: ['all'], summary: 'Rebuilds and equips public schools and renews curriculum, teacher training, early childhood services and classroom technology.', statusUrl: POI26, statusExpect: ['Reforma Educativa Mi Nueva Escuela'], note: 'The OAS human rights rapporteur’s annual report dates the comprehensive reform’s launch to 2022. The earlier PEI uses the name for an infrastructure project only. The 2026 operating plan documents implementation.', yearUrl: 'https://scm.oas.org/pdfs/2026/CIDH/IA2025_REDESCA_ES.pdf', yearExpect: ['Mi Nueva Escuela', 'lanzada en 2022'] },
  { nid: 4795, name: 'Education Sector Plan 2022-2030', nameLocal: 'Plan Sectorial de Educación 2022-2030', acronym: 'PSE', instrument: { type: 'plan' }, yearStart: 2022, active: true, types: ['governance'], pops: ['all'], summary: 'Sets six priorities for 2022-2030 on learning, teacher training, science and technology, school infrastructure, inclusive schools and ministry reform.', yearUrl: SF('el_salvador_pse-2022-2030.pdf'), yearExpect: ['Plan Sectorial de Educación', '2022-2030 2022 Ministerio de Educación'], note: 'UNESCO’s implementation announcement identifies the 2022-2030 plan as a current national framework for its school violence prevention project alongside the PEI 2025-2029.', statusUrl: 'https://www.unesco.org/es/articles/proyecto-agustine-apoyo-la-prevencion-de-la-violencia-en-el-salvador', statusExpect: ['Agustine acompaña los esfuerzos nacionales', 'Plan Sectorial de Educación 2022-2030'] },
  { nid: 4866, name: 'National Play Strategy "Let\'s Play Together"', nameLocal: 'Estrategia Nacional del Juego Juguemos Juntos', instrument: { type: 'plan' }, yearStart: 2023, active: true, types: ['early-childhood'], pops: ['early-childhood'], summary: 'Sets coordinated actions by state institutions, families and society so that young children can play in the places where they live and learn.', yearUrl: ICJ_JUEGO, yearExpect: ['Juguemos Juntos', 'agosto de 2023'], statusUrl: ICJ_PEI, statusExpect: ['Estrategia Nacional del Juego'], note: 'Year: first edition, August 2023. Status: the Instituto Crecer Juntos plan for 2025-2029 lists the strategy among its products.' },
  { nid: 4868, name: 'Universal Access to Educational Technology "Links with Education"', nameLocal: 'Acceso Universal a las Tecnologías Educativas Enlaces con la Educación', instrument: { type: 'program', reference: 'Acuerdo 15-1723' }, yearStart: 2021, active: true, types: ['digital-inclusion'], pops: ['all'], summary: 'Distributes laptops or tablets and provides internet access to students and teachers in public education, from early childhood through upper secondary.', yearUrl: 'https://repositorio.ues.edu.sv/server/api/core/bitstreams/0d5fdd34-08de-4aef-ba1d-47a63552de86/content', yearExpect: ['En febrero del 2021', 'Enlaces con la Educación'], statusUrl: 'https://www.diarioelsalvador.com/depais/entregan-tabletas-a-alumnos-de-primer-grado-en-ciudad-el-triunfo/655913', statusExpect: ['programa Enlaces con la Educación', '20 de mayo de 2025'], note: 'University research documents the first laptop deliveries in February 2021 and identifies the program. Acuerdo 15-1723 issues delivery and care rules after rollout. Diario El Salvador reports a named ministry tablet delivery in May 2025.' },
  { nid: 4869, name: 'School Counseling Program', nameLocal: 'Programa Consejería Escolar', instrument: { type: 'program' }, yearStart: 2019, active: false, types: ['governance'], pops: ['primary', 'secondary'], summary: 'Gives psychosocial care and legal advice to students, families and teachers in schools to prevent violence and social risks.', note: "The ministry’s dedicated program page is indexed and gives contact details. Curl cannot validate its expired certificate, and the earliest ministry plan reviewed describes the service without a founding date. Second pass: The UNESCO profile links the planned counseling services to the ministry’s 2019-2024 strategic plan. The policy index and school materials do not date a national launch or establish current delivery of this particular program. Round 7: The ministry page identifies the counseling service without providing a launch date, and the current planning references do not identify delivery through that named program. Round 9: The MINED policy directory and student support material identify guidance and counseling activities. The available records do not identify a national launch or current implementation of the specific program on the SITEAL sheet." },
  { nid: 5148, name: 'National Higher Education Policy (2021)', nameLocal: 'Política Nacional de Educación Superior', instrument: { type: 'plan' }, yearStart: 2021, active: true, types: ['higher-ed-access', 'governance'], pops: ['tertiary'], summary: 'Sets five priorities for higher education covering system structure, coordination of teaching, research and community outreach, quality, equitable access and efficiency, and academic careers.', yearUrl: SF('politica_nacional_de_educacion_superior.pdf'), yearExpect: ['Política Nacional de Educación Superior', 'El Salvador, 2021'], statusUrl: POI26, statusExpect: ['Número de acciones de la PES'], note: 'Year: dated 2021 after a 2018 proposal (nid 3399) was validated in 2019 and 2020. Status: listed in the technical framework of the 2026 operating plan.' },
  { nid: 5151, name: 'National Early Childhood Agenda 2025-2029', nameLocal: 'Agenda Nacional de Primera Infancia 2025-2029', instrument: { type: 'plan' }, yearStart: 2025, active: true, types: ['early-childhood'], pops: ['early-childhood'], summary: 'Sets ten priorities for 2025-2029, including early childhood investment, changes to the education system and the integrated early childhood care model.', yearUrl: ICJ_AGENDA, yearExpect: ['Agenda Nacional de Primera Infancia 2025-2029'], statusUrl: ICJ_AGENDA, statusExpect: ['Agenda Nacional de Primera Infancia 2025-2029', 'Transformación del sistema educativo'], note: 'Status: a plan published in 2025 whose own period runs to 2029.' },
  { nid: 5159, name: 'Upper Secondary Student Social Service', nameLocal: 'Reglamento Especial del Servicio Social Estudiantil de Educación Media', instrument: { type: 'decree', reference: 'Decreto Ejecutivo 4 del 28/01/2019, D.O. 20, Tomo 422, 30/01/2019' }, yearStart: 2019, active: true, types: ['curriculum'], pops: ['secondary'], summary: 'Requires upper secondary students to complete community service projects as part of the study plan needed for the bachiller degree.', note: 'The official implementation agreement dates the current regulation to January 2019. The January 2026 archive of the ministry’s registration portal preserves the 2025 instructions for applying it.', yearUrl: 'https://www.jurisprudencia.gob.sv/DocumentosBoveda/D/2/2020-2029/2021/06/E76FA.PDF', yearExpect: ['28 de enero de 2019', 'Reglamento Especial del Servicio Social Estudiantil de Educación Media'], statusUrl: 'https://web.archive.org/web/20260130134235/https://www.mined.gob.sv/tramites/servicioSocial2025.html', statusExpect: ['Orientaciones sobre SSE_2025', 'Servicio Social Estudiantil'] },
];

// ---------- gaps (national policies SITEAL lacks) ----------
const G = [
  // Historical gaps through 1969.
  // The 1969 Teaching Profession Law is already in this gaps table.
  {
    name: "University of El Salvador founding decree",
    nameLocal: "Decreto Legislativo de 16 de febrero de 1841",
    instrument: {"type": "decree", "reference": "Decreto Legislativo de 16/02/1841"},
    yearStart: 1841,
    active: false,
    types: ["governance"],
    pops: ["tertiary"],
    summary: "Founded the University of El Salvador and the College of La Asunción.",
    yearUrl: "https://memoria.ues.edu.sv/linea-de-tiempo/la-fundacion-de-la-ues-y-los-primeros-anos-de-su-existencia/",
    yearExpect: ["16 de febrero de 1841", "Universidad de El Salvador"],
    note: "The university gives the founding date and identifies the 1847 statutes. A recent citation showing the founding decree remains operative or a source establishing its replacement is still needed. Round 6 second read: the UES timeline names no later instrument that replaced the 1841 decree (the first organic law found is Decree 122 of 1951), so it stays held. Round 7: A 2025 university anniversary report confirms the founding decree. It describes the event historically, and the organic law reviewed does not name it as repealed. Round 9: The UES founding history and the university’s compilation of organic laws were reviewed together. The 1951 history establishes a later organic statute but does not name the 1841 decree as the instrument it replaced.",
  },
  {
    name: "Primary education reform (1940)",
    nameLocal: "Reforma Educativa de 1940",
    instrument: {"type": "program", "reference": "Reforma Educativa de 1940"},
    yearStart: 1940,
    active: false,
    types: ["governance"],
    pops: ["primary"],
    summary: "Reorganized primary schooling and introduced a common approach to primary teaching.",
    yearUrl: "https://sites.google.com/ues.edu.sv/lahistoriadelaeducacionsv/reforma-1940",
    yearExpect: ["1940", "Reforma"],
    note: "The UES history describes the reform. Its authorizing instrument and a source fixing the date of replacement or closure are still needed. Round 7: A UES study identifies the decree approving the primary curriculum used in 1940. It does not date the end of the wider reform, and the 1941 Organic Law addresses a distinct national instrument. Round 9: The UES histories of the 1940 and 1968 reforms describe two reform phases. The 1939 decree concerns the primary curriculum and the histories do not establish the end of the wider 1940 program.",
  },
  {
    name: "University of El Salvador organic law (1951)",
    nameLocal: "Ley Orgánica de la Universidad de El Salvador",
    instrument: {"type": "law", "reference": "Decreto Legislativo 122 de 22/01/1951, D.O. 21, Tomo 150"},
    yearStart: 1951,
    yearEnd: 1972,
    active: false,
    types: ["governance"],
    pops: ["tertiary"],
    summary: "Established the university’s autonomous governance and rules for choosing its authorities.",
    urls: ["https://www.jurisprudencia.gob.sv/DocumentosBoveda/D/2/1970-1979/1972/10/88A30.PDF", "https://genero.ues.edu.sv/wp-content/uploads/sites/46/2024/03/Libro-Memorias-Historicas-1972-final.pdf"],
    yearUrl: "https://es.wikisource.org/wiki/Ley_Org%C3%A1nica_de_la_Universidad_de_El_Salvador_de_1951",
    yearExpect: ["Ley Orgánica de la Universidad de El Salvador de 1951"],
    statusUrl: "https://es.wikisource.org/wiki/Decreto_legislativo_de_intervenci%C3%B3n_militar_en_la_Universidad_de_El_Salvador",
    statusExpect: ["Derógase la Ley Orgánica de la Universidad de El Salvador", "Decreto Legislativo No. 122, de fecha 22 de enero de 1951"],
    note: "The university’s archival history records repeal in July 1972. Decree 138 enacted a new organic law in October.",
  },
  {
    name: "Alberto Masferrer Teacher Training Center",
    nameLocal: "Ciudad Normal Alberto Masferrer",
    instrument: {"type": "program", "reference": "Reforma Educativa de 1968"},
    yearStart: 1968,
    yearEnd: 1980,
    active: false,
    types: ["teacher-reform"],
    pops: ["teachers"],
    summary: "Centralized the training of teachers for the first three cycles of basic education and for upper secondary school until its closure in 1980.",
    yearUrl: "https://rd.udb.edu.sv/bitstreams/4b593357-84ec-426f-b598-21e6b469e6ed/download",
    yearExpect: ["entre 1968 y 1980 con la creación", "de la Ciudad Normal \"Alberto Masferrer\""],
    statusUrl: "https://rd.udb.edu.sv/bitstreams/4b593357-84ec-426f-b598-21e6b469e6ed/download",
    statusExpect: ["cierre de la Ciudad Normal en 1980"],
    note: "The university study documents the opening, the scope and the closure of this national teacher training center. Round 6 second read: no creating decree or law was found online, so the row names the 1968 reform as its origin; the study does not mention physical education.",
  },
  {
    name: "Education reform (1968)",
    nameLocal: "Reforma Educativa de 1968",
    instrument: {"type": "program", "reference": "Reforma Educativa de 1968"},
    yearStart: 1968,
    active: false,
    types: ["governance", "access"],
    pops: ["primary", "secondary"],
    summary: "Extended basic education to nine years in three cycles and expanded provision.",
    yearUrl: "https://sites.google.com/ues.edu.sv/lahistoriadelaeducacionsv/reforma-1968",
    yearExpect: ["Reforma 1968", "Educación Básica pasó de 6 a 9 años"],
    note: "UES describes the structural reforms. Evidence of the umbrella reform’s closure or continued operation remains insufficient. Round 7: Candray identifies the 1971 General Education Law as providing legal support to the 1968 reform. That continuity does not identify an end date for the umbrella program. Round 9: The UES faculty history dates the national reform and the education law gave it a legal framework in 1971. Neither source dates the end of the umbrella reform separately from its components.",
  },
  {
    name: "Central American Technological Institute",
    nameLocal: "Instituto Tecnológico Centroamericano",
    acronym: "ITCA",
    instrument: {"type": "program", "reference": "Convenio de cooperación técnica entre El Salvador y el Reino Unido (1969)"},
    yearStart: 1969,
    yearEnd: 2008,
    active: false,
    types: ["tvet"],
    pops: ["tertiary"],
    summary: "Established a technical institute in Santa Tecla that began teaching civil, construction, mechanical and electrical engineering technicians.",
    yearUrl: "https://www.itca.edu.sv/wp-content/uploads/2023/12/GuiaEstudiantil2024_Final.pdf",
    yearExpect: ["El origen de ITCA se remonta al año 1969", "convenio de cooperación técnica suscrito entre los"],
    statusUrl: "https://www.itca.edu.sv/historia-aniversario/",
    statusExpect: ["29 de julio de 2008", "se convirtió en Escuela Especializada en Ingeniería ITCA-FEPADE"],
    note: "A 1965 commission preceded the institute. The 1969 cooperation agreement created the institute, which began classes in 1970 and became a specialized engineering school in 2008.",
  },
  {
    name: "Educational Television",
    nameLocal: "Televisión Educativa",
    acronym: "TVE",
    instrument: {"type": "program", "reference": "Reforma Educativa de 1968, broadcasts began in 1969"},
    yearStart: 1969,
    active: false,
    types: ["access"],
    pops: ["secondary"],
    summary: "Broadcast lessons to seventh-grade classrooms initially, then expanded to other grades.",
    yearUrl: "https://www.cambridge.org/core/journals/journal-of-latin-american-studies/article/educational-television-in-el-salvador-and-modernisation-theory/0955CF25FF7480DFCA15A26C3B6CB337",
    yearExpect: ["TVE began broadcasting in February 1969", "Educational Television in El Salvador"],
    statusUrl: "https://www.cambridge.org/core/journals/journal-of-latin-american-studies/article/educational-television-in-el-salvador-and-modernisation-theory/0955CF25FF7480DFCA15A26C3B6CB337",
    statusExpect: ["Ministry of Education slowly abandoned educational television in the late 1970s and early 1980s"],
    note: "Ended. The historical study identifies a gradual shutdown. The end year is left unset.",
  },
  { name: 'General Education Law (1990)', nameLocal: 'Ley General de Educación', instrument: { type: 'law', reference: 'Decreto Legislativo 495, D.O. 162, Tomo 308, 04/07/1990' }, yearStart: 1990, yearEnd: 1996, active: false, types: ['governance'], pops: ['all'], summary: 'Regulated the national education system until the 1996 General Education Law repealed it.', yearUrl: LGE96, yearExpect: ['Decreto Legislativo No. 495, de fecha 11 de mayo de 1990'], statusUrl: LGE96, statusExpect: ['Se deroga en todas sus partes la Ley General de Educación'], note: 'Year and end: the 1996 law cites Decreto Legislativo 495 of 11 May 1990 and Art. 119 repeals it.' },
  { name: 'Higher Education Law (1995)', nameLocal: 'Ley de Educación Superior', instrument: { type: 'law', reference: 'Decreto Legislativo 522, D.O. 236, Tomo 329, 20/12/1995' }, yearStart: 1995, yearEnd: 2004, active: false, types: ['governance'], pops: ['tertiary'], summary: 'Regulated higher education and its public and private institutions until the 2004 Higher Education Law repealed it.', yearUrl: LES04, yearExpect: ['Decreto Legislativo No. 522, de fecha 30 de noviembre de 1995'], statusUrl: LES04, statusExpect: ['Derógase la Ley de Educación Superior'], note: 'Year and end: Art. 81 of the 2004 law repeals Decreto Legislativo 522 of 30 November 1995.' },
  { name: 'Teaching Profession Law (1969)', nameLocal: 'Ley de la Profesión de Maestro', instrument: { type: 'law', reference: 'Decreto Legislativo 410, D.O. 155, Tomo 224, 25/08/1969' }, yearStart: 1969, yearEnd: 1996, active: false, types: ['teacher-reform'], pops: ['teachers'], summary: 'Regulated the teaching profession until the 1996 Teaching Career Law repealed it.', yearUrl: LCD96, yearExpect: ['410 de fecha 20 de junio de 1969'], statusUrl: LCD96, statusExpect: ['Se deroga en todas sus partes la Ley de la Profesión de Maestro'], note: 'Year and end: Art. 114 of the Teaching Career Law repeals Decreto Legislativo 410 of 20 June 1969.' },
  { name: 'Organic Law of the University of El Salvador', nameLocal: 'Ley Orgánica de la Universidad de El Salvador', instrument: { type: 'law', reference: 'Decreto Legislativo 597, D.O. 96, Tomo 343, 25/05/1999' }, yearStart: 1999, active: true, types: ['governance'], pops: ['tertiary'], summary: 'Sets the principles, aims, organization and functioning of the University of El Salvador, the national public university.', urls: [LES04], yearUrl: AL(5652), yearExpect: ['LEY ORGANICA DE LA UNIVERSIDAD DE EL SALVADOR', '25/05/1999'], statusUrl: UES99, statusExpect: ['LEY ORGÁNICA DE LA UNIVERSIDAD DE EL SALVADOR'], note: 'Year: promulgated 5 May 1999, D.O. 25/05/1999. Status: the Asamblea consolidated text shows no repeal, and Art. 76 of the Higher Education Law, consolidated text updated 29/09/26, says the university is governed by its organic law. The 1999 law repealed the 1972 organic law.' },
  { name: 'Salvadoran Teachers\' Welfare Institute Law', nameLocal: 'Ley del Instituto Salvadoreño de Bienestar Magisterial', acronym: 'ISBM', instrument: { type: 'law', reference: 'Decreto Legislativo 485, D.O. 236, Tomo 377, 18/12/2007' }, yearStart: 2007, active: true, types: ['teacher-reform'], pops: ['teachers'], summary: 'Creates a contributory institute that provides health care to public teachers, eligible pensioners and dependents, and covers occupational risks for teachers.', urls: [AL(6456)], yearUrl: AL(3897), yearExpect: ['LEY DEL INSTITUTO SALVADOREÑO DE BIENESTAR MAGISTERIAL', '18/12/2007'], statusUrl: ISBM07, statusExpect: ['LEY DEL INSTITUTO SALVADOREÑO DE BIENESTAR MAGISTERIAL', '06/07/21'], note: 'Year: promulgated 14 December 2007, D.O. 18/12/2007. Status: the Asamblea consolidated text, amended through 2021 (last index 06/07/21), shows no repeal; a July 2025 amendment to the 2025 budget adds funds to the institute.' },
  { name: 'National Training Institute Law (INCAF)', nameLocal: 'Ley del Instituto Nacional de Capacitación y Formación', acronym: 'INCAF', instrument: { type: 'law', reference: 'Decreto Legislativo 893, D.O. 226, Tomo 441, 01/12/2023' }, yearStart: 2023, active: true, types: ['tvet'], pops: ['all'], summary: 'Creates a national institute to design and run technical and vocational training programs and repeals the 1993 law that created INSAFORP.', urls: [AL(6376)], yearUrl: AL(5758), yearExpect: ['LEY DEL INSTITUTO NACIONAL DE CAPACITACIÓN Y FORMACIÓN', '01/12/2023', '226', '441'], statusUrl: INCAF23, statusExpect: ['LEY DEL INSTITUTO NACIONAL DE CAPACITACIÓN Y FORMACIÓN', 'Fecha: 1 de diciembre de 2023'], note: 'Year: promulgated 27 November 2023, D.O. 226, Tomo 441, 01/12/2023. Status: the Asamblea consolidated text lists no amendment or repeal; a June 2025 amendment to the 2025 budget adds own resources to INCAF.' },
  { name: 'FANTEL Higher Education Scholarship Program', nameLocal: 'Programa de Becas FANTEL', instrument: { type: 'program', reference: 'Decreto Ejecutivo 93, D.O. 224, Tomo 349, 29/11/2000' }, yearStart: 2000, yearEnd: 2022, active: false, types: ['higher-ed-access'], pops: ['tertiary'], summary: 'Funded higher education in El Salvador and abroad for outstanding Salvadorans with ANTEL privatization proceeds under rules replaced by the Roque Dalton scholarship regulations in 2022.', yearUrl: DE54, yearExpect: ['Decreto Ejecutivo No. 93, de fecha 9 de noviembre de 2000'], statusUrl: DE54, statusExpect: ['Derogase el Reglamento de la Ley del Fondo Especial'], note: 'Year and end: Decreto Ejecutivo 54 (December 2022) cites the regulation of 9 November 2000 and repeals it (Art. 37), creating the Roque Dalton scholarships (nid 3407).' },
  { name: 'National Early Childhood Agenda 2019-2024', nameLocal: 'Agenda Nacional de Primera Infancia 2019-2024', instrument: { type: 'plan' }, yearStart: 2019, yearEnd: 2024, active: false, types: ['early-childhood'], pops: ['early-childhood'], summary: 'Set priorities for state institutions, local governments and partners so that children from gestation to age eight have the conditions to develop fully.', yearUrl: AG1924, yearExpect: ['Agenda Nacional de Primera Infancia', 'En 2019 el Estado asume el desafío de garantizar las condiciones necesarias'], statusUrl: ICJ_AGENDA, statusExpect: ['surgió la Agenda Nacional de Primera Infancia 2019-2024'], note: 'Year: the agenda\'s own text (Instituto Crecer Juntos) dates it to 2019. End: its 2019-2024 term passed, and the 2025-2029 agenda succeeds it.' },
  { name: 'Special Law on Workplace Day-Care Rooms', nameLocal: 'Ley Especial para la Regulación e Instalación de Salas Cunas para los Hijos de los Trabajadores', instrument: { type: 'law', reference: 'Decreto Legislativo 20, D.O. 112, Tomo 419, 19/06/2018' }, yearStart: 2018, yearEnd: 2022, active: false, types: ['early-childhood'], pops: ['early-childhood'], summary: 'Set a child care requirement for employers with at least 100 workers, which the Crecer Juntos law repealed in 2022 before it took effect.', urls: [FLA25], yearUrl: CJ22, yearExpect: ['Decreto Legislativo n.º 20, del 31 de mayo de 2018'], statusUrl: CJ22, statusExpect: ['Ley Especial para la Regulación e Instalación de Salas Cunas', 'el cual entrará en vigencia ocho días después de la publicación de este decreto', 'Fecha: 22 de junio de 2022'], note: 'Year: D.O. 112 of 19/06/2018. End: Art. 288 of the Ley Crecer Juntos repeals it, and Art. 308 puts that repeal in force eight days after the law\'s publication on 22 June 2022, before the postponed start date of 1 July 2022. A 2025 Fair Labor Association brief records the postponements.' },
  { name: 'Aptitude and Learning Test for Upper Secondary Graduates', nameLocal: 'Prueba de Aprendizaje y Aptitudes para Egresados de Educación Media', acronym: 'PAES', instrument: { type: 'program' }, yearStart: 1997, yearEnd: 2019, active: false, types: ['assessment'], pops: ['secondary'], summary: 'Tested all upper secondary graduates in core subjects each year as a requirement for the bachiller degree until AVANZO replaced it.', yearUrl: AV25, yearExpect: ['en 1997, el Ministerio de Educación (MINED) de El Salvador implementó la Prueba de Aprendizaje y Aptitudes para Egresados de Educación Media'], statusUrl: SF('el_salvador_-_plan_torogoz_final_v20-04-21.pdf'), statusExpect: ['Prueba de Aprendizaje y Aptitudes para Egresado de Educación Media (PAES)', 'vigente hasta el año 2019'], note: 'Year: the MINEDUCYT AVANZO 2025 information document (Wayback Machine copy; mined.gob.sv answers 403) says the ministry introduced the PAES in 1997. End: the 2019-2024 strategic plan says it ran until 2019 and AVANZO replaced it.' },
  { name: 'AVANZO National Upper Secondary Test', nameLocal: 'Prueba AVANZO', instrument: { type: 'program' }, yearStart: 2020, active: true, types: ['assessment'], pops: ['secondary'], summary: 'Tests second-year upper secondary students each year as part of the process to obtain the bachiller degree.', yearUrl: AV25, yearExpect: ['desde el año 2020, se diseña e implementa la prueba AVANZO'], statusUrl: POI26, statusExpect: ['Prueba AVANZO aplicada'], note: 'Year: the MINEDUCYT AVANZO 2025 information document (Wayback Machine copy) says the test has been designed and applied since 2020. Status: POI 2026 target of an applied AVANZO test.' },
  // Round 7 research across all periods.
  {
    name: "First Education Project",
    nameLocal: "Primer Proyecto de Educación",
    instrument: {"type":"program","reference":"World Bank P007146"},
    yearStart: 1969,
    yearEnd: 1974,
    active: false,
    types: ["access","tvet"],
    pops: ["secondary","teachers"],
    summary: "Financed secondary school construction and expansion, equipment for technical institutes and fellowships for teachers and administrators.",
    yearUrl: "https://search.worldbank.org/api/v2/projects?format=json&id=P007146&fl=id,project_name,boardapprovaldate,closingdate,status,project_abstract,loancreditnumber",
    yearExpect: ["P007146","1969-06-03"],
    statusUrl: "https://search.worldbank.org/api/v2/projects?format=json&id=P007146&fl=id,project_name,boardapprovaldate,closingdate,status,project_abstract,loancreditnumber",
    statusExpect: ["P007146","\"status\":\"Closed\"","12/31/1974 12:00:00 AM"],
    note: "The World Bank project record gives the board approval date and identifies the project as closed with the recorded closing date.",
  },
  {
    name: "Second Education Project",
    nameLocal: "Segundo Proyecto de Educación",
    instrument: {"type":"program","reference":"World Bank P007150"},
    yearStart: 1974,
    yearEnd: 1982,
    active: false,
    types: ["access","teacher-reform"],
    pops: ["primary","rural","teachers"],
    summary: "Financed rural school construction and equipment, in-service teacher training and mobile nonformal training.",
    yearUrl: "https://search.worldbank.org/api/v2/projects?format=json&id=P007150&fl=id,project_name,boardapprovaldate,closingdate,status,project_abstract,loancreditnumber",
    yearExpect: ["P007150","1974-06-04"],
    statusUrl: "https://search.worldbank.org/api/v2/projects?format=json&id=P007150&fl=id,project_name,boardapprovaldate,closingdate,status,project_abstract,loancreditnumber",
    statusExpect: ["P007150","\"status\":\"Closed\"","12/31/1982 12:00:00 AM"],
    note: "The World Bank project record gives the board approval date and identifies the project as closed with the recorded closing date.",
  },
  {
    name: "Agricultural and Vocational Training Project",
    nameLocal: "Proyecto de Capacitación Agrícola y Vocacional",
    instrument: {"type":"program","reference":"World Bank P007155"},
    yearStart: 1978,
    yearEnd: 1985,
    active: false,
    types: ["tvet","adult-ed"],
    pops: ["rural"],
    summary: "Financed agricultural and industrial training centers and mobile units to expand nonformal vocational training.",
    yearUrl: "https://search.worldbank.org/api/v2/projects?format=json&id=P007155&fl=id,project_name,boardapprovaldate,closingdate,status,project_abstract,loancreditnumber",
    yearExpect: ["P007155","1978-05-18"],
    statusUrl: "https://search.worldbank.org/api/v2/projects?format=json&id=P007155&fl=id,project_name,boardapprovaldate,closingdate,status,project_abstract,loancreditnumber",
    statusExpect: ["P007155","\"status\":\"Closed\"","6/30/1985 12:00:00 AM"],
    note: "The World Bank project record gives the board approval date and identifies the project as closed with the recorded closing date.",
  },
  {
    name: "Fourth Education Project",
    nameLocal: "Cuarto Proyecto de Educación",
    instrument: {"type":"program","reference":"World Bank P007156"},
    yearStart: 1979,
    yearEnd: 1987,
    active: false,
    types: ["access","teacher-reform"],
    pops: ["primary","rural","teachers"],
    summary: "Financed rural basic education facilities and textbooks, in-service training and a postsecondary technical institute.",
    yearUrl: "https://search.worldbank.org/api/v2/projects?format=json&id=P007156&fl=id,project_name,boardapprovaldate,closingdate,status,project_abstract,loancreditnumber",
    yearExpect: ["P007156","1979-06-21"],
    statusUrl: "https://search.worldbank.org/api/v2/projects?format=json&id=P007156&fl=id,project_name,boardapprovaldate,closingdate,status,project_abstract,loancreditnumber",
    statusExpect: ["P007156","\"status\":\"Closed\"","12/31/1987 12:00:00 AM"],
    note: "The World Bank project record gives the board approval date and identifies the project as closed with the recorded closing date.",
  },
  {
    name: "Basic Education Modernization Project",
    nameLocal: "Proyecto de Modernización de la Educación Básica",
    instrument: {"type":"program","reference":"World Bank P007169"},
    yearStart: 1995,
    yearEnd: 2001,
    active: false,
    types: ["access","governance"],
    pops: ["early-childhood","primary","secondary"],
    summary: "Financed preschool and basic education expansion, improvements in learning conditions and modernization of the education ministry.",
    yearUrl: "https://search.worldbank.org/api/v2/projects?format=json&id=P007169&fl=id,project_name,boardapprovaldate,closingdate,status,project_abstract,loancreditnumber",
    yearExpect: ["P007169","1995-09-28"],
    statusUrl: "https://search.worldbank.org/api/v2/projects?format=json&id=P007169&fl=id,project_name,boardapprovaldate,closingdate,status,project_abstract,loancreditnumber",
    statusExpect: ["P007169","\"status\":\"Closed\"","12/31/2001 12:00:00 AM"],
    note: "The World Bank project record gives the board approval date and identifies the project as closed with the recorded closing date.",
  },
  {
    name: "Secondary Education Project",
    nameLocal: "Proyecto de Educación Media",
    instrument: {"type":"program","reference":"World Bank P041680"},
    yearStart: 1997,
    yearEnd: 2005,
    active: false,
    types: ["access","governance"],
    pops: ["secondary","low-income"],
    summary: "Financed scholarships, classrooms and distance learning for secondary students, alongside curriculum development and school management.",
    yearUrl: "https://search.worldbank.org/api/v2/projects?format=json&id=P041680&fl=id,project_name,boardapprovaldate,closingdate,status,project_abstract,loancreditnumber",
    yearExpect: ["P041680","1997-08-28"],
    statusUrl: "https://search.worldbank.org/api/v2/projects?format=json&id=P041680&fl=id,project_name,boardapprovaldate,closingdate,status,project_abstract,loancreditnumber",
    statusExpect: ["P041680","\"status\":\"Closed\"","12/31/2005 12:00:00 AM"],
    note: "The World Bank project record gives the board approval date and identifies the project as closed with the recorded closing date.",
  },
  {
    name: "Education Quality Improvement Project",
    nameLocal: "Proyecto de Mejoramiento de la Calidad de la Educación",
    instrument: {"type":"program","reference":"World Bank P126364"},
    yearStart: 2011,
    yearEnd: 2018,
    active: false,
    types: ["access","governance"],
    pops: ["secondary"],
    summary: "Financed the adoption of full-time inclusive schooling at selected schools and changes to education ministry and school-cluster governance.",
    yearUrl: "https://search.worldbank.org/api/v2/projects?format=json&id=P126364&fl=id,project_name,boardapprovaldate,closingdate,status,project_abstract,loancreditnumber",
    yearExpect: ["P126364","2011-12-13"],
    statusUrl: "https://search.worldbank.org/api/v2/projects?format=json&id=P126364&fl=id,project_name,boardapprovaldate,closingdate,status,project_abstract,loancreditnumber",
    statusExpect: ["P126364","\"status\":\"Closed\"","12/31/2018 12:00:00 AM"],
    note: "The World Bank project record gives the board approval date and identifies the project as closed with the recorded closing date.",
  },
  {
    name: "Organic Law of the University of El Salvador (1972)",
    nameLocal: "Ley Orgánica de la Universidad de El Salvador",
    instrument: {"type":"law","reference":"Decreto Legislativo 138 de 05/10/1972, D.O. 193, Tomo 237"},
    yearStart: 1972,
    yearEnd: 1999,
    active: false,
    types: ["governance"],
    pops: ["tertiary"],
    summary: "Set the organization, powers and governing bodies of the University of El Salvador and replaced its 1951 organic law.",
    yearUrl: "https://www.jurisprudencia.gob.sv/DocumentosBoveda/D/2/1970-1979/1972/10/88A30.PDF",
    yearExpect: ["Ley Orgánica de la Universidad de El Salvador","1972"],
    statusUrl: "https://www.jurisprudencia.gob.sv/busqueda/showFile.php?bd=2&data=DocumentosBoveda%252FD%252F2%252F1970-1979%252F1972%252F10%252F88A30.PDF&fecha=18%2F10%2F1972&number=559664&numero=LEY%3DORGANICA%3DDE%3DLA%3DUNIVERSIDAD%3DDE%3DEL%3DSALVADOR&singlePage=false",
    statusExpect: ["Derogada","Nº 597, del 29 de abril de 1999"],
    note: "The judicial record identifies the promulgation date and the 1999 repealing decree.",
  },
  {
    name: "Organic Law of Public Education",
    nameLocal: "Ley Orgánica de la Educación Pública",
    instrument: {"type":"law","reference":"D.O. 278, Tomo 131, 11/12/1941"},
    yearStart: 1941,
    yearEnd: 1971,
    active: false,
    types: ["governance"],
    pops: ["all"],
    summary: "Made the public instruction ministry the governing authority for education, organized preschool, primary, secondary and professional levels, and made primary schooling free and compulsory.",
    yearUrl: "https://www.camjol.info/index.php/RyR/article/download/18716/22624",
    yearExpect: ["Ley Orgánica de la Educación Pública","11 de diciembre de 1941"],
    statusUrl: "https://www.camjol.info/index.php/RyR/article/download/18716/22624",
    statusExpect: ["fue sucedida por la Ley General de Educación de 1971"],
    note: "The comparative legal study dates legislative approval to 1940 and publication to 1941. The promulgation date was not verified, so the year follows the documented gazette publication.",
  },
  {
    name: "General Education Law (1971)",
    nameLocal: "Ley General de Educación",
    instrument: {"type":"law","reference":"Decreto Legislativo 381, D.O. 131, Tomo 232, 19/07/1971"},
    yearStart: 1971,
    yearEnd: 1990,
    active: false,
    types: ["governance","access"],
    pops: ["all"],
    summary: "Extended free and compulsory basic education to nine years and established a framework for secondary, adult and special education.",
    yearUrl: "https://www.camjol.info/index.php/RyR/article/download/18716/22624",
    yearExpect: ["Ley General de Educación. Decreto 381","19 de julio de 1971"],
    statusUrl: "https://www.camjol.info/index.php/RyR/article/download/18716/22624",
    statusExpect: ["Ley General de Educación de 1971, 1990 y 1996 respectivamente","Dieciocho años y once meses"],
    note: "Candray’s legal history names the succession and specifies that the 1971 law ran for just under nineteen years.",
  },
  {
    name: "Ten-Year Education Plan 1995–2005",
    nameLocal: "Plan Decenal de Educación 1995-2005",
    instrument: {"type":"plan"},
    yearStart: 1995,
    yearEnd: 2005,
    active: false,
    types: ["governance","access"],
    pops: ["all"],
    summary: "Set national priorities for wider education coverage, better teaching and learning conditions, and modernization of education administration.",
    yearUrl: "https://revistas.uniandes.edu.co/index.php/vys/article/download/7549/7968",
    yearExpect: ["Noviembre 1995","el MINED publicó el Plan Decenal de Educación"],
    statusUrl: "https://documents1.worldbank.org/curated/en/343741468037467031/pdf/ICR0000118.pdf",
    statusExpect: ["the closure of the 1995-2005 10-Year Plan","the start of the implementation of Plan 2021"],
    note: "The case study dates publication by the ministry to November 1995. The World Bank completion report identifies the 2005 closure and transition to Plan 2021.",
  },
  {
    name: "Education Reform Project",
    nameLocal: "Proyecto de Reforma Educativa",
    instrument: {"type":"program","reference":"World Bank P050612, IBRD-43200"},
    yearStart: 1998,
    yearEnd: 2006,
    active: false,
    types: ["access","governance"],
    pops: ["early-childhood","primary","secondary"],
    summary: "Financed expansion and improvements in preschool and basic education and supported the education ministry’s capacity to deliver services.",
    yearUrl: "https://documents1.worldbank.org/curated/en/343741468037467031/pdf/ICR0000118.pdf",
    yearExpect: ["EDUCATION REFORM PROJECT","05/07/1998"],
    statusUrl: "https://documents1.worldbank.org/curated/en/343741468037467031/pdf/ICR0000118.pdf",
    statusExpect: ["P050612","06/30/2006"],
    note: "The World Bank completion report distinguishes the actual loan closing date from the original planned date. This was the first operation under a separate adaptable program loan.",
  },

  // Round 8 landmark audit.
  {
    name: "Distance Education System", nameLocal: "Sistema de Educación a Distancia",
    instrument: {"type": "program","reference": "Acuerdo Ejecutivo 3032 de 07/09/1982"},
    yearStart: 1982, yearEnd: 2005, active: false,
    types: ["access","adult-ed"], pops: ["secondary"],
    summary: "Offered distance study through printed materials, broadcast media and tutoring to learners unable to attend conventional classes.",
    yearUrl: "https://repositorio.ues.edu.sv/server/api/core/bitstreams/e7cf4c65-bd56-4c5a-ac9c-ee2732127786/content",
    yearExpect: ["7 de septiembre de 1982","3032","Sistema de Educación a Distancia"],
    statusUrl: "https://repositorio.ues.edu.sv/server/api/core/bitstreams/46cdd1d3-2639-4b5b-84fc-78f8d4d6d4d9/content",
    statusExpect: ["Plan Educativo Decenal que concluyó en el año 2005","retoma las ideas planteadas en el Programa de Educación a Distancia"],
    note: "The university history describes the original program under the previous Decennial Plan and identifies EDÚCAME as the replacement model under Plan 2021. The new program retained distance instruction as one of several modalities.",
  },
  {
    name: "Educational Infrastructure Project", nameLocal: "Infraestructura Educativa",
    instrument: {"type": "program","reference": "IDB ES0110, loans 1004/SF-ES and 1100/OC-ES"},
    yearStart: 1998, yearEnd: 2005, active: false,
    types: ["access"], pops: ["primary","secondary"],
    summary: "Financed classroom construction, school rehabilitation and furniture to improve learning conditions in underserved areas.",
    yearUrl: "https://www.iadb.org/document.cfm?id=EZSHARE-1938006396-9002",
    yearExpect: ["Infraestructura educacional","1998"],
    statusUrl: "https://www.iadb.org/document.cfm?id=EZSHARE-1938006396-23",
    statusExpect: ["ES0110","Fecha del Taller de Terminación de Proyecto: 24 de junio de 2005"],
    note: "The IDB project page identifies board approval on 25 March 1998, and the completion report dates the termination workshop to June 2005. The IDB country program evaluation also dates actual closure to 2005.",
  },
  {
    name: "Flexible Education Modalities (EDÚCAME)", nameLocal: "Modalidades Educativas Flexibles",
    instrument: {"type": "program","reference": "Acuerdo 15-1489 de 24/11/2005"},
    yearStart: 2005, active: true,
    types: ["access","adult-ed"], pops: ["secondary"],
    summary: "Offers flexible routes for young people and adults to complete basic and upper secondary education, including distance, accelerated and evening study.",
    yearUrl: "https://biblioteca.isfodosu.edu.do/opac-tmpl/files/tc/24498-Revisionnacional2015delaEducacionparatodosElSalvador.pdf",
    yearExpect: ["impulsando desde el 2005","estrategia de Modalidades Educativas Flexibles"],
    statusUrl: "https://www.mangofetch.com/tenders/fb10e319-2afe-48a4-9d4b-2bf09b74149b",
    statusExpect: ["Reproducción de materiales educativos para las Modalidades Flexibles de Educación","2026"],
    note: "The ministry’s 2014 Education for All report dates Modalidades Educativas Flexibles to 2005. A repost of the ministry’s 2026 procurement identifies the service by that name.",
  },
  {
    name: "Knowing My Progress Diagnostic Assessments", nameLocal: "Conociendo Mis Logros",
    instrument: {"type": "program","reference": "Ministerio de Educación, Dirección de Evaluación e Investigación Educativa"},
    yearStart: 2021, active: true,
    types: ["assessment"], pops: ["primary","secondary"],
    summary: "Assesses school learning across core subjects and returns diagnostic results to guide teaching and support.",
    yearUrl: "https://www.unicef.org/lac/media/29081/file",
    yearExpect: ["pruebas diagnósticas 2021","Conociendo mis logros"],
    statusUrl: "https://documents1.worldbank.org/curated/en/099040925192510119/pdf/P171316-fcabe8b8-562a-4bb4-af26-e0369701bd51.pdf",
    statusExpect: ["Conociendo mis Logros","2025"],
  },
  {
    name: "Educational Technology Support Program (IDB ES0108)",
    nameLocal: "Programa de Apoyo a Tecnologías Educativas",
    acronym: "ES0108",
    instrument: {"type": "program", "reference": "BID ES0108, préstamo 1084/OC-ES"},
    yearStart: 1998,
    yearEnd: 2007,
    active: false,
    types: ["digital-inclusion", "access"],
    pops: ["primary", "secondary", "rural"],
    summary: "Supported rural distance education, interactive radio for early primary grades and learning resource centers in basic education.",
    yearUrl: "https://www.iadb.org/document.cfm?id=EZSHARE-82542872-88",
    yearExpect: ["ES0108", "Programa de Apoyo a Tecnologías Educativas", "proyecto diseñado en 1998"],
    statusUrl: "https://www.iadb.org/document.cfm?id=EZSHARE-82542872-88",
    statusExpect: ["ES0108", "26 de junio de 2007"],
    note: "Round 9: The IDB project record dates board approval to 18 February 1998. The completion report’s basic data table gives November 2007 as the revised final disbursement date. Annex IV of IDB evaluation RE-360 confirms actual closure in 2007, after the original January 2006 date.",
  },
  // Historical instruments, 1900–1969.
  {
    name: "Normal Schools Regulation (1946)",
    nameLocal: "Reglamento de las Escuelas Normales",
    urls: ["https://portal.amelica.org/ameli/journal/539/5394252024/html/"],
    instrument: { "type":"decree","reference":"Decreto Ejecutivo 18, D.O. 275, Tomo 141, 12/12/1946" },
    yearStart: 1946,
    yearEnd: 1958,
    active: false,
    types: ["governance","teacher-reform"],
    pops: ["teachers"],
    summary: "Set a national framework for teacher preparation in normal schools.",
    yearUrl: "https://www.jurisprudencia.gob.sv/DocumentosBoveda/D/2/1950-1959/1958/01/89037.PDF",
    yearExpect: ["Decreto Ejecutivo Nº 18, de 10 de noviembre de 1946"],
    statusUrl: "https://www.jurisprudencia.gob.sv/DocumentosBoveda/D/2/1950-1959/1958/01/89037.PDF",
    statusExpect: ["Quedan derogados el Decreto Ejecutivo Nº 18","14 de enero de 1958"],
    note: "A specialist history identifies Decree 18 as the 1946 national framework. Article 167 of the 1958 Normal Education Regulation expressly repealed it.",
  },
  {
    name: "Department of Literacy and Adult Education creation decree",
    nameLocal: "Departamento de Alfabetización y Educación de Adultos",
    instrument: { "type":"decree","reference":"Decreto 365, 21/10/1949" },
    yearStart: 1949,
    active: false,
    types: ["governance","adult-ed"],
    pops: ["all"],
    summary: "Created a department to administer literacy and adult education.",
    yearUrl: "https://rd.udb.edu.sv/server/api/core/bitstreams/7ec5fd0f-7450-4ccc-8bdc-c84068c0c2fb/content",
    yearExpect: ["365 del 21 de octubre de 1949","Departamento de Alfabetización y Educación de Adultos"],
    statusUrl: "https://fusades.org/publicaciones/boletn_no._112_abril_2010.pdf",
    statusExpect: ["La oficina existió durante trece años","227, 11 de diciembre de 1962"],
    note: "The UDB history names the founding decree and describes the 1962 replacement. The legal history records that the department existed for thirteen years.",
    yearEnd: 1962,
  },
  {
    name: "Literacy and Adult Education Law",
    nameLocal: "Ley de Alfabetización y Educación de Adultos",
    instrument: { "type":"law","reference":"Decreto Ley 736, D.O. 175, Tomo 149, 14/08/1950" },
    yearStart: 1950,
    yearEnd: 1962,
    active: false,
    types: ["adult-ed","access"],
    pops: ["all"],
    summary: "Established an adult education campaign and required people over twelve who could not read to attend literacy centers.",
    yearUrl: "https://fusades.org/publicaciones/boletn_no._112_abril_2010.pdf",
    yearExpect: ["Ley de Alfabetización y Educación de Adultos","736, 14 de agosto de 1950"],
    statusUrl: "https://rd.udb.edu.sv/server/api/core/bitstreams/7ec5fd0f-7450-4ccc-8bdc-c84068c0c2fb/content",
    statusExpect: ["borró jurídicamente a las","instituciones creadas en 1949","La Campafia continuó todavía"],
    note: "The 1950 law organized the first campaign. The UDB history dates the end of that campaign to its 1962 replacement by the literacy crusade. The text of an express repeal of the 1950 law was not located.",
  },
  {
    name: "Higher Teacher Training School creation decree",
    nameLocal: "Escuela Normal Superior",
    instrument: { "type":"decree","reference":"Decreto Ejecutivo 70, D.O. 28/04/1952" },
    yearStart: 1952,
    yearEnd: 1968,
    active: false,
    types: ["teacher-reform"],
    pops: ["teachers"],
    summary: "Created a higher normal school to provide specialized professional training for teachers.",
    yearUrl: "https://portal.amelica.org/ameli/journal/539/5394252024/html/",
    yearExpect: ["Decreto Ejecutivo N° 70","28 de abril de 1952"],
    statusUrl: "https://portal.amelica.org/ameli/journal/539/5394252024/html/",
    statusExpect: ["funcionó hasta el año 1968 cuando todas las escuelas normales se fusionaron"],
    note: "The study cites the founding decree. A separate history identifies the school as one of the institutions consolidated into Ciudad Normal in the 1968 reform.",
  },
  {
    name: "National School of Agriculture founding law",
    nameLocal: "Decreto Legislativo Número 2180 de 1956",
    acronym: "ENA",
    instrument: { "type":"law","reference":"Decreto Legislativo 2180, D.O. 162, Tomo 172, 31/08/1956" },
    yearStart: 1956,
    yearEnd: 1982,
    active: false,
    types: ["tvet","governance"],
    pops: ["secondary"],
    summary: "Created a national school to provide technical training in agriculture.",
    yearUrl: "https://www.jurisprudencia.gob.sv/DocumentosBoveda/D/2/1980-1989/1982/03/88942.PDF",
    yearExpect: ["Decreto Legislativo Nº 2180","31 de agosto de 1956"],
    statusUrl: "https://www.jurisprudencia.gob.sv/DocumentosBoveda/D/2/1980-1989/1982/03/88942.PDF",
    statusExpect: ["constitúyese a partir de la vigencia de esta Ley","ocho días del mes de marzo de mil novecientos ochenta y dos"],
    note: "Article 2 of the 1982 successor identifies the founding decree and refounds the existing school as an autonomous entity.",
  },
  {
    name: "National Literacy Crusade Law",
    nameLocal: "Ley de la Cruzada Nacional de la Alfabetización",
    instrument: { "type":"law","reference":"Decreto Legislativo 227, D.O. 234, Tomo 197, 20/12/1962" },
    yearStart: 1962,
    active: false,
    types: ["adult-ed"],
    pops: ["all"],
    summary: "Replaced the literacy bodies of 1949 and 1950 with a national literacy crusade that expanded fundamental education brigades doing community development work.",
    yearUrl: "https://fusades.org/publicaciones/boletn_no._112_abril_2010.pdf",
    yearExpect: ["Ley de la Cruzada Nacional de la Alfabetización","227, 11 de diciembre de 1962"],
    statusUrl: "https://rd.udb.edu.sv/server/api/core/bitstreams/7ec5fd0f-7450-4ccc-8bdc-c84068c0c2fb/content",
    statusExpect: ["perdió fueri.a como movimiento compulsivo","Educación Fundamental (DEF)"],
    note: "The adult education history traces the dissolution of the compulsory campaign and its replacement by other approaches. The legal repeal and precise date could not be established.",
  },
  {
    name: "Private Universities Law",
    nameLocal: "Ley de Universidades Privadas",
    instrument: { "type":"law","reference":"Decreto Legislativo 244, D.O. 62, Tomo 206, 30/03/1965" },
    yearStart: 1965,
    yearEnd: 1995,
    active: false,
    types: ["governance","access"],
    pops: ["tertiary"],
    summary: "Authorized the establishment of private universities and set a legal framework for their recognition.",
    yearUrl: "https://uca.edu.sv/historia/el-desarrollo/",
    yearExpect: ["ley de universidades privadas","24 de marzo de 1965"],
    statusUrl: "https://www.jurisprudencia.gob.sv/DocumentosBoveda/D/2/1990-1999/1995/12/888CA.PDF",
    statusExpect: ["Derógase la Ley de Universidades Privadas"],
    note: "Article 67 of the 1995 Higher Education Law expressly repealed Decree 244.",
  },
  {
    name: "Teachers’ Medical and Hospital Services Law",
    nameLocal: "Ley de Servicios Médicos y Hospitalarios para el Magisterio",
    instrument: { "type":"law","reference":"Decreto Legislativo 588, D.O. 41, Tomo 218, 28/02/1968" },
    yearStart: 1968,
    yearEnd: 2008,
    active: false,
    types: ["teacher-reform"],
    pops: ["teachers"],
    summary: "Established medical and hospital services for public-sector teachers.",
    yearUrl: "https://www.asamblea.gob.sv/sites/default/files/documents/decretos/171117_072913326_archivo_documento_legislativo.pdf",
    yearExpect: ["Ley de Servicios Médicos y Hospitalarios para el Magisterio","22 de febrero de 1968"],
    statusUrl: "https://www.asamblea.gob.sv/sites/default/files/documents/decretos/171117_072913326_archivo_documento_legislativo.pdf",
    statusExpect: ["Deróganse, a partir de la vigencia de la presente Ley","uno de abril del año dos mil ocho"],
    note: "The successor law identifies the older instrument and repeals it effective 1 April 2008.",
  },
];

await author({ country: 'el-salvador', label, dup: DUP, drop: DROP, kept: K, gaps: G });
