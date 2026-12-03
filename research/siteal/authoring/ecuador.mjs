// Authoring table for Ecuador: node research/siteal/authoring/ecuador.mjs
// Writes research/siteal/{triage,entries,gaps,held}/ecuador.json through scripts/siteal/author.mjs,
// which refuses URLs that are not in research/siteal/sources/ecuador.json with status 200 and
// holds any row without a yearUrl or statusUrl.
//
// Source constraint (November 2026): educacion.gob.ec (the Education Ministry, which since
// Decreto 100/2025 also hosts the former SENESCYT site), inclusion.gob.ec (MIES),
// planificacion.gob.ec, compraspublicas.gob.ec and the Internet Archive did not answer from the
// machine that ran the URL checks (connection timeouts or bot pages). Ministry documents are
// therefore cited through the copies SITEAL archived, the gob.ec regulation catalog, the
// Registro Oficial copies kept by the Constitutional Court (esacc.corteconstitucional.gob.ec),
// the Asamblea Nacional and the CES. The ministry's annual report (informe de rendición de
// cuentas 2024 and 2025) is on educacion.gob.ec and could not be used, so most programs lack a
// 2025 or 2026 status source and are held.
//
// Full check (30 November 2026): the Internet Archive answered. educacion.gob.ec still did not,
// so ministry documents are cited through their Wayback Machine copies
// (web.archive.org/web/<timestamp>/<url>). The 2024 report (informe de rendición de cuentas,
// published August 2025) is the ministry's latest annual report found; the 2025 report page
// archived in February 2026 holds only the citizen petition form.
import { author } from '../../../scripts/siteal/author.mjs';

const SITEAL = 'https://siteal.iiep.unesco.org/sites/default/files/sit_accion_files/';
const s = (file) => SITEAL + file;

// LOEI as published on gob.ec (text with reforms to July 2022); its repeal clauses list the
// education laws the 2011 law replaced.
const LOEI = 'https://www.gob.ec/sites/default/files/regulations/2023-07/Documento_Ley-Organica-Educacion-Intercultural.pdf';
// LOES as published by the Consejo de Educación Superior (text with reforms to August 2018).
const LOES_CES = 'https://www.ces.gob.ec/documentos/Normativa/LOES.pdf';
// Registro Oficial No. 138 of 3 October 2025 (Constitutional Court copy): ministry resolutions
// that restate Decreto Ejecutivo 100 of 15 August 2025.
const RO138 = 'https://esacc.corteconstitucional.gob.ec/storage/api/v1/10_DWL_FL/eyJjYXJwZXRhIjoicm8iLCJ1dWlkIjoiZWY4MTRlZjctNTZkYS00OWYzLWI4NzYtZTQ4ZGZjZTE2YWY3LnBkZiJ9';
// Registro Oficial No. 75 of 7 July 2025 and No. 109 of 25 August 2025 (Constitutional Court copies).
const RO75 = 'https://esacc.corteconstitucional.gob.ec/storage/api/v1/10_DWL_FL/eyJjYXJwZXRhIjoicm8iLCJ1dWlkIjoiN2NhMzFmMDgtMjViMy00MDRjLWJmY2MtMzIyM2Y2OTJlMTMwLnBkZiJ9';
const RO109 = 'https://esacc.corteconstitucional.gob.ec/storage/api/v1/10_DWL_FL/eyJjYXJwZXRhIjoicm8iLCJ1dWlkIjoiNzJmNGFjZDEtODNhYy00MWU5LWExZjItYTc0YWEyMjJkNzNhLnBkZiJ9';
// Registro Oficial, Cuarto Suplemento No. 38 of 14 May 2025 (Constitutional Court copy).
const RO38 = 'https://esacc.corteconstitucional.gob.ec/storage/api/v1/10_DWL_FL/eyJjYXJwZXRhIjoicm8iLCJ1dWlkIjoiMDQxMjdjNWUtNWRlNC00MmVhLTllZTctYWI2MjQxM2FlYzA4LnBkZiJ9';
// Registro Oficial, Suplemento No. 268 of 20 April 2026 (Constitutional Court copy): Acuerdo
// MINEDEC-MINEDEC-2026-00023-A of 6 April 2026, which repeals Acuerdo 2025-00024.
const RO268 = 'https://esacc.corteconstitucional.gob.ec/storage/api/v1/10_DWL_FL/eyJjYXJwZXRhIjoicm8iLCJ1dWlkIjoiYjU0ZTE0YTYtYjRhZC00OWY1LTgwZTUtN2QwMmEzNzgxODliLnBkZiJ9';
// Registro Oficial No. 402 of 22 November 2006 (Constitutional Court copy): Ley 2006-61.
const RO402 = 'https://esacc.corteconstitucional.gob.ec/storage/api/v1/10_DWL_FL/eyJjYXJwZXRhIjoicm8iLCJ1dWlkIjoiY2EyZDJjZjEtZDM5Mi00MTQ0LTk5NGUtMDE2MjRlYTJiZjc5LnBkZiJ9';
// Registro Oficial, Tercer Suplemento No. 294 of 29 May 2026 (Constitutional Court copy): Decreto
// Ejecutivo 396, which cites Arts. 10 and 11 of the 2025 Early Childhood Law.
const RO294 = 'https://esacc.corteconstitucional.gob.ec/storage/api/v1/10_DWL_FL/eyJjYXJwZXRhIjoicm8iLCJ1dWlkIjoiMzM5NWJjZjAtYTRmMi00ZGE3LThkZWQtN2Y1ZWNkYzVkYmNkLnBkZiJ9';
const RO327 = 'https://esacc.corteconstitucional.gob.ec/storage/api/v1/10_DWL_FL/eyJjYXJwZXRhIjoicm8iLCJ1dWlkIjoiZDlmZTYyMTItN2ViYi00MzY0LWFiNzMtMzk2MjkxYmUwMDQ2LnBkZiJ9';
// Education ministry annual report for 2024 (informe de rendición de cuentas 2024, uploaded
// August 2025), Wayback copy of 30 October 2025.
const RC2024 = 'https://web.archive.org/web/20251030190519/https://educacion.gob.ec/wp-content/uploads/downloads/2025/08/informe-rendicion-cuentas-2024.pdf';
// Annex 1 of the Cuidamos de ti plan (updated targets for the December 2025 report), Wayback copy.
const CUIDAMOS_2026 = 'https://web.archive.org/web/20260313231751/https://educacion.gob.ec/wp-content/uploads/downloads/2026/01/anexo-1-plan-nacional-cuidamos-de-ti.pdf';
// Asamblea Nacional archive: record page and scanned original of each pre-2011 law.
const ARCHIVO = 'https://archivo.asambleanacional.gob.ec/';

function label(url) {
  const h = new URL(url).hostname;
  if (h === "data.iadb.org") return "Inter-American Development Bank";
  if (h === "search.worldbank.org") return "World Bank";
  if (h === "documents1.worldbank.org") return "World Bank";
  if (h === "derechodelacultura.org") return "Reglamento General de la Ley de Educación (copy at Derecho de la Cultura)";
  if (h === "educacionbilingue.gob.ec") return "Secretaría de Educación Intercultural Bilingüe y la Etnoeducación";
  if (h === "www.evaluacion.gob.ec") return "Instituto Nacional de Evaluación Educativa";
  if (h === "revistadigital.uce.edu.ec") return "Anales de la Universidad Central del Ecuador";
  if (h === "repositorio.uce.edu.ec") return "Universidad Central del Ecuador";
  if (h === "www.secap.gob.ec") return "Servicio Ecuatoriano de Capacitación Profesional";
  if (h === "www.dspace.espol.edu.ec") return "Escuela Superior Politécnica del Litoral";
  if (h === "www.epn.edu.ec") return "Escuela Politécnica Nacional";
  if (h === 'web.archive.org' && url.includes('/SU451_2023.pdf')) return 'Registro Oficial (Internet Archive copy)';
  if (h === 'web.archive.org') return 'Ministerio de Educación (Internet Archive copy)';
  if (h === 'www.iadb.org') return 'Inter-American Development Bank';
  if (h === 'sinfonicadeloja.gob.ec') return 'Registro Oficial (copy at sinfonicadeloja.gob.ec)';
  if (h === 'esacc.corteconstitucional.gob.ec') return 'Registro Oficial (Corte Constitucional)';
  if (h.endsWith('gob.ec') && h.startsWith('www.gob')) return 'Gobierno del Ecuador (gob.ec)';
  if (h.endsWith('asambleanacional.gob.ec')) return 'Asamblea Nacional';
  if (h.endsWith('ces.gob.ec')) return 'Consejo de Educación Superior';
  if (h === 'unae.edu.ec') return 'Universidad Nacional de Educación';
  if (h === 'faolex.fao.org') return 'FAOLEX (FAO)';
  if (h === 'siteal.iiep.unesco.org') return 'SITEAL (IIEP-UNESCO)';
  return 'Gobierno del Ecuador';
}

// ---------- triage ----------
// duplicateOf: an existing catalog id, or the nid of another kept SITEAL record.
const DUP = {
  266: ['ecuador-teacher-reform', 'Ley Orgánica de Educación Intercultural; the documented Teacher Reform Law entry has this law as its nameLocal.'],
  3036: [4094, 'Investment project of the School Feeding Program for 2014-2016; kept once as nid 4094.'],
  4024: ['ecuador-unidades-milenio', 'Emergency project of the Millennium Schools covered by the documented Unidades Educativas del Milenio entry.'],
  4027: ['ecuador-bono-desarrollo-humano', 'Same cash transfer as the documented Bono de Desarrollo Humano entry.'],
  4525: [4094, 'Same School Feeding Program as nid 4094 (a 2016 description of its rations).'],
};
const DROP = {
  257: ['incidental', 'General disability law; education is one chapter.'],
  258: ['incidental', 'Moves the child and family institute (INFA) and the social protection program into the social inclusion ministry; child protection, not education.'],
  260: ['incidental', 'Children and adolescents code; education is one right among many.'],
  261: ['incidental', 'Creates the child and family institute (INFA), a child protection agency.'],
  268: ['incidental', 'Domestic violence law.'],
  280: ['incidental', 'General national development plan 2017-2021.'],
  281: ['incidental', 'Gender equality agenda; education is one of nine axes.'],
  285: ['incidental', 'General national development plan 2013-2017.'],
  290: ['incidental', 'Full constitution; its education articles are part of the general text.'],
  999: ['incidental', 'Sexual and reproductive health plan.'],
  1004: ['incidental', 'Pact against sexual exploitation of children in extractive industries.'],
  1005: ['incidental', 'General child rights pact.'],
  1006: ['incidental', 'Pact against child sex tourism.'],
  1007: ['incidental', 'Pact against violence toward children; education is one signatory sector.'],
  1008: ['incidental', 'Violence against women law.'],
  1012: ['incidental', 'Decree declaring the eradication of gender violence a state policy.'],
  2947: ['budget-or-fiscal', 'Public planning and finance code.'],
  2963: ['incidental', 'Poverty reduction mission.'],
  2964: ['incidental', 'Disability care mission.'],
  2965: ['incidental', 'Teen pregnancy prevention policy; schools are one setting.'],
  2995: ['incidental', 'Youth employment mission.'],
  2997: ['incidental', 'Youth employment and internship project of the labor ministry.'],
  3012: ['not-policy-instrument', 'Ministry guide on learning networks for early education teachers; no instrument creates a program.'],
  3017: ['not-policy-instrument', 'Rules for the higher education information system (data collection and access procedures).'],
  3019: ['incidental', 'Gender and LGBTI equality agenda.'],
  3674: ['incidental', 'Women\'s mission of the Toda una Vida plan.'],
  3676: ['incidental', 'General national development plan 2021-2025.'],
  3779: ['incidental', 'Technical standard for residential care centers for people with disabilities.'],
  3924: ['incidental', 'Equality agenda for Indigenous, Afro-Ecuadorian and Montubio peoples; education is one axis.'],
  3925: ['incidental', 'Disability equality agenda; education is one of twelve axes.'],
  3928: ['incidental', 'Decree adopting the 2030 Agenda.'],
  3979: ['incidental', 'Online child safety policy.'],
  3980: ['incidental', 'Draft child protection plan (preliminary version for consultation).'],
  4022: ['incidental', 'Pact to prevent teen pregnancy.'],
  4025: ['not-policy-instrument', 'Planning tool that each school uses to write its institutional project (guideline).'],
  4036: ['incidental', 'Immunization strategy.'],
  4360: ['not-policy-instrument', 'Acuerdo 00038/2022 issues tools for building school planning instruments (methodology, not a program).'],
  4361: ['not-policy-instrument', 'Description of the school-level institutional plan (planning instrument guideline).'],
  4362: ['not-policy-instrument', 'Pedagogical proposal guide for schools (curriculum document).'],
  4523: ['incidental', 'Knowledge economy, science and intellectual property code; it does not mainly govern higher education.'],
  4524: ['incidental', 'Gender equality agenda 2021-2025.'],
  4526: ['not-policy-instrument', 'Learning standards for technical baccalaureate profiles (curriculum document).'],
  4538: ['incidental', 'Inter-agency protocol for responding to violence.'],
  4539: ['incidental', 'Plan to eradicate gender violence.'],
  4540: ['incidental', 'Plan to eradicate violence against women.'],
  4850: ['incidental', 'Equality agenda for Indigenous, Afro-Ecuadorian and Montubio peoples 2021-2025.'],
  4857: ['not-policy-instrument', 'Guide on restorative practices in schools.'],
  4859: ['not-policy-instrument', 'Manual for school project fairs.'],
  4860: ['not-policy-instrument', 'Acuerdo 00076/2023 issues guidelines to recognize and scale school innovation practices (guideline).'],
  4861: ['not-policy-instrument', 'Curricular approach to education for sustainable development.'],
  5056: ['incidental', 'General national development plan 2024-2025.'],
  5226: ['incidental', 'General disability law of 2025; education is one chapter.'],
  5229: ['incidental', 'Youth rights law.'],
  5231: ['incidental', 'Temporary cash transfer to young people for economic reactivation; not tied to education.'],
  5233: ['not-policy-instrument', 'Instructions and guidelines for special and inclusive education (autism instructions, evaluation guideline, curriculum map).'],
};

