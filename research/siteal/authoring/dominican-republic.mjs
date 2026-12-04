// Authoring table for the Dominican Republic: node research/siteal/authoring/dominican-republic.mjs
// Writes research/siteal/{triage,entries,gaps,held}/dominican-republic.json through
// scripts/siteal/author.mjs, which refuses URLs that are not in
// research/siteal/sources/dominican-republic.json with status 200 and holds any row without a
// yearUrl or statusUrl.
import { author } from '../../../scripts/siteal/author.mjs';

// MINERD annual reports (Memoria Institucional) for 2025 and 2024. The 2025 report's section 2.2
// (Base legal) lists the laws, decrees and ordinances in force. www.minerd.gob.do timed out on
// the URL check, so these use the ministry's other host.
const M25 = 'https://ministeriodeeducacion.gob.do/transparencia/media/plan-estrategico-institucional-pei/memorias-institucionales/zyv-memoria-institucional-2025-version-002-00pdf.pdf';
// MINERD transparency portal: legal base files and listings, strategic plans.
const BL = 'https://ministeriodeeducacion.gob.do/transparencia/media/base-legal-de-la-institucion/';
const BL_LEYES = 'https://ministeriodeeducacion.gob.do/transparencia/base-legal-de-la-institucion/leyes/listados';
const BL_OTRAS = 'https://ministeriodeeducacion.gob.do/transparencia/base-legal-de-la-institucion/otras-normativas/listados';
const PE = 'https://ministeriodeeducacion.gob.do/transparencia/media/plan-estrategico-institucional-pei/';
// Other institutions' 2025 annual reports on the government memorias portal.
const INABIE25 = 'https://memorias.minpre.gob.do/api/documents/4327/download/';
const MESCYT25 = 'https://memorias.minpre.gob.do/api/documents/4334/download/';
const INEFI25 = 'https://memorias.minpre.gob.do/api/documents/4383/download/';
const INAIPI25 = 'https://inaipi.gob.do/wp-content/uploads/2026/01/Memoria-Institucional-INAIPI-2025.pdf';
const INAIPI_LEYES = 'https://inaipi.gob.do/transparencia/seccion/base-legal/leyes/';
const LEY342 = 'https://inaipi.gob.do/transparencia/wp-content/uploads/2026/08/ley-342-22-INAIPI.pdf';
const SF = 'https://siteal.iiep.unesco.org/sites/default/files/sit_accion_files/';
const PRES = 'https://presidencia.gob.do/';

const L66 = `${BL}leyes/ley-general-de-educacion-no-66-97-go-no-9951-del-10-de-abril-de-1997pdf.pdf`;
const L451 = `${BL}leyes/ley-no-541-08-mod-ley-general-de-educacion-66-97-go-no-10490-del-23-de-octubre-de-2008pdf.pdf`;
const L2909 = `${BL}leyes/zfl-ley-organica-no-29-09-de-fecha-5-de-junio-de-1951-la-cual-establecio-la-base-normativa-que-rigio-la-vida-institucional-del-sistema-educativo-dominicano-hasta-1997pdf.pdf`;
const L179 = `${BL}leyes/ley-establece-treinta-horas-actividades-reforestacion-para-obtener-titulo-bachiller-no179-03-go-no10241-del-26-11-2003pdf.pdf`;
const D102 = `${BL}decretos/hik-2013-decreto-que-crea-el-instituto-nacional-de-atencion-integral-a-la-primera-infancia-no-102-13-de-fecha-12-de-abril-de-2013-okpdf.pdf`;
const D365 = `${BL}decretos/2Kc-decreto-que-declara-de-alta-prioridad-nacional-el-proceso-de-reforma-y-modernizacion-del-sector-educativo-de-nivel-preuniversitario-no-365-23-de-fecha-15-de-agosto-de-2023pdf.pdf`;
const D396 = `${BL}decretos/decreto-sobre-reglamento-organico-de-la-secretaria-de-estado-de-educacion-no-396-00-go-no10054-del-11-de-agosto-de-2000pdf.pdf`;
const D625 = `${BL}decretos/MsA-2012-decreto-no-625-12-crea-el-programa-nacional-de-edificaciones-escolares-12-nov-2012-okpdf.pdf`;
const D639 = `${BL}decretos/decreto-sobre-reglamento-del-estatuto-del-docente-no-639-03-go-no-10225-del-26-de-junio-de-2003pdf.pdf`;
const D645 = `${BL}decretos/rAn-2012-decreto-que-establece-el-reglamento-organico-del-ministerio-de-educacion-no-645-12-de-fecha-12-de-noviembre-de-2012-okpdf.pdf`;
const D728 = `${BL}decretos/decreto-no728-03-suprime-el-lit-f-del-numeral-3-del-art-17-del-titulo-iv-dec-no639-03-go-no10224-del-06-08-2003pdf.pdf`;
const O418 = `${BL}otras-normativas/ASA-ordenanza-04-2018-que-norma-los-servicios-y-estrategias-para-los-estudiantes-con-necesidades-especificas-de-apoyo-educativo-de-fecha-26-de-julio-de-2018pdf.pdf`;
const O2417 = `${BL}otras-normativas/OPu-ordenanza-24-2017-que-reglamenta-el-sistema-competitivo-de-seleccion-de-directores-regionales-y-distritalespdf.pdf`;
const R032 = `${BL}resoluciones/LcX-resolucion-no-032-2022-crea-el-programa-de-atencion-a-la-sobrepoblacion-escolar-2022-2023pasepdf.pdf`;
const PEI2528 = `${PE}planificacion-estrategica-institucional/XhU-pei-minerd-2025-2028-ver-preliminar-aprobado-dic-ene-uv2025pdf.pdf`;
const PEI2124 = `${PE}planificacion-estrategica-institucional/toJ-rrf-plan-estrategico-2021-2024-peipdfpdf.pdf`;
const PEI1720 = `${PE}planificacion-estrategica-institucional/plan-estrategico-2017-2020-ministerio-de-edcucacion-de-la-republica-dominicanapdf.pdf`;
const PDE0818 = `${PE}planificacion-estrategica-institucional/plan-decenal-de-educacion-2008-2018pdf.pdf`;
const PNE2021 = `${PE}plan-nacional-educacion-para-todos-preservando-la-salud/mmX-plan-nacional-de-educacion-listopdf.pdf`;
const HORIZONTE = `${SF}plan-de-educacion-horizonte-2034pdf.pdf`;

const RES35 = `${BL}resoluciones/aX0-resolucion-num-35-2022-que-establece-el-programa-permanente-de-reparacion-de-mobiliario-escolarpdf.pdf`;
const OD16 = 'https://ministeriodeeducacion.gob.do/media/banners/23a9fd900516836c8a18b67b5d6b6897137c83c9orden-departamental-16-2024pdf.pdf';
const NREORG = `${PRES}noticias/ministerio-de-educacion-reorganiza-su-estructura-para-garantizar-eficiencia-y-enfoque-en`;
const NFD = `${PRES}noticias/mescyt-logra-aprobar-marco-normativo-de-formacion-docente-integral-de-calidad-y-con`;
const NCB = `${PRES}noticias/minerd-destaca-avances-en-materia-de-alfabetizacion-que-impulsan-educacion-inclusiva`;
// MAP (public administration ministry): ISFODOSU's 2019 organization manual and the ministry's entry in its registry of state bodies.
const MOF_ISFODOSU = 'https://www.sismap.gob.do/GestionPublica/uploads/evidencias/637885545869108970-RESOLUCION-APROBATORIA-Y-MOyF-ISFODOSU.pdf';
const COEDOM = 'https://map.gob.do/COEDOM/Home/Details/98?Ruta=2';

function label(url) {
  const u = new URL(url);
  const h = u.hostname;
  if (h === 'memoriahistorica.senadord.gob.do') return 'Gaceta Oficial (Memoria Histórica del Senado)';
  if (h === 'drive.usercontent.google.com') return 'Archivo General de la Nación (Vida y obra de Ercilia Pepín)';
  if (h.endsWith('consultoria.gov.do')) return 'Consultoría Jurídica del Poder Ejecutivo (legislative collection)';
  if (h === 'infotep.gob.do') return 'INFOTEP';
  if (h === 'oei.int') return 'Organization of Ibero-American States';
  if (h === 'do.vlex.com') return 'Dominican Official Gazette (vLex copy)';
  if (h === 'bibliotecaunapec.blob.core.windows.net') return 'Universidad APEC library';
  if (h === 'proetp2.edu.do') return 'PROETP II higher education report';
  if (h === 'rmhe.somehide.org') return 'Revista Mexicana de Historia de la Educación';
  if (h === 'www.isa.edu.do') return 'Universidad ISA';
  if (h === "biblioteca.isfodosu.edu.do") return "ISFODOSU library (SEESCyT and IESALC legislative history)";
  if (h === "unicda.edu.do") return "Universidad Dominico Americana (Law 139-01 copy)";
  if (h === "graduacion.pucmm.edu.do") return "Pontificia Universidad Católica Madre y Maestra";
  if (h === "pucmm.edu.do") return "Pontificia Universidad Católica Madre y Maestra";
  if (h === "do.municipiosaldia.com") return "Municipios al Día (UASD history by Plácido Gómez Ramírez)";
  if (h === "www.bibliotecadelcongreso.gob.do") return "Biblioteca del Congreso Nacional";
  if (h === "bibliotecadelcongreso.gob.do") return "Biblioteca del Congreso Nacional";
  if (h.endsWith('ministeriodeeducacion.gob.do') || h.endsWith('minerd.gob.do')) return 'MINERD';
  if (h === 'memorias.minpre.gob.do') {
    if (u.pathname.includes('/4327/')) return 'INABIE';
    if (u.pathname.includes('/4334/')) return 'MESCyT';
    if (u.pathname.includes('/4383/')) return 'INEFI';
    return 'Ministerio de la Presidencia';
  }
  if (h.endsWith('presidencia.gob.do')) return 'Presidencia de la República';
  if (h.endsWith('sismap.gob.do') || h === 'map.gob.do') return 'Ministerio de Administración Pública';
  if (h.endsWith('inaipi.gob.do')) return 'INAIPI';
  if (h.endsWith('inabie.gob.do')) return 'INABIE';
  if (h.endsWith('inafocam.gob.do')) return 'INAFOCAM';
  if (h.endsWith('mescyt.gob.do')) return 'MESCyT';
  if (h === 'vicepresidencia.gob.do') return 'Vicepresidencia de la República';
  if (h.endsWith('uasd.edu.do')) return 'Universidad Autónoma de Santo Domingo';
  if (h === 'ideice.gob.do') return 'IDEICE';
  if (h === 'becas.gob.do') return 'Sistema Nacional de Becas y Crédito de Apoyo Educativo';
  if (h === 'ambiente.gob.do') return 'Ministerio de Medio Ambiente y Recursos Naturales';
  if (h.endsWith('fao.org')) return 'FAO';
  if (h.endsWith('iadb.org')) return 'Inter-American Development Bank';
  if (h === 'catalogo.academiadominicanahistoria.org.do') return 'Academia Dominicana de la Historia';
  if (h === 'dialnet.unirioja.es') return 'Educación Superior (Dialnet copy)';
  if (h === 's3.us-east-2.amazonaws.com') return 'Secretaría de Estado de Educación (Mira Que Te Miro copy)';
  if (h.endsWith('worldbank.org')) return 'World Bank';
  if (h.endsWith('oecd.org')) return 'OECD';
  if (h === 'siteal.iiep.unesco.org') return 'SITEAL (IIEP-UNESCO)';
  return 'Gobierno de la República Dominicana';
}

// ---------- triage ----------
// duplicateOf: an existing catalog id, or the nid of another kept SITEAL record.
const DUP = {
  543: ['dr-republica-digital', 'Plan document of República Digital, the program in the documented República Digital entry.'],
  847: ['dr-jornada-escolar-extendida', 'Same policy as the documented Extended School Day entry.'],
  850: [536, 'Plan launched by Decreto 102-13 (art. 4 names it Quisqueya Empieza Contigo); kept once as nid 536.'],
  856: ['dr-republica-digital', 'Decreto 258-16 creates República Digital, the program in the documented entry.'],
  860: ['dominican-republic-progresando', 'Solidaridad (Decreto 536-05) was joined with Progresando as Progresando con Solidaridad by Decreto 488-12; same program line as the documented entry.'],
  1165: ['dominican-republic-progresando', 'Decreto 488-12 creates Progresando con Solidaridad, the documented entry.'],
  3916: ['dominican-republic-progresando', 'Decreto 377-21 renames Progresando con Solidaridad as Supérate; same program as the documented entry.'],
};
const DROP = {
  533: ['incidental', 'Child and adolescent rights code (Ley 136-03); education is one chapter.'],
  538: ['incidental', 'National development strategy 2030 (Ley 1-12); education is one of many objectives.'],
  542: ['incidental', 'Gender equality plan 2007-2017 (PLANEG II); education is one area.'],
  855: ['incidental', 'General constitution.'],
  858: ['incidental', 'Innovation and technology system (Decreto 190-07); science policy that does not govern higher education.'],
  859: ['incidental', 'Science, technology and innovation plan 2008-2018; does not govern higher education.'],
  864: ['not-policy-instrument', 'Description of the flexible teaching model used inside the Quisqueya Aprende Contigo literacy plan; a pedagogical model, not a separate law, program or plan.'],
  869: ['incidental', 'Information society strategy (e-Dominicana); education is one component.'],
  2471: ['incidental', 'Institutional plan of the child protection council (CONANI).'],
  2474: ['incidental', 'Multi-year public sector plan 2017-2020.'],
  3072: ['incidental', 'Gender equality plan 2019-2030 (PLANEG III); education is one area.'],
  3450: ['incidental', 'Commission for the 2030 sustainable development agenda.'],
  3454: ['incidental', 'Supranational: SICA regional education policy, not a national instrument.'],
  3911: ['incidental', 'Digital agenda (Decreto 71-21); education is one axis.'],
  3913: ['incidental', 'General disability law (Ley 5-13); education is one chapter.'],
  4000: ['not-policy-instrument', 'INABIE annual operating plan (POA), a yearly budget and activity schedule.'],
  4131: ['not-policy-instrument', 'Licensing and operating standards (normativas) for childcare centers in the social security system; operating rules.'],
  4643: ['not-policy-instrument', 'MINERD annual operating plan 2024, a yearly budget and activity schedule.'],
  4926: ['incidental', 'Multi-year public sector plan 2021-2024.'],
  4929: ['not-policy-instrument', 'Teaching resources for cross-curricular environmental education; curriculum materials.'],
  5163: ['not-policy-instrument', 'MINERD annual operating plan 2025, a yearly budget and activity schedule.'],
  5165: ['not-policy-instrument', 'Classroom assessment rules tied to the adult secondary curriculum (Ordenanza 04-2024); a curriculum document that sets teaching practice.'],
  5172: ['incidental', 'Multi-year public sector plan 2025-2028.'],
  5173: ['not-policy-instrument', 'Guidelines (lineamientos) for a human rights perspective inside the ministry.'],
};

const PRE = ['early-childhood', 'primary', 'secondary'];

