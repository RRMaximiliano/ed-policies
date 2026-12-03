// Authoring table for Venezuela: node research/siteal/authoring/venezuela.mjs
// Writes research/siteal/{triage,entries,gaps,held}/venezuela.json through scripts/siteal/author.mjs,
// which refuses URLs that are not in research/siteal/sources/venezuela.json with status 200 and
// holds any row without a yearUrl or statusUrl.
//
// Source notes. The legislature, the supreme court and most ministry sites do not answer from
// outside Venezuela. The official gazette (gacetaoficial.gob.ve, issues from about 2010) answers over
// plain http but sends large PDFs slowly and often cuts them off; where it failed, the row cites the
// same gazette issue as copied by the law firm Travieso Evans. The Education Ministry (mppe.gob.ve),
// Fundayacucho, INCES and the El Sistema foundation load. The ministry published no Memoria y Cuenta
// for 2025 (Provea, 2026); its 2025 and 2026 news pages are the current status evidence used here.
import { author } from '../../../scripts/siteal/author.mjs';

const GO_43137 = 'https://www.traviesoevans.com/travieso/wp-content/uploads/gacetas/2025/05-mayo/2025-05-28-43137.pdf';
const GO_42951 = 'https://www.traviesoevans.com/travieso/wp-content/uploads/gacetas/2024/08-agosto/2024-08-28-42951.pdf';
const GO_42737 = 'https://www.traviesoevans.com/travieso/wp-content/uploads/gacetas/2023/10-octubre/2023-10-18-42737.pdf';
const GO_41515 = 'http://www.gacetaoficial.gob.ve/storage/2018/T028700026516-0-41.515_01-11-2018-000.pdf';
const GO_6737 = 'http://www.gacetaoficial.gob.ve/storage/2023/T028700041605-0-GOE_6.737-000.pdf';
const LOE_2009 = 'https://venezuela.justia.com/estatales/miranda/leyes/ley-organica-de-educacion-2009/gdoc';
const LOE_1980 = 'https://venezuela.justia.com/federales/leyes-organicas/ley-organica-de-educacion/gdoc';
const LOE_1980_OEI = 'https://web.archive.org/web/20070320224147/http://www.oei.es/quipu/venezuela/Ley_Org_Educ.pdf';
const INCES_2014 = 'https://siteal.iiep.unesco.org/sites/default/files/sit_accion_files/10213.pdf';
const VICTORIA = 'https://siteal.iiep.unesco.org/sites/default/files/sit_accion_files/vf.plan-victoria-bicentenaria-3.pdf';
const EPT_2003 = 'https://web.archive.org/web/20091214201851/http://www.oei.es/quipu/venezuela/Plan_EPT.pdf';

function label(url) {
  const h = new URL(url).hostname;
  if (h === "www.zaibertlegal.com") return "Zaibert Legal (gazette digest)";
  if (h === "www.simplifica.gob.ve") return "Gaceta Oficial (copy at Simplifica)";
  if (url.includes("/argentina/media/29436/")) return "UNICEF, regional review of reading and writing policies";
  if (h === "www.unicef.org") return "UNICEF Venezuela";
  if (h === "laprensademonagas.com") return "La Prensa de Monagas";
  if (h === "www.unacom.edu.ve") return "Universidad Nacional de las Comunas";
  if (h === "transparenciave.org") return "Presupuesto nacional de Venezuela (copy at Transparencia Venezuela)";
  if (h === "www.aporrea.org") return "Gaceta Oficial (copy at Aporrea)";
  if (h === "zonaeducativanuevaesparta.blogspot.com") return "Zona Educativa de Nueva Esparta";
  if (h === "chavezporsiempreiaepch.blogspot.com") return "Instituto Hugo Chávez (presidential broadcast transcript)";
  if (h === "noticiencias.ucv.ve") return "Universidad Central de Venezuela";
  if (h === "ve.scielo.org") return "Educere (SciELO Venezuela)";
  if (h === "data.iadb.org") return "Inter-American Development Bank";
  if (h === "tile.loc.gov") return "Gaceta Oficial (Library of Congress copy)";
  if (h === "www.upel.edu.ve") return "Universidad Pedagógica Experimental Libertador";
  if (h === "espacio.digital.upel.edu.ve") return "Universidad Pedagógica Experimental Libertador";
  if (h === "www.mincultura.gob.ve") return "Ministerio del Poder Popular para la Cultura";
  if (h === "www.revistas.upel.edu.ve") return "Universidad Pedagógica Experimental Libertador";
  if (h === "uba.edu.ve") return "Universidad Bicentenaria de Aragua";
  if (h === "docs.venezuela.justia.com") return "Gaceta Oficial (copy at Justia Venezuela)";
  if (h === "loeu.opsu.gob.ve") return "Oficina de Planificación del Sector Universitario";
  if (h === "sites.google.com") return "Universidad Nacional Abierta, Centro Local Aragua";
  if (h === "www.uv.es") return "Amerindia (copy at Universitat de València)";
  if (h === "revistas.uptc.edu.co") return "Revista Historia de la Educación Latinoamericana";
  if (h === "www.idpucv.net") return "Instituto de Derecho Público, Universidad Central de Venezuela";
  if (h === "vlexvenezuela.com") return "Tribunal Supremo de Justicia (copy at vLex)";
  if (h === "revistas.upel.edu.ve") return "Universidad Pedagógica Experimental Libertador";
  if (h === "servicio.bc.uc.edu.ve") return "Universidad de Carabobo";
  if (h === "www.viceacademico.uc.edu.ve") return "Universidad de Carabobo, Vicerrectorado Académico";
  if (h === "www.oas.org") return "Gaceta Oficial (copy at the OAS)";
  if (h === "www.cidep.online") return "Recopilación de Leyes y Decretos de Venezuela (CIDEP)";
  if (h === "bibliofep.fundacionempresaspolar.org") return "Diccionario de Historia de Venezuela, Fundación Empresas Polar";
  if (h.endsWith('gacetaoficial.gob.ve')) return 'Gaceta Oficial (Imprenta Nacional)';
  if (h.endsWith('traviesoevans.com')) return 'Gaceta Oficial (copy at Travieso Evans)';
  if (h.endsWith('mppe.gob.ve')) return 'Ministerio del Poder Popular para la Educación';
  if (h.endsWith('fundayacucho.gob.ve')) return 'Fundayacucho';
  if (h.endsWith('inces.gob.ve')) return 'INCES';
  if (h.endsWith('elsistema.org.ve')) return 'Fundación Musical Simón Bolívar';
  if (h.endsWith('ula.ve')) return 'Universidad de Los Andes';
  if (h.endsWith('ucv.ve')) return 'Universidad Central de Venezuela';
  if (h.endsWith('unearte.edu.ve')) return 'Universidad Nacional Experimental de las Artes';
  if (h === "www.gacetaoficialvenezuela.com") return "Gaceta Oficial (gazette index)";
  if (h === 'venezuela.justia.com') return 'Justia Venezuela';
  if (h === 'web.archive.org' && url.includes('oei.es')) return 'OEI (Internet Archive copy)';
  if (h === 'es.wikipedia.org') return 'Wikipedia';
  if (h === 'primicia.com.ve') return 'Primicia';
  if (h === 'faolex.fao.org') return 'FAOLEX (FAO)';
  if (h === 'siteal.iiep.unesco.org') return 'SITEAL (IIEP-UNESCO)';
  if (h === 'diariodelosandes.com') return 'Diario de Los Andes';
  throw new Error(`no label for ${url}`);
}