// ---------- kept SITEAL records ----------
// yearUrl: creation instrument or official history showing yearStart. statusUrl: repeal,
// replacement or a passed fixed term for ended rows; current law text or a 2025 or 2026
// instrument for active rows. A row without either is held.
const K = [
  { nid: 256, name: 'Rules on education for students with special educational needs (Acuerdo 0295-13)', nameLocal: 'Acuerdo Ministerial 0295-13', instrument: { type: 'decree', reference: 'Acuerdo Ministerial 0295-13, Registro Oficial 93, 02/10/2013' }, yearStart: 2013, active: false, types: ['inclusive-ed'], pops: ['all'], summary: 'Set how specialized schools, regular schools and inclusion support units served students with special educational needs, with or without a disability.', urls: [s('siteal_ecuador_0218.pdf')], yearUrl: s('11036.pdf'), yearExpect: ["Acuerdo No. 0295-13 de 15 de agosto de 2013"], statusUrl: 'https://web.archive.org/web/20231213155341/http://www.edicioneslegales-informacionadicional.com/webmaster/directorio/SU451_2023.pdf', statusExpect: ["MINEDUC-MINEDUC-2023-00084-A", "Deróguese el Acuerdo Ministerial No. 0295-13 de 15 de agosto de 2013"], yearEnd: 2023, note: 'Agreement 2023-00084 expressly repealed Agreement 0295-13 upon signature in November 2023. The archived gazette contains the repeal clause.' },
  { nid: 274, name: 'Basic Education Project for Youth and Adults', nameLocal: 'Proyecto de Educación Básica para Jóvenes y Adultos', acronym: 'EBJA', instrument: { type: 'program', reference: 'Proyecto de inversión del Ministerio de Educación' }, yearStart: 2010, active: false, types: ['adult-ed'], pops: ['all'], summary: 'Funded literacy, post-literacy and intensive upper basic and secondary courses for people aged 15 and over who had not finished school.', urls: ['https://web.archive.org/web/20211123035656/https://educacion.gob.ec/wp-content/uploads/downloads/2021/04/Caracterizacion-del-proyecto-EBJA-basica-superior-y-bachillerato-07-2018.pdf'], yearUrl: s('pro.edba_.joyad_.ec_0238.pdf'), yearExpect: ["Educación Básica para Jóvenes y Adultos", "su ejecución desde el año 2010 hasta el año el 2017"], note: "The project profiles distinguish annual cohort closeouts from the wider EBJA investment project. Later district accountability reports describe adult education offerings. Project-level closeout or present activity under the original investment remains unverified." },
  { nid: 275, name: 'New School Infrastructure Project', nameLocal: 'Proyecto Nueva Infraestructura Educativa', instrument: { type: 'program', reference: 'Proyecto de inversión del Ministerio de Educación' }, yearStart: 2009, active: false, types: ['infrastructure'], pops: ['primary', 'secondary'], summary: 'Funded the construction, repair and equipment of public schools across the country.', urls: [RC2024], yearUrl: s('proyecto-nueva-infraestructura.pdf'), yearExpect: ["Nueva Infraestructura Educativa", "contados a partir del 2009 hasta el año 2017"], note: "The CAF operating rules and ministry project sheets refer to the infrastructure project. Finance ministry reporting documents later implementation, and OEI discusses the CAF financing closeout. The original nationwide project’s closure or subsequent activity remains unverified." },
  { nid: 284, name: 'National Digital Literacy Plan (PLANADI 2.0)', nameLocal: 'Plan Nacional de Alistamiento Digital', acronym: 'PLANADI 2.0', instrument: { type: 'plan' }, yearStart: 2012, active: false, types: ['adult-ed', 'digital-inclusion'], pops: ['all'], summary: 'Trains people who can read and write in basic computer and internet skills through the network of community Infocentros.', urls: [s('planadi.siteal_ecuador_4009.pdf')], note: "MINTEL’s 2012 travel reports and management account document training or indicators under the plan. A thesis refers to a 2011 launch. Neither the original approval nor current use or closure of PLANADI 2.0 could be verified." },
  { nid: 289, name: 'Digital Education Agenda 2021-2025', nameLocal: 'Agenda Educativa Digital 2021-2025', acronym: 'AED', instrument: { type: 'plan' }, yearStart: 2021, yearEnd: 2025, active: false, types: ['digital-inclusion'], pops: ['all'], summary: 'Sets two axes, digital learning and digital literacy and citizenship, with six strategies for using technology in the national education system in 2021-2025.', yearUrl: s('agenda-educativa-digital-2021-2025.pdf'), yearExpect: ["Agenda Educativa Digital 2021-2025", "Primera Edición, 2021"], statusUrl: s('agenda-educativa-digital-2021-2025.pdf'), statusExpect: ["Agenda Educativa Digital 2021-2025", "2021-2025"], note: 'Fixed-term agenda for 2021-2025; the term in its title has passed. Year from the first edition (2021); the 2021-2025 sector plan says the ministry presented it officially in February 2022. The agenda states two axes with four and two strategies; SITEAL\'s description gives five lines.' },
  { nid: 293, name: 'Integral Child Development Public Policy', nameLocal: 'Política Pública de Desarrollo Infantil Integral', instrument: { type: 'plan' }, yearStart: 2013, active: true, types: ['early-childhood'], pops: ['early-childhood'], summary: 'Sets the social inclusion ministry\'s principles, strategic lines and actions for child development services for children under three, in centers and through home visits.', yearUrl: s('6006.pdf'), yearExpect: ["Desarrollo Infantil Integral", "ECUADOR, 2013"], note: "MIES’s later service framework and the ministry’s original policy text address similar services. They do not identify the 2013 overarching instrument as current or name a policy that expressly replaced it." },
  { nid: 294, name: 'Organic Law on Higher Education', nameLocal: 'Ley Orgánica de Educación Superior', acronym: 'LOES', instrument: { type: 'law', reference: 'Registro Oficial Suplemento 298, 12/10/2010' }, yearStart: 2010, active: true, types: ['governance', 'higher-ed-access'], pops: ['tertiary'], summary: 'Regulates higher education governance, admissions, quality and funding, and guarantees free study at public institutions up to the third level under academic eligibility and enrollment rules.', urls: [LOES_CES], yearUrl: 'https://www.gob.ec/regulaciones/ley-organica-educacion-superior', yearExpect: ["Ley Orgánica de Educación Superior", "Número de registro: 298", "Fecha de publicación: 2010-10-12"], statusUrl: 'https://www.gob.ec/sites/default/files/sign/procedure-CES-CPA-DPTN-001-20261010121212-20418931-signed.pdf', statusExpect: ["Ley Orgánica de Educación Superior. Art. 109", "2026"], note: 'Status from a CES procedure sheet signed in 2026 that cites the LOES as its legal basis.' },
  { nid: 966, name: 'Ten-Year Education Plan 2006-2015', nameLocal: 'Plan Decenal de Educación del Ecuador 2006-2015', instrument: { type: 'plan', reference: 'Consulta popular, 26/11/2006' }, yearStart: 2006, yearEnd: 2015, active: false, types: ['governance', 'access'], pops: ['all'], summary: 'Sets eight education policies for 2006-2015, among them universal early and basic education, more upper secondary enrollment, an end to illiteracy and better school buildings.', yearUrl: s('plandec2006.2015.ec_9029.pdf'), yearExpect: ["Plan Decenal de Educación del Ecuador", "Consulta Popular, del 26 de noviembre de 2006"], statusUrl: s('plandec2006.2015.ec_9029.pdf'), statusExpect: ["Plan Decenal de Educación del Ecuador", "2006 - 2015"], note: 'Approved by popular vote on 26 November 2006; fixed term 2006-2015 has passed.' },
  { nid: 1016, name: 'National Infrastructure Program for Universal Education with Quality and Equity', nameLocal: 'Programa Nacional de Infraestructura para la Universalización de la Educación con Calidad y Equidad', instrument: { type: 'program', reference: 'Préstamo BID 2340/OC-EC, proyecto EC-L1075' }, yearStart: 2010, active: false, types: ['infrastructure', 'access'], pops: ['primary', 'secondary', 'rural'], summary: 'Funded new and replacement schools in rural, border and poor urban parishes with unmet basic needs and too few school places, using an IDB loan.', urls: ['http://web.archive.org/web/20240525084810/https://educacion.gob.ec/wp-content/uploads/downloads/2017/08/programa-nacional-de-infraestructura-para-universalizacion-de-educacion-con-calidad-y-equidad.pdf', 'https://www.mit.gob.ec/wp-content/uploads/downloads/2022/11/LOTAIP_10_K002-Programa-Nacional-de-Infraestructura-para-la-Universalizacion-de-la-Educacion-con-Calidad-y-Equidad.pdf'], yearUrl: 'https://www.iadb.org/document.cfm?id=EZSHARE-1431058761-12', yearExpect: ["EC-L1075", "El Programa fue aprobado por el Directorio del Banco el 30 de junio de 2010"], note: "The IDB’s EC-L1075 project record and completion report establish closure of the loan. Later transport ministry files record national contracts still in liquidation. The last national project closeout remains unverified." },
  { nid: 1017, name: 'Integrated Technology System for Schools and Communities', nameLocal: 'Sistema Integral de Tecnologías para la Escuela y la Comunidad', acronym: 'SITEC', instrument: { type: 'program', reference: 'Proyecto de inversión del Ministerio de Educación' }, yearStart: 2010, active: false, types: ['digital-inclusion'], pops: ['primary', 'secondary', 'teachers'], summary: 'Equipped public schools with computers, connectivity and online academic records and trained teachers to use technology in class.', urls: [RC2024], yearUrl: s('6140.pdf'), yearExpect: ["Sistema Integral de Tecnologías para la Escuela y la Comunidad", "El proyecto se ejecutará en el periodo 2010-2017"], note: "The investment sheet dates the SITEC project and lists planned milestones. The later accounts report residual obligations but do not identify national project liquidation or verified current operation." },
  { nid: 2966, name: 'Comprehensive School Safety Policy (Acuerdo 2016-00096)', nameLocal: 'Política Integral de Seguridad Escolar en el Sistema Nacional de Educación', instrument: { type: 'decree', reference: 'Acuerdo MINEDUC-ME-2016-00096-A, 14/10/2016' }, yearStart: 2016, active: true, types: ['governance'], pops: ['primary', 'secondary'], summary: 'Requires schools to manage risks, prepare for emergencies and teach students to protect themselves, under rules set by the national education authority.', yearUrl: s('11026.pdf'), yearExpect: ["MINEDUC-ME-2016-00096-A", "Política Integral de Seguridad Escolar"], note: "The 2016 gazette records the school safety policy. Later risk guidance and the Safe Schools Plan address similar work, while the evaluation institute reposted a manual from an earlier administration. Recent application, repeal or replacement of the 2016 policy remains unverified." },
  { nid: 2982, name: 'Hospital and Home Education Program', nameLocal: 'Programa de Atención Educativa Hospitalaria y Domiciliaria', instrument: { type: 'program', reference: 'Acuerdo Ministerial 456, 21/09/2006, Registro Oficial 380, 19/10/2006; current model: Modelo Nacional de Gestión y Atención Educativa Hospitalaria y Domiciliaria (2016)' }, yearStart: 2006, active: true, types: ['inclusive-ed', 'access'], pops: ['primary', 'secondary'], summary: 'Provides schooling in health facilities, residential care and treatment centers, and at home so children and teens can keep learning and return to school after illness, treatment or prolonged medical rest.', yearUrl: s('11036.pdf'), yearExpect: ["El Programa de Aulas Hospitalarias en el Ecuador se inició en el año 2006", "Acuerdo Ministerial Nº 456 del 21 de septiembre del 2006", "Registro Oficial No. 380"], statusUrl: RC2024, statusExpect: ["Se instauró 6 aulas hospitalarias y domiciliarias"], note: 'The 2016 ministry model is a management model, not the creating instrument. Its background section says the hospital classrooms program began in 2006 under Acuerdo Ministerial 456 of 21 September 2006 (Registro Oficial 380), which approved the Aulas hospitalarias project that the Fundación Juan José Martínez ran with the ministry until 2011; the ministry then ran it and the 2016 model added home education. The 2024 annual report says the ministry opened 6 hospital and home classrooms in 2024.' },
  { nid: 2992, name: 'Education in Juvenile Detention Centers', nameLocal: 'Modelo Nacional de Gestión y Atención Educativa para Centros de Adolescentes Infractores', instrument: { type: 'program' }, yearStart: 2016, active: true, types: ['access'], pops: ['secondary'], summary: 'Sets how education and detention authorities provide schooling for adolescents and young people in juvenile detention centers so they can continue and finish their studies.', yearUrl: s('11037.pdf'), yearExpect: ["para Adolescentes Infractores", "Primera Edición, 2016"], statusUrl: RC2024, statusExpect: ["Se fortaleció la atención educativa en Centros de Adolescentes Infractores"], note: 'The model\'s credits page gives its first edition as 2016 (this copy is from 2018). The 2024 annual report says the ministry strengthened schooling in juvenile detention centers in 2024.' },
  { nid: 2996, name: 'Educating as a Family Program', nameLocal: 'Programa Educando en Familia', instrument: { type: 'program' }, yearStart: 2016, active: true, types: ['curriculum'], pops: ['primary', 'secondary'], summary: 'Runs workshops and meetings in schools that strengthen ties between families and schools to prevent psychosocial risks and promote peaceful coexistence.', urls: [s('11041.pdf')], yearUrl: s('mineduc-siebv-2024-00190-m.pdf'), yearExpect: ["Educando en Familia", "se implementa desde el 2016"], statusUrl: RC2024, statusExpect: ["Se implementó los módulos del Programa Educando en Familia a nivel nacional"], note: 'The ministry memo of 5 February 2024 says the program runs nationally since 2016. The 2024 annual report describes its modules run nationally in 2024.' },
  { nid: 3606, name: 'Higher Education Institutions Financing Program', nameLocal: 'Programa de Financiamiento para Instituciones de Educación Superior', acronym: 'PROEDUCA', instrument: { type: 'program', reference: 'Resolución BDE 2017-DIR-057, 16/08/2017' }, yearStart: 2017, active: false, types: ['financing', 'higher-ed-access'], pops: ['tertiary'], summary: 'Lends development bank funds to public higher education institutions to widen their academic offer and infrastructure and reduce gaps in access.', urls: [s('proeducapres.pdf')], yearUrl: 'https://web.archive.org/web/20260721170137/https://www.registroficial.gob.ec/edicion-especial-no-253-7/', yearExpect: ["2017-DIR-057", "Programa de Financiamiento para Instituciones del Sistema de Educación Superior"], note: "The 2017 development bank approval and later financing agreements establish the program. The later bank handbook describes its mechanism. Recent awards or a formal closeout under PROEDUCA remain unverified." },
  { nid: 3678, name: 'Environmental Education Program "Tierra de Todos"', nameLocal: 'Programa de Educación Ambiental "Tierra de Todos"', instrument: { type: 'decree', reference: 'Acuerdo MINEDUC-MINEDUC-2018-00011-A, 25/01/2018' }, yearStart: 2018, active: false, types: ['curriculum'], pops: ['primary', 'secondary'], summary: 'Created a national environmental education program to teach conservation and sustainable practices at every school level.', urls: [s('memoria_tierra_de_todos.pdf')], yearUrl: s('ec_mineduc-2018-00011-a-creacion-del-programa-de-educacion-ambiental-tierra-de-todos.pdf'), yearExpect: ["MINEDUC-MINEDUC-2018-00011-A", "Tierra de Todos"], statusUrl: RO327, statusExpect: ["MINEDUC-MINEDUC-2023-00020-A", "Derogar expresamente los actos normativos contenidos en los Acuerdos Ministeriales", "MINEDUC-MINEDUC-2018-00011-A"], yearEnd: 2023, note: 'Agreement 2023-00020 expressly repealed the creating agreement and the 2020 delegation for the program, effective upon issuance in May 2023.' },
  { nid: 3681, name: 'National Plan for Technical and Vocational Education and Training', nameLocal: 'Plan Nacional de Educación y Formación Técnica Profesional', acronym: 'EFTP', instrument: { type: 'plan' }, yearStart: 2021, active: true, types: ['tvet'], pops: ['secondary', 'tertiary'], summary: 'Sets guidelines and standards for technical and vocational training in the technical baccalaureate, higher technical institutes, universities and workplace training.', yearUrl: s('ec_plan-eftp.pdf'), yearExpect: ["Plan Nacional de Educación y Formación Técnica Profesional", "Primera Edición, julio 2021"], note: "UNESCO distinguishes the July 2021 plan from the 2019 launch. Later technical baccalaureate reforms regulate program delivery but do not show whether the updated national technical and vocational plan remains in use." },
  { nid: 3781, name: 'Reading Promotion Policy "Juntos Leemos"', nameLocal: 'Política Educativa para el Fomento de la Lectura "Juntos Leemos"', instrument: { type: 'decree', reference: 'Acuerdo MINEDUC-MINEDUC-2021-00023-A' }, yearStart: 2021, active: true, types: ['curriculum'], pops: ['primary', 'secondary'], summary: 'Requires schools across the national system to promote reading, supports school reading plans and provides for daily reading time in the preparatory, elementary and middle stages of basic education.', urls: [s('lineamientos-conformacion-plan-lector-institucional.pdf')], yearUrl: s('ecuador_juntos_leemos_2021.pdf'), yearExpect: ["MINEDUC-MINEDUC-2021-00023-A", "Juntos Leemos"], statusUrl: RC2024, statusExpect: ["Juntos Leemos"], note: 'The 2024 annual report lists actions taken in 2024 under the Juntos Leemos reading policy.' },
  { nid: 4017, name: 'National Intersectoral Early Childhood Strategy (Infancia Plena)', nameLocal: 'Estrategia Nacional Intersectorial de Primera Infancia - Infancia Plena', instrument: { type: 'plan', reference: 'Proyecto de inversión, actualización 2013-2017' }, yearStart: 2013, active: false, types: ['early-childhood'], pops: ['early-childhood'], summary: 'Coordinated health, child development and early education services of three ministries for children from birth to five years.', urls: [s('ecuador_estrategia_intersectorial_para_la_primera_infancia_-_infancia_plena.pdf')], yearUrl: s('estrategia_intersectorial_de_primera_infancia_0.pdf'), yearExpect: ["Infancia Plena", "El plazo de ejecución es de 2013"], note: "The chronology of early childhood and nutrition policy identifies later Misión Ternura and anti-malnutrition initiatives. None of those documents establishes closure or continued application of the specific 2013 intersectoral strategy." },
  { nid: 4020, name: 'National Plan "Aprender a Tiempo"', nameLocal: 'Plan Nacional Aprender a Tiempo', instrument: { type: 'plan' }, yearStart: 2021, active: true, types: ['tutoring'], pops: ['primary', 'secondary'], summary: 'Provides teaching support at selected schools to help students catch up in reading, writing and math, including through co-teaching.', yearUrl: s('ecuador_plan_nacional_apreder_a_tiempo.pdf'), yearExpect: ["Aprender a Tiempo", "Quito, 26 de agosto de 2021"], statusUrl: RC2024, statusExpect: ["implementan el enfoque de co-enseñanza en el Plan Nacional Aprender a Tiempo"], note: 'The plan is dated 26 August 2021. The 2024 annual report says 1,478 public schools apply its co-teaching approach.' },
  { nid: 4021, name: 'National Plan for Continuing Teacher Training', nameLocal: 'Plan Nacional de Formación Permanente', instrument: { type: 'plan' }, yearStart: 2021, active: true, types: ['teacher-reform'], pops: ['teachers'], summary: 'Organizes continuing training for teachers and school leaders and offers online training to education professionals across all school sectors.', yearUrl: s('plan-nacional-de-formacion-permanente.pdf'), yearExpect: ["el 06 de agosto de 2021, se presentó a nivel nacional el Plan Nacional de Formación Permanente"], statusUrl: RC2024, statusExpect: ["A partir de la implementación del Plan Nacional de Formación Permanente, en el año 2024"], note: 'Presented nationally on 6 August 2021. The 2024 annual report counts 294,437 training records under the plan in 2024.' },
  { nid: 4023, name: 'School Uniforms Program "Hilando el Desarrollo"', nameLocal: 'Programa Hilando el Desarrollo', instrument: { type: 'program' }, yearStart: 2007, active: true, types: ['access'], pops: ['early-childhood', 'primary', 'secondary', 'low-income'], summary: 'Gives free uniforms to eligible students in public and fiscomisional schools and buys them from artisans, small firms and other solidarity-economy suppliers.', urls: [s('evaluacion-impacto-textos-y-uniformes.pdf')], yearUrl: s('ecuador_uniformes_escolares.pdf'), yearExpect: ["Hilando el Desarrollo", "realiza desde el año 2007"], statusUrl: RC2024, statusExpect: ["el Ministerio de Educación garantiza la provisión de uniformes escolares gratuitos", "articulación del sector artesanal textil"], note: 'The ministry sheet says the program has delivered uniforms since 2007. The 2024 annual report, which calls it Uniformes Escolares, reports free uniforms for 1,353,119 students in 2024-2025, bought through the inclusive catalog from artisan garment makers.' },
  { nid: 4094, name: 'School Feeding Program', nameLocal: 'Programa de Alimentación Escolar', acronym: 'PAE', instrument: { type: 'program' }, yearStart: 1999, active: true, types: ['school-feeding'], pops: ['early-childhood', 'primary', 'secondary'], summary: 'Provides free food rations to eligible students in public, fiscomisional and municipal schools, including upper secondary students at former Millennium schools and newly opened schools.', urls: [s('ecuador_proyecto_intervencion_en_la_alimentacion_escolar_.pdf')], yearUrl: s('informe-alimentacion-escolar_0.pdf'), yearExpect: ["Con la creación del Programa de Alimentación Escolar en el año de 1999"], statusUrl: RC2024, statusExpect: ["3.2 Alimentación Escolar"], note: 'The ministry report dates the creation of the Programa de Alimentación Escolar to 1999 (breakfast deliveries began in the late 1980s, which SITEAL gives as 1989). The 2024 annual report says school feeding reached 2,727,817 students in 12,794 schools in 2024.' },
  { nid: 4340, name: 'Pedagogical Leveling and Acceleration Service', nameLocal: 'Servicio de Nivelación y Aceleración Pedagógica', acronym: 'NAP', instrument: { type: 'program', reference: 'Acuerdo MINEDUC-MINEDUC-2025-00002-A (current rules); created by Acuerdo MINEDUC-MINEDUC-2019-00057-A, 23/08/2019' }, yearStart: 2019, active: true, types: ['tutoring', 'access'], pops: ['primary', 'secondary'], summary: 'Offers catch-up classes to eligible students who are overage for their grade, generally ages 8 to 15 in basic education or ages 17 to 17 and a half in first-year science-track upper secondary.', urls: [RC2024], yearUrl: s('modelo_nacional_de_gestion_y_atencion_para_el_servicio_de_nivelacion_y_aceleracion_pedagogica.pdf'), yearExpect: ["Nivelación y Aceleración Pedagógica", "El Acuerdo Nro. MINEDUC-MINEDUC-2019-00057-A del 23 de agosto del 2019"], statusUrl: s('mineduc-mineduc-2025-00002-a_nap.pdf'), statusExpect: ["NORMATIVA PARA REGULAR EL SERVICIO DE NIVELACIÓN Y ACELERACIÓN PEDAGÓGICA", "Enero de dos mil veinticinco"], note: 'The ministry\'s management model says Acuerdo 2019-00057 of 23 August 2019 (rules for extraordinary education services) established NAP in its Art. 7(b); SITEAL gives 2021, the model\'s date. Acuerdo 2025-00002 (January 2025) issues the current rules, and the 2024 annual report counts students served in 2024-2025.' },
  { nid: 4341, name: 'Model for One-, Two- and Multi-Teacher Schools', nameLocal: 'Modelo Educativo Unidocente, Bidocente y Pluridocente', instrument: { type: 'program' }, yearStart: 2022, active: true, types: ['curriculum', 'access'], pops: ['primary', 'rural'], summary: 'Sets multigrade teaching methods, teacher support networks and community ties for small rural schools with one to three teachers and up to 25 students per group.', urls: [s('modelo_educativo_unidocente_bidocente_y_pluridocente.pdf')], yearUrl: 'https://www.unicef.org/ecuador/sites/unicef.org.ecuador/files/2022-06/1.%20TdR%209175932%20Modelo%20Educativo%20UBP.pdf', yearExpect: ["El 03 de marzo de 2022", "Modelo Educativo Unidocente/Bidocente/Pluridocente"], note: "UNICEF records the 2022 launch and pilot districts. Ministry reports describe implementation activity after launch, while later infrastructure standards use a related rural school typology. A recent source applying the exact model remains unverified." },
  { nid: 4342, name: 'Rules on access, retention and completion for vulnerable students (Acuerdo 2020-00025)', nameLocal: 'Normativa para regular y garantizar el acceso, permanencia, promoción y culminación del proceso educativo', instrument: { type: 'decree', reference: 'Acuerdo MINEDUC-MINEDUC-2020-00025-A, 22/04/2020' }, yearStart: 2020, active: false, types: ['access'], pops: ['primary', 'secondary'], summary: 'Set how children and adolescents in vulnerable situations, including migrants, could enroll, stay in school, advance and graduate.', urls: [s('acceso_permanencia_promocion_y_culminacion_del_proceso_educativo.pdf')], yearUrl: s('acuerdo_25.2020_normativa_para_regular_y_garantizar_el_acceso_permanencia_promocion_y_culminacion_del_proceso_educativo.pdf'), yearExpect: ["MINEDUC-MINEDUC-2020-00025-A"], statusUrl: 'https://web.archive.org/web/20250122123305/https://educacion.gob.ec/wp-content/uploads/downloads/2023/10/MINEDUC-MINEDUC-2023-00064-A.pdf', statusExpect: ["MINEDUC-MINEDUC-2023-00064-A", "DEROGATORIA.Deróguese el Acuerdo Ministerial N° MINEDUC-MINEDUC-2020-00025-A"], yearEnd: 2023, note: 'Agreement 2023-00064 expressly repealed the 2020 agreement and its 2021 amendment upon signature in October 2023.' },
  { nid: 4343, name: 'National Safe Schools Plan', nameLocal: 'Plan Nacional Escuelas Seguras', instrument: { type: 'plan', reference: 'Acuerdo MINEDUC-MDI-2023-001' }, yearStart: 2023, active: false, types: ['governance'], pops: ['primary', 'secondary'], summary: 'Set five lines of action, including coordination between agencies and prevention, to reduce crime and violence in and around schools.', urls: [s('plan_nacional_escuelas_seguras.pdf')], yearUrl: 'https://esacc.corteconstitucional.gob.ec/storage/api/v1/10_DWL_FL/eyJjYXJwZXRhIjoicm8iLCJ1dWlkIjoiMzU0NmM3OWQtY2YwZS00ODkwLWFmNGYtODg1ZGNiOTdhZjYwLnBkZiJ9', yearExpect: ['MINEDUC-MDI-2023-001 de 16 de febrero de 2023', 'Plan Nacional de Escuelas Seguras'], statusUrl: 'https://esacc.corteconstitucional.gob.ec/storage/api/v1/10_DWL_FL/eyJjYXJwZXRhIjoicm8iLCJ1dWlkIjoiMzU0NmM3OWQtY2YwZS00ODkwLWFmNGYtODg1ZGNiOTdhZjYwLnBkZiJ9', statusExpect: ['Deróguese el Acuerdo Interinstitucional Nro. MINEDUC-MDI-2023-001', 'Programa Comunidades Educativas Seguras y Protectoras'], yearEnd: 2024, note: 'The May 2024 gazette dates the joint adoption to February 2023. The same agreement established the Safe and Protective School Communities Program and repealed the 2023 instrument on signing in May 2024.' },
  { nid: 4344, name: 'Rules for promotion of public school teachers (Acuerdo 2022-00019)', nameLocal: 'Regulación para el proceso de ascenso de docentes del Magisterio Fiscal', instrument: { type: 'decree', reference: 'Acuerdo MINEDUC-MINEDUC-2022-00019-A' }, yearStart: 2022, active: true, types: ['teacher-reform'], pops: ['teachers'], summary: 'Sets the requirements and procedure for public school teachers to move up to the next salary category of the teaching career.', yearUrl: s('acuerdo-no-mineduc-mineduc-2022-00019-a-proceso-ascenso-magisterio-fiscal_codificado_03-06-2022.pdf'), yearExpect: ["MINEDUC-MINEDUC-2022-00019-A"], statusUrl: 'https://esacc.corteconstitucional.gob.ec/storage/api/v1/10_DWL_FL/eyJjYXJwZXRhIjoicm8iLCJ1dWlkIjoiMDA4MzdlYzEtZDQ4MC00NjRhLWFlOWUtYTYzYmZlZDA0OTBiLnBkZiJ9', statusExpect: ['MINEDUC-MINEDUC-2022-00019-A', 'MINEDUC-MINEDUC-2025-00003-R'], note: 'The ministry\'s April 2025 resolution cites the 2022 agreement when defining the rules for the pay and promotion process.' },
  { nid: 4364, name: 'Student Counseling Departments (Acuerdo 2016-00046)', nameLocal: 'Normativa para la implementación de los Departamentos de Consejería Estudiantil', acronym: 'DECE', instrument: { type: 'decree', reference: 'Acuerdo MINEDUC-ME-2016-00046-A, 20/05/2016' }, yearStart: 2016, active: false, types: ['governance'], pops: ['primary', 'secondary'], summary: 'Set how schools organized and ran student counseling departments that provided psychological, social and educational support.', urls: [s('modelo-dece2023.pdf')], yearUrl: s('acuerdo_46_2016._departamento_de_consejeria_estudiantil.pdf'), yearExpect: ["MINEDUC-ME-2016-00046-A"], statusUrl: RO327, statusExpect: ["MINEDUC-MINEDUC-2023-00020-A", "Derogar expresamente los actos normativos contenidos en los Acuerdos Ministeriales", "MINEDUC-ME-2016-00046-A"], yearEnd: 2023, note: 'Agreement 2023-00020 expressly repealed the 2016 agreement effective upon issuance in May 2023. The ministry issued a new DECE management model under Agreement 2023-00010.' },
  { nid: 4521, name: 'Education Ministry Institutional Strategic Plan 2021-2025', nameLocal: 'Plan Estratégico Institucional del Ministerio de Educación 2021-2025', instrument: { type: 'plan', reference: 'Acuerdo MINEDUC-MINEDUC-2022-00013-A' }, yearStart: 2022, active: false, types: ['governance'], pops: ['all'], summary: 'Set the education ministry\'s institutional objectives for access to and quality of education services at every level, under five institutional axes.', yearUrl: 'https://esacc.corteconstitucional.gob.ec/storage/api/v1/10_DWL_FL/eyJjYXJwZXRhIjoicm8iLCJ1dWlkIjoiYzc3ZGE4ZjMtODVkMy00OGFlLTgyYmItOGRkMGIxYzI1MTcyLnBkZiJ9', yearExpect: ['MINEDUC-MINEDUC-2022-00013-A', 'Plan Estratégico Institucional PEI-Ministerio de Educación'], statusUrl: 'https://esacc.corteconstitucional.gob.ec/storage/api/v1/10_DWL_FL/eyJjYXJwZXRhIjoicm8iLCJ1dWlkIjoiYzc3ZGE4ZjMtODVkMy00OGFlLTgyYmItOGRkMGIxYzI1MTcyLnBkZiJ9', statusExpect: ['Plan Estratégico Institucional PEI-Ministerio de Educación 2021 - 2025'], yearEnd: 2025, note: 'The minister approved the plan in March 2022. The 2021-2025 period appears in the title of the approved plan. No extension or successor institutional plan was found.' },
  { nid: 4782, name: 'National School Coexistence Policy', nameLocal: 'Política Nacional de Convivencia Escolar', instrument: { type: 'plan' }, yearStart: 2021, active: false, types: ['governance'], pops: ['primary', 'secondary'], summary: 'Set a national framework to prevent school violence, resolve conflicts and support participation by students and families.', yearUrl: s('politica-nacional-de-convivencia-escolar.pdf'), yearExpect: ["Convivencia Escolar", "Ministerio de Educación del Ecuador, 2021"], statusUrl: RO327, statusExpect: ["MINEDUC-MINEDUC-2023-00020-A", "Derogar expresamente los actos normativos contenidos en los Acuerdos Ministeriales", "MINEDUC-MINEDUC-2021-00011-A"], yearEnd: 2023, note: 'Agreement 2023-00020 expressly repealed the agreement issuing the 2021 policy, effective upon issuance in May 2023.' },
  { nid: 4783, name: 'Rules on blended, distance and home education (Acuerdo 2023-00069)', nameLocal: 'Normativa que regula la educación en casa y las modalidades semipresencial y a distancia en el Sistema Nacional de Educación', instrument: { type: 'decree', reference: 'Acuerdo MINEDUC-MINEDUC-2023-00069-A, 30/10/2023' }, yearStart: 2023, yearEnd: 2025, active: false, types: ['access', 'adult-ed'], pops: ['primary', 'secondary', 'all'], summary: 'Regulated blended and distance schooling for school-age students and older learners with unfinished schooling, and set rules for nonformal homeschooling by families of children and teens.', urls: [RO75], yearUrl: s('mineduc-mineduc-2023-00069-a.pdf'), yearExpect: ["MINEDUC-MINEDUC-2023-00069-A", "30 de octubre", "NORMATIVA QUE REGULA LA EDUCACIÓN EN CASA Y LAS MODALIDADES SEMIPRESENCIAL Y A DISTANCIA EN EL SISTEMA NACIONAL DE EDUCACIÓN"], statusUrl: s('acuerdo_2025-00024_normativa_modalidad_semipresencial_y_a_distancia.pdf'), statusExpect: ["Deróguense los acuerdos ministeriales No. MINEDUC-MINEDUC-2023-00069-A de 30 de octubre del 2023", "Junio de dos mil veinticinco"], note: 'Repealed by Acuerdo MINEDUC-MINEDUC-2025-00024-A of 23 June 2025 (Registro Oficial 75, 7 July 2025), which issues new rules for the blended and distance modalities.' },
  { nid: 4784, name: 'National Education Model', nameLocal: 'Modelo Educativo Nacional', instrument: { type: 'decree', reference: 'Acuerdo MINEDUC-MINEDUC-2023-00074-A' }, yearStart: 2023, active: true, types: ['governance', 'inclusive-ed'], pops: ['all'], summary: 'Sets eight pillars to guide how schools apply the national curriculum, among them flexible and contextualized teaching, inclusive and safe schools, staff training, student life plans and digital citizenship.', urls: [s('modelo-educativo-nacional-2022.pdf')], yearUrl: 'https://esacc.corteconstitucional.gob.ec/storage/api/v1/10_DWL_FL/eyJjYXJwZXRhIjoicm8iLCJ1dWlkIjoiNDdiMzk3ZDEtYjUxMi00YTA0LWI5YjAtNzUwMDE3NmRmZjJmLnBkZiJ9', yearExpect: ['MINEDUC-MINEDUC-2023-00074-A', 'Modelo Educativo Nacional'], statusUrl: 'https://web.archive.org/web/20260122185952/https://educacion.gob.ec/wp-content/uploads/downloads/2025/10/MINEDEC-MINEDEC-2025-00051-A.pdf', statusExpect: ["MINEDUC-MINEDUC-2023-00074-A de 13 de noviembre de 2023", "se expidió el Modelo Educativo Nacional"], note: 'The 2025 agreement updating technical upper secondary studies cites the 2023 model as the framework for teaching and learning. The archived ministerial text preserves the citation.' },
  { nid: 4794, name: 'Education Sector Plan 2021-2025', nameLocal: 'Plan Sectorial de Educación 2021-2025', instrument: { type: 'plan', reference: 'Acuerdo MINEDUC-MINEDUC-2023-00013-A' }, yearStart: 2023, yearEnd: 2025, active: false, types: ['governance'], pops: ['all'], summary: 'Set the objectives that guided the education ministry, the evaluation institute and the bilingual education secretariat for 2021-2025 under the national development plan.', urls: [s('ecuador_plan_sectorial_educacion_2021-2025.pdf')], statusUrl: s('ecuador_plan_sectorial_educacion_2021-2025.pdf'), statusExpect: ["Plan Sectorial de Educación 2021-2025", "Este Plan se ejecutará en el periodo 2021-2025"], yearUrl: 'https://esacc.corteconstitucional.gob.ec/storage/api/v1/10_DWL_FL/eyJjYXJwZXRhIjoicm8iLCJ1dWlkIjoiN2NjZjUwMjktNTYyNy00ZGYyLThjY2YtM2FmNjZhZDViZmQ5LnBkZiJ9', yearExpect: ['MINEDUC-MINEDUC-2023-00013-A', 'PLAN SECTORIAL DE EDUCACIÓN 2021-2025'], note: 'The ministry\'s April 2023 agreement approved the 2021-2025 plan after the planning secretariat validated it. The plan\'s own term ended in 2025 and no successor or extension was found.' },
  { nid: 4856, name: 'Participation Model of the National Education System (Acuerdo 2023-00061)', nameLocal: 'Modelo de Participación del Sistema Nacional de Educación', instrument: { type: 'decree', reference: 'Acuerdo MINEDUC-MINEDUC-2023-00061-A' }, yearStart: 2023, active: true, types: ['governance'], pops: ['primary', 'secondary'], summary: 'Sets the mechanisms through which students, families and teachers take part in school governance and in decisions of the national education system.', urls: [s('mineduc-mineduc-2023-00024-a.pdf')], yearUrl: s('mineduc-mineduc-2023-00061-a.pdf'), yearExpect: ["MINEDUC-MINEDUC-2023-00061-A", "Modelo de Participación del Sistema Nacional de Educación"], note: "The 2023 accord establishes the participation model. Ministry inventories and later participation materials do not establish that the model in this accord is still applied or has been replaced." },
  { nid: 4883, name: 'Twenty-Year Plan for Arts, Culture and Heritage Education and Training', nameLocal: 'Plan Vigesimal de Educación y Formación en Artes, Cultura y Patrimonio', instrument: { type: 'plan' }, yearStart: 2022, active: true, types: ['curriculum', 'tvet'], pops: ['primary', 'secondary', 'tertiary'], summary: 'Sets a 20-year plan for arts education in schools, the arts baccalaureate and higher and vocational training in arts, culture and heritage.', urls: [s('plan-vigesimal-educacion-artes.pdf')], yearUrl: s('plan-vigesimal-educacion-artes.pdf'), yearExpect: ["Plan Vigesimal", "Primera Edición, 2022"], note: "The culture-law regulations mandate a plan and predate the version published in 2022. Recent cultural agency material reproduces the mandate. It does not show implementation or formal replacement of the published plan." },
  { nid: 4884, name: 'Futuro Femenino Scholarships for Technical and Technological Higher Education', nameLocal: 'Programa de Becas Nacionales para Tercer Nivel Técnico y Tecnológico Superior - Futuro Femenino', instrument: { type: 'program', reference: 'Bases de postulación, SENESCYT, 2024' }, yearStart: 2024, active: true, types: ['higher-ed-access'], pops: ['tertiary', 'women-girls'], summary: 'Gives scholarships to women aged 18 to 29 who start technical or technological higher education programs.', yearUrl: s('20240920_bcof-ff2024-bases-ref.pdf'), yearExpect: ["Futuro Femenino", "SENESCYT-2024-0039-AC", "segundo semestre del año 2024"], note: "The National Assembly reviewed the original 2024 cohort in March 2025 and reported unpaid awards. That establishes outstanding commitments at the time, while later material refers to Futuro Femenino II. Current implementation or original cohort closeout remains unverified." },
  { nid: 5227, name: 'Organic Law on Early Childhood', nameLocal: 'Ley Orgánica de la Primera Infancia', instrument: { type: 'law', reference: 'Registro Oficial Cuarto Suplemento 38, 14/05/2025' }, yearStart: 2025, active: true, types: ['early-childhood', 'governance'], pops: ['early-childhood'], summary: 'Guarantees early childhood rights from conception until age six, creates a national committee and requires a national plan that includes a package of care, health, education and protection services.', urls: [RO38], yearUrl: RO38, yearExpect: ["PRIMERA INFANCIA", "Quito, miércoles 14 de mayo de 2025"], statusUrl: RO294, statusExpect: ["Ley Orgánica de la Primera Infancia establece las atribuciones del Comité Nacional de la Primera Infancia", "Quito, viernes 29 de mayo de 2026"], note: 'Enacted in May 2025; no repeal found. Decreto Ejecutivo 396 (Registro Oficial Tercer Suplemento 294, 29 May 2026) cites Arts. 10 and 11 of the law on the national early childhood committee. The gazette copy is a scanned image whose text layer holds only the cover; Art. 2 (read by OCR) covers children from conception until before age six.' },
  { nid: 5232, name: 'National Plan "Cuidamos de ti"', nameLocal: 'Plan Nacional "Cuidamos de ti"', instrument: { type: 'plan', reference: 'Acuerdo MINEDUC-MINEDUC-2024-00064-A, 26/08/2024' }, yearStart: 2024, active: true, types: ['access'], pops: ['primary', 'secondary', 'all'], summary: 'Coordinates plans and programs across agencies to prevent school dropout and bring back to school children, youth and adults who left.', urls: [RC2024], yearUrl: s('plan-nacional-cuidemos-de-ti.pdf'), yearExpect: ["MINEDUC-MINEDUC-2024-00064-A del 26 de agosto de 2024"], statusUrl: CUIDAMOS_2026, statusExpect: ["MINEDUC-MINEDUC-2024-00064-A", "Actualización de metas e indicadores", "para el corte de diciembre de 2025"], note: 'Issued by Acuerdo 2024-00064 of 26 August 2024. Annex 1, uploaded in January 2026, updates its targets for reporting at December 2025.' },
  { nid: 5234, name: 'Merger creating the Ministry of Education, Sport and Culture (Decreto 100)', nameLocal: 'Decreto Ejecutivo 100: fusión por absorción al Ministerio de Educación', instrument: { type: 'decree', reference: 'Decreto Ejecutivo 100, 15/08/2025' }, yearStart: 2025, active: true, types: ['governance'], pops: ['all'], summary: 'Merges the culture ministry, the higher education and science secretariat and the sport ministry into the education ministry, renamed the Ministry of Education, Sport and Culture.', yearUrl: RO138, yearExpect: ["Decreto Ejecutivo Nro. 100 de 15 de agosto de 2025"], statusUrl: RO138, statusExpect: ["Decreto Ejecutivo Nro. 100 de 15 de agosto de 2025", "Ministerio de Educación, Deporte y Cultura", "Viernes 3 de octubre de 2025"], note: 'Registro Oficial 138 (3 October 2025) publishes resolutions of the renamed ministry that restate the decree.' },
  { nid: 5235, name: 'Strategy "Tiempo para ser docente" (Acuerdo 2025-00035)', nameLocal: 'Estrategia "Tiempo para ser docente"', instrument: { type: 'decree', reference: 'Acuerdo MINEDUC-MINEDUC-2025-00035-A, 25/08/2025' }, yearStart: 2025, yearEnd: 2026, active: false, types: ['teacher-reform'], pops: ['teachers'], summary: 'Set nationwide measures to reduce teachers’ paperwork and time spent on other duties outside lessons.', yearUrl: s('mineduc-mineduc-2025-00035-a_docentes.pdf'), yearExpect: ["MINEDUC-MINEDUC-2025-00035-A", "Tiempo para Ser Docente"], statusUrl: s('mineduc-mineduc-2025-00035-a_docentes.pdf'), statusExpect: ["MINEDUC-MINEDUC-2025-00035-A", "hasta el 31 de marzo de 2026"], note: 'Issued 25 August 2025. Its first transitory provision runs the strategy until 31 March 2026; no extension found.' },
];