// ---------- kept SITEAL records ----------
// yearUrl: creation instrument or official history showing yearStart. statusUrl: repeal or
// replacement for ended rows, a fixed term in the plan's own document, or current evidence (the
// MINERD 2025 report's legal base or program sections, another institution's 2025 report, a
// current legal base listing) for active rows. A row without either is held.
const K = [
  { nid: 534, name: 'General Education Law (1997)', nameLocal: 'Ley General de Educación', instrument: { type: 'law', reference: 'Ley 66-97, G.O. 9951 del 10/04/1997' }, yearStart: 1997, active: true, types: ['governance'], pops: ['all'], summary: 'Guarantees every inhabitant the right to education and regulates the education provided by the State, its decentralized bodies and authorized private schools.', urls: [L66], yearUrl: L451, yearExpect: ['Ley General de Educacion, No. 66-97, de fecha 10 de abril de 1997'], statusUrl: M25, statusExpect: ['articulo 94, literal e, de la Ley 66-97 General de Educacion'], note: 'The law text spells out its date; the year check uses the Ley 451-08 header, which cites it as Ley 66-97 of 10 April 1997. Ley 451-08 (2008) changed its teacher pension rules; the law is still first in the MINERD 2025 legal base.' },
  { nid: 536, name: 'Decree declaring early childhood care a high national interest (Quisqueya Empieza Contigo)', nameLocal: 'Decreto que declara de alto interés nacional la protección y atención integral de todas las personas entre 0 a 5 años de edad', instrument: { type: 'decree', reference: 'Decreto 102-13' }, yearStart: 2013, yearEnd: 2022, active: false, types: ['early-childhood', 'governance'], pops: ['early-childhood'], summary: 'Declared early childhood care and pre-primary inclusion for all five-year-olds of high national interest, created a national care system and set up INAIPI to run services.', urls: [PEI1720], yearUrl: D102, yearExpect: ['Quisqueya Empieza Contigo', 'dos mil trece (2013)'], statusUrl: LEY342, statusExpect: ['Se deroga el Decreto num.102-13'], note: 'Ley 342-22, art. 50, repealed Decreto 102-13 in July 2022 and recreated the early childhood system and INAIPI by law.' },
  { nid: 537, name: 'Academic structure reform (Ordinance 03-2013)', nameLocal: 'Ordenanza 03-2013 que modifica la estructura académica del sistema educativo dominicano', instrument: { type: 'decree', reference: 'Ordenanza 03-2013, Consejo Nacional de Educación' }, yearStart: 2013, active: true, types: ['governance', 'curriculum'], pops: PRE, summary: 'Reorganizes the school system into initial, primary and secondary levels of six years each, each split into two three-year cycles, and phases the change in by stages.', yearUrl: `${SF}ordenanza_3_2013.pdf`, yearExpect: ['ORDENANZA No.03-2013'], statusUrl: M25, statusExpect: ['mediante la cual se modifica la estructura academica del sistema educativo dominicano'] },
  { nid: 539, name: 'Ten-Year Education Plan 2008-2018', nameLocal: 'Plan Decenal de Educación 2008-2018', instrument: { type: 'plan' }, yearStart: 2008, yearEnd: 2018, active: false, types: ['governance'], pops: PRE, summary: 'Set the policies, goals and actions for pre-university education for 2008 to 2018, covering access, quality, teachers, management and financing.', yearUrl: PDE0818, yearExpect: ['Plan Decenal de Educacion 2008-2018 Un instrumento de trabajo'], statusUrl: PDE0818, statusExpect: ['Plan Decenal de Educacion 2008-2018 Un instrumento de trabajo'], note: 'Fixed term stated in the plan: 2008-2018.' },
  { nid: 541, name: 'National Pact for Education Reform 2014-2030', nameLocal: 'Pacto Nacional para la Reforma Educativa en la República Dominicana (2014-2030)', instrument: { type: 'plan' }, yearStart: 2014, active: true, types: ['governance'], pops: ['all'], summary: 'Sets national reform commitments through 2030 on education access, quality, teaching, assessment, management and financing, with arrangements to track implementation.', yearUrl: `${SF}pacto_nacional_de_la_reforma_educativa_en_la_republica_dominicana_2014-2030.pdf`, yearExpect: ['Pacto Nacional para la Reforma Educativa', 'Palacio Nacional, Santo Domingo, 1 de abril de 2014'], statusUrl: M25, statusExpect: ['Seguimiento al Pacto Nacional para la Reforma Educativa 2014-2030'], note: 'Signed at the Palacio Nacional on 1 April 2014. The MINERD 2025 report records follow-up work on the pact.' },
  { nid: 846, name: 'National tests and learning assessment system (Ordinance 1-2016)', nameLocal: 'Ordenanza 1-2016 que norma el Sistema de Pruebas Nacionales y de Evaluación de los Logros de Aprendizaje', instrument: { type: 'decree', reference: 'Ordenanza 1-2016, Consejo Nacional de Educación' }, yearStart: 2016, active: true, types: ['assessment'], pops: ['primary', 'secondary'], summary: 'Regulates national tests, diagnostic assessments and international studies, ends the eighth-grade national test and keeps national exams for secondary and adult basic education certification.', yearUrl: M25, yearExpect: ['Ordenanza num. 1-2016 que norma el Sistema de Pruebas Nacionales'], statusUrl: M25, statusExpect: ['Las evaluaciones estandarizadas normadas en la Ordenanza 1-2016'], note: 'The ordinance file on SITEAL is a scan; year and status come from the MINERD 2025 legal base, which lists it by number.' },
  { nid: 851, name: 'Ministry of Education Strategic Plan 2017-2020', nameLocal: 'Plan Estratégico del Ministerio de Educación 2017-2020', instrument: { type: 'plan' }, yearStart: 2017, yearEnd: 2020, active: false, types: ['governance'], pops: PRE, summary: 'Set the Ministry of Education\'s strategic objectives, results and targets for pre-university education for 2017 to 2020.', yearUrl: PEI1720, yearExpect: ['del Ministerio de Educacion 2017-2020, deja constancia'], statusUrl: PEI1720, statusExpect: ['del Ministerio de Educacion 2017-2020, deja constancia'], note: 'Fixed term stated in the plan: 2017-2020.' },
  { nid: 853, name: 'Strategic Plan 2015-2030 for the national external learning assessment system', nameLocal: 'Plan Estratégico 2015-2030 para el Desarrollo del Sistema Nacional de Evaluación Externa de los Logros de Aprendizaje', instrument: { type: 'plan' }, yearStart: 2015, active: true, types: ['assessment'], pops: ['primary', 'secondary'], summary: 'Sets a plan to develop the national system of external learning assessments and to improve how their results are used, as part of the education pact.', yearUrl: `${SF}republica_dominicana_plan_estrategico_evaluacion_externa.pdf`, yearExpect: ['PLAN ESTRATEGICO 2015-2030 PARA EL DESARROLLO DEL SISTEMA NACIONAL DE EVALUACION EXTERNA', '27 de Mayo de 2015'], note: "The MINERD and ISFODOSU copies identify the plan and its 2030 term. Ordinance 1-2016 discusses the plan’s development. Recent MINERD testing and planning materials establish ongoing assessment but do not identify this particular plan as the instrument now governing it." },
  { nid: 857, name: 'Higher Education, Science and Technology Law (2001)', nameLocal: 'Ley de Educación Superior, Ciencia y Tecnología', instrument: { type: 'law', reference: 'Ley 139-01' }, yearStart: 2001, active: true, types: ['governance'], pops: ['tertiary'], summary: 'Creates the national system of higher education, science and technology and its ministry, and sets rules for how higher education institutions operate and assure quality.', yearUrl: 'https://mescyt.gob.do/wp-content/uploads/2022/02/LEY-139-01-DE-EDUCACION-SUPERIOR-CIENCIA-Y-TECNOLOGIA.pdf', yearExpect: ['139-01', '2001'], statusUrl: MESCYT25, statusExpect: ['vela por el cumplimiento de la Ley Num. 139 -01'], note: 'Status: the MESCyT 2025 report applies the law in its own operations (it oversees compliance with Ley 139-01).' },
  { nid: 862, name: 'National School Buildings Program', nameLocal: 'Programa Nacional de Edificaciones Escolares', instrument: { type: 'program', reference: 'Decreto 625-12' }, yearStart: 2012, yearEnd: 2022, active: false, types: ['infrastructure'], pops: ['primary', 'secondary'], summary: 'Assigned public school construction and major repairs to Public Works and the state works office, then transferred the works office’s program duties to Public Works in 2016.', urls: [`${PRES}decretos/661-22`], yearUrl: D625, yearExpect: ['625-12', 'noviembre del ano dos mil doce (2012)'], statusUrl: `${SF}decreto-661-22-creacion-de-infraestructura-escolar.pdf`, statusExpect: ['a) el decreto niim. 625-12. que crea el programa nacional de edificaciones escolares', 'El presente decreto deroga las siguicntes disposiciones'], note: 'Decreto 661-22 (art. 2, November 2022) repealed Decreto 625-12 and moved the program staff to the new Dirección de Infraestructura Escolar from January 2023. Later MINERD reports still use the program name for school works.' },
  { nid: 871, name: 'Ten-Year Higher Education Plan 2008-2018', nameLocal: 'Plan Decenal de Educación Superior 2008-2018', instrument: { type: 'plan' }, yearStart: 2008, yearEnd: 2018, active: false, types: ['governance'], pops: ['tertiary'], summary: 'Set the policies, goals, strategic programs and projects for higher education for 2008 to 2018.', yearUrl: `${SF}plan_decenal_de_educacion_superior_2008-2018_0.pdf`, yearExpect: ['Plan Decenal de Educacion Superior 2008-2018'], statusUrl: `${SF}plan_decenal_de_educacion_superior_2008-2018_0.pdf`, statusExpect: ['Plan Decenal de Educacion Superior 2008-2018'], note: 'Fixed term stated in the plan: 2008-2018.' },
  { nid: 1168, name: 'National Literacy Plan Quisqueya Aprende Contigo', nameLocal: 'Plan Nacional de Alfabetización Quisqueya Aprende Contigo', acronym: 'QAC', instrument: { type: 'plan', reference: 'Decreto 546-12, modificado por el Decreto 341-23' }, yearStart: 2012, active: true, types: ['adult-ed'], pops: ['all'], summary: 'Declares the literacy of people aged 15 and over of high national interest and sets a national plan against illiteracy, managed by the Education Ministry since 2023.', yearUrl: `${SF}rd_decreto-546-12.pdf`, yearExpect: ['546-12', 'septiembre del ano dos mil doce (2012)'], statusUrl: "https://ministeriodeeducacion.gob.do/comunicaciones/noticias/ministerio-de-educacion-presenta-el-servicio-permanente-de-alfabetizacion-que-impactara-a-mas-de-32-mil-jovenes-y-adultos-este-ano", statusExpect: ["El Decreto 341-23 transfiere al Minerd la gestión del Plan Quisqueya Aprende Contigo", "Servicio Permanente de Alfabetización"], note: "Decreto 341-23 transferred management of the plan to MINERD. The ministry presented literacy provision under the permanent service in 2024, and its 2025 report records continued delivery." },
  { nid: 2472, name: 'INAIPI Institutional Strategic Plan 2016-2020', nameLocal: 'Plan Estratégico Institucional 2016-2020 del Instituto Nacional de Atención Integral a la Primera Infancia', instrument: { type: 'plan' }, yearStart: 2016, yearEnd: 2020, active: false, types: ['early-childhood'], pops: ['early-childhood'], summary: 'Set the strategic objectives and targets of INAIPI, the national early childhood care institute, for 2016 to 2020.', yearUrl: `${SF}3324.pdf`, yearExpect: ['El Plan Estrategico 2016-2020 del Instituto Nacional'], statusUrl: `${SF}3324.pdf`, statusExpect: ['El Plan Estrategico 2016-2020 del Instituto Nacional'], note: 'Fixed term stated in the plan: 2016-2020.' },
  { nid: 3452, name: 'Organic Regulation of the Secretariat of Education (2000)', nameLocal: 'Reglamento Orgánico de la Secretaría de Estado de Educación', instrument: { type: 'decree', reference: 'Decreto 396-00' }, yearStart: 2000, yearEnd: 2012, active: false, types: ['governance'], pops: ['all'], summary: 'Set the organizational structure and functions of the Secretariat of State for Education to apply the General Education Law.', urls: [D396], yearUrl: D645, yearExpect: ['El presente Reglamento deroga el Decreto No.396-00, del 11 de agosto de 2000'], statusUrl: D645, statusExpect: ['El presente Reglamento deroga el Decreto No.396-00, del 11 de agosto de 2000'], note: 'The decree text spells out its date; Decreto 645-12 cites it as of 11 August 2000 and repeals it (art. 30).' },
  { nid: 3453, name: 'Law creating the National Institute for Technical and Vocational Training', nameLocal: 'Ley que crea el Instituto Nacional de Formación Técnico Profesional', acronym: 'INFOTEP', instrument: { type: 'law', reference: 'Ley 116-80, G.O. 9522 del 20/01/1980' }, yearStart: 1980, active: true, types: ['tvet'], pops: ['all'], summary: 'Creates INFOTEP, an autonomous nonprofit institute that governs the national system of vocational training, upgrading and retraining of workers.', yearUrl: `${SF}11237.pdf`, yearExpect: ['Gaceta Oficial No. 9522 del 20 de enero de 1980', 'Instituto Nacional de Formacion Tecnico Profesional (INFOTEP)'], statusUrl: `${PRES}noticias/infotep-celebra-45-anos-de-transformacion-e-impacto-social-con-grandes-logros-en-formacion`, statusExpect: ['Infotep celebra 45 anos', '17 de Octubre 2025'], note: 'INFOTEP\'s own site refused automated requests (403); status from a Presidency note of October 2025 on its 45 years of operation.' },
  { nid: 3610, name: 'Regulation of decentralized education boards (Ordinance 02-2008)', nameLocal: 'Ordenanza 02-2008 que establece el Reglamento de las Juntas Descentralizadas a nivel Regional, Distrital y Local', instrument: { type: 'decree', reference: 'Ordenanza 02-2008, Consejo Nacional de Educación' }, yearStart: 2008, active: false, types: ['governance'], pops: ['primary', 'secondary'], summary: "Set the composition and responsibilities of regional, district and school education boards until Ordinance 02-2018 replaced it.", yearUrl: `${SF}ordenanza_02-2008_reglamento_juntas_descentralizadas.pdf`, yearExpect: ['Ordenanza 02-2008'], yearEnd: 2018, statusUrl: "https://www.sismap.gob.do/Educacion/uploads/evidencias/639041642215227552-Gua-Autoevaluacin-CAF-Escuela-Inicial-y-Primaria-Manuel-Emilio-Pea.pdf", statusExpect: ["Ordenanza 02.2018 que deroga la 02-2008"], note: "A 2026 public-school assessment filed with the public administration ministry explicitly identifies Ordinance 02-2018 as repealing 02-2008 and documents its use." },
  { nid: 3611, name: 'Transfer of funds to decentralized boards (Resolution 0668-2011)', nameLocal: 'Resolución 0668-2011 que establece la descentralización de recursos financieros a las juntas regionales, distritales y de centros educativos', instrument: { type: 'decree', reference: 'Resolución 0668-2011, MINERD' }, yearStart: 2011, yearEnd: 2019, active: false, types: ['financing', 'governance'], pops: ['primary', 'secondary'], summary: 'Decentralized Ministry of Education funds by transferring them to regional, district and school boards to manage, until Resolution 02-2019 replaced it in 2019.', yearUrl: `${SF}instructivo_transferencias_resolucion_0668-2011.pdf`, yearExpect: ['Resolucion No. 0668-2011, que establece la descentralizacion de recursos financieros a las juntas regionales, distritales y de centros educativos'], statusUrl: RES35, statusExpect: ['La Resolucion No.02-2019. que sustituye la Resolucion 0668-2011', 'doce (12) del mes de febrero del ano dos mil diecinueve (2019)'], note: 'The SITEAL record holds the 2012 instructions for using the funds; this entry is the resolution they apply. MINERD Resolución 35-2022 records that Resolución 02-2019 of 12 February 2019 replaced it.' },
  { nid: 3917, name: 'Regulation of the Teacher Statute', nameLocal: 'Reglamento del Estatuto del Docente', instrument: { type: 'decree', reference: 'Decreto 639-03' }, yearStart: 2003, active: true, types: ['teacher-reform'], pops: ['teachers'], summary: 'Sets public educators’ rights, duties and career rules, including hiring competitions, and excludes the union seat from panels for administrative teaching posts after a 2003 amendment.', urls: [D639], yearUrl: D728, yearExpect: ['728-03 que suprime el literal f) del numeral 3, del Art. 17', 'del Decreto No. 639-03, del 26 de junio del 2003'], statusUrl: OD16, statusExpect: ['El Reglamento del Estatuto del Docente establecido mediante los Decretos 639-03', 'Orden Departamental No. 16/2024'], note: 'Decreto 728-03 (August 2003) struck literal f of art. 17, num. 3 (an entry rule) and cites Decreto 639-03 as of 26 June 2003. Status: Orden Departamental 16/2024 applies the regulation to the 2024-2025 teacher hiring contest.' },
  { nid: 3963, name: 'School Feeding Program', nameLocal: 'Programa de Alimentación Escolar', acronym: 'PAE', instrument: { type: 'program' }, yearStart: 1996, active: true, types: ['school-feeding'], pops: ['primary', 'secondary'], summary: 'Provides daily meals to public school students through rural, urban and extended-day modalities, run by the national student welfare institute (INABIE).', statusUrl: INABIE25, statusExpect: ['El Programa de Alimentacion Escolar (PAE) constituye la politica'], yearUrl: "https://www.fao.org/4/ai642s/ai642s.pdf", yearExpect: ["Programa de Alimentación Escolar", "1996", "Año en que se inició"], note: "The Dominican government’s submission to FAO dates the program’s start to 1996. The education law provided the legal basis for school breakfast in 1997." },
  { nid: 3965, name: 'Free tuition in the PREPARA adult secondary program (Resolution 132-2013)', nameLocal: 'Resolución 132-2013 que establece la gratuidad en la Educación Media de Personas Jóvenes y Adultas (PREPARA)', instrument: { type: 'decree', reference: 'Resolución 132-2013, MINERD' }, yearStart: 2013, active: true, types: ['adult-ed', 'access'], pops: ['secondary'], summary: 'Makes the PREPARA distance and blended secondary program for youth and adults free of charge from the 2013-2014 school year, in its regular and accelerated modes.', note: "The resolution dated 2013 makes both PREPARA modes free from the 2013-2014 school year. The ministry’s current PREPARA service page explicitly lists the price as free.", yearUrl: "https://siteal.iiep.unesco.org/bdnp/3965/resolucion-1322013-establece-gratuidad-educacion-media-personas-jovenes-adultas-prepara", yearExpect: ["Resolución 132/2013", "Establece la gratuidad"], statusUrl: "https://www.ministeriodeeducacion.gob.do/servicios/padres-y-alumnos/prepara-educacion-secundaria-de-personas-jovenes-y-adultas", statusExpect: ["Prepara", "Costo del servicio", "Gratis."] },
  { nid: 3986, name: 'National Education Plan for the 2020-2021 school year', nameLocal: 'Plan Nacional de Educación, Año Escolar 2020-2021', instrument: { type: 'plan' }, yearStart: 2020, yearEnd: 2021, active: false, types: ['governance'], pops: ['primary', 'secondary'], summary: 'Organized the 2020-2021 school year during COVID-19 so that it began fully at a distance for its first four months.', yearUrl: PNE2021, yearExpect: ['Plan Nacional de Educacion | Ano Escolar 2020-2021', '20/8/2020'], statusUrl: PNE2021, statusExpect: ['Plan Nacional de Educacion | Ano Escolar 2020-2021', '20/8/2020'], note: 'Fixed term stated in the plan: the 2020-2021 school year. MINERD files it as Educación para Todos Preservando la Salud.' },
  { nid: 3993, name: 'INABIE Strategic Plan 2019-2020', nameLocal: 'Plan Estratégico del Instituto Nacional de Bienestar Estudiantil 2019-2020', instrument: { type: 'plan' }, yearStart: 2018, yearEnd: 2020, active: false, types: ['school-feeding'], pops: ['primary', 'secondary'], summary: 'Set the student welfare institute\'s strategic objectives for 2019 to 2020 on school feeding, school health and student support.', statusUrl: "https://www.inabie.gob.do/transparencia/plan-estrategico-institucional/planificacion-estrategica-institucional", statusExpect: ["PLAN ESTRATEGICO 2019-2020", "PLAN ESTRATEGICO INABIE 2020-2021"], note: "Round 9 checked the official INABIE planning register and the SITEAL scan. The cover years are readable, but the signature date of 16 December 2018 is only visible in the scan. No independent text-readable 2018 approval date was located." },
  { nid: 3995, name: 'INABIE Strategic Plan 2014-2018', nameLocal: 'Plan Estratégico del Instituto Nacional de Bienestar Estudiantil 2014-2018', instrument: { type: 'plan' }, yearStart: 2014, yearEnd: 2018, active: false, types: ['school-feeding'], pops: ['primary', 'secondary'], summary: 'Set 2014 to 2018 targets to improve student health, meals and other support, especially for vulnerable students, and to strengthen the student welfare institute.', yearUrl: 'https://inabie.gob.do/files/138/Planificacion-Estrategica-Institucional/460/Plan-estrategico-Inabie-2014-2018pdf.pdf', yearExpect: ['PLAN ESTRATEGICO INABIE 2014 - 2018', '26 de mayo de 2014'], statusUrl: 'https://inabie.gob.do/files/138/Planificacion-Estrategica-Institucional/460/Plan-estrategico-Inabie-2014-2018pdf.pdf', statusExpect: ['PLAN ESTRATEGICO INABIE 2014 - 2018', '26 de mayo de 2014'], note: 'Dated 26 May 2014. Fixed term stated in the plan: 2014-2018.' },
  { nid: 3996, name: 'INABIE Strategic Plan 2020-2021', nameLocal: 'Plan Estratégico del Instituto Nacional de Bienestar Estudiantil 2020-2021', instrument: { type: 'plan' }, yearStart: 2020, yearEnd: 2021, active: false, types: ['school-feeding'], pops: ['primary', 'secondary'], summary: 'Set the student welfare institute\'s strategic objectives for 2020 to 2021 on school feeding, school health and student support.', yearUrl: "https://www.inabie.gob.do/transparencia/plan-estrategico-institucional/planificacion-estrategica-institucional", yearExpect: ["PLAN ESTRATEGICO INABIE 2020-2021"], statusUrl: "https://www.inabie.gob.do/transparencia/plan-estrategico-institucional/planificacion-estrategica-institucional", statusExpect: ["PLAN ESTRATEGICO INABIE 2020-2021", "PLAN ESTRATEGICO INSTITUCIONAL 2021-2024"], note: "The agency identifies the plan and its 2021-2024 successor in the planning register. The scan dates the plan to 30 December 2020, consistent with the register’s 2020-2021 title." },
  { nid: 3998, name: 'INABIE Institutional Strategic Plan 2021-2024', nameLocal: 'Plan Estratégico Institucional 2021-2024 INABIE', instrument: { type: 'plan' }, yearStart: 2021, yearEnd: 2024, active: false, types: ['school-feeding'], pops: ['primary', 'secondary'], summary: 'Set two priorities for the student welfare institute for 2021 to 2024, serving vulnerable students through meals, health and other services and improving institutional performance.', yearUrl: 'https://inabie.gob.do/files/138/Planificacion-Estrategica-Institucional/464/Plan-Estrategico-Institucional-2021-2024.pdf', yearExpect: ['INABIE', 'ESTRATEGICO INSTITUCIONAL 2021-2024', 'Republica Dominicana, Junio 2021'], statusUrl: 'https://inabie.gob.do/files/138/Planificacion-Estrategica-Institucional/464/Plan-Estrategico-Institucional-2021-2024.pdf', statusExpect: ['INABIE', 'ESTRATEGICO INSTITUCIONAL 2021-2024', 'Republica Dominicana, Junio 2021'], note: 'Dated June 2021. Fixed term stated in the plan: 2021-2024. nameLocal is the cover title, which also keeps its id apart from the MINERD 2021-2024 plan.' },
  { nid: 4128, name: 'IDEICE Institutional Strategic Plan 2017-2021', nameLocal: 'Plan Estratégico Institucional 2017-2021 del Instituto Dominicano de Evaluación e Investigación de la Calidad Educativa', instrument: { type: 'plan' }, yearStart: 2017, yearEnd: 2021, active: false, types: ['assessment'], pops: ['all'], summary: 'Set IDEICE’s 2017 to 2021 objectives for education evaluation, research, use of evidence and strengthening its own administration.', yearUrl: `${SF}ideice_plan_estrategico_plan_estrategico_institucional_2017-2021.pdf`, yearExpect: ['PLAN ESTRATEGICO INSTITUCIONAL 2017-2021 Santo Domingo 2017'], statusUrl: `${SF}ideice_plan_estrategico_plan_estrategico_institucional_2017-2021.pdf`, statusExpect: ['PLAN ESTRATEGICO INSTITUCIONAL 2017-2021 Santo Domingo 2017'], note: 'Fixed term stated in the plan: 2017-2021.' },
  { nid: 4130, name: 'Family- and Community-Based Early Childhood Care Program', nameLocal: 'Programa de Atención Integral a la Primera Infancia de Base Familiar y Comunitaria', instrument: { type: 'program', reference: 'Decreto 102-13' }, yearStart: 2013, active: true, types: ['early-childhood'], pops: ['early-childhood'], summary: 'Provides care for children under five through INAIPI’s family and community centers and home visits, including services delivered with partner organizations.', urls: [M25], yearUrl: D102, yearExpect: ['red de Atencion Integral de Base Familiar y Comunitaria', 'dos mil trece (2013)'], statusUrl: INAIPI25, statusExpect: ['Programa de Atencion Integral de Base Familiar y Comunitaria'], note: 'Decreto 102-13 ordered a family- and community-based care network with 1,000 community centers; the program continued after the decree\'s 2022 repeal (INAIPI and MINERD 2025 reports). SITEAL\'s 2018 is the year of its program description.' },
  { nid: 4139, name: 'School Scholarships Program', nameLocal: 'Programa de Becas Escolares', instrument: { type: 'program' }, yearStart: 2005, active: true, types: ['vouchers'], pops: ['primary', 'secondary', 'low-income'], summary: 'Pays for public school students, preferably from low-income families, to study free of charge at accredited private schools.', statusUrl: INABIE25, statusExpect: ['Utileria Escolar, Ayuda Escolar y Becas Escolares'], note: "Round 9 checked INABIE’s latest reporting, its 2012 operating plan and references to Orden Departamental 6-2005. Recent provision is documented, but the 2005 creating order or a dated account of first launch remains missing." },
  { nid: 4403, name: 'Ministry of Education Strategic Plan 2021-2024', nameLocal: 'Plan Estratégico Institucional del Ministerio de Educación 2021-2024', instrument: { type: 'plan' }, yearStart: 2021, yearEnd: 2024, active: false, types: ['governance'], pops: PRE, summary: 'Set the Ministry of Education\'s strategic lines, results and targets for pre-university education for 2021 to 2024.', yearUrl: PEI2124, yearExpect: ['PLAN ESTRATEGICO 2021-2024'], statusUrl: PEI2124, statusExpect: ['PLAN ESTRATEGICO 2021-2024'], note: 'Fixed term stated in the plan: 2021-2024.' },
  { nid: 4428, name: 'National Induction Program for new teachers', nameLocal: 'Programa Nacional de Inducción', acronym: 'PNI', instrument: { type: 'program' }, yearStart: 2022, active: true, types: ['teacher-reform'], pops: ['teachers'], summary: 'Requires newly hired public school teachers and counselors to complete a first-year induction with mentoring, professional support and an end-of-probation evaluation.', urls: [`${PRES}noticias/ministerio-de-educacion-integra-mas-de-cinco-mil-nuevos-docentes-al-programa-nacional-de`], yearUrl: `${PRES}noticias/ministerio-de-educacion-capacitara-mas-de-22800-nuevos-docentes-traves-del-programa`, yearExpect: ['presento el Programa Nacional de Induccion a Nuevos Docentes', 'ano escolar 2022-2023'], statusUrl: M25, statusExpect: ['Programa Nacional de Induccion'], note: 'MINERD presented the program in November 2022 for 22,846 teachers hired for 2022-2023; the 2025-2026 cohort is its third. An earlier INAFOCAM induction pilot (INDUCTIO) is not counted.' },
  { nid: 4634, name: 'Decree declaring pre-university education reform a high national priority', nameLocal: 'Decreto que declara de alta prioridad nacional el proceso de reforma y modernización del sector educativo preuniversitario', instrument: { type: 'decree', reference: 'Decreto 365-23' }, yearStart: 2023, active: true, types: ['governance'], pops: PRE, summary: 'Declares pre-university education reform a high national priority, gives an Education Ministry-led commission 90 days for a sector plan, and calls for immediate ministry restructuring.', yearUrl: D365, yearExpect: ['365-23', 'alta prioridad nacional', '(2023)'], statusUrl: NREORG, statusExpect: ['A raiz del Decreto num. 365-23', '23 de Septiembre 2024'], note: 'Status: a Presidency note of September 2024 reports the ministry restructuring (Resolución 17-2024) carried out under this decree.' },
  { nid: 4636, name: 'Higher Education Ministry Institutional Strategic Plan 2019-2024', nameLocal: 'Plan Estratégico Institucional del Ministerio de Educación Superior, Ciencia y Tecnología 2019-2024', instrument: { type: 'plan' }, yearStart: 2019, yearEnd: 2024, active: false, types: ['governance'], pops: ['tertiary'], summary: 'Set the strategic lines and targets of the higher education, science and technology ministry for 2019 to 2024.', yearUrl: `${SF}plan-estrategico-institucional-mescyt.pdf`, yearExpect: ['PLAN ESTRATEGICO INSTITUCIONAL 2019-2024 MINISTERIO DE EDUCACION SUPERIOR'], statusUrl: `${SF}plan-estrategico-institucional-mescyt.pdf`, statusExpect: ['PLAN ESTRATEGICO INSTITUCIONAL 2019-2024 MINISTERIO DE EDUCACION SUPERIOR'], note: 'Fixed term stated in the plan: 2019-2024.' },
  { nid: 4642, name: 'School Overcrowding Program', nameLocal: 'Programa de Atención a la Sobrepoblación Escolar', acronym: 'PASE', instrument: { type: 'program', reference: 'Resolución 032-2022 y Orden Departamental 25-2024, MINERD' }, yearStart: 2022, active: true, types: ['access', 'vouchers'], pops: ['primary', 'secondary'], summary: 'Places students who cannot get a seat in a public school in private schools with spare places, through agreements between the Ministry of Education and those schools.', yearUrl: R032, yearExpect: ['PROGRAMA DE ATENCION A LA SOBREPOBLACION ESCOLAR 2022-2023'], statusUrl: "https://ministeriodeeducacion.gob.do/comunicaciones/noticias/ministerio-de-educacion-tiene-acuerdos-con-119-colegios-para-recibir-a-estudiantes-sin-cupo-en-las-escuelas-publicas", statusExpect: ["Orden Departamental No. 25-2024", "da continuidad al Programa de Atención a la Sobrepoblación Escolar (PASE)"], note: "MINERD says Orden Departamental 25-2024 continued PASE beyond its original school-year term through agreements with private schools." },
  { nid: 4644, name: 'Environmentally Sustainable Schools and 3Rs Culture', nameLocal: 'Programa Escuelas Ambientalmente Sostenibles y Cultura 3Rs', instrument: { type: 'program' }, yearStart: 2016, active: true, types: ['curriculum'], pops: ['primary', 'secondary'], summary: 'Teaches environmental care in public schools by training teachers and students to recover, reduce, reuse and recycle the solid waste their schools produce.', yearUrl: INABIE25, yearExpect: ['Desde el ano 2016 el Instituto Nacional de Bienestar Estudiantil', 'implementa el proyecto de Escuelas Ambientalmente Sostenibles y Cultura 3Rs'], statusUrl: INABIE25, statusExpect: ['implementa el proyecto de Escuelas Ambientalmente Sostenibles y Cultura 3Rs'], note: 'INABIE\'s 2025 report: run by INABIE since 2016 (pilot in 2015-2016), with 387 teachers trained as 3R teachers in 2025.' },
  { nid: 4925, name: 'National System of Scholarships and Education Support Loans', nameLocal: 'Sistema Nacional de Becas y Crédito de Apoyo Educativo', instrument: { type: 'decree', reference: 'Decreto 549-21' }, yearStart: 2021, active: true, types: ['higher-ed-access'], pops: ['tertiary'], summary: 'Creates a national system of scholarships and education loans to train the professionals that the country\'s productive and social sectors need.', yearUrl: `${SF}sistema_nacional_de_becas_y_credito_de_apoyo_educativo.pdf`, yearExpect: ['Dec. No. 549-21 que crea el Sistema Nacional de Becas y Credito de Apoyo Educativo', 'G. O. No. 11037 del 15 de septiembre de 2021'], statusUrl: "https://becas.gob.do/sobre-el-sistema", statusExpect: ["Sistema Nacional de Becas y Crédito de Apoyo Educativo", "Decreto No. 549-21"], note: "The current Beca tu Futuro portal identifies itself as part of the national scholarship and credit system created by Decreto 549-21." },
  { nid: 4930, name: 'Integral Teacher Training Policy for Quality and Equity', nameLocal: 'Política de Formación Docente Integral, de Calidad y Equidad', instrument: { type: 'plan' }, yearStart: 2021, active: true, types: ['teacher-reform'], pops: ['teachers'], summary: 'Sets a joint policy framework for initial teacher preparation, continuing training and professional development as a basis for a national teacher training system.', yearUrl: `${SF}1.-politica-de-formacion-docente-integral-de-calidad-y-equidad.pdf`, yearExpect: ['POLITICA DE FORMACION DOCENTE INTEGRAL, DE CALIDAD Y EQUIDAD', '21 y 22 de septiembre del 2021'], statusUrl: NFD, statusExpect: ['Marco Normativo para la Formacion Docente Integral, de Calidad y con Equidad', '3 de Febrero 2025'], note: 'Validated by a joint MESCyT and MINERD commission on 21 and 22 September 2021. Status: a Presidency note of 3 February 2025 reports the approval of the Marco Normativo para la Formación Docente Integral, de Calidad y con Equidad (Normativa 01-23) that sets the policy in rules.' },
  { nid: 5161, name: 'Horizon 2034: Ten-Year Education Plan', nameLocal: 'Horizonte 2034: Plan Decenal de Educación', instrument: { type: 'plan', reference: 'Ordenanza 01-2025, Consejo Nacional de Educación' }, yearStart: 2025, active: true, types: ['governance'], pops: PRE, summary: 'Sets goals to 2034 so that everyone has guaranteed access to quality pre-university education, with support to progress, finish on time and learn.', urls: [HORIZONTE], yearUrl: M25, yearExpect: ['Ordenanza num. 01-2025 que establece y pone en vigencia el Plan Decenal de Educacion Horizonte 2034'], statusUrl: M25, statusExpect: ['Plan Decenal de Educacion Horizonte 2034 mediante la Ordenanza 01-2025'], note: 'Put in force by Ordenanza 01-2025 (MINERD 2025 legal base); the plan document is dated February 2025.' },
  { nid: 5162, name: 'Ministry of Education Strategic Plan 2025-2028', nameLocal: 'Plan Estratégico Institucional del Ministerio de Educación 2025-2028', instrument: { type: 'plan' }, yearStart: 2025, active: true, types: ['governance'], pops: PRE, summary: 'Sets five strategic axes for the Ministry of Education for 2025 to 2028, starting with learning quality and stewardship of the education system.', yearUrl: PEI2528, yearExpect: ['Aprobado por el Consejo Nacional de Educacion, Resolucion 11/2025'], statusUrl: M25, statusExpect: ['Plan Estrategico Institucional 2025-2028 por medio de la Ordenanza'], note: 'Approved by the Consejo Nacional de Educación (Resolución 11/2025) in October 2025.' },
  { nid: 5164, name: 'Early Childhood Protection and Integral Care System Law (2022)', nameLocal: 'Ley 342-22', acronym: 'INAIPI', instrument: { type: 'law', reference: 'Ley 342-22, G.O. 11076 del 29/07/2022' }, yearStart: 2022, active: true, types: ['early-childhood', 'governance'], pops: ['early-childhood'], summary: 'Creates the national early childhood protection and care system and establishes INAIPI by law to provide integrated care from pregnancy until children turn five.', urls: [LEY342, INAIPI_LEYES], yearUrl: INAIPI_LEYES, yearExpect: ['Ley num. 342-22 que crea el Sistema Nacional de Proteccion y Atencion Integral a la Primera Infancia', '28 de julio de 2022'], statusUrl: INAIPI25, statusExpect: ['Segun lo establecido en el articulo 41 de la ley 342 -22'], note: 'Status: INAIPI\'s 2025 report sets out its structure under art. 41 of the law. It repealed Decreto 102-13.' },
  { nid: 5168, name: 'Building the Foundations of Learning (CON BASE)', nameLocal: 'Programa Construyendo la Base de los Aprendizajes', acronym: 'CON BASE', instrument: { type: 'program' }, yearStart: 2022, active: true, types: ['curriculum', 'teacher-reform'], pops: ['primary', 'teachers'], summary: 'Trains teachers and supports classroom practice in the first three grades of primary school so that students build a solid base in early reading, writing and mathematics.', yearUrl: NCB, yearExpect: ['implementado desde noviembre de 2022', 'Construyendo la Base de los Aprendizajes'], statusUrl: M25, statusExpect: ['Construyendo la Base de los Aprendizajes'], note: 'Implemented since November 2022 with UNICEF support (Presidency note). SITEAL\'s 2024 is the year of its brochure.' },
  { nid: 5170, name: 'School Infrastructure Directorate (Decree 661-22)', nameLocal: 'Decreto que crea la Dirección de Infraestructura Escolar', instrument: { type: 'decree', reference: 'Decreto 661-22' }, yearStart: 2022, active: true, types: ['infrastructure', 'governance'], pops: ['primary', 'secondary'], summary: 'Creates the School Infrastructure Directorate to set design, remodeling and maintenance standards and replaces the earlier public works program and its transfer decree.', urls: [`${SF}decreto-661-22-creacion-de-infraestructura-escolar.pdf`], yearUrl: `${PRES}decretos/661-22`, yearExpect: ['661-22', '7 de Noviembre 2022'], statusUrl: M25, statusExpect: ['decretos 661-22 que transfiere los procesos de ejecucion de obras de infraestructura a la Direccion de Infraestructura Escolar'], note: 'Decreto 313-24 later ordered the functional deconcentration of the Directorate (MINERD 2025 legal base).' },
  { nid: 5171, name: 'National Policy for Early Literacy at the Right Age', nameLocal: 'Política Nacional de Alfabetización Inicial en la Etapa Oportuna', instrument: { type: 'plan', reference: 'Ordenanza 01-2023, Consejo Nacional de Educación' }, yearStart: 2023, active: true, types: ['curriculum'], pops: ['primary'], urls: [`${PRES}noticias/ministerio-de-educacion-lanza-politica-nacional-para-la-alfabetizacion-inicial`], summary: 'Sets the goal that every child completes initial literacy by age eight, at the end of the first cycle of primary school, and coordinates actions toward it.', yearUrl: NCB, yearExpect: ['aprobada mediante la Ordenanza 01-2023', 'Politica Nacional de Alfabetizacion Inicial'], statusUrl: M25, statusExpect: ['Alfabetizacion Inicial en Etapa Oportuna'], note: 'MINERD presented the policy on 15 November 2022 and Ordenanza 01-2023 approved it (Presidency note); yearStart is the year of the approving ordinance. SITEAL\'s file of the ordinance is a scan.' },
];