// ---------- triage ----------
// duplicateOf: an existing catalog id, or the nid of another kept SITEAL record.
const DUP = {
  589: ['venezuela-canaima-educativo', 'Content guide of the Canaima Educativo project; the documented Canaima entry covers the project.'],
  888: ['venezuela-misiones-educativas', 'Misión Ribas is one of the three missions in the documented Misiones Educativas entry.'],
  1118: ['venezuela-misiones-educativas', 'Misión Sucre is one of the three missions in the documented Misiones Educativas entry.'],
};
const DROP = {
  582: ['incidental', 'General child and adolescent protection law; education is one right among many.'],
  584: ['incidental', 'General national development plan 2013-2019 (Plan de la Patria).'],
  585: ['not-policy-instrument', 'Presidential campaign platform for 2013-2019, not a government instrument.'],
  586: ['incidental', 'Gender equality plan; education is one area.'],
  588: ['incidental', 'Full 1999 constitution; education articles are not a separate instrument.'],
  872: ['incidental', 'General disability law of 2007; education is one chapter.'],
  873: ['incidental', 'Law approving the Convention on the Rights of the Child.'],
  880: ['not-policy-instrument', 'Resolution that sets the curriculum for youth and adult upper secondary education (curriculum document).'],
  891: ['incidental', 'Science, technology and innovation plan 2005-2030; it does not govern education.'],
  1121: ['incidental', 'Law on women\'s right to a life free of violence.'],
  1122: ['incidental', 'Description of the national child rights council (IDENA), a child protection body.'],
  3322: ['incidental', 'Law on information technology in government (Infogobierno).'],
  3344: ['incidental', 'General national development plan 2019-2025.'],
  3968: ['incidental', 'Health ministry norm on sexual and reproductive health care.'],
  3969: ['incidental', 'Indigenous peoples law; intercultural education is one chapter.'],
  3970: ['not-policy-instrument', 'The SITEAL record holds Nicaragua\'s INATEC competency-based TVET model (its PDF is a Republic of Nicaragua document), not a Venezuelan instrument.'],
  4291: ['incidental', 'Science, technology and innovation law; it does not govern higher education.'],
  4718: ['incidental', 'Care system law; education is not its main purpose.'],
  4719: ['incidental', 'Indigenous languages law (language policy).'],
  4813: ['incidental', 'General national development plan 2025-2031.'],
  4815: ['incidental', 'General national development plan for 2025.'],
  4817: ['incidental', 'Disability agenda of the 2025 national plan; inclusive education is one item.'],
  4818: ['incidental', 'Afro-descendant agenda of the 2025 national plan; education is one item.'],
  4820: ['incidental', 'Women and gender equality agenda of the 2025 national plan; education is one item.'],
  4821: ['incidental', 'Youth agenda of the 2025 national plan; technical and university education is one item.'],
  4823: ['incidental', 'Indigenous peoples agenda of the 2025 national plan; intercultural bilingual education is one item.'],
  4825: ['incidental', 'National science, technology and innovation prizes.'],
  5080: ['incidental', 'Disability inclusion law of 2024; education is one chapter.'],
  5272: ['incidental', 'Integral care law for people with autism; education is one of several aims.'],
  5273: ['incidental', 'Law on preventing child sexual abuse; schools are one setting.'],
  5274: ['incidental', 'National artificial intelligence plan 2025-2031.'],
  5276: ['incidental', 'Science, technology and innovation mission; it does not govern education.'],
};

// ---------- kept SITEAL records ----------
// yearUrl: creating instrument or an official history that shows yearStart. statusUrl: repeal or
// replacement for ended rows; a current law citation, a current program page or 2025-2026 ministry
// news for active rows. A row without either is held.
const K = [
  { nid: 583, name: 'Organic Education Law (2009)', nameLocal: 'Ley Orgánica de Educación', acronym: 'LOE', instrument: { type: 'law', reference: 'Gaceta Oficial 5.929 Extraordinario, 15/08/2009' }, yearStart: 2009, active: true, types: ['governance'], pops: ['all'], summary: 'Sets the principles, rights and duties that govern education and the organization of the national education system, and repeals the 1980 Organic Education Law.', urls: ['https://www.mppe.gob.ve/marco-legal/'], yearUrl: LOE_2009, yearExpect: ['Ley Orgánica de Educación - 2009'], statusUrl: GO_43137, statusExpect: ['artículo 6º de la Ley Orgánica de Educación', '28 de mayo de 2025'], note: 'Status: Decree 5.130 of May 2025 cites article 6 of the Ley Orgánica de Educación as its legal basis; the ministry\'s legal framework page names the law as current.' },
  { nid: 881, name: 'Simoncito Project (early childhood education)', nameLocal: 'Proyecto Simoncito', instrument: { type: 'program' }, yearStart: 2002, active: true, types: ['early-childhood'], pops: ['early-childhood'], summary: 'Expands early childhood education for children from birth to age six through Simoncito early education centers run by the Education Ministry.', yearUrl: 'https://chavezporsiempreiaepch.blogspot.com/p/15092002.html', yearExpect: ['15/09/2002', 'arranca pues el Proyecto Simoncito', 'este Ministerio pone en marcha el proyecto Simoncito'], statusUrl: 'https://www.mppe.gob.ve/noticias/2026/11/10/rehabilitan-centro-de-educaci%C3%B3n-inicial-kapadare-de-caracas/', statusExpect: ['Centro de Educación Inicial Nacional Simoncito', '10 de Noviembre de 2026'], note: "The September 2002 presidential broadcast distinguishes work on the proposal in 2001 from the launch and describes the ministry putting the national project into operation. The 2004 document is a later guide. The ministry documents a functioning national Simoncito center in 2026." },
  { nid: 3321, name: 'Universities Law (1970)', nameLocal: 'Ley de Universidades', instrument: { type: 'law', reference: 'Gaceta Oficial 1.429 Extraordinario, 08/09/1970' }, yearStart: 1970, active: true, types: ['governance'], pops: ['tertiary'], summary: 'Defines university governance and organizational, academic, administrative and financial autonomy, with special rules for national experimental universities.', urls: ['https://www.ciencias.ula.ve/Ley/documentos/LeydeUniversidadesVigente.pdf'], yearUrl: 'https://venezuela.justia.com/federales/leyes/ley-de-universidades/gdoc', yearExpect: ['Número 1.429 Extraordinario', '8 de septiembre de 1970'], statusUrl: 'https://www.fundayacucho.gob.ve/noticias/62', statusExpect: ['Ley de Universidades de 1970', 'propuestas para fortalecer la Ley de Universidades'], note: 'Status: a Fundayacucho news item of November 2026 reports work on proposals to strengthen the 1970 Ley de Universidades, which is still the law in force. The 2010 Ley de Educación Universitaria was vetoed in January 2011 and never took effect.' },
  { nid: 3342, name: 'Regulation on the Teaching Profession (Decree 1.011)', nameLocal: 'Reglamento del Ejercicio de la Profesión Docente', instrument: { type: 'decree', reference: 'Decreto 1.011, Gaceta Oficial 5.496 Extraordinario, 31/10/2000' }, yearStart: 2000, active: true, types: ['teacher-reform'], pops: ['teachers'], summary: 'Regulates the entry, promotion, transfer, pay, training, leave, discipline and retirement of teachers below the higher education level.', yearUrl: 'https://siteal.iiep.unesco.org/sites/default/files/sit_accion_files/10214.pdf', yearExpect: ['Decreto N° 1.011', 'Gaceta Oficial N° 5.496 Extraordinario de fecha 31 de octubre de 2000'], note: "The 2000 gazette is reproduced by Justia and IAJURISS. A 2026 report quotes a teachers' organization asking public authorities to respect the regulation. Searches for a recent official ruling or consolidated government text applying Decree 1.011 remain inconclusive." },
  { nid: 3343, name: 'Decree-law on the National Institute for Socialist Training and Education (2014)', nameLocal: 'Decreto con Rango, Valor y Fuerza de Ley del Instituto Nacional de Capacitación y Educación Socialista', acronym: 'INCES', instrument: { type: 'decree', reference: 'Decreto 1.414, Gaceta Oficial 6.155 Extraordinario, 19/11/2014' }, yearStart: 2014, active: true, types: ['tvet', 'adult-ed'], pops: ['secondary', 'all'], summary: 'Governs INCES, the national institute that trains workers and young apprentices for productive jobs, and repeals the 2008 decree-law that governed it.', urls: ['https://www.inces.gob.ve/que-es-el-inces/'], yearUrl: INCES_2014, yearExpect: ['Decreto Nº 1.414', '13 de noviembre de 2014'], statusUrl: GO_42951, statusExpect: ['6.155 Extraordinario de fecha 19 de noviembre de 2014', 'Se adscribe al Ministerio del Poder Popular para el Proceso Social de Trabajo'], note: 'Status: Decree 4.983 (Gaceta Oficial 42.951, 28/08/2024) moves INCES to the labor ministry under the terms of Decree 1.414; the INCES site of 2026 shows that attachment.' },
  { nid: 3967, name: 'Education for All National Plan (2003)', nameLocal: 'Plan Nacional de Educación para Todos', instrument: { type: 'plan' }, yearStart: 2003, active: false, types: ['governance'], pops: ['all'], summary: 'Sets national goals and strategies to widen access to education for groups left out of the school system.', yearUrl: EPT_2003, yearExpect: ['Grupo técnico del Plan Nacional de Educación para Todos', 'Caracas, Agosto 2003'], note: "The SITEAL copy and UNESCO monitoring material identify Education for All targets and activity. Neither dates Venezuelan closure or names an instrument that replaced the national plan." },
  { nid: 4066, name: 'Victoria Bicentenaria Plan', nameLocal: 'Plan Victoria Bicentenaria', instrument: { type: 'plan' }, yearStart: 2021, active: true, types: ['governance'], pops: ['early-childhood', 'primary', 'secondary'], summary: 'Sets the Education Ministry\'s ten-part plan for a safe return to in-person classes from 2021-2022, which the ministry still presented in 2024 as its current school policy.', urls: ['https://www.mppe.gob.ve/noticias/2024/02/06/inicia-exposici%C3%B3n-sobre-la-educaci%C3%B3n-venezolana-25-a%C3%B1os-de-trabajo-transformaci%C3%B3n-y-revoluci%C3%B3n/'], yearUrl: VICTORIA, yearExpect: ['Plan Victoria Bicentenaria', '2021 - 2022'], statusUrl: 'https://www.mppe.gob.ve/noticias/2024/05/25/mppe-impulsa-el-plan-nacional-preventivo-estudiantil-mi-escuela-segura/', statusExpect: ['25 de mayo de 2024', 'Esta iniciativa responde al Plan Victoria Bicentenaria'], note: 'MPPE identified the plan as current in February 2024 and implemented a school safety initiative under its first line of action in May 2024. Searches for a later source found no repeal or explicit replacement.' },
  { nid: 5083, name: 'Venezuelan Education Quality Observatory', nameLocal: 'Observatorio de la Calidad Educativa Venezolana', acronym: 'OCEV', instrument: { type: 'decree', reference: 'Resolución del Ministerio del Poder Popular para la Educación, Gaceta Oficial 42.737, 18/10/2023' }, yearStart: 2023, active: true, types: ['assessment'], pops: ['primary', 'secondary'], summary: 'Creates an Education Ministry observatory to study, monitor and evaluate basic education quality nationally and internationally and guide Venezuelan education policy.', urls: ['https://www.mppe.gob.ve/noticias/2022/10/28/otro-logro-lanzamiento-del-observatorio-de-la-calidad-educativa-venezolana/'], yearUrl: GO_42737, yearExpect: ['se crea el Observatorio de la Calidad Educativa Venezolana', '18 de octubre de 2023'], statusUrl: 'https://www.mppe.gob.ve/observatorio-de-la-calidad-educativa/', statusExpect: ['El Observatorio de La Calidad Educativa Venezolana'], note: 'The ministry launched the observatory in October 2022; the resolution that creates it was published in the gazette on 18/10/2023, so yearStart is 2023. The gazette site cut off the PDF download, so the row cites the Travieso Evans copy of the same issue.' },
  { nid: 5271, name: 'Student Participation Law for Basic Education', nameLocal: 'Ley de Participación Estudiantil en el Subsistema de Educación Básica', instrument: { type: 'law', reference: 'Gaceta Oficial 6.737 Extraordinario, 23/02/2023' }, yearStart: 2023, active: true, types: ['governance'], pops: ['primary', 'secondary'], summary: 'Sets the means for basic education students to take part in running their schools and in defending the right to education.', yearUrl: GO_6737, yearExpect: ['Ley de Participación Estudiantil en el Subsistema', '23 de febrero de 2023'], note: "The current-looking digest reproduces the 2023 gazette, and the ministry's student congress and organizational reporting document participation. A current official consolidated version or dated use of a specific provision remains unverified." },
];