// ---------- gaps (national policies SITEAL lacks) ----------
const G = [
  { name: 'Organic Education Law (1983)', nameLocal: 'Ley Orgánica de Educación', instrument: { type: 'law', reference: 'Ley 127, Registro Oficial 484, 03/05/1983' }, yearStart: 1983, yearEnd: 2011, active: false, types: ['governance'], pops: ['all'], summary: 'Governed the national education system until the 2011 Organic Law on Intercultural Education repealed and replaced it.', yearUrl: LOEI, yearExpect: ["Ley Orgánica de Educación o Ley 127, publicada en el Registro Oficial 484 del 3 de mayo de 1983"], statusUrl: LOEI, statusExpect: ["Deróguese las siguientes normas y cuerpos legales", "Ley Orgánica de Educación o Ley 127, publicada en el Registro Oficial 484 del 3 de mayo de 1983"], note: 'Repealed by the first repeal clause of the LOEI (Registro Oficial Suplemento 417, 31/03/2011).' },
  { name: 'Teaching Career and Salary Scale Law (1990)', nameLocal: 'Ley de Carrera Docente y Escalafón del Magisterio Nacional', instrument: { type: 'law', reference: 'Registro Oficial 501, 16/08/1990' }, yearStart: 1990, yearEnd: 2011, active: false, types: ['teacher-reform'], pops: ['teachers'], summary: 'Regulated the teaching career and salary scale of the national teaching corps until the 2011 education law repealed it.', yearUrl: LOEI, yearExpect: ["Ley de Carrera Docente y Escalafón del Magisterio publicada en el Registro Oficial 501 del 16 de agosto de 1990"], statusUrl: LOEI, statusExpect: ["Deróguese las siguientes normas y cuerpos legales", "Ley de Carrera Docente y Escalafón del Magisterio publicada en el Registro Oficial 501 del 16 de agosto de 1990"], note: 'Repealed by the second repeal clause of the LOEI (2011).' },
  { name: 'Law on Freedom of Education for Families (1994)', nameLocal: 'Ley de Libertad Educativa de las Familias del Ecuador', instrument: { type: 'law', reference: 'Ley 69, Registro Oficial Suplemento 540, 04/10/1994' }, yearStart: 1994, yearEnd: 2011, active: false, types: ['curriculum'], pops: ['early-childhood', 'primary', 'secondary'], summary: 'Added two weekly hours of religious and moral instruction, at parents\' choice, to public and private preschools and schools, taught by teachers certified by the religious body.', urls: [ARCHIVO + 'index.php/ley-1994-2008', ARCHIVO + 'uploads/r/repositorio-digital/2/1/c/21c6996486539dad98bc0013d4a3cde6b93d1d8f888c8f1392ae31c209ebc236/III-94-003.pdf'], yearUrl: LOEI, yearExpect: ["Ley de libertad educativa de las familias del Ecuador No. 69, publicada en el Registro Oficial -S No. 540 de 4 de octubre de 1994"], statusUrl: LOEI, statusExpect: ["Deróguese las siguientes normas y cuerpos legales", "Ley de libertad educativa de las familias del Ecuador No. 69, publicada en el Registro Oficial -S No. 540 de 4 de octubre de 1994"], note: 'Repealed by the fourth repeal clause of the LOEI (2011). Summary from Arts. 1 to 3 of the law (scanned original in the Asamblea archive, read by OCR).' },
  { name: 'Law on Education on Sexuality and Love (1998)', nameLocal: 'Ley sobre la Educación de la Sexualidad y el Amor', instrument: { type: 'law', reference: 'Ley 73, Registro Oficial 285, 1998' }, yearStart: 1998, yearEnd: 2011, active: false, types: ['curriculum', 'teacher-reform'], pops: ['early-childhood', 'primary', 'secondary', 'teachers'], summary: 'Made sexuality and love part of the curriculum across public and private schools, required parents and guidance staff to approve local adaptations, and required training for all teachers.', urls: [ARCHIVO + 'uploads/r/repositorio-digital/d/3/9/d393cf508da50de6113c76732e60dde3c8c1cbcee0ede23b80d46e502aea2095/II-98-110.pdf', ARCHIVO + 'index.php/ley-1995-2105', 'https://web.archive.org/web/20250527020259/https://educacion.gob.ec/wp-content/uploads/downloads/2019/02/INFORME-DE-JORNADAS-PREV-EMBARAZO.pdf'], yearUrl: ARCHIVO + 'ley-1997-2089', yearExpect: ["SOBRE LA EDUCACION DE LA SEXUALIDAD Y EL AMOR", "Registro Oficial:285", "03/04/1998"], statusUrl: LOEI, statusExpect: ["Deróguese las siguientes normas y cuerpos legales", "Ley de Educación sobre la sexualidad y el amor, publicada en el Registro Oficial No. 863 de 16 de enero de 1996"], note: 'A 1996 sexuality education bill was vetoed (Asamblea archive record I-96-007). The law was signed on 4 March 1998, promulgated on 20 March 1998 and published in Registro Oficial 285 (Asamblea archive record ley-1997-2089). The law number comes from a 2019 education ministry report (Wayback copy) that names it Ley 73 of 1998. The gazette day (27 March 1998 in the operator\'s ruling) is not confirmed: the Asamblea archive did not answer on 1 December 2026 and no official copy of Registro Oficial 285 was found, so the reference gives only the year. The third repeal clause of the LOEI (2011) repeals it under the citation Registro Oficial 863 of 16 January 1996. Summary from Arts. 1 to 8 of the scanned original, read by OCR.' },
  { name: 'Teachers\' Social Development Law (1996)', nameLocal: 'Ley de Desarrollo Social del Magisterio', instrument: { type: 'law', reference: 'Registro Oficial 988, 15/07/1996' }, yearStart: 1996, yearEnd: 2011, active: false, types: ['teacher-reform'], pops: ['teachers'], summary: 'Created a fund for approved training, health, childcare and productive projects for working and retired public teachers, with tax credits capped at 10% of the previous year’s income tax.', urls: ['https://sinfonicadeloja.gob.ec/documentos/rendicion/Registro_Oficial_Creacion_OSL.pdf'], yearUrl: LOEI, yearExpect: ["Ley de Desarrollo Social del Magisterio, publicada en el RO 988 de 15 de julio de 1996"], statusUrl: LOEI, statusExpect: ["Deróguese las siguientes normas y cuerpos legales", "Ley de Desarrollo Social del Magisterio, publicada en el RO 988 de 15 de julio de 1996"], note: 'Repealed by the eighth repeal clause of the LOEI (2011). The law\'s own text was not found; the summary comes from its 1997 regulation (Decreto 668-A, Registro Oficial Suplemento 183, 29/10/1997, scanned and read by OCR), which sets out the fund, its executive commission and the tax deduction the law created.' },
  { name: 'Organic Law on Higher Education (2000)', nameLocal: 'Ley Orgánica de Educación Superior', instrument: { type: 'law', reference: 'Registro Oficial 77, 15/05/2000' }, yearStart: 2000, yearEnd: 2010, active: false, types: ['governance'], pops: ['tertiary'], summary: 'Governed higher education until the 2010 Organic Law on Higher Education repealed and replaced it.', yearUrl: LOES_CES, yearExpect: ["Se deroga la Ley Orgánica de Educación Superior, publicada en el Registro Oficial 77 de 15 de mayo de 2000"], statusUrl: LOES_CES, statusExpect: ["Se deroga la Ley Orgánica de Educación Superior, publicada en el Registro Oficial 77 de 15 de mayo de 2000"], note: 'Repealed by the first repeal clause of the 2010 LOES.' },
  { name: 'Law on Education for Democracy (2006)', nameLocal: 'Ley de Educación para la Democracia', instrument: { type: 'law', reference: 'Ley 2006-61, Registro Oficial 402, 22/11/2006' }, yearStart: 2006, yearEnd: 2011, active: false, types: ['curriculum'], pops: ['primary', 'secondary'], summary: 'Made civic education part of basic, upper secondary and vocational study and required schools to offer civics or citizenship, national affairs and environmental education in the last two years of upper secondary.', urls: [RO402], yearUrl: LOEI, yearExpect: ["Ley de educación para la democracia, publicada en el registro oficial 402 del 22 de noviembre del 2006"], statusUrl: LOEI, statusExpect: ["Deróguese las siguientes normas y cuerpos legales", "Ley de educación para la democracia, publicada en el registro oficial 402 del 22 de noviembre del 2006"], note: 'Repealed by the fifth repeal clause of the LOEI (2011). Summary from Arts. 1 to 5 of the law in Registro Oficial 402.' },
  { name: 'Law creating the National University of Education (UNAE)', nameLocal: 'Ley de Creación de la Universidad Nacional de Educación', acronym: 'UNAE', instrument: { type: 'law', reference: 'Registro Oficial Suplemento 147, 19/12/2013' }, yearStart: 2013, active: true, types: ['teacher-reform', 'governance'], pops: ['tertiary', 'teachers'], summary: 'Creates a public university in Azogues to train teachers and education professionals, as the 2008 Constitution required.', yearUrl: 'https://unae.edu.ec/wp-content/uploads/2020/01/LEY-DE-CREACI%c3%93N-DE-LA-UNIVERSIDAD-NACIONAL-DE-EDUCACI%c3%93N-UNAE.pdf', yearExpect: ["Registro Oficial Suplemento 147 de 19-dic.-2013", "Disposición Transitoria Vigésima de la Constitución"], urls: ['https://unae.edu.ec/inicio/'], statusUrl: 'https://unae.edu.ec/wp-content/uploads/2025/01/resoluciOn-se-003-no.-004-2025-csu-signed-signed.pdf', statusExpect: ["RESOLUCIÓN-SE-003-No.-004-2025-CSU", "numeral 2 artículo 4 de la Ley de Creación de la Universidad Nacional de Educación", "a los diez días del mes de enero de dos mil veinte y cinco"], note: 'Year from the university\'s own copy of the law (reformed 2018). Status from a resolution of the university\'s governing council of 10 January 2025 that applies Art. 4 of the law.' },
  { name: 'Organic Law on School Feeding', nameLocal: 'Ley Orgánica de Alimentación Escolar', instrument: { type: 'law', reference: 'Registro Oficial Segundo Suplemento 187, 21/04/2020' }, yearStart: 2020, active: true, types: ['school-feeding'], pops: ['early-childhood', 'primary', 'secondary'], summary: 'Guarantees school-age children and adolescents in the national education system the right to sustainable food and nutrition through school feeding.', urls: ['https://www.asambleanacional.gob.ec/es/contenido/ley-organica-de-alimentacion-escolar'], yearUrl: 'https://faolex.fao.org/docs/pdf/ecu213672.pdf', yearExpect: ["Ley Orgánica de Alimentación Escolar", "Registro Oficial No. 187 de 21 de abril de 2020"], statusUrl: 'https://esacc.corteconstitucional.gob.ec/storage/api/v1/10_DWL_FL/eyJjYXJwZXRhIjoicm8iLCJ1dWlkIjoiOGUzZTZmY2ItZWViZC00NjhlLWFmNGYtNDNkNmUyMzRjNjFmLnBkZiJ9', statusExpect: ['Ley Orgánica de Alimentación Escolar', 'MINEDUC-MINEDUC-2024-00058-A'], note: 'A December 2025 gazette issue applies the School Feeding Law when amending the 2024 rules governing school meal provision.' },
  { name: 'Rules on blended and distance formal education (Acuerdo 2025-00024)', nameLocal: 'Acuerdo Ministerial MINEDUC-MINEDUC-2025-00024-A', instrument: { type: 'decree', reference: 'Acuerdo MINEDUC-MINEDUC-2025-00024-A, Registro Oficial 75, 07/07/2025' }, yearStart: 2025, yearEnd: 2026, active: false, types: ['access'], pops: ['primary', 'secondary'], summary: 'Regulated blended and distance schooling for school-age children and teens, including those who had not finished school, and required school enrollment and a qualified tutor for formal learning at home.', urls: [s('acuerdo_2025-00024_normativa_modalidad_semipresencial_y_a_distancia.pdf')], yearUrl: RO75, yearExpect: ["MINEDUC-MINEDUC-2025-00024-A Se expide la", "Lunes 7 de julio de 2025"], statusUrl: RO268, statusExpect: ["Deróguense el Acuerdo Ministerial Nro. MINEDUC-MINEDUC-2025-00024-A de 23 de junio de 2025", "Lunes 20 de abril de 2026"], note: 'Issued 23 June 2025; replaced Acuerdo 2023-00069 (SITEAL nid 4783). Repealed by Acuerdo MINEDEC-MINEDEC-2026-00023-A of 6 April 2026 (Registro Oficial Suplemento 268, 20 April 2026), in force from its signing.' },
  { name: 'Rules on access, learning and completion for students with disabilities (Acuerdo 2025-00028)', nameLocal: 'Acuerdo Ministerial MINEDUC-MINEDUC-2025-00028-A', instrument: { type: 'decree', reference: 'Acuerdo MINEDUC-MINEDUC-2025-00028-A, Registro Oficial 109, 25/08/2025' }, yearStart: 2025, active: true, types: ['inclusive-ed'], pops: ['all'], summary: 'Sets how students with disabilities of every age enroll, stay, learn, take part, are promoted and graduate in the national education system, with support from inclusion teachers.', yearUrl: RO109, yearExpect: ["MINEDUC-MINEDUC-2025-00028-A Se expide la", "Lunes 25 de agosto de 2025"], statusUrl: RO109, statusExpect: ["MINEDUC-MINEDUC-2025-00028-A Se expide la", "Deróguese el Acuerdo Ministerial Nro. MINEDUC-MINEDUC-2021-00061-A"], note: 'Issued in August 2025; repeals Acuerdo 2021-00061. No repeal found.' },
  { name: 'Rules on blended and distance formal education (Acuerdo 2026-00023)', nameLocal: 'Acuerdo Ministerial MINEDEC-MINEDEC-2026-00023-A', instrument: { type: 'decree', reference: 'Acuerdo MINEDEC-MINEDEC-2026-00023-A, 06/04/2026, Registro Oficial Suplemento 268, 20/04/2026' }, yearStart: 2026, active: true, types: ['access'], pops: ['primary', 'secondary'], summary: 'Regulates blended and distance schooling for school-age children and teens in schools of all funding types and requires school approval of home study and teaching plans.', yearUrl: RO268, yearExpect: ["MINEDEC-MINEDEC-2026-00023-A", "a los 06 día(s) del mes de Abril de dos mil veintiséis", "Lunes 20 de abril de 2026"], statusUrl: RO268, statusExpect: ["MINEDEC-MINEDEC-2026-00023-A", "Se expide la Normativa que regula la implementación de las modalidades semipresencial y a distancia de la educación formal para niñas, niños y adolescentes en edad escolar", "El presente instrumento legal entrará en vigencia a partir de su expedición"], note: 'Signed 6 April 2026 and in force from signing; replaces Acuerdo 2025-00024, which it repeals. Issued in 2026 with no repeal found, so its own text is the status source. Its technical rules apply from the 2026-2027 school year.' },

  // National policies and founding instruments through 1969.
  {
    name: "Founding of the National Polytechnic School",
    nameLocal: "Decreto de creación de la Escuela Politécnica Nacional",
    instrument: { type: "decree", reference: "Decreto de la Convención Nacional de 30 de agosto de 1869" },
    yearStart: 1869,
    yearEnd: 1876,
    active: false,
    types: ["higher-ed-access", "tvet"],
    pops: ["tertiary"],
    summary: "Established a school for advanced scientific and technical instruction and research.",
    yearUrl: "https://www.epn.edu.ec/historia/",
    yearExpect: ["1869", "Se funda la Escuela Politécnica Nacional mediante Decreto de la Convención Nacional del Ecuador"],
    statusUrl: "https://www.epn.edu.ec/historia/",
    statusExpect: ["1876", "Cesa sus actividades debido a desavenencias políticas y administrativas"],
    note: "The institution’s official timeline records closure on September 15, 1876 and a later refounding by decree in 1935.",
  },
  {
    name: "Higher Education Law (1925)",
    nameLocal: "Ley de Educación Superior",
    instrument: { type: "decree", reference: "Decreto de la Junta de Gobierno Provisional de 06/10/1925" },
    yearStart: 1925,
    yearEnd: 1937,
    active: false,
    types: ["governance"],
    pops: ["tertiary"],
    summary: "Recognized the autonomy of the country’s universities in their technical and administrative operation.",
    urls: ["https://repositorio.uce.edu.ec/archivos/mrpallasco/VIDI-2026/nov-2026/1.Estatuto.pdf"],
    yearUrl: "https://revistadigital.uce.edu.ec/index.php/anales/article/download/1352/1320",
    yearExpect: ["mediante decreto del día 6 octubre de 1925, la Ley de Educación Superior", "en cuyo artículo 2 se reconoce la autonomía de las universidades"],
    statusUrl: "https://revistadigital.uce.edu.ec/index.php/anales/article/download/1352/1320",
    statusExpect: ["7 de junio de 1937, expidió otra Ley de Educación Superior", "mantiene los mismos términos constantes en la Ley de 1925"],
    note: "Recovered (round 6 second read), renamed from the held row on Central University autonomy (old id ecuador-autonomia-de-la-universidad-central-del-ecuador-1925) to the instrument that granted it. Anales de la Universidad Central del Ecuador (2015) dates the Higher Education Law to a decree of the Provisional Government Junta of 6 October 1925, with autonomy in article 2, and says Federico Páez issued another Higher Education Law by supreme decree of 7 June 1937. The current UCE statute dates the university's full technical and administrative autonomy to 1925.",
  },
  {
    name: "Reopening of the National Polytechnic School",
    nameLocal: "Decreto de reapertura de la Escuela Politécnica Nacional",
    instrument: { type: "decree", reference: "Decreto de 28 de febrero de 1935" },
    yearStart: 1935,
    types: ["higher-ed-access", "tvet"],
    pops: ["tertiary"],
    yearUrl: "https://www.epn.edu.ec/historia/",
    yearExpect: ["1935", "decreta la reapertura de la institución"],
    note: "The EPN’s 2025 reporting gives the 1935 reopening decree and identifies the 1946 act as a change of name. It provides no disposition establishing that the later act replaced the reopening decree.",
  },
  {
    name: "Founding of the Polytechnic School of the Coast",
    nameLocal: "Decreto Ejecutivo No. 1664",
    acronym: "ESPOL",
    instrument: { type: "decree", reference: "Decreto Ejecutivo No. 1664, Registro Oficial No. 663" },
    yearStart: 1958,
    active: true,
    types: ["higher-ed-access", "tvet"],
    pops: ["tertiary"],
    summary: "Establishes a public polytechnic in Guayaquil for higher education and research in the sciences and engineering.",
    yearUrl: "https://www.dspace.espol.edu.ec/bitstream/123456789/16419/1/DECRETO%20DE%20CREACION%20DE%20LA%20ESPOL.pdf",
    yearExpect: ["DECRETO EJECUTIVO No. 1664", "29 de octubre de 1958"],
    statusUrl: "https://www.dspace.espol.edu.ec/bitstream/123456789/67350/8/Res.%2026-01-008%2C%20Informe%20de%20viaje%20Steeven%20Verdezoto%2C%20FICT.pdf",
    statusExpect: ["1664", "26-01-008", "Escuela Superior Politécnica del Litoral"],
    note: "The decree was signed in October 1958 and specified that teaching would start in the 1959-1960 academic year.",
  },
  {
    name: "National Mass Literacy and Adult Education Plan 1963-1977",
    nameLocal: "Plan Nacional Masivo de Alfabetización y Educación de Adultos (1963-1977)",
    instrument: { type: "plan" },
    yearStart: 1963,
    yearEnd: 1977,
    active: false,
    types: ["adult-ed", "access"],
    pops: ["all"],
    summary: "Organized a state-led adult literacy effort with schoolteachers and final-year secondary students as instructors.",
    yearUrl: "https://siteal.iiep.unesco.org/sites/default/files/sit_accion_files/pro.edba_.joyad_.ec_0238.pdf",
    yearExpect: ["Plan Nacional Masivo de Alfabetización y Educación de Adultos (1963-1977)"],
    statusUrl: "https://siteal.iiep.unesco.org/sites/default/files/sit_accion_files/pro.edba_.joyad_.ec_0238.pdf",
    statusExpect: ["que duró 14 años"],
    note: "The Ministry of Education’s program history identifies the start and actual duration of the earlier national adult literacy plan.",
  },
  {
    name: "Ecuadorian Vocational Training Service",
    nameLocal: "Servicio Ecuatoriano de Capacitación Profesional",
    acronym: "SECAP",
    instrument: { type: "program", reference: "Decreto Supremo No. 1207; Decreto Supremo No. 2928" },
    yearStart: 1966,
    yearEnd: 1999,
    active: false,
    types: ["tvet", "adult-ed"],
    pops: ["all"],
    summary: "Provided vocational training for workers until a March 1999 decree abolished the service, which a separate decree restored that November.",
    yearUrl: "https://www.secap.gob.ec/wp-content/uploads/2026/02/1.-PLAN-ESTRATEGICO-SECAP-aprobado.pdf",
    yearExpect: ["1207", "1966", "Servicio Ecuatoriano de Capacitación Profesional"],
    statusUrl: "https://www.secap.gob.ec/wp-content/uploads/2026/02/1.-PLAN-ESTRATEGICO-SECAP-aprobado.pdf",
    statusExpect: ["El SECAP fue suprimido por Decreto Ejecutivo No. 683", "16 de marzo de 1999", "restaurado por Decreto Ejecutivo No. 1494"],
    note: "The 2025-2029 strategic plan documents formal suppression and restoration in 1999. The entry dates the original service through its suppression.",
  },
  {
    name: "Experimental Functional Literacy Pilot",
    nameLocal: "Proyecto Piloto Experimental de Alfabetización Funcional",
    instrument: { type: "program" },
    yearStart: 1967,
    yearEnd: 1972,
    active: false,
    types: ["adult-ed", "tvet"],
    pops: ["all"],
    summary: "Piloted adult literacy tied to work through cooperation between the Ministry of Education, UNESCO and the United Nations Development Programme.",
    yearUrl: "https://siteal.iiep.unesco.org/sites/default/files/sit_accion_files/pro.edba_.joyad_.ec_0238.pdf",
    yearExpect: ["Proyecto Piloto Experimental de Alfabetización Funcional (1967-1972)"],
    statusUrl: "https://siteal.iiep.unesco.org/sites/default/files/sit_accion_files/pro.edba_.joyad_.ec_0238.pdf",
    statusExpect: ["Proyecto Piloto Experimental de Alfabetización Funcional (1967-1972)", "ciclo de post alfabetización"],
    note: "The ministry’s retrospective dates the implementation period and reports participation and follow-up after the trial.",
  },

  // Round 7 additions
  {
    name: "First Education Project",
    nameLocal: "Crédito AIF 124-EC",
    instrument: { type: "program", reference: "Crédito AIF 124-EC" },
    yearStart: 1968,
    yearEnd: 1981,
    active: false,
    types: ["infrastructure", "tvet", "teacher-reform"],
    pops: ["secondary", "teachers"],
    summary: "Financed classrooms and equipment for general secondary, agricultural, technical and teacher-training schools.",
    yearUrl: "https://documents1.worldbank.org/curated/en/651131468914947532/pdf/multi0page.pdf",
    yearExpect: ["ECUADOR FIRST EDUCATION PROJECT", "approval was obtained in June, 1968"],
    statusUrl: "https://documents1.worldbank.org/curated/en/651131468914947532/pdf/multi0page.pdf",
    statusExpect: ["Closing Date", "04/30/81"],
    note: "The audit distinguishes board approval on June 18, 1968 from signature on June 27 and reports the final credit closing in 1981. The project index gives the signature date as approval and an earlier closing date.",
  },
  {
    name: "Higher Education Law (1970)",
    nameLocal: "Ley de Educación Superior",
    instrument: { type: "law", reference: "Registro Oficial 136, 07/01/1971" },
    yearStart: 1970,
    yearEnd: 1982,
    active: false,
    types: ["governance", "higher-ed-access"],
    pops: ["tertiary"],
    summary: "Introduced undergraduate admissions limits and gave a national council power to close or reorganize universities and polytechnic schools.",
    yearUrl: "https://revistadigital.uce.edu.ec/index.php/anales/article/download/1352/1320",
    yearExpect: ["Ley de Educación Superior que expidió en diciembre de 1970"],
    statusUrl: "https://revistadigital.uce.edu.ec/index.php/anales/article/download/1352/1320",
    statusExpect: ["Esta Ley, que reemplazaba a la de 1971", "Registro Oficial N° 243 de 14 de mayo de 1982"],
    note: "The legal history dates issuance to December 1970 and calls it the 1971 law when discussing the successor. The university press bibliography identifies the January 1971 gazette.",
  },
  {
    name: "First Vocational Training Project",
    nameLocal: "Préstamo BIRF 1157-EC",
    instrument: { type: "program", reference: "Préstamo BIRF 1157-EC" },
    yearStart: 1975,
    yearEnd: 1983,
    active: false,
    types: ["tvet", "infrastructure"],
    pops: ["rural"],
    summary: "Financed vocational training centers in Guayaquil and Quito and mobile training units for rural communities.",
    yearUrl: "https://search.worldbank.org/api/v2/projects?format=json&id=P007048&fl=id,project_name,boardapprovaldate,closingdate,status,project_abstract,countryshortname",
    yearExpect: ["P007048", "1975-05-22"],
    statusUrl: "https://documents1.worldbank.org/curated/en/341651468915033058/pdf/multi-page.pdf",
    statusExpect: ["Loans were closed in June 1983 and December 1990, respectively"],
  },
  {
    name: "Secondary Technical Education Project",
    nameLocal: "Educación Técnica a Nivel Medio",
    instrument: { type: "program", reference: "BID EC0095" },
    yearStart: 1980,
    active: false,
    types: ["tvet"],
    pops: ["secondary"],
    summary: "Financed technical education at the secondary level.",
    yearUrl: "https://data.iadb.org/api/3/action/datastore_search?resource_id=dfa0c412-6570-4375-9ee1-267bdb39070e&filters=%7B%22oper_num%22%3A%22EC0095%22%7D",
    yearExpect: ["EC0095", "1980-03-20"],
    statusUrl: "https://data.iadb.org/api/3/action/datastore_search?resource_id=dfa0c412-6570-4375-9ee1-267bdb39070e&filters=%7B%22oper_num%22%3A%22EC0095%22%7D",
    statusExpect: ["EC0095", "\"publc_sts_nm\":\"Cerrado\""],
    note: "The IDB project record confirms approval and closure. It gives no closure date.",
  },
  {
    name: "Jaime Roldós Aguilera National Literacy Program",
    nameLocal: "Programa Nacional de Alfabetización “Jaime Roldós Aguilera”",
    instrument: { type: "program" },
    yearStart: 1980,
    yearEnd: 1984,
    active: false,
    types: ["adult-ed", "indigenous-ed"],
    pops: ["rural", "indigenous"],
    summary: "Provided literacy instruction for youth and adults, prioritized rural areas and offered instruction in Kichwa.",
    yearUrl: "https://siteal.iiep.unesco.org/sites/default/files/sit_accion_files/pro.edba_.joyad_.ec_0238.pdf",
    yearExpect: ["Programa Nacional de Alfabetización “Jaime Roldós Aguilera” (1980-1984)"],
    statusUrl: "https://siteal.iiep.unesco.org/sites/default/files/sit_accion_files/pro.edba_.joyad_.ec_0238.pdf",
    statusExpect: ["los 4 años que duró el Programa", "Entre 1984 y 1988"],
  },
  {
    name: "Universities and Polytechnic Schools Law (1982)",
    nameLocal: "Ley de Universidades y Escuelas Politécnicas",
    instrument: { type: "law", reference: "Registro Oficial 243, 14/05/1982" },
    yearStart: 1982,
    yearEnd: 2000,
    active: false,
    types: ["governance"],
    pops: ["tertiary"],
    summary: "Recognized university autonomy and the inviolability of university premises and set the legal framework for universities and polytechnic schools.",
    yearUrl: "https://revistadigital.uce.edu.ec/index.php/anales/article/download/1352/1320",
    yearExpect: ["Ley de Universidades y Escuelas Politécnicas", "Registro Oficial N° 243 de 14 de mayo de 1982"],
    statusUrl: "https://revistadigital.uce.edu.ec/index.php/anales/article/download/1352/1320",
    statusExpect: ["En el año 2000, el Congreso Nacional expide una nueva Ley de Educación Superior"],
    urls: [ARCHIVO + "index.php/ley-1981-1983"],
    note: "The legal history identifies the 1982 university law and the 2000 higher education law governing the same institutions. The latter established a broader higher education system.",
  },
  {
    name: "Second Vocational Training Project",
    nameLocal: "Préstamo BIRF 2171-EC",
    instrument: { type: "program", reference: "Préstamo BIRF 2171-EC" },
    yearStart: 1982,
    yearEnd: 1990,
    active: false,
    types: ["tvet", "infrastructure"],
    pops: ["all"],
    summary: "Expanded the national vocational training network through new centers, mobile units, instructor training and equipment.",
    yearUrl: "https://search.worldbank.org/api/v2/projects?format=json&id=P007065&fl=id,project_name,boardapprovaldate,closingdate,status,project_abstract,countryshortname",
    yearExpect: ["P007065", "1982-06-03"],
    statusUrl: "https://documents1.worldbank.org/curated/en/434921468233706080/pdf/multi-page.pdf",
    statusExpect: ["was finally set for December 31, 1990"],
  },
  {
    name: "Rural Primary Education Project",
    nameLocal: "Educación Primaria Rural",
    instrument: { type: "program", reference: "BID EC0120" },
    yearStart: 1984,
    active: false,
    types: ["access"],
    pops: ["primary", "rural"],
    summary: "Financed a primary education project for rural communities.",
    yearUrl: "https://data.iadb.org/api/3/action/datastore_search?resource_id=dfa0c412-6570-4375-9ee1-267bdb39070e&filters=%7B%22oper_num%22%3A%22EC0120%22%7D",
    yearExpect: ["EC0120", "1984-09-26"],
    statusUrl: "https://data.iadb.org/api/3/action/datastore_search?resource_id=dfa0c412-6570-4375-9ee1-267bdb39070e&filters=%7B%22oper_num%22%3A%22EC0120%22%7D",
    statusExpect: ["EC0120", "\"publc_sts_nm\":\"Cerrado\""],
    note: "The IDB project record confirms approval and closure. It gives no closure date.",
  },
  {
    name: "Ministry of Education and Culture Literacy Program",
    nameLocal: "Programa de Alfabetización del Ministerio de Educación y Cultura",
    instrument: { type: "program" },
    yearStart: 1984,
    yearEnd: 1988,
    active: false,
    types: ["adult-ed"],
    pops: ["all"],
    summary: "Placed adult literacy instruction under the ministry’s directorate for compensatory education and learning outside regular schools.",
    yearUrl: "https://siteal.iiep.unesco.org/sites/default/files/sit_accion_files/pro.edba_.joyad_.ec_0238.pdf",
    yearExpect: ["Programa de Alfabetización del Ministerio de Educación y Cultura.- Entre 1984 y 1988"],
    statusUrl: "https://siteal.iiep.unesco.org/sites/default/files/sit_accion_files/pro.edba_.joyad_.ec_0238.pdf",
    statusExpect: ["Entre 1984 y 1988", "Campaña Nacional de Alfabetización “Monseñor Leonidas Proaño” (1988-1989)"],
  },
  {
    name: "Technical and Vocational Education Program",
    nameLocal: "Programa de Educación Técnico Vocacional",
    instrument: { type: "program", reference: "BID EC0128" },
    yearStart: 1986,
    active: false,
    types: ["tvet"],
    pops: ["all"],
    summary: "Financed technical and vocational education.",
    yearUrl: "https://data.iadb.org/api/3/action/datastore_search?resource_id=dfa0c412-6570-4375-9ee1-267bdb39070e&filters=%7B%22oper_num%22%3A%22EC0128%22%7D",
    yearExpect: ["EC0128", "1986-09-03"],
    statusUrl: "https://data.iadb.org/api/3/action/datastore_search?resource_id=dfa0c412-6570-4375-9ee1-267bdb39070e&filters=%7B%22oper_num%22%3A%22EC0128%22%7D",
    statusExpect: ["EC0128", "\"publc_sts_nm\":\"Cerrado\""],
    note: "The IDB project record confirms approval and closure. It gives no closure date.",
  },
  {
    name: "Monsignor Leonidas Proaño National Literacy Campaign",
    nameLocal: "Campaña Nacional de Alfabetización “Monseñor Leonidas Proaño”",
    instrument: { type: "program" },
    yearStart: 1988,
    yearEnd: 1989,
    active: false,
    types: ["adult-ed", "indigenous-ed"],
    pops: ["all"],
    summary: "Organized Spanish and Kichwa literacy circles and trained upper secondary students to teach in their communities.",
    yearUrl: "https://siteal.iiep.unesco.org/sites/default/files/sit_accion_files/pro.edba_.joyad_.ec_0238.pdf",
    yearExpect: ["Campaña Nacional de Alfabetización “Monseñor Leonidas Proaño” (1988-1989)"],
    statusUrl: "https://siteal.iiep.unesco.org/sites/default/files/sit_accion_files/pro.edba_.joyad_.ec_0238.pdf",
    statusExpect: ["La Campaña concluyó con el Encuentro Nacional de Alfabetizadores Estudiantiles", "Campaña Nacional de Alfabetización “Monseñor Leonidas Proaño” (1988-1989)"],
    note: "The ministry’s retrospective dates the campaign from its 1988 launch through the 1989 completion.",
  },
  {
    name: "Basic Education Program I",
    nameLocal: "Programa de Educación Básica I",
    instrument: { type: "program", reference: "BID EC0035" },
    yearStart: 1989,
    active: false,
    types: ["access"],
    pops: ["primary"],
    summary: "Financed improvements in basic education under an education-sector investment loan.",
    yearUrl: "https://data.iadb.org/api/3/action/datastore_search?resource_id=dfa0c412-6570-4375-9ee1-267bdb39070e&filters=%7B%22oper_num%22%3A%22EC0035%22%7D",
    yearExpect: ["EC0035", "1989-12-20"],
    statusUrl: "https://data.iadb.org/api/3/action/datastore_search?resource_id=dfa0c412-6570-4375-9ee1-267bdb39070e&filters=%7B%22oper_num%22%3A%22EC0035%22%7D",
    statusExpect: ["EC0035", "\"publc_sts_nm\":\"Cerrado\""],
    note: "The IDB project record confirms approval and closure. It gives no closure date.",
  },
  {
    name: "First Social Development Project (Education and Training)",
    nameLocal: "Educación Básica: Proyecto de Desarrollo, Eficiencia y Calidad",
    instrument: { type: "program", reference: "Préstamo BIRF 3425-EC" },
    yearStart: 1991,
    yearEnd: 1999,
    active: false,
    types: ["access", "governance", "adult-ed"],
    pops: ["primary", "low-income"],
    summary: "Funded urban basic education through teaching materials, school networks and teacher training, and supported adult training before that component was curtailed in 1997.",
    yearUrl: "https://search.worldbank.org/api/v2/projects?format=json&id=P007107&fl=id,project_name,boardapprovaldate,closingdate,status,project_abstract,countryshortname",
    yearExpect: ["P007107", "1991-12-17"],
    statusUrl: "https://documents1.worldbank.org/curated/en/226251468026428860/pdf/multi-page.pdf",
    statusExpect: ["The loan was closed December 31, 1999", "EB-PRODEC"],
  },
  {
    name: "Education Quality Improvement Project (Redes Amigas)",
    nameLocal: "Mejoramiento de la Calidad de la Educación",
    instrument: { type: "program", reference: "BID EC0125" },
    yearStart: 1998,
    active: false,
    types: ["governance", "access"],
    pops: ["primary", "rural"],
    summary: "Supported rural basic education through school networks and greater local responsibility for service delivery.",
    yearUrl: "https://data.iadb.org/api/3/action/datastore_search?resource_id=dfa0c412-6570-4375-9ee1-267bdb39070e&filters=%7B%22oper_num%22%3A%22EC0125%22%7D",
    yearExpect: ["EC0125", "1998-11-11"],
    statusUrl: "https://data.iadb.org/api/3/action/datastore_search?resource_id=dfa0c412-6570-4375-9ee1-267bdb39070e&filters=%7B%22oper_num%22%3A%22EC0125%22%7D",
    statusExpect: ["EC0125", "\"publc_sts_nm\":\"Cerrado\""],
    note: "The IDB project record confirms approval and closure. It gives no closure date.",
  },
  {
    name: "Support for Universal Basic Education",
    nameLocal: "Apoyo a la Universalización de la Educación Básica",
    instrument: { type: "program", reference: "BID EC-L1018" },
    yearStart: 2007,
    active: false,
    types: ["access", "governance"],
    pops: ["primary"],
    summary: "Financed the strategy to universalize ten years of basic education, focused on border, rural and poor urban areas, to improve the quality, equity and efficiency of schooling.",
    yearUrl: "https://data.iadb.org/api/3/action/datastore_search?resource_id=dfa0c412-6570-4375-9ee1-267bdb39070e&filters=%7B%22oper_num%22%3A%22EC-L1018%22%7D",
    yearExpect: ["EC-L1018", "2007-11-28"],
    statusUrl: "https://data.iadb.org/api/3/action/datastore_search?resource_id=dfa0c412-6570-4375-9ee1-267bdb39070e&filters=%7B%22oper_num%22%3A%22EC-L1018%22%7D",
    statusExpect: ["EC-L1018", "\"publc_sts_nm\":\"Cerrado\""],
    note: "The IDB project record confirms approval and closure. It gives no closure date.",
  },
  {
    name: "School Reform in Targeted Circuits Project",
    nameLocal: "Proyecto Apoyo a la Reforma Educativa en los Circuitos Focalizados",
    instrument: { type: "program", reference: "Préstamo BIRF 8542-EC" },
    yearStart: 2015,
    yearEnd: 2022,
    active: false,
    types: ["access", "infrastructure", "inclusive-ed"],
    pops: ["early-childhood", "primary", "secondary"],
    summary: "Financed school infrastructure, teacher development and services for students with disabilities in selected circuits.",
    yearUrl: "https://search.worldbank.org/api/v2/projects?format=json&id=P152096&fl=id,project_name,boardapprovaldate,closingdate,status,project_abstract,countryshortname",
    yearExpect: ["P152096", "2015-10"],
    statusUrl: "https://documents1.worldbank.org/curated/en/099071023130030645/pdf/BOSIB00eef50f70870811709b8efeff1ef3.pdf",
    statusExpect: ["Actual Closing", "31-Dec-2022"],
    note: "The completion report lists actual closure in December 2022. The loan also financed management and inclusion services beyond the older Millennium Schools construction program.",
    acronym: "PARECF",
    urls: ["https://documents1.worldbank.org/curated/en/099092123190513644/pdf/P1520960bbc84f07f0a59e04485925d2c96.pdf"],
  },
  {
    name: "Sector Support for Quality Education",
    nameLocal: "Apoyo Sectorial para una Educación de Calidad en Ecuador",
    instrument: { type: "program", reference: "BID EC-L1155" },
    yearStart: 2016,
    active: false,
    types: ["access", "governance"],
    pops: ["primary", "secondary"],
    summary: "Financed education ministry programs to improve education quality, mainly continuing teacher training, in-class support for teachers and basic conditions for children to learn.",
    yearUrl: "https://data.iadb.org/api/3/action/datastore_search?resource_id=dfa0c412-6570-4375-9ee1-267bdb39070e&filters=%7B%22oper_num%22%3A%22EC-L1155%22%7D",
    yearExpect: ["EC-L1155", "2016-09-01"],
    statusUrl: "https://data.iadb.org/api/3/action/datastore_search?resource_id=dfa0c412-6570-4375-9ee1-267bdb39070e&filters=%7B%22oper_num%22%3A%22EC-L1155%22%7D",
    statusExpect: ["EC-L1155", "\"publc_sts_nm\":\"Cerrado\""],
    note: "The IDB project record confirms approval and closure. It gives no closure date.",
  },

  {
    name: "General Regulation of the Education Law (1985)",
    nameLocal: "Reglamento General de la Ley de Educación",
    instrument: { type: "decree", reference: "Decreto Ejecutivo 935, Registro Oficial Suplemento 226, 11/07/1985" },
    yearStart: 1985,
    yearEnd: 2012,
    active: false,
    types: ["governance"],
    pops: ["all"],
    summary: "Set the organization of the national school system and its out-of-school provision, and allocated education administration across central and provincial bodies.",
    yearUrl: "https://derechodelacultura.org/wp-content/uploads/2015/03/3_11_1_ecu_d_935_1985.pdf",
    yearExpect: ["Reglamento General de la Ley de Educación", "Decreto No. 935", "10 de Julio de 1985"],
    statusUrl: "https://educacionbilingue.gob.ec/wp-content/uploads/2023/02/REGLAMENTO-LOEI.pdf",
    statusExpect: ["Se derogan expresamente los siguientes cuerpos normativos", "Decreto Ejecutivo 935, publicado en Registro Oficial Suplemento 226"],
    note: "Decree 1241 expressly repealed Decree 935 when the new general regulation took effect in July 2012.",
  },
  {
    name: "General Regulation of the Intercultural Education Law (2012)",
    nameLocal: "Reglamento General a la Ley Orgánica de Educación Intercultural",
    instrument: { type: "decree", reference: "Decreto Ejecutivo 1241, Registro Oficial Suplemento 754, 26/07/2012" },
    yearStart: 2012,
    yearEnd: 2023,
    active: false,
    types: ["governance", "assessment"],
    pops: ["early-childhood", "primary", "secondary", "teachers"],
    summary: "Implemented the 2011 education law through rules on school governance, enrollment, student assessment and the teaching career.",
    yearUrl: "https://educacionbilingue.gob.ec/wp-content/uploads/2023/02/REGLAMENTO-LOEI.pdf",
    yearExpect: ["Número de Norma: 1241", "19 de julio del 2012"],
    statusUrl: "https://www.evaluacion.gob.ec/wp-content/uploads/lotaip/2023/Anexos_Marzo_2023/a/RGLOEI.pdf",
    statusExpect: ["Deróguese el Reglamento General a la Ley Orgánica de Educación Intercultural", "expedido mediante Decreto Ejecutivo No. 1241"],
  },
  {
    name: "General Regulation of the Intercultural Education Law (2023)",
    nameLocal: "Reglamento General a la Ley Orgánica de Educación Intercultural",
    instrument: { type: "decree", reference: "Decreto Ejecutivo 675, Registro Oficial Segundo Suplemento 254, 22/02/2023" },
    yearStart: 2023,
    active: true,
    types: ["governance", "access", "teacher-reform"],
    pops: ["early-childhood", "primary", "secondary", "teachers"],
    summary: "Regulates school governance, teaching careers and access to schooling, including enrollment for students without identification or school records.",
    yearUrl: "https://www.evaluacion.gob.ec/wp-content/uploads/lotaip/2023/Anexos_Marzo_2023/a/RGLOEI.pdf",
    yearExpect: ["DECRETO No. 675", "18 de febrero de 2023"],
    statusUrl: "https://siteal.iiep.unesco.org/sites/default/files/sit_accion_files/decreto_71-2025._reglamento_general_a_la_ley_organica_de_educacion_intercultural.pdf",
    statusExpect: ["Decreto Ejecutivo No. 675", "Refórmese en el Reglamento General a la Ley Orgánica de Educación Intercultural", "05 de agosto de 2025"],
    note: "Decree 71 of August 2025 amends the 2023 general regulation and replaces its Article 173 on access to public schooling.",
  },
];

await author({ country: 'ecuador', label, dup: DUP, drop: DROP, kept: K, gaps: G });