// ---------- national policies SITEAL lacks ----------
const G = [
  // Round 13 period audit.
  {
    name: "Free primary instruction in the Constitution of 1844",
    nameLocal: "Constitución de 1844, artículo 29",
    instrument: {"type":"law","reference":"Constitución de San Cristóbal, art. 29, 6 de noviembre de 1844"},
    yearStart: 1844,
    yearEnd: 1854,
    active: false,
    types: ["governance","access"],
    pops: ["primary"],
    summary: "Provided for free public primary instruction and directed that schools be established progressively across the republic.",
    yearUrl: "https://www.bibliotecadelcongreso.gob.do/leyes/1844-1847.pdf",
    yearExpect: ["Art. 29. Será creada la instruccion pública","San Cristobal 6 de Noviembre de 1844"],
    statusUrl: "https://www.bibliotecadelcongreso.gob.do/leyes/1848-1854.pdf",
    statusExpect: ["Art. 142. Será creada la instrucion pública","1854"],
    note: "The congressional collection prints the original article and its replacement in the February 1854 constitutional revision as Article 142, which retained free primary instruction. Law 33 of 1845 cites Article 29 as its mandate.",
  },
  {
    name: "Public Instruction Decree (1852)",
    nameLocal: "Decreto núm. 271",
    instrument: {"type":"decree","reference":"Decreto núm. 271 sobre instrucción pública, 6 de mayo de 1852"},
    yearStart: 1852,
    active: false,
    types: ["governance","access","financing"],
    pops: ["primary","teachers"],
    summary: "Required a primary school in each town or commune, provided for treasury-paid teachers, and created a central public instruction commission.",
    yearUrl: "https://www.bibliotecadelcongreso.gob.do/leyes/1848-1854.pdf",
    yearExpect: ["271. -DECRETO del C. N. sobre instruccion pública","seis dias del mes de Mayo de 1852"],
    statusUrl: "https://www.bibliotecadelcongreso.gob.do/leyes/1893-1895.pdf",
    statusExpect: ["La presente ley deroga todas las disposiciones de fecha anterior sobre instrucción pública"],
    note: "The congressional collection dates promulgation to 6 May 1852. Article 125 of the 1895 law repealed earlier education provisions it did not expressly preserve. The first replacement of Decree 271, including whether Law 396 already displaced it in 1855, remains unverified.",
  },
  {
    name: "Restoration of the University of Santo Domingo",
    nameLocal: "Ley núm. 602",
    instrument: {"type":"law","reference":"Ley núm. 602, 16 de junio de 1859"},
    yearStart: 1859,
    yearEnd: 1866,
    active: false,
    types: ["governance"],
    pops: ["tertiary"],
    summary: "Provided for a four-faculty University of Santo Domingo, which never reopened under this law.",
    yearUrl: "https://www.consultoria.gov.do/api/document/3265695",
    yearExpect: ["restableciendo la antigua Universidad de Santo Domingo","1859"],
    statusUrl: "https://map.gob.do/COEDOM/Home/Details/159?Ruta=1",
    statusExpect: ["la citada disposición no se ejecutó y la Universidad no se reabrió","el 31 de diciembre de 1866","en lugar y en sustitución de la antigua Universidad de Santo Domingo"],
    note: "The government’s institutional history says Law 602 was never implemented and identifies the 1866 decree creating the Professional Institute in place of the university.",
  },
  {
    name: "General Studies Law (1884)",
    nameLocal: "Ley núm. 2281",
    instrument: {"type":"law","reference":"Ley núm. 2281 general de estudios, 29 de agosto de 1884"},
    yearStart: 1884,
    active: false,
    types: ["governance","access"],
    pops: ["all"],
    summary: "Consolidated rules for primary, secondary and professional instruction, distinguished public from private institutions, and organized education oversight.",
    yearUrl: "https://consultoria.gov.do/api/document/3266997",
    yearExpect: ["ley general de estudios","29 dias del mes de Agosto de 1884"],
    statusUrl: "https://consultoria.gov.do/api/document/3272518",
    statusExpect: ["Se pone en vigor la Ley General de Estudios","1884","este Decreto"],
    urls: ["https://www.bibliotecadelcongreso.gob.do/leyes/1893-1895.pdf"],
    note: "The original was promulgated on 29 August. Decree 4275 revived a modified text in 1902. The date on which the revived framework was fully displaced is unverified, so no final end year is assigned.",
  },
  {
    name: "General Studies Law (1889)",
    nameLocal: "Ley núm. 2712",
    instrument: {"type":"law","reference":"Ley núm. 2712 general de estudios, 26 de febrero de 1889"},
    yearStart: 1889,
    yearEnd: 1895,
    active: false,
    types: ["governance","access"],
    pops: ["all"],
    summary: "Reorganized public and private instruction, set rules for primary and professional schools, and regulated examinations and academic degrees.",
    yearUrl: "https://drive.usercontent.google.com/download?id=1Q7ZMhYj5BSlHqQjMHEOh1812FMTTkW-I&export=download",
    yearExpect: ["Ley General de Estudios No. 2712","22 de febrero de 1889"],
    statusUrl: "https://www.bibliotecadelcongreso.gob.do/leyes/1893-1895.pdf",
    statusExpect: ["La presente ley deroga todas las disposiciones de fecha anterior sobre instrucción pública"],
    urls: ["https://www.bibliotecadelcongreso.gob.do/leyes/1889-1890.pdf#page=50","https://memoriahistorica.senadord.gob.do/server/api/core/bitstreams/b76ffc98-4db4-4ba6-a19d-4e089fe27c58/content#page=67"],
    note: "The Archivo General de la Nación history identifies the law by number and the 22 February date of passage. The congressional and May 1889 gazette scans date promulgation to 26 February. Article 125 of Law 3548 repealed earlier education provisions in 1895.",
  },
  {
    name: "General Studies Law (1899)",
    nameLocal: "Ley núm. 3877",
    instrument: {"type":"law","reference":"Ley núm. 3877 general de estudios, 26 de junio de 1899"},
    yearStart: 1899,
    yearEnd: 1902,
    active: false,
    types: ["governance","access"],
    pops: ["all"],
    summary: "Reorganized public instruction under a board of studies, retained free instruction in public schools, and replaced the 1895 law.",
    yearUrl: "https://consultoria.gov.do/api/document/3263914",
    yearExpect: ["3877.-LEY","26 dias del mes de Junio de 1899"],
    statusUrl: "https://consultoria.gov.do/api/document/3272518",
    statusExpect: ["Ley General de Estudios, que 6sta deroga","Ley General cle Estudios del 26 de JUnio del 1899","1902"],
    note: "Article 114 makes the teaching provisions effective in September 1899. Decree 4275 of 1902 restores a revised 1884 framework, identifies the 1899 law and sets transitional rules for students under the repealed general studies law.",
  },

  // Round 12 period audit.
  {
    name: "Organic Law on Public Instruction (1918)", nameLocal: "Ley Orgánica de Enseñanza Pública",
    instrument: {"type":"law","reference":"Orden Ejecutiva núm. 145, 5 de abril de 1918"},
    yearStart: 1918, yearEnd: 1951, active: false,
    types: ["governance"], pops: ["all"],
    summary: "Organized public instruction into primary, secondary, normal, vocational, special and university branches.",
    yearUrl: "https://www.oecd.org/content/dam/oecd/es/publications/reports/2008/02/reviews-of-national-policies-for-education-dominican-republic-2008_g1gh8ddf/9789264043756-es.pdf",
    yearExpect: ["Ley Orgánica de Enseñanza Pública","1918"],
    statusUrl: "https://bibliotecadelcongreso.gob.do/leyes/1951_Tomo1.pdf",
    statusExpect: ["quedan derogad>ts la L<ly Orgánica de Enseñanza Pública"],
    note: "Order 145 promulgated several separately titled laws. Article 89 of Law 2909 expressly repealed this organic law alongside the administration and general studies laws.",
  },
  {
    name: "University Teaching Law (1918)", nameLocal: "Ley para la Enseñanza Universitaria",
    instrument: {"type":"law","reference":"Orden Ejecutiva núm. 145, 5 de abril de 1918"},
    yearStart: 1918, active: false,
    types: ["governance"], pops: ["tertiary"],
    summary: "Organized university teaching by defining the faculties and governing bodies of the University of Santo Domingo.",
    yearUrl: "https://proetp2.edu.do/wp-content/uploads/2019/11/EduSuperior.-Producto1-1.pdf",
    yearExpect: ["Ley para la Enseñanza Universitaria","1918"],
    statusUrl: "https://proetp2.edu.do/wp-content/uploads/2019/11/EduSuperior.-Producto1-1.pdf",
    statusExpect: ["Ley Orgánica Universitaria No. 1398","1937"],
    note: "Round 12 second read: yearEnd 1937 dropped. The education-sector report describes the 1918 law and then the 1937 organic university law (Law 1398), but it does not say that the later law replaced or repealed the 1918 law, and the 1937 text was not found online. The law is ended, with no sourced end year.",
  },

  // Historical additions through 1969.
  // Existing catalog entries skipped as duplicates:
  // dominican-republic-ley-organica-de-educacion-1951 and dominican-republic-ley-5778-1961
  {
    name: "Public Education Regulation (1866)", nameLocal: "Decreto de 31 de diciembre de 1866",
    instrument: {"type":"decree","reference":"Reglamento núm. 983 sobre educación pública, decreto del Consejo de Secretarios de Estado de 31 de diciembre de 1866"},
    yearStart: 1866, yearEnd: 1895, active: false,
    types: ["governance","access"], pops: ["all"],
    summary: "Organized public and private teaching under a national board of studies with provincial boards and local commissions, made public schooling free and provided for a professional institute and upper and primary schools.",
    yearUrl: "https://apps.uasd.edu.do/sites/default/files/el20universitario20_octubre_2016_-_aniversario_0.pdf",
    yearExpect: ["en 1866se establece en Santo Domingo el Instituto Profesional"],
    statusUrl: "https://do.municipiosaldia.com/opinion/item/10035-la-uasd-hacia-su-consolidacin-como-la-universidad-nacional",
    statusExpect: ["El 21 de junio de 1895 se aprobó la Ley General de Instrucción Pública, que creó en Santo Domingo el Seminario Conciliar y el Instituto Profesional","Instituto Profesional creado el 31 de diciembre de 1866"],
    urls: ["https://www.bibliotecadelcongreso.gob.do/leyes/1860-1866.pdf"],
    note: "Round 13 second read (flagged present-wrong, fixed): the instrument is Núm. 983, Reglamento sobre educación pública, dated 31 December 1866 (Colección de leyes 1860-1866, pp. 655 to 664, a scan read by OCR). It organized public and private teaching under a Junta Directiva de Estudios, provincial boards and local commissions, made public schooling free (art. 2) and provided for the Professional Institute, upper schools and primary schools (art. 21). nameLocal kept as the citation form because the scan has no text layer to check a new title against. The university’s official history dates the institute to 1866; the cited history of UASD gives the 31 December 1866 decree. Second read: the 1895 General Public Instruction Law re-created the Professional Institute by statute, so the 1866 decree stopped being its governing instrument then; the 1914 decree that converted the institute into the University of Santo Domingo came later. Dated to the 1895 approval because the promulgation date was not found.",
  },
  {
    name: "Organic and Regulatory Code of Common Education", nameLocal: "Código Orgánico y Reglamentario de Educación Común",
    instrument: {"type":"decree","reference":"Decreto de 23 de noviembre de 1914"},
    yearStart: 1914, yearEnd: 1918, active: false,
    types: ["governance","access"], pops: ["primary","secondary","tertiary"],
    summary: "Set a common framework for schooling, including compulsory primary education and the organization of university studies.",
    yearUrl: "https://do.municipiosaldia.com/opinion/item/10035-la-uasd-hacia-su-consolidacin-como-la-universidad-nacional",
    yearExpect: ["El 23 de noviembre de 1914","Código Orgánico y Reglamentario de Educación Común"],
    statusUrl: "https://www.bibliotecadelcongreso.gob.do/leyes/1922-1923.pdf",
    statusExpect: ["Educación Común fué derogado por la Orden Ejecutiva No. 145","5 de Abril de 1918"],
    note: "A 1923 executive resolution records that Executive Order 145 repealed the code in 1918. The National Archive’s biography of Ercilia Pepín dates the code to 1914; the official printed edition dates to 1915.",
  },
  {
    name: "Compulsory Instruction Law", nameLocal: "Ley de Instrucción Obligatoria",
    instrument: {"type":"law","reference":"Orden Ejecutiva núm. 114 de 29 de diciembre de 1917"},
    yearStart: 1917, yearEnd: 1951, active: false,
    types: ["access","governance"], pops: ["primary"],
    summary: "Required primary education and established enforcement rules for school attendance.",
    yearUrl: "https://bibliotecadelcongreso.gob.do/leyes/1951_Tomo1.pdf",
    yearExpect: ["derogada la Ley de Instrucció11 Obligato1ia","29 de Diciembre de 1917"],
    statusUrl: "https://bibliotecadelcongreso.gob.do/leyes/1951_Tomo1.pdf",
    statusExpect: ["derogada la Ley de Instrucció11 Obligato1ia","29 de Diciembre de 1917"],
    note: "Article 31 of the separate 1951 compulsory education law expressly repealed the 1917 instrument.",
  },
  {
    name: "Public Education Administration Law (Executive Order 145)", nameLocal: "Ley para la Dirección de la Enseñanza Pública",
    instrument: {"type":"decree","reference":"Orden Ejecutiva núm. 145 de 5 de abril de 1918"},
    yearStart: 1918, yearEnd: 1951, active: false,
    types: ["governance"], pops: ["all"],
    summary: "Established the National Education Council to set policies and regulations for public education.",
    yearUrl: "https://map.gob.do/COEDOM/Home/Details/23?Ruta=2",
    yearExpect: ["5 de abril de 1918","Orden Ejecutiva Núm. 145","se creó el Consejo Nacional de Educación"],
    statusUrl: "https://bibliotecadelcongreso.gob.do/leyes/1951_Tomo1.pdf",
    statusExpect: ["Enseñanza Pública y la Ley General de","del 5 de abril de 1918"],
    note: "Article 89 of Law 2909 expressly repealed the Public Education Administration Law, one of the statutes promulgated by Executive Order 145.",
  },
  {
    name: "Transfer of public instruction to the General Superintendency", nameLocal: "Ley núm. 89",
    instrument: {"type":"law","reference":"Ley núm. 89 de 21 de febrero de 1931"},
    yearStart: 1931, yearEnd: 1934, active: false,
    types: ["governance"], pops: ["all"],
    summary: "Transferred responsibility for public instruction and fine arts to the General Superintendency of Education.",
    yearUrl: "https://www.ministeriodeeducacion.gob.do/sobre-nosotros/historia",
    yearExpect: ["Ley No. 89 del 21 de febrero","1931","Superintendencia General de Enseñanza"],
    statusUrl: "https://www.ministeriodeeducacion.gob.do/sobre-nosotros/historia",
    statusExpect: ["El 30 de noviembre de 1934 con la Ley 786, fue creada la Secretaría de Estado de Educación y Bellas Artes"],
    note: "MINERD’s institutional history traces the transfer to the Superintendency and its replacement by the education secretariat in 1934.",
  },
  {
    name: "Creation of the Secretariat of State for Education and Fine Arts", nameLocal: "Ley núm. 786",
    instrument: {"type":"law","reference":"Ley núm. 786 de 30 de noviembre de 1934"},
    yearStart: 1934, yearEnd: 1951, active: false,
    types: ["governance"], pops: ["all"],
    summary: "Created the Secretariat of State for Education and Fine Arts as the government department responsible for education.",
    yearUrl: "https://www.ministeriodeeducacion.gob.do/sobre-nosotros/historia",
    yearExpect: ["El 30 de noviembre de 1934 con la Ley 786, fue creada la Secretaría de Estado de Educación y Bellas Artes"],
    statusUrl: "https://www.ministeriodeeducacion.gob.do/sobre-nosotros/historia",
    statusExpect: ["Desde el año 1951 hasta mediado del 1997, esta Secretaría, estuvo regida en su funcionamiento por la Ley Orgánica No. 29-09, de fecha 5 de junio de 1951"],
    note: "Recovered in the round 6 second read. MINERD’s institutional history dates Law 786 to 30 November 1934 and names the 1951 Organic Education Law 2909 as the law that governed the secretariat from 1951; article 89 of that law repeals contrary provisions. The secretariat itself continues as today’s Ministry of Education.",
  },
  {
    name: "Legal recognition of Universidad Católica Madre y Maestra", nameLocal: "Ley núm. 6150",
    instrument: {"type":"law","reference":"Ley núm. 6150 de 31 de diciembre de 1962"},
    yearStart: 1962, active: true,
    types: ["governance","higher-ed-access"], pops: ["tertiary"],
    summary: "Recognizes the legal personality of Universidad Católica Madre y Maestra and authorizes it to award degrees.",
    yearUrl: "https://pucmm.edu.do/somos/resena-historica/",
    yearExpect: ["1962","mediante la Ley 6150 reconoce personalidad jurídica a la Universidad"],
    statusUrl: "https://graduacion.pucmm.edu.do/wp-content/uploads/2025/06/programa-graduacion-112-CSTI.pdf",
    statusExpect: ["por Ley N.º 6150","la validez de los títulos que confiere"],
    note: "The university cites Law 6150 in its 2025 graduation program as the instrument conferring legal personality and academic degree powers.",
  },
  {
    name: "Private Higher Education Law", nameLocal: "Ley núm. 273",
    instrument: {"type":"law","reference":"Ley núm. 273 de 27 de junio de 1966, modificada por Ley núm. 236 de 1967"},
    yearStart: 1966, yearEnd: 2001, active: false,
    types: ["governance","higher-ed-access"], pops: ["tertiary"],
    summary: "Regulated private universities and other higher education institutions and established the equivalence of their degrees with public institutions’ degrees.",
    yearUrl: "https://unicda.edu.do/wp-content/uploads/2022/09/LEY_139-01-DE-EDUCACION-SUPERIOR.pdf",
    yearExpect: ["la 273, del 27 de junio del 1966","equivalencia de sus"],
    statusUrl: "https://biblioteca.isfodosu.edu.do/opac-tmpl/files/tc/17305-EvolucionyorientacionesdelalegislacionenlaeducacionsuperiorDominicana.pdf",
    statusExpect: ["Esta Leyfiíederogada por la N o . 139-01 de agosto del 2001"],
    note: "The Law 139-01 preamble identifies Law 273 and its 1967 amendment. The secretariat and IESALC legislative history documents their replacement by Law 139-01.",
  },

  { name: 'Organic Education Law (1951)', nameLocal: 'Ley Orgánica de Educación', instrument: { type: 'law', reference: 'Ley 2909, G.O. 7302 del 27/06/1951' }, yearStart: 1951, yearEnd: 1997, active: false, types: ['governance'], pops: ['all'], summary: 'Governed public and private education and made primary school compulsory for children ages 7 to 13 where official schools offered it, until the 1997 General Education Law replaced it.', yearUrl: L2909, yearExpect: ['LEY ORGANICA DE EDUCACION', 'G. O. No. 7302, del 27/6/1951', 'NUMERO: 2909'], statusUrl: BL_LEYES, statusExpect: ['Rigio la Vida Institucional del Sistema Educativo Dominicano hasta 1997'], note: 'The MINERD legal base lists it as the law that governed the education system until 1997.' },
  { name: 'Ten-Year Education Plan 1992-2002', nameLocal: 'Plan Decenal de Educación 1992-2002', instrument: { type: 'plan' }, yearStart: 1992, yearEnd: 2002, active: false, types: ['governance', 'teacher-reform', 'curriculum'], pops: ['primary', 'secondary', 'teachers'], summary: 'Set five goals for 1992 to 2002: better teacher conditions, curriculum reform, more efficient institutions, community participation in schools and 2 percent of GDP for education.', yearUrl: PDE0818, yearExpect: ['El Plan Decenal 1992-2002 coincide con una reforma tributaria'], statusUrl: HORIZONTE, statusExpect: ['Al Plan Decenal de Educacion 1992-2002, le siguieron el Plan Estrategico de Desarrollo de la Educacion Dominicana 2003-2012, el Plan Decenal de Educacion 2008-2018'], note: 'Fixed term 1992-2002; Horizonte 2034 says the 2003-2012 strategic plan followed it.' },
  { name: 'Strategic Plan for the Development of Dominican Education 2003-2012', nameLocal: 'Plan Estratégico de Desarrollo de la Educación Dominicana 2003-2012', instrument: { type: 'plan' }, yearStart: 2003, yearEnd: 2012, active: false, types: ['governance'], pops: ['primary', 'secondary'], summary: 'Set the 2003 to 2012 pre-university education strategy for equitable access, education quality, teacher development, decentralization and financing.', yearUrl: HORIZONTE, yearExpect: ['El Plan Estrategico de Desarrollo de la Educacion Dominicana 2003-2012 fue el segundo plan de largo plazo'], statusUrl: HORIZONTE, statusExpect: ['El Plan Estrategico de Desarrollo de la Educacion Dominicana 2003-2012 fue el segundo plan de largo plazo', 'Al Plan Decenal de Educacion 1992-2002, le siguieron el Plan Estrategico de Desarrollo de la Educacion Dominicana 2003-2012, el Plan Decenal de Educacion 2008-2018'], note: 'Horizonte 2034 (MINERD, February 2025) calls it the second long-term plan approved by the State; fixed term 2003-2012, followed by the 2008-2018 ten-year plan.' },
  { name: 'Law on Physical Education (INEFI)', nameLocal: 'Ley que crea el Instituto Nacional de Educación Física', acronym: 'INEFI', instrument: { type: 'law', reference: 'Ley 33-98, G.O. 9973' }, yearStart: 1998, active: true, types: ['governance', 'curriculum'], pops: ['primary', 'secondary'], summary: 'Creates INEFI to lead physical education from preschool through secondary school, with a mandate covering school sports, recreation and health under the 2007 reform.', urls: [M25], yearUrl: INEFI25, yearExpect: ['Ley No. 33-98, del 16 de enero de 1998'], statusUrl: INEFI25, statusExpect: ['fue creado despues de este largo proceso, mediante la Ley No. 33 -98 del 16 de enero'], note: 'INEFI 2025 report: Ley 33-98 of 16 January 1998. Ley 165-07 amended it (MINERD 2025 legal base).' },
  { name: 'Regulation of the National Institute for Teacher Training (INAFOCAM)', nameLocal: 'Ordenanza 6-2000 que establece el Reglamento del Instituto Nacional de Formación y Capacitación del Magisterio', acronym: 'INAFOCAM', instrument: { type: 'decree', reference: 'Ordenanza 6-2000, modificada por las Ordenanzas 5-2004 y 25-2017' }, yearStart: 2000, active: true, types: ['teacher-reform'], pops: ['teachers'], summary: 'Sets the rules of INAFOCAM, the institute that coordinates the initial and in-service training of public school teachers.', yearUrl: M25, yearExpect: ['Ordenanza num. 6-2000 que establece el Reglamento del Instituto Nacional de Formacion y Capacitacion del Magisterio'], statusUrl: "https://inafocam.gob.do/transparencia/storage/uploads/estructura-organica/01M0B6X4T0YR7EZGPQC734RR4P.pdf", statusExpect: ["Ordenanza núm. 25-2017 que establece el Reglamento del Inafocam", "Resolución núm. 004-2025"], note: "INAFOCAM’s current organization and functions manual identifies Ordenanza 25-2017 as the institute’s governing regulation. Ordenanza 5-2004 amended the original 2000 regulation." },
  { name: 'Regulation of parent associations (APMAE)', nameLocal: 'Ordenanza 9-2000 que establece el Reglamento de las Asociaciones de Padres, Madres, Tutores y Amigos de la Escuela', acronym: 'APMAE', instrument: { type: 'decree', reference: 'Ordenanza 9-2000, Consejo Nacional de Educación' }, yearStart: 2000, yearEnd: 2025, active: false, types: ['governance'], pops: ['primary', 'secondary'], summary: 'Required schools to form associations of parents, guardians and friends to support school management until Ordinance 03-2025 replaced the rules.', yearUrl: M25, yearExpect: ['Ordenanza num. 9-2000 que establece el Reglamento de las Asociaciones de Padres'], statusUrl: M25, statusExpect: ['socializar la normativa que deroga y sustituye la Ordenanza 09-2000 modificada'], note: 'MINERD 2025 report (p. 240): Ordenanza 03-2025 repeals and replaces the amended Ordenanza 09-2000.' },
  { name: 'Organic Statute of the Salomé Ureña Higher Institute for Teacher Training', nameLocal: 'Ordenanza 1-2002 que establece el Estatuto Orgánico del Instituto Superior de Formación Docente Salomé Ureña', acronym: 'ISFODOSU', instrument: { type: 'decree', reference: 'Ordenanza 1-2002, Consejo Nacional de Educación' }, yearStart: 2002, yearEnd: 2016, active: false, types: ['teacher-reform'], pops: ['teachers', 'tertiary'], summary: 'Set the organic statute of ISFODOSU, the public higher education institute that trains teachers, until Decree 272-16 replaced it with a new statute in 2016.', yearUrl: MOF_ISFODOSU, yearExpect: ['Ordenanza Num. 1-2002, del 13 de junio del 2002, que establece el Estatuto Organico del Instituto Superior de Formacion Docente'], statusUrl: MOF_ISFODOSU, statusExpect: ['Decreto Num. 272-16 del Poder Ejecutivo, del 3 de octubre del 2016, que establece el nuevo Estatuto Organico del ISFODOSU'], note: 'Dated 13 June 2002. ISFODOSU\'s 2019 organization manual (published by MAP) lists Decreto 272-16 of 3 October 2016 as the new organic statute; the MINERD 2025 legal base list still carries the 2002 ordinance.' },
  { name: 'Regulation of the National Institute for Student Welfare (INABIE)', nameLocal: 'Ordenanza 12-2003 que establece el Reglamento del Instituto Nacional de Bienestar Estudiantil', acronym: 'INABIE', instrument: { type: 'decree', reference: 'Ordenanza 12-2003, Consejo Nacional de Educación' }, yearStart: 2003, active: true, types: ['school-feeding', 'governance'], pops: ['primary', 'secondary'], summary: 'Sets the rules of INABIE, the student welfare institute that runs school meals, school health and other support services for public school students.', urls: [INABIE25], yearUrl: M25, yearExpect: ['Ordenanza num. 12-2003 que establece el Reglamento del Instituto Nacional de Bienestar Estudiantil'], note: "Round 9 found MINERD’s announcement that it installed the INABIE board in compliance with Articles 4 and 5 of Ordinance 04-2017. The older 12-2003 instrument’s surviving scope remains unclear, and the institute’s creation is covered by the General Education Law." },
  { name: 'Reforestation service requirement for secondary diplomas', nameLocal: 'Ley 179-03', instrument: { type: 'law', reference: 'Ley 179-03, G.O. 10241 del 26/11/2003' }, yearStart: 2003, active: true, types: ['curriculum'], pops: ['secondary'], summary: 'Requires 30 hours of reforestation work, at sites set by the environment ministry, to obtain a secondary school or teacher-training diploma.', yearUrl: L179, yearExpect: ['Ley No. 179-03 que establece un periodo de treinta (30) horas en actividades de reforestacion', '2003'], statusUrl: "https://ambiente.gob.do/educacion-ambiental/capacitaciones-y-labor-social/", statusExpect: ["30 horas de labor social ambiental contempladas en la Ley 179-03"], note: "The environment ministry’s current service page explains how it organizes and certifies the required 30 hours under Law 179-03." },
  { name: 'Amendment to the General Education Law on teacher pensions (2008)', nameLocal: 'Ley que introduce modificaciones a la Ley General de Educación 66-97 sobre pensiones y jubilaciones para maestros del sector oficial', instrument: { type: 'law', reference: 'Ley 451-08, G.O. 10490 del 23/10/2008' }, yearStart: 2008, active: true, types: ['teacher-reform'], pops: ['teachers'], summary: 'Amends the General Education Law to revise public teachers’ pensions and reorganize the institute that manages social security for public teachers and their families.', yearUrl: L451, yearExpect: ['Ley No. 451-08 que introduce modificaciones a la Ley General de Educacion', 'G.O. No. 10490 del 23 de octubre del 2008'], statusUrl: M25, statusExpect: ['Se crea bajo la Ley no. 451-08, de fecha 15 de octubre de 2008'] },
  { name: 'Dominican Institute for Evaluation and Research on Educational Quality (creation ordinance)', nameLocal: 'Ordenanza 03-2008 que crea el Instituto Dominicano de Evaluación e Investigación de la Calidad Educativa', acronym: 'IDEICE', instrument: { type: 'decree', reference: 'Ordenanza 03-2008, Consejo Nacional de Educación' }, yearStart: 2008, active: true, types: ['assessment'], pops: ['all'], summary: 'Creates IDEICE, the institute that evaluates the quality of pre-university education and carries out education research.', yearUrl: M25, yearExpect: ['Ordenanza num. 03-2008 que crea el Instituto Dominicano de Evaluacion e Investigacion de la Calidad Educativa'], statusUrl: "https://ideice.gob.do/descargas.php?descarga=Resoluci%C3%B3n+IDEICE+N%C3%BAm.+03-2026&nombre=MjAyNjA0MjkxMzEyMTUucGRm&return=20260429131215&ruta=cGRmL2xlZ2FsLw%3D%3D", statusExpect: ["en uso de las atribuciones que le confiere la Ordenanza No. 03-2008"], note: "In Resolución 03-2026, the executive director invokes the authority granted by the creation ordinance." },
  { name: 'Organic Regulation of the Ministry of Education (2012)', nameLocal: 'Reglamento Orgánico del Ministerio de Educación', instrument: { type: 'decree', reference: 'Decreto 645-12, partly repealed by Decreto 406-24' }, yearStart: 2012, active: true, types: ['governance'], pops: ['all'], summary: 'Sets duties for Education Ministry institutes, regional offices, districts and schools, with a 2024 repeal of internal structure, staffing and organization manual rules.', yearUrl: D645, yearExpect: ['645-12', '(12) dias del mes de noviembre del ano dos mil doce (2012)'], statusUrl: COEDOM, statusExpect: ['Decreto num. 406-24 que deroga el literal c) del articulo 3'], note: 'Decreto 406-24 (G.O. 11158, July 2024) repealed art. 3 lit. c, arts. 5 to 15, 27, 28, 31 and 32 (the internal structure); the rest stays in force (MAP organization registry).' },
  { name: 'Competitive selection of regional and district education directors', nameLocal: 'Ordenanza 24-2017 que reglamenta el Sistema Competitivo de Selección de Directores Regionales y Distritales', instrument: { type: 'decree', reference: 'Ordenanza 24-2017, Consejo Nacional de Educación' }, yearStart: 2017, active: true, types: ['governance'], pops: ['all'], summary: 'Sets a competitive selection system for appointing the directors of the Ministry of Education\'s regional and district offices.', urls: [O2417], yearUrl: BL_OTRAS, yearExpect: ['Ordenanza No. 24-2017 que reglamenta el Sistema Competitivo de seleccion de Directores Regionales y Distritales, de fecha 22 de noviembre de 2017'], note: "Round 9 reviewed TC/0017/26 and the administrative litigation over the transfer of sitting directors. These establish the 2020 reassignment and procedural dismissal of the constitutional challenge, but do not establish repeal or current application of the 2017 selection rules." },
  { name: 'Services for students with specific educational support needs (Ordinance 04-2018)', nameLocal: 'Ordenanza 04-2018 que norma los servicios y estrategias para los estudiantes con necesidades específicas de apoyo educativo', instrument: { type: 'decree', reference: 'Ordenanza 04-2018, Consejo Nacional de Educación' }, yearStart: 2018, active: true, types: ['inclusive-ed'], pops: ['primary', 'secondary'], summary: 'Regulates the services and support strategies for students with specific educational support needs, in line with the national curriculum.', yearUrl: O418, yearExpect: ['4-2018, QUE NORMA LOS SERVICIOS Y ESTRATEGIAS PARA LOS ESTUDIANTES CON NECESIDADES ESPECIFICAS DE APOYO EDUCATIVO'], statusUrl: "https://www.ministeriodeeducacion.gob.do/docs/direccion-de-educacion-especial/BPjy-manual-aeiepdf.pdf", statusExpect: ["en conformidad con la Ordenanza 04/2018"], note: "The ministry's specialized educational support manual applies Article 9 of Ordinance 04-2018 alongside the 2024 inclusive education ordinance." },
  { name: 'National School Mobility System', nameLocal: 'Decreto 616-22', instrument: { type: 'decree', reference: 'Decreto 616-22' }, yearStart: 2022, active: true, types: ['access'], pops: ['primary', 'secondary'], summary: 'Declares a national system for transport to and from school a high national interest and puts the Ministry of Education in charge of implementation.', yearUrl: `${PRES}decretos/616-22`, yearExpect: ['616-22', '24 de Octubre 2022'], statusUrl: M25, statusExpect: ['Mediante Decreto 616-22, que declara de alto interes nacional la implementacion del Sistema Nacional de Movilidad Escolar'], note: 'nameLocal is the citation form: the decree title is a long epigraph. The MINERD 2025 report records TRAE results under this decree in 2025.' },
  { name: 'School supplies bonus (Bono a Mil)', nameLocal: 'Bono Escolar Bono a Mil', instrument: { type: 'program' }, yearStart: 2023, active: true, types: ['access'], pops: ['primary', 'secondary', 'low-income'], summary: 'Pays families a grant of 1,000 pesos per public school student to help with school costs at the start of the school year.', yearUrl: `${PRES}noticias/presidente-abinader-anuncia-bono-mil-que-beneficiara-mas-de-un-millon-de-hogares`, yearExpect: ['Bono a Mil', '26 de Julio 2023'], statusUrl: M25, statusExpect: ['validados para la entrega del Bono Escolar (Bono a Mil)'], note: 'Announced by the President on 26 July 2023; the MINERD 2025 report validates students for the 2024-2025 payment.' },
  { name: 'Permanent Literacy Service (SEPA)', nameLocal: 'Servicio Permanente de Alfabetización', acronym: 'SEPA', instrument: { type: 'program', reference: 'Orden Departamental 01/2024, MINERD' }, yearStart: 2024, active: true, types: ['adult-ed'], pops: ['all'], summary: 'Offers permanent non-formal literacy classes through the Ministry of Education for people age 15 or older who cannot read or write.', yearUrl: M25, yearExpect: ['Orden Departamental 01/2024 que establece el Servicio Permanente de Alfabetizacion'], statusUrl: M25, statusExpect: ['Orden Departamental 01/2024 que establece el Servicio Permanente de Alfabetizacion'], note: 'MINERD 2025 report: non-formal literacy relaunched by Decreto 341-23 and Orden Departamental 01/2024, which set up this service.' },
  { name: 'Transfer of the Integral Disability Care Centers (CAID) to the Ministry of Education', nameLocal: 'Decreto que transfiere el Centro de Atención Integral para la Discapacidad (CAID) al Ministerio de Educación', acronym: 'CAID', instrument: { type: 'decree', reference: 'Decreto 456-23' }, yearStart: 2023, active: true, types: ['inclusive-ed'], pops: ['early-childhood', 'primary'], summary: 'Moves the CAID disability care centers for children under the Ministry of Education.', yearUrl: "https://map.gob.do/COEDOM/Home/Details/25143?Ruta=1", yearExpect: ["456-23", "28 de septiembre del 2023"], statusUrl: "https://map.gob.do/COEDOM/Home/Details/25143?Ruta=1", statusExpect: ["el CAID es transferido al Ministerio de Educación"], note: "The current official classifier of state bodies dates Decreto 456-23 to September 2023 and identifies the education ministry as the CAID’s parent agency." },
  { name: 'English Immersion Program for Competitiveness', nameLocal: 'Programa de Inglés por Inmersión para la Competitividad', instrument: { type: 'program' }, yearStart: 2005, active: true, types: ['tvet'], pops: ['tertiary'], summary: 'Offers young people a free intensive English course, run by the higher education ministry, to improve their job prospects.', statusUrl: MESCYT25, statusExpect: ['Programa de Ingles de Inmersion'], yearUrl: "https://vicepresidencia.gob.do/raquel-pena-inaugura-centro-que-impartira-ingles-por-inmersion-en-santiago-continuando-con-la-meta-de-fortalecer-el-bilinguismo/", yearExpect: ["desde su etapa piloto", "en el año 2005", "Inglés de Inmersión"], note: "The vice presidency dates the pilot to 2005. MESCyT’s 2025 annual report documents current delivery." },
  { name: 'Youth and Employment Program', nameLocal: 'Programa Juventud y Empleo', instrument: { type: 'program' }, yearStart: 2002, yearEnd: 2014, active: false, types: ['tvet'], pops: ['low-income'], summary: 'Offered poor out-of-school youth short vocational training courses followed by internships in private firms.', yearUrl: "https://www.oecd.org/content/dam/oecd/es/publications/reports/2022/12/multi-dimensional-review-of-the-dominican-republic_eef3788b/8044a9c9-es.pdf", yearExpect: ["El programa Juventud y Empleo, ahora interrumpido", "La primera fase se implementó entre 2002 y 2006"], statusUrl: "https://www.oecd.org/content/dam/oecd/es/publications/reports/2022/12/multi-dimensional-review-of-the-dominican-republic_eef3788b/8044a9c9-es.pdf", statusExpect: ["El programa Juventud y Empleo, ahora interrumpido", "entre 2012 y 2014"], note: "The OECD’s operational review dates the first phase to 2002 and describes the program as discontinued after its three phases through 2014." },
  { name: 'National Qualifications Framework Commission', nameLocal: 'Comisión Nacional para la Elaboración e Implementación del Marco Nacional de Cualificaciones', instrument: { type: 'decree', reference: 'Decreto 173-16' }, yearStart: 2016, active: true, types: ['tvet'], pops: ['all'], summary: 'Creates an interministerial commission to design and put in place a national qualifications framework linking education, training and work.', yearUrl: "https://www.presidencia.gob.do/noticias/presidente-abinader-emite-el-decreto-309-26-que-crea-comision-ejecutiva-para-la", yearExpect: ["Decreto 173-16", "24 de junio de 2016"], statusUrl: "https://www.presidencia.gob.do/noticias/presidente-abinader-emite-el-decreto-309-26-que-crea-comision-ejecutiva-para-la", statusExpect: ["la Comisión Ejecutiva coordinará sus trabajos con la Comisión Nacional", "Decreto 173-16"], note: "The presidency dates Decreto 173-16 and reports that Decreto 309-26 directs the new education transformation commission to coordinate with the existing qualifications commission." },
  { name: 'University Autonomy Law (UASD)', nameLocal: 'Ley 5778', instrument: { type: 'law', reference: 'Ley 5778' }, yearStart: 1961, active: true, types: ['governance', 'financing'], pops: ['tertiary'], summary: 'Makes the Universidad Autónoma de Santo Domingo an autonomous body with its own legal personality and sets a state subsidy for it.', yearUrl: "https://transparencia.uasd.edu.do/wp-content/uploads/2025/02/06_ley_no._5778-61_ley_de_autonomia_de_la_uasd.pdf", yearExpect: ["LEY 5778 DE AUTONOMÍA DE LA UASD", "1961"], statusUrl: "https://www.presidencia.gob.do/noticias/mescyt-fortalece-dialogo-con-sectores-universitarios-para-impulsar-transformacion", statusExpect: ["vigencia de la Ley 5778"], note: "UASD publishes the 1961 law. The minister explicitly affirmed that Law 5778 remained in force in May 2026." },

  // Historical and national policy additions from the all-period review.
  {
    name: "First Education Project",
    nameLocal: "Primer Proyecto de Educación",
    instrument: {"type": "program", "reference": "IDA Credit 235-DO"},
    yearStart: 1970,
    yearEnd: 1977,
    active: false,
    types: ["infrastructure", "teacher-reform"], pops: ["secondary", "teachers"],
    summary: "Financed construction and equipment for secondary schools and primary teacher training colleges.",
    yearUrl: "https://search.worldbank.org/api/v2/projects?format=json&fl=id,project_name,boardapprovaldate,closingdate,status,project_abstract&id=P006979",
    yearExpect: ["Education Project", "P006979", "1970-11-24"],
    statusUrl: "https://search.worldbank.org/api/v2/projects?format=json&fl=id,project_name,boardapprovaldate,closingdate,status,project_abstract&id=P006979",
    statusExpect: ["P006979", "12/31/1977", "Closed"],
    note: "The World Bank project record dates Board approval to 1970-11-24 and reports the operation closed. The end year follows its recorded closing date. The local title translates the lender’s operation name.",
  },
  {
    name: "Second Education Project",
    nameLocal: "Segundo Proyecto de Educación",
    instrument: {"type": "program", "reference": "IBRD Loan 1142-DO"},
    yearStart: 1975,
    yearEnd: 1983,
    active: false,
    types: ["access", "tvet", "infrastructure"], pops: ["primary", "rural"],
    summary: "Financed rural community learning centers, agricultural and vocational training facilities, and education for rural children and adults.",
    yearUrl: "https://search.worldbank.org/api/v2/projects?format=json&fl=id,project_name,boardapprovaldate,closingdate,status,project_abstract&id=P006981",
    yearExpect: ["Education Project (02)", "P006981", "1975-04-29"],
    statusUrl: "https://search.worldbank.org/api/v2/projects?format=json&fl=id,project_name,boardapprovaldate,closingdate,status,project_abstract&id=P006981",
    statusExpect: ["P006981", "6/30/1983", "Closed"],
    note: "The World Bank project record dates Board approval to 1975-04-29 and reports the operation closed. The end year follows its recorded closing date. The local title translates the lender’s operation name.",
  },
  {
    name: "Special Citizenship Education Program",
    nameLocal: "Programa Especial de Educación Ciudadana",
    instrument: {"type": "program", "reference": "Decreto del Poder Ejecutivo de 1982"},
    yearStart: 1982,
    yearEnd: 1986,
    active: false,
    types: ["adult-ed", "access"], pops: ["low-income"],
    summary: "Provided non-formal literacy instruction through a government campaign for adults.",
    yearUrl: "https://oei.int/wp-content/uploads/2009/01/estado-situacional-de-la-educacion-de-jovenes-y-adultos-en-la-republica-dominicana.pdf",
    yearExpect: ["El Programa Especial de Educación Ciudadana", "creado mediante decreto en el año 1982"],
    statusUrl: "https://oei.int/wp-content/uploads/2009/01/estado-situacional-de-la-educacion-de-jovenes-y-adultos-en-la-republica-dominicana.pdf",
    statusExpect: ["al término del cual, en 1986", "desapareció el interés gubernamental por la continuación del Programa."],
    note: "The OEI history dates the government decree and documents the campaign’s discontinuation after the 1986 change of administration.",
  },
  {
    name: "Private higher education regulation (Decree 1255 of 1983)",
    nameLocal: "Decreto núm. 1255 de 1983",
    instrument: {"type": "decree", "reference": "Decreto 1255, 25 de julio de 1983"},
    yearStart: 1983,
    yearEnd: 1996,
    active: false,
    types: ["governance"], pops: ["tertiary"],
    summary: "Set rules for opening and running private higher education institutions and created the National Higher Education Council to regulate and supervise higher education.",
    yearUrl: "https://map.gob.do/transparencia/download/82/instructivos-procedimentales/562/manual-de-organizacion-y-funciones-del-estado.pdf",
    yearExpect: ["Decreto Núm. 1255", "25 de julio del 1983"],
    statusUrl: "https://do.vlex.com/vid/decreto-n-259-96-1112588664",
    statusExpect: ["259-96", "1255", "instrumento legal regule"],
    note: "The government organization manual dates Decree 1255 to July 1983. The broader Decree 259-96 cites it and sets a new regulatory framework for higher education.",
  },
  {
    name: "Vocational Training Project",
    nameLocal: "Proyecto de Formación Profesional",
    instrument: {"type": "program", "reference": "IBRD Loan 2558-DO (P006995)"},
    yearStart: 1985,
    yearEnd: 1986,
    active: false,
    types: ["tvet", "governance"], pops: ["all"],
    summary: "Proposed to strengthen INFOTEP and expand vocational training, but the World Bank loan was canceled before the project took effect.",
    yearUrl: "https://search.worldbank.org/api/v2/projects?format=json&fl=id,project_name,boardapprovaldate,closingdate,status,project_abstract&id=P006995",
    yearExpect: ["Vocational Training - Education Project (04)", "P006995", "1985-05-28"],
    statusUrl: "https://documents1.worldbank.org/curated/en/364291568980303552/pdf/Dominican-Republic-Vocational-Training-Project.pdf",
    statusExpect: ["P006995", "November 1986", "project never became effective"],
    note: "The World Bank records Board approval in May 1985. Its independent evaluation states that the project never took effect and the loan was canceled in November 1986.",
  },
  {
    name: "Primary Education Development Project",
    nameLocal: "Programa de Desarrollo de la Educación Básica",
    instrument: {"type": "program", "reference": "IBRD Loan 3351-DO (PRODEP)"},
    yearStart: 1991,
    yearEnd: 1997,
    active: false,
    types: ["access", "teacher-reform", "governance"], pops: ["primary", "teachers"],
    summary: "Financed primary teacher and supervisor training, community-based school maintenance, school nutrition, a student assessment system and ministry planning in the first phase of the Ten-Year Plan.",
    yearUrl: "https://documents1.worldbank.org/curated/en/909211468746819710/pdf/multi-page.pdf",
    yearExpect: ["3351-DO", "1991", "Primary Education Development Project"],
    statusUrl: "https://documents.worldbank.org/curated/en/326781506445736108/pdf/multi-page.pdf",
    statusExpect: ["3351-DO", "February 7, 1997"],
    note: "The World Bank completion report records the 1991 approval. The independent audit records the final disbursement in February 1997, after the early closing.",
  },
  {
    name: "Literacy and Basic Education Program for Adults",
    nameLocal: "Programa de Alfabetización y Educación Básica de Adultos",
    instrument: {"type": "program", "reference": "PRALEB, cooperation between the Dominican Republic, Spain and OEI"},
    yearStart: 1993,
    yearEnd: 2001,
    active: false,
    types: ["adult-ed", "access"], pops: ["all"],
    summary: "Provided literacy and basic education for adults in two phases, the second of which extended the program across the country from late 1998.",
    urls: ["https://oei.int/wp-content/uploads/2009/01/estado-situacional-de-la-educacion-de-jovenes-y-adultos-en-la-republica-dominicana.pdf"],
    yearUrl: "https://siteal.iiep.unesco.org/sites/default/files/sit_accion_files/2013_rpb_prodepa_evaluacion_final_15_de_marzo_2013conanexo.pdf",
    yearExpect: ["primeros PAEBA se aprobaron en 1993", "República Dominicana"],
    statusUrl: "https://oei.int/wp-content/uploads/2015/05/plan-nacional-de-alfabetizacion.pdf",
    statusExpect: ["Programa de Alfabetización y Educación Básica de Adultos (PRALEB) (1993-2001)"],
    note: "The cooperation evaluation dates country approval to 1993. The OEI history dates instruction to 1994 and the education council’s domestic formalization to 1996. The post-program OEI account gives 2001 as the endpoint.",
  },
  {
    name: "Second Basic Education Development Project",
    nameLocal: "Segundo Proyecto de Desarrollo de la Educación Básica",
    instrument: {"type": "program", "reference": "World Bank project P035494"},
    yearStart: 1995,
    yearEnd: 2003,
    active: false,
    types: ["access", "teacher-reform", "curriculum"], pops: ["primary", "teachers", "low-income"],
    summary: "Financed textbooks, teacher training, national assessments, school nutrition and improved school facilities in basic education.",
    yearUrl: "https://search.worldbank.org/api/v2/projects?format=json&fl=id,project_name,boardapprovaldate,closingdate,status,project_abstract&id=P035494",
    yearExpect: ["Basic Education Development (02) Project", "P035494", "1995-11-09"],
    statusUrl: "https://search.worldbank.org/api/v2/projects?format=json&fl=id,project_name,boardapprovaldate,closingdate,status,project_abstract&id=P035494",
    statusExpect: ["P035494", "6/30/2003", "Closed"],
    note: "The World Bank project record dates Board approval to 1995-11-09 and reports the operation closed. The end year follows its recorded closing date. The local title translates the lender’s operation name.",
  },
  {
    name: "Higher education regulation (Decree 259-96)",
    nameLocal: "Decreto núm. 259-96",
    instrument: {"type": "decree", "reference": "Decreto 259-96, G.O. 9927"},
    yearStart: 1996,
    yearEnd: 1996,
    active: false,
    types: ["governance"], pops: ["tertiary"],
    summary: "Regulated public and private higher education and gave the National Higher Education Council oversight of the higher education system.",
    yearUrl: "https://biblioteca.isfodosu.edu.do/opac-tmpl/files/tc/17305-EvolucionyorientacionesdelalegislacionenlaeducacionsuperiorDominicana.pdf",
    yearExpect: ["Decreto 259-96", "15 de julio del 1996"],
    statusUrl: "https://biblioteca.isfodosu.edu.do/opac-tmpl/files/tc/17305-EvolucionyorientacionesdelalegislacionenlaeducacionsuperiorDominicana.pdf",
    statusExpect: ["el 14 de octubre de 1996 se promulga el Decreto 517-96", "Decreto 259-96, del 15 de julio del 1996"],
    note: "The higher education secretariat’s legislative history dates successor Decree 517-96 to 14 October 1996. The ten-year higher education plan confirms that the later decree replaced this one, but has a typo in the successor’s number.",
  },
  {
    name: "Higher education regulation (Decree 517-96)",
    nameLocal: "Decreto núm. 517-96",
    instrument: {"type": "decree", "reference": "Decreto 517-96, 14 de octubre de 1996"},
    yearStart: 1996,
    yearEnd: 2001,
    active: false,
    types: ["governance", "assessment"], pops: ["tertiary"],
    summary: "Regulated the operation of higher education institutions under the National Higher Education Council until the 2001 higher education law replaced the framework.",
    yearUrl: "https://biblioteca.isfodosu.edu.do/opac-tmpl/files/tc/17305-EvolucionyorientacionesdelalegislacionenlaeducacionsuperiorDominicana.pdf",
    yearExpect: ["el 14 de octubre de 1996 se promulga el Decreto 517-96"],
    statusUrl: "https://siteal.iiep.unesco.org/sites/default/files/sit_accion_files/plan_decenal_de_educacion_superior_2008-2018_0.pdf",
    statusExpect: ["Este organismo quedó sustituido", "Ley 139-01"],
    note: "The higher education secretariat’s legislative history gives 14 October 1996. Its ten-year plan notes that Law 139-01 replaced the council and moved its responsibilities to a new secretariat.",
  },
  {
    name: "Border Zone and Samaná Literacy Program",
    nameLocal: "Programa de Alfabetización de la Zona Fronteriza y Samaná",
    instrument: {"type": "program", "reference": "PROALFSA, Secretaría de Estado de Educación"},
    yearStart: 2000,
    yearEnd: 2004,
    active: false,
    types: ["adult-ed", "tvet"], pops: ["rural", "low-income"],
    summary: "Provided literacy instruction and preparation for work in border provinces and Samaná through the education ministry and its partners.",
    yearUrl: "https://oei.int/wp-content/uploads/2009/01/estado-situacional-de-la-educacion-de-jovenes-y-adultos-en-la-republica-dominicana.pdf",
    yearExpect: ["Programa de Alfabetización de la Zona Fronteriza y Samaná", "PROALFSA se implementó en el período 2000"],
    statusUrl: "https://oei.int/wp-content/uploads/2015/05/plan-nacional-de-alfabetizacion.pdf",
    statusExpect: ["Programa de Alfabetización en Zonas Fronterizas y Samaná (2000-2004)"],
    note: "The OEI histories describe implementation from 2000 through 2004 and identify the target areas and training component.",
  },
  {
    name: "Early Childhood Education Project",
    nameLocal: "Proyecto de Educación Inicial",
    instrument: {"type": "program", "reference": "World Bank project P054937"},
    yearStart: 2002,
    yearEnd: 2011,
    active: false,
    types: ["early-childhood", "access"], pops: ["early-childhood", "low-income"],
    summary: "Financed preprimary classrooms, teacher training and community-based early childhood services for young children, with priority for poor families.",
    yearUrl: "https://search.worldbank.org/api/v2/projects?format=json&fl=id,project_name,boardapprovaldate,closingdate,status,project_abstract&id=P054937",
    yearExpect: ["Early Childhood Education Project", "P054937", "2002-09-05"],
    statusUrl: "https://search.worldbank.org/api/v2/projects?format=json&fl=id,project_name,boardapprovaldate,closingdate,status,project_abstract&id=P054937",
    statusExpect: ["P054937", "8/30/2011", "Closed"],
    note: "The World Bank project record dates Board approval to 2002-09-05 and reports the operation closed. The end year follows its recorded closing date. The local title translates the lender’s operation name.",
  },
  {
    name: "National Literacy Program Patria Letrada",
    nameLocal: "Programa Nacional de Alfabetización Patria Letrada",
    instrument: {"type": "program", "reference": "Ministerio de Educación, Patria Letrada"},
    yearStart: 2008,
    yearEnd: 2011,
    active: false,
    types: ["adult-ed", "access"], pops: ["all"],
    summary: "Provided government literacy instruction for young people and adults.",
    yearUrl: "https://oei.int/wp-content/uploads/2015/05/plan-nacional-de-alfabetizacion.pdf",
    yearExpect: ["Programa Nacional de Alfabetización: Patria Letrada", "(2008-2011)"],
    statusUrl: "https://oei.int/wp-content/uploads/2015/05/plan-nacional-de-alfabetizacion.pdf",
    statusExpect: ["Programa Nacional de Alfabetización: Patria Letrada", "(2008-2011)"],
    note: "The OEI retrospective lists the predecessor literacy program’s operating years before the launch of Quisqueya Aprende Contigo.",
  },

  // Round 8 landmark audit.
  {
    name: "Public Instruction Law (1846)",
    nameLocal: "Ley núm. 76",
    instrument: { "type":"law", "reference":"Ley núm. 76 sobre la instrucción pública, 15 de mayo de 1846" },
    yearStart: 1846,
    yearEnd: 1847,
    active: false,
    types: ["governance", "access"],
    pops: ["primary", "teachers"],
    summary: "Created a General Council of Public Instruction to direct and inspect schools and appoint teachers, and provided for national primary schools and upper schools for youths.",
    yearUrl: "https://www.bibliotecadelcongreso.gob.do/leyes/1844-1847.pdf",
    yearExpect: ["Núm . 76. - LEY sobre la instruccion pública", "la ley sobre la instruccion pública de 15 de Mayo de 1846"],
    statusUrl: "https://www.bibliotecadelcongreso.gob.do/leyes/1844-1847.pdf",
    statusExpect: ["el decreto que abroga la ley de instruccion pública de 15 de Mayo de 1846", "veinte y seis dias del mes de Junio de 1847"],
    note: "The national legislative collection gives 15 May as the promulgation date and records the repeal in Decree No. 109 of 26 June 1847.",
  },
  {
    name: "Normal Schools Law",
    nameLocal: "Ley núm. 1776",
    instrument: { "type":"law", "reference":"Ley núm. 1776 para el establecimiento de Escuelas Normales, 26 de mayo de 1879" },
    yearStart: 1879,
    yearEnd: 1895,
    active: false,
    types: ["governance", "teacher-reform"],
    pops: ["teachers"],
    summary: "Established normal schools to train teachers for the Dominican public education system.",
    yearUrl: "https://www.bibliotecadelcongreso.gob.do/leyes/1876-1880.pdf",
    yearExpect: ["1776. - LEY para el establecimiento de escuelas normales", "26 dias del mes de Mayo de 1879"],
    statusUrl: "https://www.bibliotecadelcongreso.gob.do/leyes/1893-1895.pdf",
    statusExpect: ["refundición del plan de las Escuelas Normales en el de los Colegios de enseñanza superior", "La presente ley deroga todas las disposiciones de fecha anterior sobre instrucción pública"],
    note: "Rodríguez Demorizi identifies promulgation in 1879 and the abrogation under the 1895 General Public Instruction Law. The first normal school opened in 1880.",
  },
  {
    name: "University Organization Law",
    nameLocal: "Ley núm. 1398 sobre Organización Universitaria",
    instrument: { "type":"law", "reference":"Ley núm. 1398 de 1937" },
    yearStart: 1937,
    yearEnd: 1959,
    active: false,
    types: ["governance"],
    pops: ["tertiary"],
    summary: "Organized the University of Santo Domingo into faculties and schools.",
    yearUrl: "https://www.bibliotecadelcongreso.gob.do/leyes/1959_Tomo1.pdf",
    yearExpect: ["Universitaria N° 1398; de fech a 21 de octubre de 1937"],
    statusUrl: "https://www.bibliotecadelcongreso.gob.do/leyes/1959_Tomo1.pdf",
    statusExpect: ["Art. 109.-La prcs·entc ley deroga fa de Organización Universitaria N° 1398"],
    note: "Article 109 of Law 5130 expressly repeals Law 1398 and its amendments. It identifies Law 1398 by number and an October 1937 date.",
  },
  {
    name: "Expansion of the National Tests to secondary education",
    nameLocal: "Ordenanza 2-93",
    instrument: { "type":"decree", "reference":"Ordenanza 2-93 del Consejo Nacional de Educación; modificada e integrada en la Ordenanza 7-2004" },
    yearStart: 1993,
    yearEnd: 2004,
    active: false,
    types: ["assessment"],
    pops: ["secondary"],
    summary: "Introduced national school-leaving tests across all secondary education tracks.",
    yearUrl: "https://www.ministeriodeeducacion.gob.do/docs/direccion-de-evaluacion-de-la-calidad/Tw3M-marco-de-referencia-pruebas-nacionales-de-2do-ciclo-de-secundariapdf.pdf",
    yearExpect: ["Ordenanza 2´93", "año escolar 1993-1994"],
    statusUrl: "https://www.ministeriodeeducacion.gob.do/docs/direccion-de-evaluacion-de-la-calidad/Tw3M-marco-de-referencia-pruebas-nacionales-de-2do-ciclo-de-secundariapdf.pdf",
    statusExpect: ["7´2004 que modifica e integra las Ordenanzas 3´92 y 2´93"],
    note: "MINERD dates the implementation of the secondary requirements to the 1993-1994 school year and identifies the 2004 consolidated ordinance.",
  },
  {
    name: "Basic Education Equity Program, phase I",
    nameLocal: "Programa Multifase para la Equidad de la Educación Básica, fase I",
    instrument: { "type":"program", "reference":"IDB operation DR0125 (1429/OC-DR)" },
    yearStart: 2002,
    yearEnd: 2011,
    active: false,
    types: ["access", "infrastructure"],
    pops: ["primary", "teachers"],
    summary: "Financed rural multigrade schooling, learning support in poor urban schools, an education management information system and a competitive fund for innovations in basic education.",
    yearUrl: "https://idbdocs.iadb.org/wsdocs/getdocument.aspx?docnum=38382238",
    yearExpect: ["DR0125", "6-de noviembre de 2002"],
    statusUrl: "https://idbdocs.iadb.org/wsdocs/getdocument.aspx?docnum=38382238",
    statusExpect: ["Fecha actual desembolso final: 30 de junio de 2011"],
    note: "The IDB completion report classifies the operation as basic education. The end year is for the financing operation.",
  },
  {
    name: "Strategic Plan for Education Management 2008-2012",
    nameLocal: "Plan Estratégico de la Gestión Educativa 2008-2012",
    instrument: { "type":"plan", "reference":"Secretaría de Estado de Educación, first edition, 2009" },
    yearStart: 2009,
    yearEnd: 2012,
    active: false,
    types: ["governance", "access", "teacher-reform"],
    pops: ["all"],
    summary: "Set education management priorities and targets for teaching time, teacher development and school effectiveness.",
    yearUrl: "https://s3.us-east-2.amazonaws.com/cdn.miraquetemiro.org/PlanEstrategicoEducacion-DR_709ecbfecaa48b6d44749a9f991cacfa.pdf",
    yearExpect: ["Plan Estratégico de la Gestión Educativa 2008-2012", "1ª Edición 2009"],
    statusUrl: "https://s3.us-east-2.amazonaws.com/cdn.miraquetemiro.org/PlanEstrategicoEducacion-DR_709ecbfecaa48b6d44749a9f991cacfa.pdf",
    statusExpect: ["Plan Estratégico de la Gestión Educativa 2008-2012"],
    note: "The published plan’s first edition and public presentation are dated 2009. Its title defines the term through 2012.",
  },
  {
    name: "Support for the Ten-Year Education Plan, first loan",
    nameLocal: "Programa de Apoyo al Plan Decenal de Educación",
    instrument: { "type":"program", "reference":"IDB operation DR-L1032 (2293/OC-DR)" },
    yearStart: 2010,
    yearEnd: 2013,
    active: false,
    types: ["access", "infrastructure"],
    pops: ["primary", "secondary", "teachers"],
    summary: "Funded school infrastructure and instructional support for more time in class and better learning in basic and secondary education.",
    yearUrl: "https://idbdocs.iadb.org/wsdocs/getdocument.aspx?docnum=38942463",
    yearExpect: ["DR-L1032", "Fecha aprobación Directorio: 03 febrero 2010"],
    statusUrl: "https://idbdocs.iadb.org/wsdocs/getdocument.aspx?docnum=38942463",
    statusExpect: ["Fecha actual desembolso final: 20 diciembre 2013"],
    note: "The IDB completion report classifies the operation as basic and secondary education.",
  },
  {
    name: "Support for the Ten-Year Education Plan, second loan",
    nameLocal: "Segundo Préstamo Individual para el Apoyo al Plan Decenal de Educación",
    instrument: { "type":"program", "reference":"IDB operation DR-L1056 (2844/OC-DR)" },
    yearStart: 2012,
    yearEnd: 2017,
    active: false,
    types: ["infrastructure", "teacher-reform"],
    pops: ["primary", "secondary", "teachers"],
    summary: "Funded school buildings and instructional support to extend classroom time and improve literacy and mathematics in early primary grades.",
    yearUrl: "https://idbdocs.iadb.org/wsdocs/getdocument.aspx?docnum=EZSHARE-1771763165-27",
    yearExpect: ["DR-L1056", "FECHA DE APROBACIÓN DIRECTORIO: 11/15/2012"],
    statusUrl: "https://idbdocs.iadb.org/wsdocs/getdocument.aspx?docnum=EZSHARE-1771763165-27",
    statusExpect: ["FECHA ACTUAL DE DESEMBOLSO FINAL: 31 DE JULIO DE 2017"],
    note: "The IDB completion report classifies the operation as primary education.",
  },
  {
    name: "Support to the National Education Pact Project",
    nameLocal: "Proyecto de Apoyo al Pacto Nacional para la Reforma Educativa",
    instrument: { "type":"program", "reference":"World Bank project P146831 (IBRD-85400)" },
    yearStart: 2015,
    yearEnd: 2023,
    active: false,
    types: ["governance", "assessment", "teacher-reform"],
    pops: ["early-childhood", "primary", "secondary", "teachers"],
    summary: "Financed teacher recruitment and training reforms, school assessment, decentralization and quality standards for early childhood services.",
    yearUrl: "https://documents1.worldbank.org/curated/en/099010224202513157/pdf/BOSIB17a4e946c0ee1a5081cf6c4addc9cc.pdf",
    yearExpect: ["Support to the National Education Pact Project", "September 30, 2015"],
    statusUrl: "https://documents1.worldbank.org/curated/en/099010224202513157/pdf/BOSIB17a4e946c0ee1a5081cf6c4addc9cc.pdf",
    statusExpect: ["Actual Closing", "30-Jun-2023"],
    note: "The World Bank sector breakdown assigns the entire loan to education. The loan financed selected reforms under the 2014 national pact.",
  },
  {
    name: "Public Instruction Law (1845)",
    nameLocal: "Ley núm. 33",
    instrument: { type: "law", reference: "Ley núm. 33 sobre la instrucción pública, 13 de mayo de 1845" },
    yearStart: 1845, yearEnd: 1852, active: false,
    types: ["governance", "access"], pops: ["primary"],
    summary: "Required a primary school in every commune, run by the municipal council under provincial oversight, with the state supplying premises and teachers hired by competitive examination.",
    yearUrl: "https://www.bibliotecadelcongreso.gob.do/leyes/1844-1847.pdf",
    yearExpect: ["33. - LEY sobre la instruccion pública", "pública de 13 de Mayo de 1845"],
    statusUrl: "https://biblioteca.isfodosu.edu.do/opac-tmpl/files/tc/23697MejoraCalidadInfraestructuraEscolar.pdf",
    statusExpect: ["El 13 de mayo del 1845 fue promulgada la primera Ley", "Para el año 1852 se derogó la vieja ley y se promulgó una nueva"],
    urls: ["https://www.bibliotecadelcongreso.gob.do/leyes/1848-1854.pdf"],
    note: "Parts of the law survived the 1846 reform and Decree 109 restored it in 1847. The ISFODOSU history names the 1852 replacement, and the congressional collection identifies it as Decree 271 of 6 May 1852.",
  },
  {
    name: "General Public Instruction Law (1895)",
    nameLocal: "Ley General de Instrucción Pública",
    instrument: { type: "law", reference: "Ley núm. 3548, 25 de junio de 1895" },
    yearStart: 1895, yearEnd: 1899, active: false,
    types: ["governance", "financing"], pops: ["all"],
    summary: "Established the Board of Studies, set uniform teaching methods for public schools, and guaranteed free instruction in public establishments.",
    yearUrl: "https://www.bibliotecadelcongreso.gob.do/leyes/1893-1895.pdf",
    yearExpect: ["3548. - LEY General de Instruccion Pública", "25 dias del mes de Junio de 1895"],
    statusUrl: "https://catalogo.academiadominicanahistoria.org.do/opac-tmpl/files/ppcodice/Clio-1955-023-102-015-029.pdf#page=8",
    statusExpect: ["el 26 de junio de 1899. Derogo la llamada Ley General de Imtruccion Publica", "tomo 15, p. 168"],
    urls: ["https://www.bibliotecadelcongreso.gob.do/leyes/1898-1899.pdf"],
    note: "Congress passed the law on 21 June 1895 and the president promulgated it on 25 June. Alfau Durán identifies it as the law repealed by Law 3877. Article 114 of the 1899 congressional scan, on PDF page 195, sets 1 September 1899 for the new teaching provisions.",
  },
  {
    name: "National testing system ordinance",
    nameLocal: "Ordenanza 3-92",
    instrument: { type: "decree", reference: "Ordenanza 3-92 del Consejo Nacional de Educación" },
    yearStart: 1992, yearEnd: 2004, active: false,
    types: ["assessment"], pops: ["primary"],
    summary: "Made passing the national tests, first given in the 1991-1992 school year, a requirement for finishing pre-university education.",
    yearUrl: "https://dialnet.unirioja.es/descarga/articulo/10552228.pdf",
    yearExpect: ["1991-1992", "Un año después, mediante la Ordenanza 3-92"],
    statusUrl: "https://www.ministeriodeeducacion.gob.do/docs/direccion-de-evaluacion-de-la-calidad/Tw3M-marco-de-referencia-pruebas-nacionales-de-2do-ciclo-de-secundariapdf.pdf",
    statusExpect: ["7´2004 que modifica e integra las Ordenanzas 3´92 y 2´93"],
    note: "The research article dates the ordinance to the year following the 1991-1992 first administration and says it made passing the tests a completion requirement; the tests themselves predate it. MINERD identifies its integration in the 2004 ordinance. Ordinance 2-93 covers the subsequent secondary and adult expansion; no source ties adult education to 3-92.",
  },
  {
    name: "Integrated National Tests ordinance",
    nameLocal: "Ordenanza 7-2004",
    instrument: { type: "decree", reference: "Ordenanza 7-2004 del Consejo Nacional de Educación, 29 de julio de 2004" },
    yearStart: 2004, yearEnd: 2016, active: false,
    types: ["assessment", "adult-ed"], pops: ["primary", "secondary"],
    summary: "Consolidated the rules for national tests in basic, secondary and adult education.",
    yearUrl: "https://www.ministeriodeeducacion.gob.do/docs/direccion-de-evaluacion-de-la-calidad/Tw3M-marco-de-referencia-pruebas-nacionales-de-2do-ciclo-de-secundariapdf.pdf",
    yearExpect: ["29 de Julio de 2004", "Ordenanza 7´2004 que modifica e integra"],
    statusUrl: "https://www.ministeriodeeducacion.gob.do/docs/oficina-nacional-de-planificacion-y-desarrollo-educativo/gNRA-memorias-2016-del-ministerio-de-educacionpdf.pdf",
    statusExpect: ["Esta modifica la Ordenanza 7-2004", "11 de agosto del 2016"],
    note: "The ministry’s annual report names Ordinance 1-2016 as the successor. Its title says it modifies 7-2004 and it has no express repeal clause, but its preamble calls it a new legal framework that updates and integrates the whole national testing system, and it restates every level: primary completion tests become diagnostic assessments and secondary and adult testing rules are reset.",
  },
  // National education instruments, 1970 to 1989.
  {
    name: "Decree expanding the higher education council’s regulatory powers",
    nameLocal: "Decreto núm. 3466 de 1985",
    instrument: {"type": "decree", "reference": "Decreto núm. 3466, 15 de noviembre de 1985"},
    yearStart: 1985,
    yearEnd: 1996,
    active: false,
    types: ["governance"],
    pops: ["tertiary"],
    summary: "Authorized the National Council for Higher Education to take academic and administrative measures concerning higher education institutions.",
    yearUrl: "https://memoriahistorica.senadord.gob.do/server/api/core/bitstreams/f026ca4d-00e9-48d1-b315-b1961408627f/content",
    yearExpect: ["3466, del 15 de noviembre de 1985", "Faculta al Consejo de Educación Superior"],
    statusUrl: "https://transparencia.uasd.edu.do/wp-content/uploads/2025/01/02_decreto_no._517-96_que_regula_el_funcionamiento_de_la_educacion_superior_en_la_republica_dominicana.pdf",
    statusExpect: ["3466", "Decreto 259 de fecha 15 de julio de 1996", "contraria"],
    urls: ["https://do.vlex.com/vid/decreto-n-259-96-1112588664"],
    note: "The Senate identifies the 1985 decree’s separate grant of authority. Decree 517-96 cites the 1985 decree and sets a new framework for higher education, with a general repeal clause.",
  },
  {
    name: "Medical insurance agency for teachers (SEMMA)",
    nameLocal: "Decreto núm. 2745 de 1985",
    instrument: {"type": "decree", "reference": "Decreto núm. 2745, 12 de febrero de 1985"},
    yearStart: 1985,
    acronym: "SEMMA",
    active: true,
    types: ["governance"],
    pops: ["teachers"],
    summary: "Creates the Teachers’ Medical Insurance (SEMMA), a health insurer for teachers attached to the education ministry.",
    yearUrl: "https://www.sismap.gob.do/GestionPublica/uploads/evidencias/638632966451193526-Resolucion-SEMMA-2024.pdf",
    yearExpect: ["Decreto No. 2745", "del 12 de febrero de 1985", "Seguro Médico para Maestros"],
    statusUrl: "https://www.sismap.gob.do/GestionPublica/uploads/evidencias/638632966451193526-Resolucion-SEMMA-2024.pdf",
    statusExpect: ["Decreto No. 2745", "Resolución Núm. 02-24"],
    note: "The official legal history records creation in 1985 and incorporation of the founding decree into the amended Education Law in 2008. The 2024 staffing resolution applies the institutional framework.",
  },

  // Round 16 period audit.
  {
    name: "Restoration of the University of Santo Domingo (1914)",
    nameLocal: "Decreto núm. 5375",
    instrument: {"type": "decree", "reference": "Decreto núm. 5375 de 16 de noviembre de 1914"},
    yearStart: 1914,
    yearEnd: 1916,
    active: false,
    types: ["governance"],
    pops: ["tertiary"],
    summary: "Restored the University of Santo Domingo by converting the Instituto Profesional into the university.",
    yearUrl: "https://map.gob.do/COEDOM/Home/Details/159?Ruta=1",
    yearExpect: ["16 de noviembre de 1914", "5375", "Instituto Profesional, en Universidad de Santo Domingo"],
    statusUrl: "https://map.gob.do/COEDOM/Home/Details/159?Ruta=1",
    statusExpect: ["siendo clausurada el 1916", "Ley de Enseñanza Universitaria"],
    note: "The official institutional history records the university’s closure in 1916, during the US occupation, and the 1918 university teaching law. Round 16 second read: yearEnd set to 1916, the closure year (an institution closed ends its founding instrument under the settled yearEnd rule); no legal repeal of Decree 5375 is dated.",
  },
  {
    name: "Rural rudimentary schooling order",
    nameLocal: "Orden Departamental núm. 86",
    instrument: {"type": "decree", "reference": "Orden Departamental núm. 86, octubre de 1918"},
    yearStart: 1918,
    yearEnd: 1930,
    active: false,
    types: ["governance", "access"],
    pops: ["primary", "rural"],
    summary: "Set the framework for rural rudimentary schools, which provided three years of primary schooling and sought to reduce illiteracy.",
    yearUrl: "https://rmhe.somehide.org/index.php/revista/article/download/391/454",
    yearExpect: ["86, emitida en el mes de octubre de 1918", "Escuela Rudimentaria"],
    statusUrl: "https://rmhe.somehide.org/index.php/revista/article/download/391/454",
    statusExpect: ["dejaba sin efecto", "Orden N° 86 emitida en 1918", "Ordenanza N° 186’30"],
    note: "Alfonseca cites the 1918 departmental order and identifies Ordinance 186-30 as the measure that superseded it. The earlier audit used 1917 and called it an executive order.",
  },
  {
    name: "Popular Education Societies order",
    nameLocal: "Orden General núm. 1",
    instrument: {"type": "decree", "reference": "Orden General núm. 1, publicada en Listín Diario el 4 de abril de 1919"},
    yearStart: 1919,
    yearEnd: 1931,
    active: false,
    types: ["governance"],
    pops: ["primary"],
    summary: "Authorized guardians to form school societies and assigned the societies responsibility for providing sites and maintaining school buildings.",
    yearUrl: "https://rmhe.somehide.org/index.php/revista/article/download/391/454",
    yearExpect: ["Orden General Nº 1", "4 de abril de 1919", "Sociedades Populares de Educación"],
    statusUrl: "https://rmhe.somehide.org/index.php/revista/article/download/391/454",
    statusExpect: ["Asociaciones de Amigos de las Escuelas establecidas en 1931", "sus antecesoras"],
    note: "Alfonseca cites the 1919 published order and identifies the 1931 Associations of Friends of Schools as the successor arrangement. The national order created a system of local associations.",
  },
];

await author({ country: 'dominican-republic', label, dup: DUP, drop: DROP, kept: K, gaps: G });