// ---------- gaps (national policies SITEAL lacks) ----------
const G = [
  { name: 'Organic Education Law (1980)', nameLocal: 'Ley Orgánica de Educación', acronym: 'LOE', instrument: { type: 'law', reference: 'Gaceta Oficial 2.635 Extraordinario, 28/07/1980' }, yearStart: 1980, yearEnd: 2009, active: false, types: ['governance'], pops: ['all'], summary: 'Organizes the national education system into levels and modalities and regulates public and private schools and the teaching profession.', urls: [LOE_1980], yearUrl: LOE_1980_OEI, yearExpect: ['Número 2.635 Extraordinario', 'Caracas, lunes 28 de julio de 1980', 'Palacio de Miraflores, Caracas, 26 de julio de mil novecientos ochenta'], statusUrl: LOE_2009, statusExpect: ['Se deroga la Ley Orgánica de Educación', '2.635 Extraordinario, de fecha 28 de julio de'], note: 'Year source: the OEI transcription of Gaceta Oficial 2.635 Extraordinario (archived 2007); the President promulgated the law on 26 July 1980. Repealed by the 2009 Organic Education Law (sole repeal provision).' },
  { name: 'Law on the National Institute for Educational Cooperation (INCE)', nameLocal: 'Ley sobre el Instituto Nacional de Cooperación Educativa', acronym: 'INCE', instrument: { type: 'law', reference: 'Gaceta Oficial 26.043, 22/08/1959; partial reform in Gaceta Oficial 29.115, 08/01/1970' }, yearStart: 1959, yearEnd: 2008, active: false, types: ['tvet'], pops: ['secondary', 'all'], summary: 'Created INCE to train workers, apprentices and rural school graduates, and to support literacy and primary education where they advanced vocational training.', urls: ['https://www.inces.gob.ve/historia-del-inces/'], yearUrl: GO_42951, yearExpect: ['26.043 de fecha 22 de agosto de 1959'], statusUrl: INCES_2014, statusExpect: ['que data del año 2008 que derogó a la Ley de 1971'], note: 'The law was partly reformed once; Decree 4.983 of 2024 dates that reform 08/01/1970, while the 2014 INCES decree-law calls the repealed text "la Ley de 1971". The 2008 decree-law repealed it.' },
  { name: 'Decree-law on the National Institute for Socialist Training and Education (2008)', nameLocal: 'Decreto con Rango, Valor y Fuerza de Ley del Instituto Nacional de Capacitación y Educación Socialista', acronym: 'INCES', instrument: { type: 'decree', reference: 'Gaceta Oficial 38.958, 23/06/2008' }, yearStart: 2008, yearEnd: 2014, active: false, types: ['tvet'], pops: ['secondary', 'all'], summary: 'Turns INCE into the National Institute for Socialist Training and Education and repeals the INCE law.', yearUrl: INCES_2014, yearExpect: ['38.958, de fecha 23 de junio de 2008'], statusUrl: INCES_2014, statusExpect: ['Se deroga el Decreto con Rango, Valor y Fuerza de Ley del Instituto Nacional de Capacitación y Educación Socialista'], note: 'Repealed by Decree 1.414 of 2014 (first repeal provision), which also states that the 2008 decree-law repealed the earlier INCE law.' },
  { name: 'Gran Mariscal de Ayacucho Scholarship Program', nameLocal: 'Programa de Becas Gran Mariscal de Ayacucho', acronym: 'Fundayacucho', instrument: { type: 'program', reference: 'Decreto 132, 04/06/1974; Decreto 1.000 of 1975 created the Fundayacucho foundation' }, yearStart: 1974, active: true, types: ['higher-ed-access'], pops: ['tertiary'], summary: 'Gives scholarships for university and graduate study in Venezuela and abroad through the Gran Mariscal de Ayacucho Foundation.', yearUrl: 'https://www.fundayacucho.gob.ve/historia', yearExpect: ['Decreto Presidencial N° 132', '4 de Junio de 1974', 'Programa de Becas Gran Mariscal de Ayacucho'], statusUrl: 'https://www.fundayacucho.gob.ve/becarios', statusExpect: ['Postulación a Becas', 'Beca Nacional'] },
  { name: 'Higher Education Student Community Service Law', nameLocal: 'Ley de Servicio Comunitario del Estudiante de Educación Superior', instrument: { type: 'law', reference: 'Gaceta Oficial 38.272, 14/09/2005' }, yearStart: 2005, active: true, types: ['governance'], pops: ['tertiary'], summary: 'Requires higher education students to complete community service in local communities as a condition for receiving their degree.', yearUrl: 'https://www.ing.ula.ve/scmecanica/descargas/reglamento/leySC_Est_educ_sup.pdf', yearExpect: ['Ley de Servicio Comunitario del Estudiante de Educación Superior', 'Gaceta Oficial Nº 38.272 del 14 de septiembre de 2005'], statusUrl: 'https://www.ciens.ucv.ve/coordinacion-academica/departamento-de-servicio-comunitario/', statusExpect: ['Semestre Lectivo 01-2026', 'Normativa vigente', 'Ley de Servicio Comunitario Gaceta'], note: 'The Central University of Venezuela\'s 2026 science faculty enrollment calendar designates the national law as current and links the gazette text alongside the regulations used to administer the requirement.' },
  { name: 'Alma Mater Mission (university expansion)', nameLocal: 'Misión Alma Mater', instrument: { type: 'program', reference: 'Decreto 6.650, Gaceta Oficial 39.148, 27/03/2009' }, yearStart: 2009, active: true, types: ['higher-ed-access'], pops: ['tertiary'], summary: 'Establishes a mission to create universities from public institutes and colleges, open regional and specialized universities, and connect them in a national network.', urls: ['https://unearte.edu.ve/wp-content/uploads/2025/07/Mision-Alma-Mater.pdf'], yearUrl: GO_43137, yearExpect: ['Decreto N° 6.650 de fecha 24 de marzo de 2009', 'mediante el cual se crea la Misión Alma Mater'], statusUrl: GO_43137, statusExpect: ['Decreto N° 6.650 de fecha 24 de marzo de 2009', '28 de mayo de 2025'], note: 'Status: Decree 5.130 (Gaceta Oficial 43.137, 28/05/2025) transforms a university under article 3 of Decree 6.650, the decree that creates the mission.' },
  { name: 'Samuel Robinson National Experimental Teachers University', nameLocal: 'Universidad Nacional Experimental del Magisterio Samuel Robinson', acronym: 'UNEM', instrument: { type: 'decree', reference: 'Decreto 3.651, Gaceta Oficial 41.515, 01/11/2018' }, yearStart: 2018, active: true, types: ['teacher-reform'], pops: ['teachers'], summary: 'Creates a national university for the initial and in-service training of school teachers, within the Alma Mater Mission.', yearUrl: GO_41515, yearExpect: ['Decreto N° 3.651, mediante el cual se crea la Universidad Nacional', '1° de noviembre de 2018'], statusUrl: 'https://www.mppe.gob.ve/noticias/2026/11/03/ministro-de-educaci%C3%B3n-resalta-logros-de-la-universidad-del-magisterio-en-su-8%C2%BA-aniversario/', statusExpect: ['Universidad del Magisterio en su 8º aniversario', '2 de Noviembre de 2026'], note: 'A 2021 resolution dates the decree to 2019, but the gazette issue itself is dated 1 November 2018, and the ministry marked the university\'s eighth anniversary in November 2026.' },
  { name: 'School Feeding Program', nameLocal: 'Programa de Alimentación Escolar', acronym: 'PAE', instrument: { type: 'program', reference: 'Decreto 1.376, 18/06/1996, Gaceta Oficial 35.991 (Normas que rigen el Programa de Alimentación Escolar)' }, yearStart: 1996, active: true, types: ['school-feeding'], pops: ['early-childhood', 'primary', 'low-income'], summary: 'Provides school meals to improve child nutrition, building on a 1996 program that replaced Beca Alimentaria and targeted children from low-income households.', yearUrl: 'https://faolex.fao.org/docs/pdf/ven192715.pdf', yearExpect: ['NORMAS QUE RIGEN EL PROGRAMA DE ALIMENTACION ESCOLAR', 'Número 35.991', '18 de junio de 1996'], statusUrl: 'https://www.mppe.gob.ve/noticias/2026/09/17/programa-de-alimentaci%C3%B3n-escolar-incrementa-a-25-millones-de-platos/', statusExpect: ['Programa de Alimentación Escolar incrementa', '16 de Septiembre de 2026'], note: 'The 1996 decree states that the program replaces the Programa de Beca Alimentaria and has state governments take part in running it. Its article 14 repeals Decreto 453 of 1994, which a UCV thesis calls the rules for the Beca Alimentaria and the PAE; the same thesis says Caldera created the PAE in 1996, and no copy of Decreto 453 was found, so yearStart stays 1996. Populations follow article 2 of the 1996 decree (preschool, grades 1 to 6 and special education, low-income households); no current source on wider coverage was found.' },
  { name: 'Every Family a School (COVID-19 distance learning plan)', nameLocal: 'Plan Cada Familia una Escuela', instrument: { type: 'plan' }, yearStart: 2020, yearEnd: 2022, active: false, types: ['access'], pops: ['primary', 'secondary'], summary: 'Delivers school lessons at home through television, radio and social media during the COVID-19 school closures and the gradual return to in-person classes.', urls: ['https://www.mppe.gob.ve/cada-familia-en-la-calidad-educativa', 'https://primicia.com.ve/guayana/ciudad/definen-medidas-para-el-inicio-del-ano-escolar-2021-2022/'], yearUrl: VICTORIA, yearExpect: ['Plan Cada Familia una Escuela 2020-2021'], statusUrl: 'https://es.wikipedia.org/wiki/Cada_familia_una_escuela', statusExpect: ['Cada familia una escuela', '8 de julio de 2022'], note: 'Ended July 2022: the 2021-2022 school year opened with the plan still in use (Primicia, 23/09/2021), and its last broadcast was on 8 July 2022 (Wikipedia; no official closure notice found). The ministry page describes it as a program used during the pandemic. nameLocal is the name the ministry sources use.' },
  { name: 'National System of Youth and Children\'s Orchestras and Choirs (El Sistema)', nameLocal: 'Fundación del Estado para la Orquesta Nacional Juvenil de Venezuela', instrument: { type: 'program', reference: 'Decreto 3.093, 20/02/1979, Gaceta Oficial 31.681 (created the Fundación del Estado para la Orquesta Nacional Juvenil de Venezuela, later FESNOJIV, renamed Fundación Musical Simón Bolívar by Decreto 8.078 of 2011)' }, yearStart: 1979, active: true, types: ['access'], pops: ['primary', 'secondary'], summary: 'Teaches music to children and young people through orchestras and choirs in local centers called núcleos, run by a state foundation.', urls: ['https://elsistema.org.ve/wp-content/uploads/2023/05/Revista-SisTema-1-con-ajuste-bajo-peso_compressed.pdf'], yearUrl: 'https://elsistema.org.ve/historia/', yearExpect: ['decreto Nº 3.093', '20 de febrero de 1979'], statusUrl: 'https://elsistema.org.ve/category/noticias/', statusExpect: ['Núcleo Chacao de El Sistema', 'noviembre, 2026'], note: 'José Antonio Abreu founded the orchestras in 1975; yearStart is 1979, when Decree 3.093 created the state foundation that runs them. nameLocal is the foundation name the decree used, as El Sistema\'s own magazine gives it; the history page uses the later FESNOJIV name (from 1996) for 1979.' },
  { name: 'Bolivarian Schools (full-day schools)', nameLocal: 'Escuelas Bolivarianas', instrument: { type: 'program', reference: 'Resolución 179 de 1999' }, yearStart: 1999, active: false, types: ['extended-day'], pops: ['early-childhood', 'primary'], summary: 'Turns public schools into full-day Bolivarian schools that offer a longer school day.', yearUrl: 'https://vlexvenezuela.com/vid/decision-n-3862-16-785582297', yearExpect: ['Resolución N° 179', '23 de septiembre de 1999', 'Escuelas Bolivarianas'], note: "Resolution DM/029/2022 changed the school day and moved some schools with full-day schedules to shifts. Article 6 conditions that change on local needs. The gazette and subsequent school records leave the nationwide program's closure or continuing implementation unresolved." },
  {
    name: "Vuelvan Caras Mission (job training)",
    nameLocal: "Misión Vuelvan Caras",
    instrument: { type: "program", reference: "Decreto 3279, Gaceta Oficial 38.077" },
    yearStart: 2004,
    active: false,
    types: ["tvet"],
    pops: ["all"],
    summary: "Trained unemployed adults in trades and supported their organization into cooperatives.",
    yearUrl: "https://www.gacetaoficialvenezuela.com/gaceta-oficial-de-venezuela-38077-del-miercoles-1-diciembre-2004",
    yearExpect: ["Decreto 3279, que autoriza la creacion de la Fundacion que se denominara «Mision Vuelvan Caras»", "1 diciembre 2004"],
    note: "Decree 5704 renamed both the foundation and the extraordinary plan to Misión Che Guevara in November 2007. A new authorization for the successor foundation expressly repealed the old decrees in 2008. The end date follows the named training program.",
    yearEnd: 2007,
    statusUrl: "https://tile.loc.gov/storage-services/service/ll/llflg/75/64/35/27/_v/e2/00/71/12/7/75643527_ve20071127/75643527_ve20071127.pdf",
    statusExpect: ["Decreto N° 5.704", "denominará en lo adelante 'Misión Che Guevara'", "Extraordinario 'Misión Che Guevara'"],
    urls: ["https://tile.loc.gov/storage-services/service/ll/llflg/75/64/35/27/_v/e2/00/80/91/2/75643527_ve20080912/75643527_ve20080912.pdf"],
  },
  {
    name: "Free and Compulsory Public Instruction Decree",
    nameLocal: "Decreto de Instrucción Pública Gratuita y Obligatoria",
    instrument: { type: "decree", reference: "Decreto de 27 de junio de 1870" },
    yearStart: 1870,
    yearEnd: 1897,
    active: false,
    types: ["governance", "access"],
    pops: ["primary"],
    summary: "Made public primary instruction free and compulsory.",
    yearUrl: "https://bibliofep.fundacionempresaspolar.org/dhv/entradas/d/decreto-de-instruccion-publica-gratuita-y-obligatoria/",
    yearExpect: ["Decreto de Instrucción Pública, Gratuita y Obligatoria", "27 de junio de 1870"],
    statusUrl: "https://www.cidep.online/files/rldv/20/20-08.%20C%C3%B3digo%20de%20Instrucci%C3%B3n%20P%C3%BAblica..pdf",
    statusExpect: ["Se derogan los Decretos de 27 de junio de 1870", "ochocientos noventa y siete"],
    note: "Article 328 of the 1897 Public Instruction Code expressly repealed the 1870 decree.",
  },
  {
    name: "Simón Rodríguez Micromission (teacher training)",
    nameLocal: "Micromisión Simón Rodríguez",
    instrument: { type: "program", reference: "Gaceta Oficial 40.468, 05/08/2014" },
    yearStart: 2014,
    yearEnd: 2019,
    active: false,
    types: ["teacher-reform"],
    pops: ["teachers"],
    summary: "Trained university graduates and teachers without a secondary teaching degree as secondary school teachers, first in mathematics and natural sciences and from 2015 in other subjects, to fill teacher shortages.",
    yearUrl: "https://www.revistas.upel.edu.ve/index.php/actividadfisicayciencias/article/download/127/180/517",
    yearExpect: ["Micromisión Simón Rodríguez", "la primera cohorte se inició el 4 de agosto del año 2014"],
    statusUrl: "https://uba.edu.ve/wp-content/uploads/2022/03/2.-DOSSIER-IV-JORNADAS-CON-ISBN-08-11-2021.pdf",
    statusExpect: ["transferencia de Micromisión Simón Rodríguez a la UNEM", "dando inicio en 2019"],
    note: "Fernándes and Hernández give the national first cohort and its gazette in 2014. The later university account dates the institutional transfer to the Samuel Robinson teachers university to 2019, after its 2018 founding. The end year refers to the standalone Micromission, whose earlier cohorts remained eligible for university credentials.",
  },
  {
    name: "National Teacher Training Plan",
    nameLocal: "Plan Nacional de Formación Docente",
    instrument: { type: "plan" },
    yearStart: 2024,
    active: true,
    types: ["teacher-reform"],
    pops: ["teachers"],
    summary: "Provides accredited in-service training through the Samuel Robinson teachers university, including training in school leadership and management.",
    urls: ["https://www.mppe.gob.ve/noticias/2025/01/30/los-tres-elementos-que-debe-tener-la-educaci%C3%B3n-seg%C3%BAn-h%C3%A9ctor-rodr%C3%ADguez/"],
    yearUrl: "https://laprensademonagas.com/este-16-de-septiembre-arranca-el-plan-especial-de-formacion-de-maestros-en-el-pais/",
    yearExpect: ["16 de septiembre de 2024", "Plan Especial de Formación de Maestros"],
    statusUrl: "https://www.mppe.gob.ve/noticias/2026/11/03/ministro-de-educaci%C3%B3n-resalta-logros-de-la-universidad-del-magisterio-en-su-8%C2%BA-aniversario/",
    statusExpect: ["Plan Nacional de Formación Docente 2026", "que se encuentran activos"],
    note: "The January 2025 ministry account dates phase one to the preceding September. The November 2026 ministry account identifies active participants under the same plan at the same university.",
  },
  {
    name: "National Reading and Writing Plan (2025)",
    nameLocal: "Nuevo Plan Nacional de Lectura y Escritura",
    instrument: { type: "plan" },
    yearStart: 2025,
    active: true,
    types: ["curriculum"],
    pops: ["primary", "secondary", "teachers"],
    summary: "Strengthens reading, writing and critical thinking among children and young people and trains teachers to promote reading in schools.",
    yearUrl: "https://www.mppe.gob.ve/noticias/2025/09/11/docentes-formar%C3%A1n-parte-del-nuevo-plan-de-lectura-y-escritura/",
    yearExpect: ["11 de Septiembre de 2025", "anunció el inicio de un plan nacional de lectura y escritura"],
    statusUrl: "https://www.unicef.org/argentina/media/29436/file/2026%20fortalecimiento%20de%20aprendizajes%20basicos%20en%20lectura%20y%20escritura.pdf.pdf",
    statusExpect: ["Nuevo Plan Nacional de Lectura y Escritura (2025)", "anterior PLANLEE"],
    note: "UNICEF's 2026 regional review identifies the plan as implemented in 2025 and describes its contemporary operation, including secondary education. The later Bicentennial reading initiative developed for earthquake shelters has a separate launch.",
  },
  { name: 'Technical and Vocational Education Expansion Plan', nameLocal: 'Plan de Expansión de la Educación Técnica y Profesional', instrument: { type: 'plan' }, yearStart: 2023, active: true, types: ['tvet'], pops: ['secondary'], summary: 'Opens technical and vocational programs in more secondary schools across the country.', yearUrl: 'https://www.mppe.gob.ve/noticias/2023/09/28/inicia-el-plan-de-expansi%C3%B3n-de-la-educaci%C3%B3n-t%C3%A9cnica-y-profesional-en-venezuela/', yearExpect: ['Plan de Expansión de la Educación Técnica', '2023'], note: "AVEC's early 2024 bulletin traces new technical plants to the 2023 expansion plan. More recent technical-school and UNESCO-UNEVOC material describes the sector broadly. It does not date ongoing delivery or closure under the precise plan." },
  { name: 'Mi Conuco Escolar national school garden plan', nameLocal: 'Plan Nacional Mi Conuco Escolar', instrument: { type: 'plan' }, yearStart: 2009, active: true, types: ['curriculum'], pops: ['primary', 'secondary'], summary: 'Has schools grow food in school gardens as part of agroecological education.', note: "MPPE and FAO reporting places Mi Conuco Escolar in operation in October 2023 and the April 2024 ministry post adds the Carlos Lanz label. The reports do not establish first national authorization or current status under the precise name." },

  // National policies and founding instruments through 1969.
  {
    name: "National Pedagogical Institute",
    nameLocal: "Instituto Pedagógico Nacional",
    instrument: { type: "decree", reference: "Decreto de 30 de septiembre de 1936" },
    yearStart: 1936,
    yearEnd: 1988,
    active: false,
    types: ["teacher-reform"],
    pops: ["teachers"],
    summary: "Established a national institute to train teachers for secondary and normal schools.",
    yearUrl: "https://revistas.upel.edu.ve/index.php/tiempo_y_espacio/article/download/5862/6772",
    yearExpect: ["Instituto Pedagógico Nacional", "decreto presidencial el 30 de septiembre de 1936"],
    statusUrl: "https://revistas.upel.edu.ve/index.php/revinvformpedag/article/download/1604/1530/3121",
    statusExpect: ["En 1988 los Institutos Oficiales de Formación Docente", "integrados a la UPEL", "Pedagógicos de Caracas"],
    note: "The 1936 creation decree is identified in the history of normal schools. The UPEL study names the Caracas institute among those incorporated into the university in 1988.",
  },
  {
    name: "Education Law of 1940",
    nameLocal: "Ley de Educación",
    instrument: { type: "law", reference: "Ley de 24 de julio de 1940" },
    yearStart: 1940,
    yearEnd: 1948,
    active: false,
    types: ["governance", "teacher-reform"],
    pops: ["all"],
    summary: "Defined the state’s role in education and allowed private schools to operate within the national legal framework.",
    yearUrl: "https://vlexvenezuela.com/vid/atilio-agelviz-472135238",
    yearExpect: ["Ley de Educación del 24 de Julio de 1940"],
    statusUrl: "https://vlexvenezuela.com/vid/atilio-agelviz-472135238",
    statusExpect: ["Con ella se derogó la Ley de Educación del 24 de Julio de 1940", "publicada en Gaceta Oficial de los Estados Unidos de Venezuela No. 211 Extraordinario"],
    note: "The historical account reproduced in Supreme Tribunal judgment 1419/2013 identifies the 1948 repealing law and official gazette issue.",
  },
  {
    name: "Federal Teaching Career Scale Law",
    nameLocal: "Ley de Escalafón del Magisterio Federal",
    instrument: { type: "law", reference: "Ley de 20 de julio de 1944" },
    yearStart: 1944,
    yearEnd: 1980,
    active: false,
    types: ["teacher-reform"],
    pops: ["teachers"],
    summary: "Classified federal teachers by career grade and established a salary scale.",
    urls: ["https://servicio.bc.uc.edu.ve/educacion/revista/a3n5/3-5-13.pdf"],
    yearUrl: "https://www.oas.org/juridico/spanish/mesicic2_ven_anexo_33_sp.pdf",
    yearExpect: ["Ley de Escalafón del Magisterio Federal del 20 de julio de 1944"],
    statusUrl: "https://www.oas.org/juridico/spanish/mesicic2_ven_anexo_33_sp.pdf",
    statusExpect: ["Se deroga la Ley de Educación del 22 de julio de 1955, la Ley de Escalafón del Magisterio Federal del 20 de julio de 1944"],
    note: "Article 144 of the 1980 Organic Education Law identifies the instrument by title and date and expressly repeals it.",
  },
  {
    name: "Organic Education Law of 1948",
    nameLocal: "Ley Orgánica de Educación",
    instrument: { type: "law", reference: "Gaceta Oficial No. 211 Extraordinario, 18 de octubre de 1948" },
    yearStart: 1948,
    yearEnd: 1949,
    active: false,
    types: ["governance"],
    pops: ["all"],
    summary: "Defined education as an essential state function, joined preschool through university in one framework, and established teacher employment protections.",
    urls: ["https://servicio.bc.uc.edu.ve/educacion/revista/a3n5/3-5-13.pdf"],
    yearUrl: "https://vlexvenezuela.com/vid/atilio-agelviz-472135238",
    yearExpect: ["18 de Octubre de 1948", "Ley Orgánica de Educación", "211 Extraordinario"],
    statusUrl: "https://vlexvenezuela.com/vid/atilio-agelviz-472135238",
    statusExpect: ["El 25 de Mayo del 1949 y mediante Decreto 139", "Con ese Decreto contentivo de 215 artículos se deroga"],
    note: "Supreme Tribunal judgment 1419/2013 reproduces the publication and repeal chronology. A University of Carabobo legal history corroborates that Decree 139 repealed the law in 1949.",
  },
  {
    name: "Provisional Education Statute",
    nameLocal: "Estatuto Provisional de Educación",
    instrument: { type: "decree", reference: "Decreto No. 139, Gaceta Oficial No. 22.929" },
    yearStart: 1949,
    yearEnd: 1955,
    active: false,
    types: ["governance", "teacher-reform"],
    pops: ["all"],
    summary: "Regulated supervision of schools, guaranteed free official schooling, and established qualifications and training provisions for teachers.",
    yearUrl: "https://vlexvenezuela.com/vid/atilio-agelviz-472135238",
    yearExpect: ["El 25 de Mayo del 1949 y mediante Decreto 139", "Estatuto Provisional de Educación"],
    statusUrl: "https://www.idpucv.net/wp-content/uploads/2025/05/5.pdf",
    statusExpect: ["Se deroga el E statuto Provisional de Educación de 25 de mayo de 1949"],
    note: "Article 157 of the 1955 Education Law explicitly repealed the provisional statute.",
  },
  {
    name: "Institute for In-Service Teacher Development",
    nameLocal: "Instituto de Mejoramiento Profesional del Magisterio",
    instrument: { type: "program", reference: "Resolución No. 2.237 de 17 de noviembre de 1950" },
    yearStart: 1950,
    types: ["teacher-reform"],
    pops: ["teachers"],
    yearUrl: "https://revistas.upel.edu.ve/index.php/tiempo_y_espacio/article/download/2102/2145/4646",
    yearExpect: ["Instituto de Mejoramiento Profesional del Magisterio", "resolución número 2.237 del 17 de noviembre de 1950"],
    yearEnd: 1988,
    active: false,
    summary: "Trained practicing primary school teachers who lacked a teaching degree, until it was merged into the Libertador Experimental Pedagogical University in 1988.",
    statusUrl: "https://www.upel.edu.ve/la-universidad-de-los-maestros-celebro-el-xxxvi-aniversario-de-su-consolidacion-reafirmando-su-compromiso-de-contribuir-al-logro-de-una-sociedad-mas-prospera-equitativa-y-solidaria/",
    statusExpect: ["27 de junio de 1988", "la consolidación incluyó al Instituto de Mejoramiento Profesional del Magisterio"],
    note: "The UPEL rector identifies the institute as one of the bodies incorporated under the consolidation act. The institute continued as a UPEL constituent unit from 1988.",
  },
  {
    name: "Universities Law of 1953",
    nameLocal: "Ley de Universidades",
    instrument: { type: "law", reference: "Ley de 2 de agosto de 1953" },
    yearStart: 1953,
    yearEnd: 1958,
    active: false,
    types: ["governance"],
    pops: ["tertiary"],
    summary: "Set rules for university governance and authorized private universities.",
    urls: ["https://servicio.bc.uc.edu.ve/educacion/revista/a3n5/3-5-13.pdf"],
    yearUrl: "https://www.viceacademico.uc.edu.ve/leyes/universidades",
    yearExpect: ["Ley de Universidades del 2 de agosto de 1953"],
    statusUrl: "https://www.viceacademico.uc.edu.ve/leyes/universidades",
    statusExpect: ["ya había sido derogada por el Decreto Ley No.458 de 5 de Diciembre de 1958"],
    note: "The University of Carabobo reproduces the successor law and an editorial note identifying the 1958 express repeal.",
  },
  {
    name: "Education Law of 1955",
    nameLocal: "Ley de Educación",
    instrument: { type: "law", reference: "Ley de 25 de julio de 1955, Gaceta Oficial No. 24.814" },
    yearStart: 1955,
    yearEnd: 1980,
    active: false,
    types: ["governance"],
    pops: ["all"],
    summary: "Regulated schooling, kept official non-university education free, and provided for state-subsidized schools and parent and teacher associations.",
    yearUrl: "https://www.idpucv.net/wp-content/uploads/2025/05/5.pdf",
    yearExpect: ["Caracas, veinte y cinco de julio de m il novecientos cincuenta y cinco", "Ley de Educación", "1955"],
    statusUrl: "https://www.oas.org/juridico/spanish/mesicic2_ven_anexo_33_sp.pdf",
    statusExpect: ["Se deroga la Ley de Educación del 22 de julio de 1955"],
    note: "The reproduced law prints presidential promulgation on July 25 and signatures of the legislature on July 22. Article 144 of the 1980 successor refers to the July 22 legislative date and repeals the law.",
  },
  {
    name: "University Autonomy Decree-Law",
    nameLocal: "Decreto Ley de Universidades",
    instrument: { type: "decree", reference: "Decreto Ley Nº 458" },
    yearStart: 1958,
    active: true,
    types: ["governance"],
    pops: ["tertiary"],
    summary: "Recognizes the autonomy of universities and sets the rules for their governance, in the text partly reformed and republished as the 1970 Universities Law.",
    urls: ["https://revistas.uptc.edu.co/index.php/historia_educacion_latinamerican/article/download/2533/2395/3889"],
    yearUrl: "https://www.viceacademico.uc.edu.ve/leyes/universidades",
    yearExpect: ["Decreto Ley No.458 de 5 de Diciembre de 1958"],
    statusUrl: "https://www.viceacademico.uc.edu.ve/leyes/universidades",
    statusExpect: ["Gaceta Oficial No.1429, Extraordinario, del 8 de septiembre de 1970", "Las Universidades son autónomas", "Se deroga la Ley de Universidades del 2 de agosto de 1953"],
    note: "Round 6 second read: active. The 1970 Universities Law reformed Decree-Law 458 rather than replacing it (a history in Revista Historia de la Educación Latinoamericana: \"la Ley de Universidades de 1970, la cual reforma el decreto ley N° 458\"), and the republished 1970 text keeps the 1958 article repealing the 1953 law. Under the amending-law rule the decree-law stays in force in its 1970 text, which also appears separately in the catalog.",
  },

  // Round 7 additions
  {
    name: "Creation of the Armed Forces Polytechnic Institute",
    nameLocal: "Instituto Universitario Politécnico de las Fuerzas Armadas Nacionales",
    instrument: { type: "decree", reference: "Decreto 1587, Gaceta Oficial 30.321" },
    yearStart: 1974,
    yearEnd: 1999,
    active: false,
    types: ["higher-ed-access", "tvet"],
    pops: ["tertiary"],
    summary: "Created a public polytechnic institute offering higher education to members of the armed forces and the wider community.",
    yearUrl: "https://docs.venezuela.justia.com/federales/decretos/decreto-n-115.pdf",
    yearExpect: ["Decreto Nº 1.587 de fecha 3 de febrero de 1974", "Instituto Universitario Politécnico"],
    statusUrl: "https://docs.venezuela.justia.com/federales/decretos/decreto-n-115.pdf",
    statusExpect: ["Se deroga el Decreto Nº 1.587 de fecha 3 de febrero de 1974"],
    note: "Article 14 of the 1999 university creation decree identifies and expressly repeals the institute’s founding decree.",
  },
  {
    name: "Creation of the National Open University",
    nameLocal: "Universidad Nacional Abierta",
    instrument: { type: "decree", reference: "Decreto 2398, Gaceta Oficial 31.328" },
    yearStart: 1977,
    active: true,
    types: ["higher-ed-access"],
    pops: ["tertiary"],
    summary: "Creates a public university that offers degree programs through distance learning and a network of local centers.",
    yearUrl: "https://sites.google.com/view/unacla/historia",
    yearExpect: ["el 27 de septiembre de 1977 por Decreto Presidencial Nº 2398", "se crea la UNIVERSIDAD NACIONAL ABIERTA"],
    statusUrl: "https://loeu.opsu.gob.ve/descargar-reporte/",
    statusExpect: ["UNIVERSIDAD NACIONAL ABIERTA (GESTIÓN PÚBLICA)"],
    note: "The university’s Aragua center history dates the creating decree. OPSU’s current admissions catalog lists its public degree programs.",
  },
  {
    name: "Intercultural Bilingual Education Regime",
    nameLocal: "Régimen de Educación Intercultural Bilingüe",
    instrument: { type: "decree", reference: "Decreto 283" },
    yearStart: 1979,
    active: false,
    types: ["indigenous-ed"],
    pops: ["indigenous"],
    summary: "Established an intercultural bilingual education regime for Indigenous communities.",
    yearUrl: "https://www.uv.es/~calvo/amerindias/numeros/n13.pdf",
    yearExpect: ["Decreto 283, año1979", "Régimen de Educación Intercultural Bilingüe"],
    note: "The 2002 Decree 1795 and histories of intercultural bilingual education trace the expansion from the 1979 regime. They leave the original Decree 283's repeal or surviving operation unclear.",
  },
  {
    name: "Creation of the Libertador Experimental Pedagogical University",
    nameLocal: "Universidad Pedagógica Experimental Libertador",
    instrument: { type: "decree", reference: "Decreto 2176, 28/07/1983" },
    yearStart: 1983,
    active: true,
    types: ["teacher-reform", "higher-ed-access"],
    pops: ["teachers", "tertiary"],
    summary: "Establishes a national university specializing in teacher education, research and professional development.",
    yearUrl: "https://espacio.digital.upel.edu.ve/index.php/TGM/article/download/917/777/2547",
    yearExpect: ["Decreto No.2176 de fecha 28 de Julio de 1983", "Universidad Pedagógica Experimental Libertador"],
    statusUrl: "https://www.upel.edu.ve/la-universidad-de-los-maestros-celebro-el-xxxvi-aniversario-de-su-consolidacion-reafirmando-su-compromiso-de-contribuir-al-logro-de-una-sociedad-mas-prospera-equitativa-y-solidaria/",
    statusExpect: ["4 de julio de 2024", "líder en la formación de docentes"],
    note: "The university’s official history dates the consolidation of the constituent institutes to 1988. The university itself was created by the 1983 decree.",
  },
  {
    name: "Youth Job Training Program",
    nameLocal: "Capacitación Laboral para Jóvenes",
    instrument: { type: "program", reference: "BID VE0042" },
    yearStart: 1993,
    active: false,
    types: ["tvet"],
    pops: ["all"],
    summary: "Financed vocational training for young people.",
    yearUrl: "https://data.iadb.org/api/3/action/datastore_search?resource_id=dfa0c412-6570-4375-9ee1-267bdb39070e&filters=%7B%22oper_num%22%3A%22VE0042%22%7D",
    yearExpect: ["VE0042", "1993-12-22"],
    statusUrl: "https://data.iadb.org/api/3/action/datastore_search?resource_id=dfa0c412-6570-4375-9ee1-267bdb39070e&filters=%7B%22oper_num%22%3A%22VE0042%22%7D",
    statusExpect: ["VE0042", "\"publc_sts_nm\":\"Cerrado\""],
    note: "The IDB project record confirms approval and closure. It gives no closure date.",
  },
  {
    name: "Basic Education Modernization and Strengthening Program",
    nameLocal: "Programa de Modernización y Fortalecimiento de la Educación Básica",
    instrument: { type: "program", reference: "BID VE0090" },
    yearStart: 1993,
    active: false,
    types: ["governance", "access"],
    pops: ["primary"],
    summary: "Financed modernization and institutional strengthening in basic education.",
    yearUrl: "https://data.iadb.org/api/3/action/datastore_search?resource_id=dfa0c412-6570-4375-9ee1-267bdb39070e&filters=%7B%22oper_num%22%3A%22VE0090%22%7D",
    yearExpect: ["VE0090", "1993-11-10"],
    statusUrl: "https://data.iadb.org/api/3/action/datastore_search?resource_id=dfa0c412-6570-4375-9ee1-267bdb39070e&filters=%7B%22oper_num%22%3A%22VE0090%22%7D",
    statusExpect: ["VE0090", "\"publc_sts_nm\":\"Cerrado\""],
    note: "The IDB project record confirms approval and closure. It gives no closure date.",
  },
  {
    name: "Creation of the Armed Forces Experimental Polytechnic University",
    nameLocal: "Universidad Nacional Experimental Politécnica de las Fuerzas Armadas Nacionales",
    instrument: { type: "decree", reference: "Decreto 115, Gaceta Oficial 36.687" },
    yearStart: 1999,
    active: true,
    types: ["higher-ed-access", "tvet"],
    pops: ["tertiary"],
    summary: "Establishes an experimental public polytechnic university with its own legal personality and regional campuses.",
    yearUrl: "https://docs.venezuela.justia.com/federales/decretos/decreto-n-115.pdf",
    yearExpect: ["Decreto Nº 115", "26 de abril de 1999", "Se crea la Universidad Nacional Experimental Politécnica"],
    statusUrl: "https://loeu.opsu.gob.ve/descargar-reporte/",
    statusExpect: ["UNIVERSIDAD NACIONAL EXPERIMENTAL POLITÉCNICA DE LA FUERZA ARMADA NACIONAL (GESTIÓN PÚBLICA)"],
    note: "The 1999 decree names the founding institution in the plural. The university with the current name and acronym is in the current OPSU admissions catalog.",
    acronym: "UNEFA",
  },
  {
    name: "Creation of the Bolivarian University of Venezuela",
    nameLocal: "Universidad Bolivariana de Venezuela",
    instrument: { type: "decree", reference: "Decreto 2517, Gaceta Oficial 37.737" },
    yearStart: 2003,
    active: true,
    types: ["higher-ed-access"],
    pops: ["tertiary"],
    summary: "Creates a national experimental public university with its own legal personality and authority to establish additional campuses.",
    yearUrl: "https://tile.loc.gov/storage-services/service/ll/llflg/75/64/35/27/_v/e2/00/30/72/2/75643527_ve20030722/75643527_ve20030722.pdf",
    yearExpect: ["2.517, mediante el cual se crea la Universidad Bolivariana", "Decreto N° 2.517", "18 de julio de 2003"],
    statusUrl: "https://www.mincultura.gob.ve/noticias/estudiantes-y-docentes-de-la-ubv-comparten-proyectos-productivos-para-el-desarrollo/",
    statusExpect: ["Prensa MPPC (12/07/25)", "Estudiantes de postgrado y profesores", "Universidad Bolivariana de Venezuela"],
    note: "The university has its own founding decree and mandate. The documented educational missions entry covers Misión Sucre, which used the university as a delivery partner.",
  },
  {
    name: "Initial and Basic Education Expansion and Improvement Program",
    nameLocal: "Programa de Ampliación y Mejoramiento de la Educación Inicial y Básica",
    instrument: { type: "program", reference: "BID VE0138" },
    yearStart: 2005,
    active: false,
    types: ["access", "early-childhood"],
    pops: ["early-childhood", "primary"],
    summary: "Proposed expanding access to early childhood and basic education through an IDB loan that was later canceled.",
    yearUrl: "https://data.iadb.org/api/3/action/datastore_search?resource_id=dfa0c412-6570-4375-9ee1-267bdb39070e&filters=%7B%22oper_num%22%3A%22VE0138%22%7D",
    yearExpect: ["VE0138", "2005-11-30"],
    statusUrl: "https://data.iadb.org/api/3/action/datastore_search?resource_id=dfa0c412-6570-4375-9ee1-267bdb39070e&filters=%7B%22oper_num%22%3A%22VE0138%22%7D",
    statusExpect: ["VE0138", "\"publc_sts_nm\":\"Cancelado\""],
    note: "The IDB dates loan approval and records cancellation without a date. Implementation under this loan is unverified.",
  },
  {
    name: "Higher education and science ministry merger",
    nameLocal: "Ministerio del Poder Popular para Educación Universitaria, Ciencia y Tecnología",
    instrument: {"type": "decree", "reference": "Decreto 1.226, Gaceta Oficial 40.489"},
    yearStart: 2014,
    active: false,
    types: ["governance"],
    pops: ["tertiary"],
    summary: "Merged the ministries responsible for university education and science and technology into a single ministry.",
    yearUrl: "https://www.zaibertlegal.com/wp-content/uploads/2014/10/315-03-09-2014-Creaci%C3%B3n-Ministerio-del-Poder-Popular-para-Educaci%C3%B3n-Universitaria-Ciencia-y-Tecnolog%C3%ADa.pdf",
    yearExpect: ["03 de septiembre de 2014", "Decreto número 1226"],
    statusUrl: "https://tile.loc.gov/storage-services/service/ll/llflg/sv/87/00/96/29/_2/01/90/40/1_/01/sv87009629_20190401_01/sv87009629_20190401_01.pdf",
    statusExpect: ["Decreto N° 3.800", "01 de abril de 2019", "se ordena la reorganización del Ministerio del Poder Popular para la Educación Universitaria"],
    yearEnd: 2019,
  },
  {
    name: "Separation of the higher education and science ministries",
    nameLocal: "Decreto 3.800",
    instrument: {"type": "decree", "reference": "Decreto 3.800, Gaceta Oficial 41.607"},
    yearStart: 2019,
    active: true,
    types: ["governance"],
    pops: ["tertiary"],
    summary: "Restores a separate ministry for university education and assigns science and technology policy to a separate ministry.",
    yearUrl: "https://tile.loc.gov/storage-services/service/ll/llflg/sv/87/00/96/29/_2/01/90/40/1_/01/sv87009629_20190401_01/sv87009629_20190401_01.pdf",
    yearExpect: ["Decreto N° 3.800", "01 de abril de 2019", "se ordena la reorganización del Ministerio del Poder Popular para la Educación Universitaria"],
    statusUrl: "https://www.simplifica.gob.ve/assets/gaceta-oficial-7018.pdf",
    statusExpect: ["2026", "La Ministra del Poder Popular para la Educación Universitaria"],
  },
  {
    name: "Edúcate en Venezuela online education platform",
    nameLocal: "Edúcate en Venezuela",
    instrument: {"type": "program", "reference": "Ministerio del Poder Popular para la Educación"},
    yearStart: 2024,
    active: true,
    types: ["digital-inclusion", "access"],
    pops: ["secondary"],
    summary: "Provides an online education platform with digital materials and courses, including options for secondary students out of school or on the move.",
    yearUrl: "https://www.unicef.org/venezuela/media/8891/file/INFORME_UNICEF_VENEZUELA_2023_2024_web.pdf.pdf",
    yearExpect: ["apoyó en 2024 la implementación", "lanzó la plataforma Edúcate en Venezuela"],
    statusUrl: "https://www.mppe.gob.ve/educate-principal/",
    statusExpect: ["EDÚCATE EN VENEZUELA", "Crear cuenta"],
  },
  {
    name: "Founding of the Bolivarian University of the Communes",
    nameLocal: "Universidad Bolivariana de las Comunas",
    instrument: {"type": "decree", "reference": "Decreto 3.833, Gaceta Oficial 6.453 Extraordinario"},
    yearStart: 2019,
    active: false,
    types: ["higher-ed-access", "governance"],
    pops: ["tertiary"],
    summary: "Created a public university to provide higher education for communal organizations and their communities.",
    yearUrl: "https://www.traviesoevans.com/travieso/wp-content/uploads/gacetas/2025/05-mayo/2025-05-28-43137.pdf",
    yearExpect: ["Decreto N° 3.833", "25 de abril de 2019", "Universidad Bolivariana de las Comunas"],
    statusUrl: "https://www.traviesoevans.com/travieso/wp-content/uploads/gacetas/2025/05-mayo/2025-05-28-43137.pdf",
    statusExpect: ["Se transforma la Universidad Bolivariana de las Comunas", "28 de mayo de 2025", "Universidad Nacional Especializada"],
    yearEnd: 2025,
  },
  {
    name: "Refounding of the National University of the Communes",
    nameLocal: "Universidad Nacional de las Comunas",
    instrument: {"type": "decree", "reference": "Decreto 5.130, Gaceta Oficial 43.137"},
    yearStart: 2025,
    active: true,
    types: ["higher-ed-access", "governance"],
    pops: ["tertiary"],
    summary: "Reconstitutes the former Bolivarian university as a specialized national university with its own assets and a mandate for communal education and research.",
    yearUrl: "https://www.traviesoevans.com/travieso/wp-content/uploads/gacetas/2025/05-mayo/2025-05-28-43137.pdf",
    yearExpect: ["Decreto N° 5.130", "28 de mayo de 2025"],
    statusUrl: "https://www.unacom.edu.ve/2026/09/04/unacom-inicia-el-periodo-academico-2026-ii-con-enfasis-en-la-practica-territorial/",
    statusExpect: ["Unacom inicia el período académico 2026-II"],
    acronym: "UNACOM",
  },
  {
    name: "National Center for Improving Science Teaching",
    nameLocal: "Centro Nacional para el Mejoramiento de la Enseñanza de la Ciencia",
    instrument: {"type": "decree", "reference": "Decreto 1.365, Gaceta Oficial 30.171"},
    yearStart: 1973,
    active: true,
    types: ["teacher-reform"],
    pops: ["teachers", "primary", "secondary"],
    summary: "Supports improved science and mathematics teaching through research, materials and teacher development.",
    yearUrl: "https://transparenciave.org/wp-content/uploads/2016/11/02.1.-Ley-de-Presupuesto-2009-T%C3%ADtulo-I-II-1.pdf",
    yearExpect: ["Decreto Nº 1365", "06 de agosto de 1973", "Centro Nacional para el Mejoramiento de la Enseñanza de la Ciencia"],
    statusUrl: "https://www.aporrea.org/media/2025/11/go-43247.pdf",
    statusExpect: ["3 de noviembre de 2025", "la Ciencia (CENAMEC), Fundación adscrita"],
    note: "The official history dates the creation decree to 1973. The center began operating in 1974 and became a state foundation in 1995 with its science-teaching mandate intact.",
    acronym: "CENAMEC",
  },
  {
    name: "Open Schools August holiday program",
    nameLocal: "Plan Agosto de Escuelas Abiertas",
    instrument: {"type": "program", "reference": "Ministerio del Poder Popular para la Educación"},
    yearStart: 2021,
    active: true,
    types: ["access", "extended-day"],
    pops: ["primary", "secondary"],
    summary: "Opens schools during the August vacation for recreation, cultural activities and student support.",
    urls: ["https://zonaeducativanuevaesparta.blogspot.com/2021/08/70-instituciones-educativas.html", "https://diariodelosandes.com/inicio-plan-vacacional-2019-en-el-municipio-san-rafael-de-carvajal"],
    statusUrl: "https://www.mppe.gob.ve/noticias/2026/08/05/inici%C3%B3-el-plan-agosto-de-escuelas-abiertas-en-nueve-municipios-de-cojedes/",
    statusExpect: ["Plan Agosto de Escuelas Abiertas 2026"],
    note: "The ministry confirms operation under the exact title in Cojedes in 2026. The earlier Trujillo and Nueva Esparta reports point to different editions and labels. The founding or first nationwide edition remains unverified.",
  },
  {
    name: "Republican refounding of the Central University of Venezuela",
    nameLocal: "Universidad Central de Venezuela",
    instrument: {"type": "decree", "reference": "Decreto de 24 de junio de 1827 (Estatutos Republicanos)"},
    yearStart: 1827,
    yearEnd: 1843,
    active: false,
    types: ["higher-ed-access", "governance"],
    pops: ["tertiary"],
    summary: "Replaced the colonial University of Caracas's rules with republican statutes that ended admission by skin color, added new chairs and gave the university its own estates.",
    yearUrl: "https://ve.scielo.org/scielo.php?pid=S1316-49102008000200015&script=sci_arttext",
    yearExpect: ["decreto del 24 de junio de 1827", "Estatutos Republicanos de la Universidad Central de Venezuela"],
    statusUrl: "https://ve.scielo.org/scielo.php?pid=S1316-49102008000200015&script=sci_arttext",
    statusExpect: ["Tomando por norma este decreto del Libertador, el Congreso de Venezuela sancionó en 1843 el Código de Instrucción Pública"],
    urls: ["https://noticiencias.ucv.ve/gaceta-universitaria-ordinaria-trimestre-iii-ano-2026/"],
    note: "The row covers the post-independence refounding of the operating university. The 1827 statutes replaced the colonial university’s ordinances. Round 8 second read: the statutes are the founding instrument, not the university, so the row ends when the 1843 Code of Public Instruction, which the history names as built on Bolívar's decree, replaced them as the university's governing law. The university still exists under the 1970 Universities Law.",
    acronym: "UCV",
  },
];

await author({ country: 'venezuela', label, dup: DUP, drop: DROP, kept: K, gaps: G });
