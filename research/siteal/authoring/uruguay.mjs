// Authoring table for Uruguay: node research/siteal/authoring/uruguay.mjs
// Writes research/siteal/{triage,entries,gaps,held}/uruguay.json through scripts/siteal/author.mjs,
// which refuses URLs that are not in research/siteal/sources/uruguay.json with status 200 and
// holds any row without a yearUrl or statusUrl.
import { author } from '../../../scripts/siteal/author.mjs';

// IMPO consolidated law texts. The header carries the promulgation date and, when the whole
// law was repealed, a "Derogada/o por" line; article notes carry partial repeals.
const LEY = (n) => `https://www.impo.com.uy/bases/leyes/${n}`;
const DL = (n) => `https://www.impo.com.uy/bases/decretos-ley/${n}`;
const DEC = (n) => `https://www.impo.com.uy/bases/decretos/${n}`;

// Annual reports and inventories used to settle status.
// Presidencia, Memorias 2025 Tomo II: the national government's annual report for 2025
// (sent to Parliament in 2026), with chapters for MEC, MIDES, MTSS and others.
const MEM25 = 'https://medios.presidencia.gub.uy/legal/2026/proyectos/02/presidencia_347_MEMORIAS%202025%20-%20Tomo%20II.pdf';
// ANEP, Mapeo de Oferta y Dispositivos de la ANEP, Informe 2025 (published December 2025):
// one sheet per current ANEP program with "Año de creación".
const MAPEO = 'https://pcentrales.anep.edu.uy/sites/default/files/2025-12/Mapeo%20de%20Oferta%20y%20Dispositivos%20de%20la%20ANEP_Informe%202025.pdf';
// ANEP, Relevamiento de programas y proyectos 2013: program sheets with start years.
const REL13 = 'https://observatorio.anep.edu.uy/sites/default/files/arch/RelevamientoProgramasProyectos_2013.PDF';
// ANEP, Memoria de gestión 2020-2024 (March 2025).
const ANEP_MEM = 'https://anep.edu.uy/sites/default/files/images/2025/noticias/marzo/250321/ANEP%20Memoria%20de%20gestio%CC%81n%202020-2024.pdf';
// ANEP, Rendición de Cuentas, ejercicio 2025 (presentation to Parliament, August 2026).
const ANEP_RC25 = 'https://www.anep.edu.uy/sites/default/files/images/2026/noticias/agosto/260806/Presentacio%CC%81n%20Parlamento%20Presupuesto%20y%20Balance%202026%20v2.pdf';
// ANEP, Resolución 2269 of 19/08/2025: budget and education development plan 2025-2029.
const ANEP_PDE25 = 'https://www.anep.edu.uy/sites/default/files/images/2025/resoluciones/202501/AAA0250272269.pdf';
// MEC, Plan de Política Educativa Nacional 2025-2030.
const PPEN25 = 'https://www.gub.uy/ministerio-educacion-cultura/sites/ministerio-educacion-cultura/files/2026-03/Plan%20Nacional%20de%20Pol%C3%ADtica%20Educativa%202025%2008%2029.pdf';
// ANEP, Rendición de Cuentas 2014 and 2016, Tomo I: program reports with start dates.
const ANEP_RC14 = 'https://www.anep.edu.uy/sites/default/files/images/Archivos/presupuestos-rendicion-balances/Rendici%C3%B3n%20de%20Cuentas%20-%202014%20Tomo%20I.pdf';
const ANEP_RC16 = 'https://www.anep.edu.uy/sites/default/files/images/Archivos/presupuestos-rendicion-balances/Rendici%C3%B3n%20de%20Cuentas%202016%20-%20Tomo%20I.pdf';
// DGEIP, 15 August 2023: presentation of the Asiste, Aprende+ and Avanza plans.
const DGEIP_PLANES = 'https://www.dgeip.edu.uy/prensa/4225-planes-de-primaria-asiste,-aprende-y-avanza/';
// MIDES guide of social programs: one page per program with "Año de Creación".
const MIDES_GUIA = (n) => `https://www.gub.uy/ministerio-desarrollo-social/node/${n}`;

function label(url) {
  const u = new URL(url);
  const h = u.hostname;
  const p = u.pathname;
  if (h === 'archive.org' && p.includes('/historiadealescu00arau/')) return 'Orestes Araújo, Historia de la escuela uruguaya (Internet Archive)';
  if (h === 'revista.liberato.com.br') return 'Revista Liberato';
  if (h === 'ojs.fhce.edu.uy') return 'Contemporánea (Universidad de la República)';
  if (h === 'www.pedeciba.edu.uy') return 'PEDECIBA';
  if (h === 'archivosdocumentales.udelar.edu.uy') return 'Archivo General de la Universidad de la República';
  if (h === 'www.dges.edu.uy') return 'Dirección General de Educación Secundaria';
  if (h === 'revista.fder.edu.uy' && p === '/index.php/rfd/article/download/197/219/') return 'Revista de la Facultad de Derecho (Universidad de la República)';
  if (h === 'anaforas.fic.edu.uy' && p.includes('/42667/')) return 'Anáforas (Universidad de la República)';
  if (h === 'www.memoria.fahce.unlp.edu.ar') return 'Universidad Nacional de La Plata';
  if (h.endsWith('impo.com.uy')) return 'IMPO (Registro Nacional de Leyes y Decretos)';
  if (h.endsWith('fao.org')) return 'FAO';
  if (h.endsWith('iadb.org')) return 'Inter-American Development Bank';
  if (h.endsWith('worldbank.org') || h.endsWith('bancomundial.org')) return 'World Bank';
  if (h === 'www.cfe.edu.uy') return 'Consejo de Formación en Educación';
  if (h.endsWith('anep.edu.uy')) return 'ANEP';
  if (h === 'udelar.edu.uy') return 'Universidad de la República';
  if (h === 'archivo.mides.gub.uy') return 'Ministerio de Desarrollo Social';
  if (h === 'ipa.cfe.edu.uy') return 'Consejo de Formación en Educación';
  if (h === 'repositorio.cfe.edu.uy') return 'Consejo de Formación en Educación';
  if (h === 'dges.edu.uy') return 'Dirección General de Educación Secundaria';
  if (h === 'fhce.edu.uy') return 'Universidad de la República';
  if (h === 'medios.presidencia.gub.uy' || p.startsWith('/presidencia/')) return 'Presidencia de la República';
  if (p.startsWith('/ministerio-educacion-cultura/')) return 'Ministerio de Educación y Cultura';
  if (p.startsWith('/ministerio-desarrollo-social/') || p.startsWith('/sistema-cuidados/')) return 'Ministerio de Desarrollo Social';
  if (p.startsWith('/secretaria-derechos-humanos/')) return 'Secretaría de Derechos Humanos, Presidencia';
  if (h.endsWith('inau.gub.uy')) return 'INAU';
  if (h.endsWith('inefop.uy')) return 'INEFOP';
  if (h.endsWith('ineed.edu.uy')) return 'INEEd';
  if (h === 'inaeet.uy') return 'INAEET';
  if (h === 'documentos.diputados.gub.uy') return 'Cámara de Representantes';
  if (h === 'visualizador.gobiernoabierto.gub.uy') return 'MIDES (Observatorio Afrodescendiente)';
  if (h === 'siteal.iiep.unesco.org') return 'SITEAL (IIEP-UNESCO)';
  return 'Gobierno de Uruguay';
}

// ---------- triage ----------
// duplicateOf: an existing catalog id, or the nid of another kept SITEAL record.
const DUP = {
  554: ['plan-ceibal', 'Law that created the Centro Ceibal (CITS) to run Plan Ceibal; the documented Plan Ceibal entry covers it.'],
  1185: ['uruguay-maestros-comunitarios', 'Same program as the documented Community Teachers entry.'],
  1191: ['plan-ceibal', 'Same program as the documented Plan Ceibal entry (SITEAL record is an evaluation plus the 2007 decree).'],
  1196: [4196, 'UNICEF and CEIP evaluation of the APRENDER schools program; kept once as nid 4196.'],
  1198: ['uruguay-escuelas-tiempo-completo', 'Same program as the documented Full-Time Schools entry (SITEAL record is an evaluation).'],
};
const DROP = {
  544: ['incidental', 'Law that creates the national care system for dependent people; childcare is one of its populations.'],
  548: ['incidental', 'Children and adolescents code; education is one of many areas.'],
  559: ['incidental', 'National care plan 2016-2020; childcare is one component.'],
  567: ['incidental', 'First-job program for students run by the labor ministry; it gives work experience, not education.'],
  572: ['incidental', 'Gender equality law and first national equal opportunity plan.'],
  574: ['incidental', 'Full national constitution.'],
  577: ['incidental', 'Science, technology and innovation plan that does not govern higher education.'],
  579: ['incidental', 'Open government action plan 2014-2016.'],
  995: ['incidental', 'Law approving the UN Convention on the Rights of the Child.'],
  1172: ['incidental', 'National digital agenda; education is one line of action.'],
  1174: ['incidental', 'National early childhood, childhood and adolescence plan 2016-2020; education is one of several areas.'],
  2451: ['incidental', 'Family support strategy for households in extreme vulnerability; education is one of several services.'],
  2636: ['budget-or-fiscal', 'National budget law 2010-2014.'],
  3386: ['incidental', 'Presidential resolution on monitoring the Sustainable Development Goals.'],
  3387: ['incidental', 'Law creating the National Institute for Minors, a child protection agency.'],
  3392: ['incidental', 'Disability protection law; education is one chapter.'],
  3398: ['incidental', 'Youth football player program of the national sports secretariat; school support is one of three areas.'],
  3887: ['incidental', 'Active employment policy law; training is one instrument among hiring subsidies.'],
  3889: ['incidental', 'National care plan 2021-2025.'],
  4161: ['incidental', 'National childhood and adolescence strategy 2010-2030; education is one area.'],
  4198: ['incidental', 'Law approving the UN Convention on the Rights of Persons with Disabilities.'],
  4199: ['incidental', 'Law creating the juvenile justice institute (INISA).'],
  4201: ['incidental', 'Gender-based violence law.'],
  4202: ['incidental', 'Law creating the system that protects children and adolescents from violence (SIPIAV).'],
  4548: ['incidental', 'Strategic plan of the Education and Culture Ministry as a whole; education is one area beside culture and science.'],
  5134: ['incidental', 'National care plan 2026-2030.'],
  5137: ['incidental', 'Public works employment program; job training is one of two components.'],
};

// ---------- kept SITEAL records ----------
// yearUrl: creation instrument or official history showing yearStart. statusUrl: repeal,
// replacement, successor or closure for ended rows; current law text, a current program page,
// the 2025 government annual report (Memorias 2025) or ANEP's 2025 program inventory for active
// rows. yearExpect and statusExpect are this row's own strings on those pages.
// ANEP's 2025 inventory "Año de creación" is used as a year source only when no other official
// source disagrees; where another official source states the year, that source is the yearUrl.
const K = [
  { nid: 545, name: 'Initial Education Law', nameLocal: 'Ley de Educación Inicial', instrument: { type: 'law', reference: 'Ley Nº 17.015 de 20/10/1998' }, yearStart: 1998, active: true, types: ['early-childhood', 'access'], pops: ['early-childhood'], summary: 'Defines early education for children under six, declares free public provision of social interest and directs ANEP to implement compulsory schooling at five and expand access at four.', yearUrl: LEY('17015-1998'), yearExpect: ['Ley N° 17015', 'Promulgación: 20/10/1998'], statusUrl: LEY('17015-1998'), statusExpect: ['Documento Actualizado', 'Declárase de interés social la gratuidad de la educación inicial', 'implementar la obligatoriedad de la educación inicial en el nivel cinco años'], note: 'IMPO consolidated text shows only article 4 repealed (by the 2004 children code); no whole-law repeal. Article 3 declares free provision of social interest; article 5 has ANEP implement compulsory initial education at age five.' },
  { nid: 550, name: 'General Education Law (2008)', nameLocal: 'Ley General de Educación', acronym: 'LGE', instrument: { type: 'law', reference: 'Ley Nº 18.437 de 12/12/2008' }, yearStart: 2008, active: true, types: ['governance', 'access'], pops: ['all'], summary: 'Sets education as a fundamental human right, makes it compulsory from age four through upper secondary school and organizes the national public education system and its bodies.', yearUrl: LEY('18437-2008'), yearExpect: ['Ley N° 18437', 'Promulgación: 12/12/2008'], statusUrl: LEY('18437-2008'), statusExpect: ['Documento Actualizado', 'Ley Nº 20.446 de 16/12/2025', 'Es obligatoria la educación inicial a partir de los cuatro años de edad'], note: 'Promulgated 12/12/2008, published 16/01/2009 (SITEAL gives 2009). IMPO text carries amendments through Ley 20.446 of 16/12/2025; article 7 in the wording of Ley 19.889 sets compulsory education from age four.' },
  { nid: 561, name: 'Community Classrooms Program', nameLocal: 'Programa Aulas Comunitarias', acronym: 'PAC', instrument: { type: 'program' }, yearStart: 2007, active: false, types: ['access', 'tutoring'], pops: ['secondary', 'low-income'], summary: 'Funded civil society organizations to run classrooms that helped adolescents who had left lower secondary school return to education.', yearUrl: 'https://www.ineed.edu.uy/wp-content/uploads/2016/09/panorama-programas-ed.pdf', yearExpect: ['Programa Aulas Comunitarias', 'Fue creado en 2007 por el CES y el MIDES'], statusUrl: 'https://fhce.edu.uy/oded/wp-content/uploads/sites/3/2025/04/Impulso-y-Freno-Bordoli-Martinis_compressed.pdf', statusExpect: ["proceso de sustitución por la Propuesta 2016", "las aulas comunitarias terminan de cerrarse"], yearEnd: 2021, urls: ["https://dges.edu.uy/sites/default/files/news/Rendicin_Quinquenal_CES_2015_2020.pdf"], note: 'The Secondary Education Council’s five-year accountability report documents the phased closures and transition to Propuesta 2016. The Universidad de la República research history dates the final closures to 2021.' },
  { nid: 563, name: 'Uruguay Studies Program', nameLocal: 'Programa Uruguay Estudia', acronym: 'PUE', instrument: { type: 'program' }, yearStart: 2009, active: true, types: ['adult-ed', 'tutoring'], pops: ['secondary', 'all'], summary: 'Offers adults a flexible route to finish lower secondary school and tutoring in the final outstanding subjects of upper secondary school or teacher training.', urls: [MAPEO], yearUrl: 'https://www.gub.uy/ministerio-educacion-cultura/comunicacion/noticias/inclusion-educativa', yearExpect: ['Uruguay Estudia', 'Esta iniciativa comenzó en 2009'], statusUrl: MAPEO, statusExpect: ['Programa Uruguay Estudia (PUE)'], note: 'MEC (17/04/2015): the initiative began in 2009 under an agreement led by the Education Ministry. ANEP\'s 2025 inventory agrees (Año de creación 2009) and lists its three current lines. SITEAL\'s 2014 is the year of a MIDES description.' },
  { nid: 565, name: "Educational Commitment Program", nameLocal: "Programa Compromiso Educativo", instrument: {"type":"program"}, yearStart: 2011, yearEnd: 2018, active: false, types: ["access","tutoring"], pops: ["secondary","low-income"], summary: "Provided study grants, peer mentoring and education agreements to help upper secondary students stay in school.", yearUrl: "https://archivo.mides.gub.uy/33720/compromiso-cumplido", yearExpect: ["Compromiso Educativo nació en 2011"], statusUrl: "https://visualizador.gobiernoabierto.gub.uy/visualizador/api/repos/%3Apublic%3Aorganismos%3Amides%3AObservatorio_Afrodescendiente.wcdf/generatedContent", statusExpect: ["Becas de Apoyo Económico del Programa Compromiso Educativo","2018, año en que el programa dejó de funcionar"], note: "The MIDES observatory's note in the scholarship section dates the cessation of the Compromiso Educativo program to 2018." },
  { nid: 568, name: 'Open Schools Program (+Centro)', nameLocal: 'Programa Centros Educativos Abiertos (+Centro)', instrument: { type: 'program' }, yearStart: 2011, yearEnd: 2015, active: false, types: ['extended-day'], pops: ['secondary'], summary: 'Opened secondary schools on weekends for sports, arts, cultural and recreational activities run with young people and their communities.', yearUrl: 'https://medios.presidencia.gub.uy/jm_portal/2012/mem_anual/mides/mides.pdf', yearExpect: ['También en 2011 se inició el programa Más CENTRO'],
    statusUrl: "https://www.gub.uy/ministerio-desarrollo-social/sites/ministerio-desarrollo-social/files/documentos/publicaciones/906.pdf", statusExpect: ["El Programa +Centro (Centros Educativos Abiertos) que se implementó entre los años 2011 y 2015", "En el año 2015 se realizó su última edición"], note: "INJU’s institutional report identifies the 2015 edition as the program’s last." },
  { nid: 570, name: 'National Human Rights Education Plan (2016)', nameLocal: 'Plan Nacional de Educación en Derechos Humanos', acronym: 'PNEDH', instrument: { type: 'plan', reference: 'Aprobado por la CCSNEP, diciembre de 2016' }, yearStart: 2016, yearEnd: 2020, active: false, types: ['curriculum'], pops: ['all'], summary: 'Set strategic goals and institutional commitments for human rights education across public education bodies.', urls: ['https://www.gub.uy/ministerio-educacion-cultura/comunicacion/noticias/se-presento-segundo-plan-nacional-educacion-derechos-humanos-2026-2030'], yearUrl: 'https://www.gub.uy/secretaria-derechos-humanos/sites/secretaria-derechos-humanos/files/2020-12/Informe%20de%20evaluaci%C3%B3n%20-%20Plan%20Nacional%20de%20Educaci%C3%B3n%20en%20Derechos%20Humanos%20Uruguay_0.pdf', yearExpect: ['En diciembre de 2016, la CCSNEP resuelve aprobar este documento'], statusUrl: 'https://www.gub.uy/secretaria-derechos-humanos/sites/secretaria-derechos-humanos/files/2020-12/Art%C3%ADculo%20AGESIC%20-%20Ha%20culminado%20el%20primer%20ciclo%20del%20Plan%20Nacional%20de%20Educaci%C3%B3n%20en%20Derechos%20Humanos_0.pdf', statusExpect: ['Ha culminado el primer ciclo del Plan Nacional de Educación en Derechos Humanos', 'compromisos con sus respectivos planes operativos para el período 2019 - 2020'], note: 'The coordinating commission approved it in December 2016 (evaluation report). The December 2020 article states its first cycle ended after the 2019-2020 commitments; a second plan for 2026-2030 was presented in November 2026.' },
  { nid: 575, name: 'Uruguay Grows With You', nameLocal: 'Uruguay Crece Contigo', acronym: 'UCC', instrument: { type: 'program', reference: 'Resolución 006/2012 de Presidencia' }, yearStart: 2012, active: true, types: ['early-childhood'], pops: ['early-childhood', 'low-income'], summary: 'Offers universal newborn kits and parenting guidance, with direct support prioritizing vulnerable families with a pregnant member or a child under one.', urls: [MEM25], yearUrl: 'https://www.gub.uy/ministerio-desarrollo-social/sites/ministerio-desarrollo-social/files/documentos/publicaciones/Anexo%20Uruguay%20Crece%20Contigo.pdf', yearExpect: ['Programa de igual nombre creado en el año 2012', 'Resolución 006/2012 de Presidencia'], statusUrl: 'https://www.gub.uy/ministerio-desarrollo-social/comunicacion/publicaciones/acerca-uruguay-crece-contigo', statusExpect: ['Uruguay Crece Contigo es un área programática de la Dirección Nacional de Desarrollo Social', '31/07/2026'], note: 'Created in 2012 under OPP by Presidential Resolution 006/2012 and moved to MIDES in 2015 (MIDES transition report). The MIDES page dated 31/07/2026 and Memorias 2025 describe it as running.' },
  { nid: 581, name: 'National Digital Literacy Plan', nameLocal: 'Plan Nacional de Alfabetización Digital', instrument: { type: 'plan' }, yearStart: 2010, active: false, types: ['digital-inclusion', 'adult-ed'], pops: ['all'], summary: 'Teaches adults basic computer and internet skills in free workshops at the Education Ministry\'s community centers across the country.', yearUrl: 'https://archivo.presidencia.gub.uy/sci/noticias/2010/06/2010060401.htm', yearExpect: ['Plan Nacional de Alfabetización Digital', '2010'], note: "MEC identified delivery through Centros MEC in January 2020. Ley 19.924 redeployed the Centros MEC staff, and the 2026 education congress discussed a new inclusive digital literacy plan. These sources do not establish when the 2010 plan itself closed or who continued its work." },
  { nid: 1177, name: 'Early Childhood Care and Socio-educational Inclusion Program', nameLocal: 'Programa de Cuidado e Inclusión Socioeducativa para la Primera Infancia', acronym: 'CISEPI', instrument: { type: 'program' }, yearStart: 2013, active: true, types: ['early-childhood', 'access'], pops: ['early-childhood', 'low-income'], summary: 'Pays private childcare centers to enroll children aged 0 to 2 from vulnerable households where public places are lacking.', statusUrl: 'https://www.gub.uy/sistema-cuidados/tramites-y-servicios/servicios/becas-inclusion-socioeducativa-bis', statusExpect: ['Becas de Inclusión Socioeducativa (BIS)'], yearUrl: 'https://www.gub.uy/ministerio-desarrollo-social/sites/ministerio-desarrollo-social/files/documentos/publicaciones/1715.pdf', yearExpect: ['en el año 2013 se crea un programa de bonos', 'Cuidados e Inclusión Socioeducativa para la Primera Infancia'], note: 'MIDES identifies the creation of the original CISEPI voucher program in 2013. Its current design protocol also dates creation to 2013; the 2016 date in earlier MIDES reporting refers to the expansion and redesign as BIS.' },
  { nid: 2634, name: 'Organic Law of the University of the Republic', nameLocal: 'Ley Orgánica de la Universidad de la República', instrument: { type: 'law', reference: 'Ley Nº 12.549 de 16/10/1958' }, yearStart: 1958, active: true, types: ['governance'], pops: ['tertiary'], summary: 'Organizes the University of the Republic as an autonomous public entity governed by teachers, students and graduates, and sets its aims and governing bodies.', yearUrl: LEY('12549-1958'), yearExpect: ['Ley N° 12549', 'Promulgación: 16/10/1958'], statusUrl: LEY('12549-1958'), statusExpect: ['Documento Actualizado', 'Ley Nº 19.889 de 09/07/2020 artículo 146'], note: 'IMPO text in force, with amendments through Ley 19.889 (2020).' },
  { nid: 2635, name: 'Solidarity Fund Law', nameLocal: 'Ley del Fondo de Solidaridad', instrument: { type: 'law', reference: 'Ley Nº 16.524 de 25/07/1994' }, yearStart: 1994, active: true, types: ['higher-ed-access', 'financing'], pops: ['tertiary', 'low-income'], summary: 'Creates a fund financed by graduate contributions to support students with financial need at the University of the Republic, the Technological University and public technical tertiary programs.', urls: [MEM25], yearUrl: LEY('16524-1994'), yearExpect: ['Ley N° 16524', 'Promulgación: 25/07/1994'], statusUrl: MEM25, statusExpect: ['Fondo de Solidaridad obtuvo un récord de otorgamiento de becas'], note: 'Memorias 2025 reports a record 10,451 Fondo de Solidaridad scholarships in 2025.' },
  { nid: 2922, name: 'ANEP Education Development Plan 2020-2024', nameLocal: 'Plan de Desarrollo Educativo 2020-2024', instrument: { type: 'plan' }, yearStart: 2020, yearEnd: 2024, active: false, types: ['governance'], pops: ['all'], summary: 'Set ANEP\'s goals and budget lines for 2020 to 2024 on access, completion and learning gains, with a focus on students in vulnerable contexts.', yearUrl: ANEP_MEM, yearExpect: ['Plan de Desarrollo Educativo 2020-2024', 'Plan de Desarrollo Educativo presentado en agosto de 2020'], statusUrl: ANEP_PDE25, statusExpect: ['Proyecto de Presupuesto y Plan de Desarrollo Educativo 2025'], note: 'Presented to Parliament in August 2020 with the five-year budget (ANEP 2020-2024 report). Its term ended in 2024 and its successor, ANEP\'s 2025-2029 plan (Resolución 2269 of 19/08/2025), is the status source.' },
  { nid: 3073, name: 'Always Learning Program', nameLocal: 'Programa Aprender Siempre', acronym: 'PAS', instrument: { type: 'program' }, yearStart: 2008, active: true, types: ['adult-ed'], pops: ['all'], summary: 'Runs non-formal education courses and workshops for young people and adults across the country through the Education Ministry.', urls: [MEM25], yearUrl: 'https://www.gub.uy/ministerio-educacion-cultura/politicas-y-gestion/pas-programa-aprender-siempre', yearExpect: ['Programa Aprender Siempre', 'Desde el año 2008'], statusUrl: 'https://www.gub.uy/ministerio-educacion-cultura/politicas-y-gestion/programa-aprender-siempre-2025', statusExpect: ['Programa Aprender Siempre', '30/04/2026'], note: 'MEC page: activities since 2008. Current MEC program page dated 30/04/2026; Memorias 2025 also reports its 2025 work. SITEAL record is an eleven-year review.' },
  { nid: 3388, name: 'Technological University Law', nameLocal: 'Ley de creación de la Universidad Tecnológica', acronym: 'UTEC', instrument: { type: 'law', reference: 'Ley Nº 19.043 de 28/12/2012' }, yearStart: 2012, active: true, types: ['governance', 'tvet'], pops: ['tertiary'], summary: 'Creates the Technological University (UTEC) as an autonomous public entity for technological and professional tertiary teaching, research and extension.', yearUrl: LEY('19043-2012'), yearExpect: ['Ley N° 19043', 'Promulgación: 28/12/2012'], statusUrl: LEY('19043-2012'), statusExpect: ['Documento Actualizado', 'La Universidad Tecnológica (UTEC) es una persona jurídica pública'], note: 'Promulgated 28/12/2012, published 08/01/2013 (SITEAL gives 2013). IMPO text carries amendments through Ley 20.125 (2023).' },
  { nid: 3389, name: 'Decree-Law creating the Labor University of Uruguay', nameLocal: 'Decreto-Ley de creación de la Universidad del Trabajo del Uruguay', acronym: 'UTU', instrument: { type: 'decree', reference: 'Decreto-Ley Nº 10.225 de 09/09/1942' }, yearStart: 1942, yearEnd: 1973, active: false, types: ['tvet', 'governance'], pops: ['secondary'], summary: 'Created the Labor University of Uruguay from the official industrial education bodies to run public technical and vocational schools.', yearUrl: DL('10225-1942'), yearExpect: ['Decreto Ley N° 10225', 'Promulgación: 09/09/1942'], statusUrl: DL('10225-1942'), statusExpect: ['Derogada/o por: Ley Nº 14.101 de 04/01/1973 artículo 70'], note: 'IMPO: repealed by Ley 14.101 of 04/01/1973 (published 09/01/1973), article 70.' },
  { nid: 3390, name: 'National Institute of Employment and Vocational Training Law', nameLocal: 'Ley del Instituto Nacional de Empleo y Formación Profesional', acronym: 'INEFOP', instrument: { type: 'law', reference: 'Ley Nº 18.406 de 24/10/2008' }, yearStart: 2008, active: true, types: ['tvet'], pops: ['all'], summary: 'Creates INEFOP as a tripartite body with public legal status outside the state administration to fund and manage private-sector vocational training and employment services.', yearUrl: LEY('18406-2008'), yearExpect: ['Ley N° 18406', 'Promulgación: 24/10/2008'], statusUrl: LEY('18406-2008'), statusExpect: ['Documento Actualizado', 'Ley Nº 19.924 de 18/12/2020'], note: 'IMPO text in force, with amendments through Ley 19.924 (2020).' },
  { nid: 3427, name: 'Educational Trajectory Protection System', nameLocal: 'Sistema de Protección de Trayectorias Educativas', acronym: 'SPTE', instrument: { type: 'program', reference: 'Resolución CODICEN Nº 80, Acta Nº 95, 02/12/2015' }, yearStart: 2015, active: true, types: ['access', 'governance'], pops: ['primary', 'secondary'], summary: 'Tracks students aged 12 to 17, especially those leaving primary school or in secondary education, to identify dropout risks early and coordinate support.', yearUrl: ANEP_RC16, yearExpect: ['Sistema de Protección de Trayectorias Educativas', 'fecha 2 de diciembre de 2015 el Consejo Directivo Central', 'aprueba la propuesta de un SPTE (Resolución N°80 Acta N°95)'], statusUrl: MAPEO, statusExpect: ['Sistema de Protección de Trayectorias Educativas Subsistema al que pertenece'], note: 'ANEP 2016 accountability report: CODICEN approved the SPTE proposal on 2 December 2015 (Resolución 80, Acta 95). CODICEN Resolution 46, Acta 15 (May 2015), which ANEP\'s 2025 inventory footnotes, created the Dirección Sectorial de Integración Educativa that runs it. The 2025 inventory lists the SPTE as current.' },
  { nid: 3632, name: 'INEFOP Strategic Plan 2021-2024', nameLocal: 'Plan Estratégico 2021-2024 del Instituto Nacional de Empleo y Formación Profesional', instrument: { type: 'plan' }, yearStart: 2021, yearEnd: 2024, active: false, types: ['tvet'], pops: ['all'], summary: 'Set INEFOP\'s goals for 2021 to 2024 on lifelong learning, vocational guidance and job training matched to labor market needs.', urls: ['https://www.gub.uy/ministerio-educacion-cultura/comunicacion/noticias/inefop-presento-agenda-estrategica-2026-2030-foco-equidad-integracion'], yearUrl: 'https://www.inefop.uy/_files/ugd/d2c909_62fa57031773420c9fb4d965a006123c.pdf', yearExpect: ['Planificación Estratégica 2021 - 2024'], statusUrl: 'https://www.gub.uy/presidencia/comunicacion/noticias/inefop-trabajo-empleo-estrategia-quinquenio', statusExpect: ['Agenda Estratégica 2026-2030', 'Inefop', '16/04/2026'], note: 'Fixed term 2021-2024 stated in the plan\'s own title has passed. Status source is the successor: INEFOP presented its Agenda Estratégica 2026-2030 on 16/04/2026 (Presidencia, MEC). A search snippet labels an INEFOP document "Plan Estratégico 2021 - 2025", but the page refused automated fetches, so no extension is recorded.' },
  { nid: 3888, name: "Sexual Education Program", nameLocal: "Programa de Educación Sexual", acronym: "PES", instrument: { type: "program", reference: "Resolución CODICEN Nº 1, Acta Extraordinaria Nº 35, 16/11/2006" }, yearStart: 2006, yearEnd: 2019, active: false, types: ["curriculum", "teacher-reform"], pops: ["primary", "secondary", "teachers"], summary: "Trained teachers, developed teaching resources and established departmental reference centers for sexual education across public education levels.", yearUrl: "https://www.anep.edu.uy/sites/default/files/images/te-programas/2023/finales/Orientaciones%20-%20Educaci%C3%B3n%20en%20Sexualidad%202024v.pdf", yearExpect: ["en el año 2006 el Codicen", "dio comienzo al Programa Nacional de Educación Sexual"], statusUrl: "https://www.anep.edu.uy/sites/default/files/images/2026/resoluciones/202502/AAA0260382953.pdf", statusExpect: ["2006 - 2019: Creación e implementación del Programa Nacional de Educación Sexual (PES)", "El Programa Nacional de Educación Sexual deja de tener una estructura central"], note: "The 2026 ANEP plan dates the program’s implementation through 2019 and describes loss of its central and departmental structure in the following period." },
  { nid: 4178, name: 'Family Allowances, Equity Plan', nameLocal: 'Asignaciones Familiares - Plan de Equidad', acronym: 'AFAM-PE', instrument: { type: 'law', reference: 'Ley Nº 18.227 de 22/12/2007' }, yearStart: 2007, active: true, types: ['cct'], pops: ['low-income', 'primary', 'secondary'], summary: 'Pays monthly allowances for children and adolescents in vulnerable households or full-time institutional care, with health checkups and school attendance generally required.', urls: [LEY('18227-2007')], yearUrl: LEY('18227-2007'), yearExpect: ['Ley N° 18227', 'Promulgación: 22/12/2007'], statusUrl: MEM25, statusExpect: ['407.739 beneficiarios de Asignación Familiar-Plan de Equidad'], note: 'Law promulgated 22/12/2007; payments began in 2008 (SITEAL gives 2008). Memorias 2025 reports 407,739 beneficiaries.' },
  { nid: 4180, name: "School Feeding Program", nameLocal: "Programa de Alimentación Escolar", acronym: "PAE", instrument: { type: "program", reference: "Administración Nacional de Educación Pública" }, yearStart: 1920, active: true, types: ["school-feeding"], pops: ["early-childhood", "primary"], summary: "Serves meals in public kindergartens and primary schools to complement children’s diets and support their learning.", yearUrl: "https://www.fao.org/platforms/school-food/around-the-world/latin-america-and-the-caribbean/uruguay/es", yearExpect: ["programa de alimentación escolar (PAE) desde 1920"], statusUrl: "https://pcentrales.anep.edu.uy/node/274", statusExpect: ["Programa de Alimentación Escolar (PAE)"], note: "FAO dates the national school feeding program to 1920. Some earlier histories describe school milk and canteen services without giving a date for the named program." },
  { nid: 4188, name: 'Plan CAIF (Childhood and Family Care Centers)', nameLocal: 'Plan CAIF (Centros de Atención a la Infancia y la Familia)', acronym: 'CAIF', instrument: { type: 'program' }, yearStart: 1988, active: true, types: ['early-childhood'], pops: ['early-childhood', 'low-income'], summary: 'Funds civil society organizations to provide early education and family support from pregnancy until age three, especially for families facing poverty or other vulnerabilities.', yearUrl: 'https://www.gub.uy/ministerio-desarrollo-social/comunicacion/publicaciones/plan-caif-1988-2008', yearExpect: ['Plan CAIF 1988 - 2008'], statusUrl: 'https://inau.gub.uy/sites/default/files/2026-08/BASES%20CAIF%20TIPO%20C%20Barrio%20P%C3%A9rez%20Castellanos.pdf', statusExpect: ['Perfil CAIF', '14 de agosto de 2026'], note: 'MIDES publication "Plan CAIF 1988-2008" dates the start. INAU opened a call for a new CAIF center in August 2026.' },
  { nid: 4196, name: 'APRENDER Schools Program', nameLocal: 'Programa de Escuelas APRENDER (Atención Prioritaria en Entornos con Dificultades Estructurales Relativas)', acronym: 'APRENDER', instrument: { type: 'program' }, yearStart: 2011, active: true, types: ['access', 'tutoring'], pops: ['primary', 'low-income'], summary: 'Gives public primary schools in the poorest contexts extra teaching support and targeted strategies to keep children enrolled and improve learning.', urls: [MAPEO], yearUrl: 'https://siteal.iiep.unesco.org/sites/default/files/sit_accion_files/uruguay_programa_de_escuelas_aprender.pdf', yearExpect: ['Programa de Escuelas A.PR.EN.D.E.R.', 'El Programa nace en el año 2011'], statusUrl: MAPEO, statusExpect: ['(Atención Prioritaria en Entornos con Dificultades Estructurales Relativas) Subsistema al que pertenece: DGEIP. Dependencia de la ANEP a cargo: División Educación de la DGEIP. Convenio/s: DGEIP. Año de creación: 2011'], note: 'The DGEIP program document (contact aprender@dgeip.edu.uy, hosted by SITEAL) says the program was born in 2011; ANEP\'s 2025 inventory agrees and lists it as current.' },
  { nid: 4203, name: 'Law on preventing abuse in schools', nameLocal: 'Ley de prevención, detección e intervención respecto al maltrato en los centros educativos', instrument: { type: 'law', reference: 'Ley Nº 19.098 de 21/06/2013' }, yearStart: 2013, active: true, types: ['governance'], pops: ['primary', 'secondary'], summary: 'Declares the drafting of a school abuse protocol to be of national interest, directs ANEP to set its content and requires its use in public and private preschool, primary and secondary schools.', yearUrl: LEY('19098-2013'), yearExpect: ['Ley N° 19098', 'Promulgación: 21/06/2013'], statusUrl: LEY('19098-2013'), statusExpect: ['Documento Actualizado', 'protocolo de prevención, detección e intervención respecto al maltrato'], note: 'IMPO text shows no repeal. Article 1 declares the protocol of national interest, article 3 applies it to all public and private schools and article 4 has ANEP\'s central council set its content.' },
  { nid: 4205, name: 'Carlos Quijano Scholarship', nameLocal: 'Beca Carlos Quijano', acronym: 'BCQ', instrument: { type: 'law', reference: 'Ley Nº 18.046, artículo 32 (2006)' }, yearStart: 2006, active: true, types: ['higher-ed-access'], pops: ['tertiary'], summary: 'Helps Uruguayan citizens fund postgraduate study at home or abroad and reserves at least 30 percent of the scholarship fund for people of African descent.', urls: [LEY('18046-2006')], yearUrl: 'https://www.gub.uy/ministerio-educacion-cultura/BCQ-2026', yearExpect: ['creada mediante el artículo 32 de la Ley Nº 18.046 del año 2006'], statusUrl: 'https://www.gub.uy/ministerio-educacion-cultura/BCQ-2026', statusExpect: ['Inscripciones para la Beca Carlos Quijano 2026'], note: 'Created by article 32 of Ley 18.046 (2006); MEC ran a 2026 call.' },
  { nid: 4326, name: 'Butiá Scholarships', nameLocal: 'Becas Butiá de Educación Media Pública', instrument: { type: 'program', reference: 'Ley Nº 20.446 de 16/12/2025, artículo 341 (antes Ley Nº 15.851 de 24/12/1986, artículo 115, derogado por el artículo 340 de la Ley Nº 20.446)' }, yearStart: 1986, active: true, types: ['access'], pops: ['secondary', 'low-income'], summary: 'Gives cash scholarships to low-income students in public lower and upper secondary education, coordinated by a technical secretariat of the Education Ministry, ANEP and INJU.', urls: [MEM25, 'https://www.impo.com.uy/bases/leyes/15851-1986/115', 'https://www.impo.com.uy/bases/leyes/20446-2025/340', 'https://www.impo.com.uy/bases/leyes/20446-2025/341', 'https://medios.presidencia.gub.uy/legal/2023/resoluciones/06/mec_333.pdf', 'https://www.gub.uy/ministerio-educacion-cultura/comunicacion/noticias/relanzamos-nuestros-programas-becas-recursos-para-oportunidades'], yearUrl: 'https://www.impo.com.uy/bases/leyes-originales/15851-1986/115', yearExpect: ['Ley N° 15851', 'Comisión Nacional de Becas', 'becas de estudio en el territorio nacional', 'Fecha de Publicación: 31/12/1986'], statusUrl: 'https://www.gub.uy/ministerio-educacion-cultura/butia', statusExpect: ['Beca Butiá 2026'], note: 'Article 115 of Ley 15.851 (the 1985 accountability law, promulgated 24/12/1986) funded study grants and the Comisión Nacional de Becas; MEC Resolution 333/2023 still cited it for the secondary grants, and MEC says the scholarship, called Beca Educación Media Pública until 2023, originates there. Ley 20.446 article 340 repealed article 115 and article 341 created the Secretaría Técnica de las Becas Butiá (MEC, ANEP and INJU), which Memorias 2025 reports as working. MEC announces Beca Butiá 2026. SITEAL\'s 2022 is the year of a 2022 resolution.' },
  { nid: 4327, name: 'Education and Culture Plan', nameLocal: 'Plan Educativo-Cultural de la Administración Nacional de Educación Pública', instrument: { type: 'plan', reference: 'Resolución CODICEN Nº 577/021, Acta Nº 8, 07/04/2021' }, yearStart: 2021, active: false, types: ['curriculum'], pops: ['primary', 'secondary'], summary: 'Promoted Uruguayan intellectual history, artistic work by students and teachers and critical thinking through cultural activities across ANEP schools.', yearUrl: 'https://observatorio.anep.edu.uy/sites/default/files/arch/MapeoOfertaDispositivos2023.pdf', yearExpect: ["Plan Educativo Cultural de la Administración Nacional de Educación Pública", "se crea por resolución del CODICEN el 7 de abril de 2021"], statusUrl: 'https://www.anep.edu.uy/sites/default/files/images/Archivos/publicaciones-direcciones/plan-educativo/programas/Memoria%20Plan%20Educativo-Cultural%202021-2024.pdf', statusExpect: ["3482/024", "decidió crear una Asesoría Educativo-Cultural", "el Plan Educativo-Cultural en el período 2021-2024"], yearEnd: 2024, note: 'ANEP’s inventory dates approval to April 2021. Its retrospective records that Resolution 3482/024 created a permanent advisory office in December 2024 to carry on the plan’s work.' },
  { nid: 4547, name: 'National Education Policy Plan 2020-2025', nameLocal: 'Plan de Política Educativa Nacional 2020-2025', acronym: 'PPEN', instrument: { type: 'plan', reference: 'Ley Nº 19.889, artículo 145' }, yearStart: 2021, yearEnd: 2025, active: false, types: ['governance'], pops: ['all'], summary: 'Set the Education Ministry\'s principles, goals and indicators for national education policy across ANEP, UTEC, INAU, INEEd, INEFOP and Ceibal for 2020 to 2025.', urls: ['https://www.gub.uy/ministerio-educacion-cultura/sites/ministerio-educacion-cultura/files/documentos/noticias/Plan%20de%20Pol%C3%ADtica%20Educativa%20Nacional%202020-2025.pdf'], yearUrl: 'https://www.gub.uy/ministerio-educacion-cultura/comunicacion/noticias/lanzamiento-del-plan-nacional-politica-educativa-2020-2025', yearExpect: ['Plan Nacional de Política Educativa para el período 2020', '06/08/2021'], statusUrl: PPEN25, statusExpect: ['orientará la política educativa nacional en el período 2025-2030'], note: 'MEC launched it on 06/08/2021. Its 2020-2025 term passed and its successor, the 2025-2030 plan, is the status source.' },
  { nid: 4566, name: 'Teacher Statute (Ordinance 45)', nameLocal: 'Estatuto del Funcionario Docente (Ordenanza Nº 45)', instrument: { type: 'decree', reference: 'Ordenanza Nº 45, CODICEN, Acta 68, Resolución 9, 20/12/1993' }, yearStart: 1993, active: true, types: ['teacher-reform'], pops: ['teachers'], summary: 'Sets the rights, duties, categories and career rules of ANEP teachers, including the competitive exams for appointment to posts.', yearUrl: 'https://observatorio.anep.edu.uy/sites/default/files/arch/Desarrollo_Profesional_Docente_y_Mejora_de_la_Educaci%C3%B3n._Informe_pa%C3%ADs_2013.pdf', yearExpect: ['Estatuto del Funcionario Docente', '20 de diciembre de 1993'], statusUrl: 'https://www.anep.edu.uy/sites/default/files/images/Archivos/normativa/estatutos/Estatuto%20del%20Funcionario%20DOCENTE%202025.pdf', statusExpect: ['ORDENANZA N°45', 'Actualizado a febrero de 2025'], note: 'ANEP\'s country report records approval by CODICEN in December 1993. ANEP published the consolidated ordinance updated through February 2025.' },
  { nid: 4567, name: 'Urgent Consideration Law (education provisions)', nameLocal: 'Ley de Urgente Consideración', acronym: 'LUC', instrument: { type: 'law', reference: 'Ley Nº 19.889 de 09/07/2020' }, yearStart: 2020, active: true, types: ['governance'], pops: ['all'], summary: 'Reorganizes ANEP by replacing its initial and primary, secondary, and technical education councils with directorates and requires the ministry to submit a national education policy plan.', urls: [LEY('19889-2020')], yearUrl: LEY('19889-2020'), yearExpect: ['Ley N° 19889', 'Promulgación: 09/07/2020'], statusUrl: LEY('18437-2008'), statusExpect: ['Ley Nº 19.889 de 09/07/2020 artículo 127', 'Las Direcciones Generales son órganos desconcentrados unipersonales'], note: 'Omnibus law kept for its education section, which reorganized ANEP governance. As an amending law, its status source is the current General Education Law text on IMPO, which keeps the LUC wording and the general directorates.' },
  { nid: 4787, name: 'Support Program for Secondary and Teacher Education', nameLocal: 'Programa de Apoyo a la Educación Media y a la Formación en Educación', acronym: 'PAEMFE', instrument: { type: 'program', reference: 'Contrato de préstamo BID 3773/OC-UR' }, yearStart: 2016, active: false, types: ['infrastructure', 'teacher-reform'], pops: ['secondary', 'teachers'], summary: 'Financed school construction, teacher training and management improvements to raise access to and quality of secondary and teacher education.', yearUrl: 'https://www.impo.com.uy/bases/resoluciones/1152-2016', yearExpect: ['Resolución N° 1152/016', '3773/OC-UR', '2016'], statusUrl: 'https://www.gub.uy/ministerio-economia-finanzas/sites/ministerio-economia-finanzas/files/2025-09/Expediente-2025-5-1-0004928%20Marne%20Osorio%20Organismos%20Multilaterales.pdf', statusExpect: ['3773/OC-UR', '2-Feb-24'], yearEnd: 2024, note: 'Resolution 1152 authorized this phase of the program in 2016. The finance ministry\'s statement to Parliament records the closure of loan 3773 in February 2024. The newer Education for Transformation operation has a separate loan contract.' },
  { nid: 4873, name: 'Mandela Network of Inclusive Schools', nameLocal: 'Red de Escuelas y Jardines de Infantes Inclusivos Mandela', instrument: { type: 'program' }, yearStart: 2014, active: true, types: ['inclusive-ed'], pops: ['early-childhood', 'primary'], summary: 'Links public schools and kindergartens that include children with disabilities so they share and document inclusive teaching practices.', urls: [MAPEO, 'https://siteal.iiep.unesco.org/sites/default/files/sit_accion_files/evaluacion-de-la-red-de-escuelas-y-jardines-inclusivos-mandela.pdf'], yearUrl: ANEP_RC14, yearExpect: ['Red de Escuelas y Jardines Inclusivos', 'Durante el año 2014 se inició la aplicación de este proyecto'], statusUrl: ANEP_RC25, statusExpect: ['Dispositivo de Educación Inclusiva Mandela'], note: 'ANEP\'s 2014 accountability report: the project started in 2014 in 6 schools, 4 kindergartens and 8 special schools. The INEEd and UNICEF evaluation on its SITEAL record also says it was created in 2014. ANEP\'s 2025 inventory gives 2008, which these sources contradict. ANEP\'s 2025 accountability report (August 2026) describes training under the Mandela inclusive education scheme.' },
  { nid: 4875, name: 'Summer Education Program', nameLocal: 'Programa Educativo de Verano', instrument: { type: 'program' }, yearStart: 1996, active: true, types: ['extended-day'], pops: ['primary'], summary: 'Keeps selected public primary schools open in summer for recreational, aquatic and outdoor learning activities.', urls: [ANEP_RC25], statusUrl: MAPEO, statusExpect: ['Programa educativo de verano Subsistema al que pertenece'], yearUrl: 'https://www.ineed.edu.uy/images/pdf/panorama-programas-ed.pdf', yearExpect: ["Programa Educativo de Verano (PEV). Comenzó a funcionar en 1996"], note: 'INEEd’s national education review dates the named CEIP program to 1996, consistent with ANEP’s program inventory, which also documents current delivery.' },
  { nid: 4876, name: 'Enjoyable Schools Program', nameLocal: 'Programa Escuelas Disfrutables', instrument: { type: 'program' }, yearStart: 2008, active: true, types: ['governance'], pops: ['primary'], summary: 'Sends teams of psychologists and social workers to public schools and kindergartens to improve school climate and work with children, staff and families.', urls: [MAPEO], yearUrl: MIDES_GUIA(8838), yearExpect: ['Programa Escuelas Disfrutables', 'Año de Creación 2008'], statusUrl: MAPEO, statusExpect: ['Escuelas Disfrutables Subsistema al que pertenece'], note: 'The MIDES program guide gives Año de Creación 2008 and ANEP\'s 2025 inventory agrees; the inventory lists it as current.' },
  { nid: 4886, name: 'Plan Avanza', nameLocal: 'Plan Avanza', instrument: { type: 'plan' }, yearStart: 2023, active: true, types: ['tutoring'], pops: ['primary', 'secondary'], summary: 'Provides tutoring and follow-up for students in compulsory education who fall behind, to reduce grade lag and keep their school paths continuous.', urls: [MAPEO], yearUrl: DGEIP_PLANES, yearExpect: ['El Plan "Avanza", Estrategias de acompañamiento para estudiantes de Educación Básica Integrada', 'Publicado: 15 Agosto 2023'], statusUrl: MAPEO, statusExpect: ['Plan AVANZA (estrategias de acompañamiento a estudiantes) Subsistema al que pertenece'], note: 'DGEIP presented the plan on 15 August 2023; ANEP\'s 2025 inventory agrees (Año de creación 2023) and lists it as current. SITEAL holds the 2024 edition.' },
  { nid: 4887, name: 'Docente Acreditado Scholarship', nameLocal: 'Beca Docente Acreditado', instrument: { type: 'program' }, yearStart: 2022, yearEnd: 2025, active: false, types: ['teacher-reform', 'higher-ed-access'], pops: ['teachers', 'tertiary'], summary: 'Gave scholarships to students in the final years of teacher training who committed to take preparatory courses and sit for the university-level recognition test.', yearUrl: 'https://www.gub.uy/ministerio-educacion-cultura/politicas-y-gestion/programa-formacion-educacion', yearExpect: ['Programa de Formación en Educación (2022 - 2025)', 'Docente Acreditado'], statusUrl: MEM25, statusExpect: ['programa denominado Docente Acreditado', 'esta administración culminó con los procesos iniciados, pero descontinuó esta política'], note: 'Part of the MEC teacher education program 2022-2025. Memorias 2025: the new administration finished the processes under way and discontinued the Docente Acreditado policy. The scholarship required taking the Docente Acreditado test, so it ends with that policy.' },
  { nid: 5128, name: 'INEEd Strategic Plan 2021-2025', nameLocal: 'Plan Estratégico 2021-2025 del Instituto Nacional de Evaluación Educativa', instrument: { type: 'plan' }, yearStart: 2021, yearEnd: 2025, active: false, types: ['assessment'], pops: ['all'], summary: 'Set the National Institute of Educational Evaluation\'s goals for 2021 to 2025 for national learning assessments and reports on the state of education.', yearUrl: 'https://siteal.iiep.unesco.org/sites/default/files/sit_accion_files/plan-estrategico-2021-2025_-ineed.pdf', yearExpect: ['Plan Estratégico 2021-2025', 'INEEd'], statusUrl: 'https://siteal.iiep.unesco.org/sites/default/files/sit_accion_files/plan-estrategico-2021-2025_-ineed.pdf', statusExpect: ['Si bien refiere al período 2021-2025'], note: 'The plan specifies the 2021-2025 period in its introduction. INEEd\'s 2025 annual reporting identified a new strategic planning process. No extension of the 2021-2025 plan was found.' },
  { nid: 5129, name: 'Compulsory Education Law (2007)', nameLocal: 'Ley de obligatoriedad de la educación inicial, primaria y media básica', instrument: { type: 'law', reference: 'Ley Nº 18.154 de 09/07/2007' }, yearStart: 2007, yearEnd: 2009, active: false, types: ['access'], pops: ['early-childhood', 'primary', 'secondary'], summary: 'Made initial education for ages four and five, primary education and the first three years of secondary education compulsory.', urls: [LEY('18437-2008')], yearUrl: LEY('18154-2007'), yearExpect: ['Ley N° 18154', 'Promulgación: 09/07/2007'], statusUrl: LEY('18154-2007'), statusExpect: ['Derogada/o por: Ley Nº 18.437 de 12/12/2008 artículo 120'], note: 'IMPO: repealed by the General Education Law, Ley 18.437 of 12/12/2008, article 120. That law sets no effective date and was published on 16/01/2009, so the repeal year is 2009.' },
  { nid: 5130, name: 'ANEP Budget and Education Development Plan 2025-2029', nameLocal: 'Proyecto de Presupuesto y Plan de Desarrollo Educativo 2025-2029', instrument: { type: 'plan', reference: 'Resolución CODICEN Nº 2269 de 19/08/2025' }, yearStart: 2025, active: true, types: ['governance', 'financing'], pops: ['all'], summary: 'Sets out ANEP’s 2025 to 2029 education priorities and proposes funding for access, learning, teacher development and decentralization.', yearUrl: ANEP_PDE25, yearExpect: ['Proyecto de Presupuesto y Plan de Desarrollo Educativo 2025'], statusUrl: ANEP_RC25, statusExpect: ['Plan Quinquenal 2025-2029'], note: 'ANEP\'s 2025 accountability report (August 2026) reports works under the 2025-2029 five-year plan.' },
  { nid: 5133, name: 'National Education Policy Commitment 2025-2030', nameLocal: 'Compromiso de Política Educativa Nacional 2025-2030', instrument: { type: 'plan' }, yearStart: 2025, active: true, types: ['governance'], pops: ['all'], summary: 'States the principles and priorities of national education policy for 2025 to 2030, which the Education Ministry\'s 2025-2030 national plan builds on.', urls: [PPEN25], yearUrl: 'https://www.gub.uy/ministerio-educacion-cultura/sites/ministerio-educacion-cultura/files/2025-04/Web_Compromiso.pdf', yearExpect: ['Compromiso de Política Educativa Nacional', 'Montevideo, marzo de 2025'], statusUrl: PPEN25, statusExpect: ['continuidad del Compromiso de Política Educativa Nacional presentado en el Parlamento Nacional en el mes de marzo de 2025'], note: 'Presented to Parliament in March 2025. The Plan de Política Educativa Nacional 2025-2030 (2026) cites it and calls itself its continuation.' },
  { nid: 5135, name: 'Afro-descendant Affirmative Action Law', nameLocal: 'Ley de acciones afirmativas para afrodescendientes en las áreas educativa y laboral', instrument: { type: 'law', reference: 'Ley Nº 19.122 de 21/08/2013' }, yearStart: 2013, active: true, types: ['access'], pops: ['all'], summary: 'Reserves 8 percent of public job openings for people of African descent, sets quotas in student aid and vocational training, and declares Afro-descendant heritage in curricula to be of general interest.', yearUrl: LEY('19122-2013'), yearExpect: ['Ley N° 19122', 'Promulgación: 21/08/2013'], statusUrl: LEY('19122-2013'), statusExpect: ['Documento Actualizado', 'destinar el 8% (ocho por ciento) de los puestos de trabajo', 'deberán incorporar cupos para personas afrodescendientes', 'Se considera de interés general que los programas educativos'], note: 'IMPO text in force; regulated by Decreto 144/014. Article 8 declares curriculum inclusion of general interest; it does not require it.' },
  { nid: 5136, name: 'Spanish Reading and Writing Program', nameLocal: 'Programa de Lectura y Escritura en Español', acronym: 'ProLEE', instrument: { type: 'program' }, yearStart: 2011, active: true, types: ['curriculum'], pops: ['primary', 'secondary', 'teachers'], summary: 'Produces reading and writing materials and teacher guidance to improve Spanish literacy across public education levels.', urls: [MAPEO, ANEP_RC25], yearUrl: MIDES_GUIA(8850), yearExpect: ['Programa de Lectura y Escritura en Español', 'Año de Creación 2011'], statusUrl: MAPEO, statusExpect: ['Programa de Lectura y Escritura en Español (ProLEE) Subsistema al que pertenece'], note: 'The MIDES program guide gives Año de Creación 2011 and ANEP\'s 2025 inventory agrees; the inventory lists it as current.' },
];

// ---------- gaps: national policies SITEAL lacks ----------
const G = [
  { name: 'Organic Law of Secondary Education (1935)', nameLocal: 'Ley Orgánica sobre Enseñanza Secundaria', instrument: { type: 'law', reference: 'Ley Nº 9.523 de 11/12/1935' }, yearStart: 1935, yearEnd: 1973, active: false, types: ['governance'], pops: ['secondary'], summary: 'Organized public secondary education as an autonomous body and set its aims and governing council.', yearUrl: LEY('9523-1935'), yearExpect: ['Ley N° 9523', 'Promulgación: 11/12/1935'], statusUrl: LEY('9523-1935'), statusExpect: ['Derogada/o por: Ley Nº 14.101 de 04/01/1973 artículo 70'], note: 'IMPO: repealed by Ley 14.101 of 04/01/1973 (published 09/01/1973), article 70.' },
  { name: 'Education Law of 1973', nameLocal: 'Ley de Enseñanza Pública, Normal, Secundaria e Industrial', instrument: { type: 'law', reference: 'Ley Nº 14.101 de 04/01/1973' }, yearStart: 1973, yearEnd: 1985, active: false, types: ['governance'], pops: ['primary', 'secondary', 'teachers'], summary: 'Placed public primary, teacher training, secondary and industrial education under a single National Education Council.', yearUrl: LEY('14101-1973'), yearExpect: ['Ley N° 14101', 'Promulgación: 04/01/1973'], statusUrl: LEY('14101-1973'), statusExpect: ['Derogada/o por: Ley Nº 15.739 de 28/03/1985 artículo 46'], note: 'IMPO: repealed by Ley 15.739 of 28/03/1985 (published 25/04/1985), article 46.' },
  { name: 'Decree-Law on private university degrees', nameLocal: 'Decreto-Ley sobre títulos profesionales de universidades privadas', instrument: { type: 'decree', reference: 'Decreto-Ley Nº 15.661 de 29/10/1984' }, yearStart: 1984, active: true, types: ['governance'], pops: ['tertiary'], summary: 'Gives degrees from executive-authorized private universities, once registered with the Education Ministry, the same legal effect as those of the University of the Republic.', yearUrl: DL('15661-1984'), yearExpect: ['Decreto Ley N° 15661', 'Promulgación: 29/10/1984'], statusUrl: DL('15661-1984'), statusExpect: ['Documento Actualizado', 'Decreto Nº 125/026 de 04/06/2026'], note: 'IMPO text in force; Decreto 125/026 regulates it.' },
  { name: 'Education Emergency Law (1985)', nameLocal: 'Ley de Emergencia para la Enseñanza', instrument: { type: 'law', reference: 'Ley Nº 15.739 de 28/03/1985' }, yearStart: 1985, active: true, types: ['governance'], pops: ['all'], summary: 'Created ANEP under provisions repealed in 2008 and requires secret voting in specified University of the Republic elections, with compulsory voting through age 75.', yearUrl: LEY('15739-1985'), yearExpect: ['Ley N° 15739', 'Promulgación: 28/03/1985'], statusUrl: LEY('15739-1985'), statusExpect: ['Créase la Administración Nacional de Educación Pública', 'el sufragio será obligatorio y secreto'], note: 'Ley 18.437 (2008) article 120 repealed articles 1 to 4, 6 to 28 and 44 to 50. IMPO shows article 5, which creates ANEP, and articles 29 to 43, on University of the Republic elections, without repeal notes. ANEP\'s organization now comes from Ley 18.437.' },
  { name: 'Private tertiary education regulation (1995)', nameLocal: 'Decreto 308/995 de reglamentación del sistema de enseñanza terciaria privada', instrument: { type: 'decree', reference: 'Decreto Nº 308/995 de 11/08/1995' }, yearStart: 1995, yearEnd: 2014, active: false, types: ['governance'], pops: ['tertiary'], summary: 'Set rules for executive authorization of private universities and university institutes and for ministry recognition of non-university tertiary education.', yearUrl: DEC('308-1995'), yearExpect: ['Decreto N° 308/995', 'Promulgación: 11/08/1995'], statusUrl: DEC('308-1995'), statusExpect: ['Derogada/o por: Decreto Nº 104/014 de 28/04/2014 artículo 33'], note: 'IMPO: repealed by Decreto 104/014 of 28/04/2014 (published 21/05/2014), article 33.' },
  { name: 'Compulsory Physical Education Law', nameLocal: 'Ley de educación física obligatoria en las escuelas de enseñanza primaria', instrument: { type: 'law', reference: 'Ley Nº 18.213 de 05/12/2007' }, yearStart: 2007, active: true, types: ['curriculum'], pops: ['primary'], summary: 'Makes physical education compulsory in all primary schools in the country from 2009.', yearUrl: LEY('18213-2007'), yearExpect: ['Ley N° 18213', 'Promulgación: 05/12/2007'], statusUrl: LEY('18213-2007'), statusExpect: ['Documento Actualizado', 'Declárase obligatoria la enseñanza de la educación física'], note: 'IMPO text shows no repeal.' },
  { name: 'Basic Vocational Training', nameLocal: 'Formación Profesional Básica', acronym: 'FPB', instrument: { type: 'program' }, yearStart: 2007, active: true, types: ['tvet', 'access'], pops: ['secondary'], summary: 'Offers primary graduates and students with interrupted lower secondary schooling a vocational route to finish lower secondary education, with entry from age 14 through 21.', yearUrl: REL13, yearExpect: ['Programa Formación Profesional Básica FPB 2007'], statusUrl: MAPEO, statusExpect: ['Formación Profesional Básica (FPB) Subsistema al que pertenece'], note: 'ANEP 2013 program survey dates the program to 2007; ANEP\'s 2025 inventory lists it as current.' },
  { name: 'Secondary Studies Completion Program', nameLocal: 'Programa de Culminación de Estudios Secundarios', acronym: 'ProCES', instrument: { type: 'program' }, yearStart: 2007, active: true, types: ['adult-ed'], pops: ['secondary'], summary: 'Helps adult workers complete secondary education through in-person or partly online courses organized under agreements between ANEP and public or private employers.', urls: [MAPEO], yearUrl: 'https://www.gub.uy/ministerio-educacion-cultura/comunicacion/noticias/proces', yearExpect: ['Programa de Culminación de Estudios Secundarios', 'Desde su implementación en el año 2007'], statusUrl: MAPEO, statusExpect: ['Programa de Culminación de Estudios Secundarios-Pro CES Subsistema al que pertenece'], note: 'MEC (14/10/2019): implemented since 2007. ANEP\'s 2025 inventory agrees (Año de creación 2007) and lists it as current.' },
  { name: 'Rumbo Program', nameLocal: 'Programa Rumbo', instrument: { type: 'program' }, yearStart: 2010, active: true, types: ['adult-ed', 'tvet'], pops: ['secondary'], summary: 'Offers people over 18 who finished primary school a one-year modular course at UTU to complete lower secondary education.', urls: [MAPEO, MIDES_GUIA(8883)], yearUrl: 'https://www.utu.edu.uy/wp-content/uploads/2025/05/res-435-2025_exp2025254003113.pdf', yearExpect: ['Programa Rumbo (2010)'], statusUrl: MAPEO, statusExpect: ['Programa Rumbo Subsistema al que pertenece'], note: 'UTU Resolution 435/2025 names the Programa Rumbo (2010) and the MIDES program guide gives Año de Creación 2010; ANEP\'s 2025 inventory agrees and lists it as current.' },
  { name: 'Healthy Eating in Schools Law', nameLocal: 'Ley de protección de la salud de la población infantil y adolescente a través de la promoción de hábitos alimenticios saludables', instrument: { type: 'law', reference: 'Ley Nº 19.140 de 11/10/2013' }, yearStart: 2013, active: true, types: ['school-feeding'], pops: ['primary', 'secondary'], summary: 'Requires nutrition education and a list of suitable food and drinks, bans the sale, advertising, promotion and sponsorship of unlisted items in schools, and restricts access to extra salt.', yearUrl: LEY('19140-2013'), yearExpect: ['Ley N° 19140', 'Promulgación: 11/10/2013'], statusUrl: LEY('19140-2013'), statusExpect: ['Documento Actualizado', 'El Ministerio de Salud Pública confeccionará un listado', 'Se prohíbe la venta, publicidad, promoción o patrocinio en los establecimientos educativos'], note: 'IMPO text in force; regulated by Decreto 60/014. Article 4, in the wording of Ley 20.075 (2022), bans the sale, advertising, promotion or sponsorship in schools of foods and drinks not on the list.' },
  { name: 'Private tertiary education regulation (2014)', nameLocal: 'Decreto 104/014 de reglamentación del sistema de enseñanza terciaria privada', instrument: { type: 'decree', reference: 'Decreto Nº 104/014 de 28/04/2014' }, yearStart: 2014, yearEnd: 2026, active: false, types: ['governance'], pops: ['tertiary'], summary: 'Replaced the 1995 private tertiary education rules, returned after a brief repeal in 2025 and continued to govern applications pending when the 2026 rules took effect.', yearUrl: DEC('104-2014'), yearExpect: ['Decreto N° 104/014', 'Promulgación: 28/04/2014'], statusUrl: DEC('104-2014'), statusExpect: ['Derogada/o por: Decreto Nº 125/026 de 04/06/2026 artículo 55'], note: 'IMPO: repealed by Decreto 125/026 of 04/06/2026, article 55, from that decree\'s entry into force ninety days after approval (September 2026).' },
  { name: 'Aristas National Assessment of Learning', nameLocal: 'Aristas, Evaluación Nacional de Logros Educativos', instrument: { type: 'program' }, yearStart: 2017, active: true, types: ['assessment'], pops: ['primary', 'secondary'], summary: 'Measures reading, mathematics, socioemotional skills and school conditions in national primary and lower secondary assessments, adding a writing test at the secondary level.', yearUrl: 'https://www.gub.uy/presidencia/comunicacion/noticias/informe-sobre-desempeno-alumnos-3-6-primaria-es-insumo-sin-precedentes-para', yearExpect: ['Estudio Aristas 2017'], statusUrl: MEM25, statusExpect: ['Informe Aristas Primaria 2023', 'Aristas para Educación Media'], note: 'First national application in primary schools in 2017. Memorias 2025 reports the Aristas Primaria 2023 report and 2025 fieldwork for Aristas in lower secondary.' },
  { name: 'María Espínola Centers', nameLocal: 'Centros María Espínola', acronym: 'CME', instrument: { type: 'program' }, yearStart: 2020, active: true, types: ['curriculum', 'extended-day'], pops: ['secondary', 'low-income'], summary: 'Expands full-time lower secondary education for students in vulnerable communities through selected public schools run by the secondary and technical education directorates.', yearUrl: MAPEO, yearExpect: ['Centros María Espínola Subsistema al que pertenece: CODICEN Dependencia de la ANEP a cargo: Dirección Sectorial de Planificación Educativa. Convenio/s: No presenta. Año de creación: 2020'], statusUrl: MAPEO, statusExpect: ['Centros María Espínola Subsistema al que pertenece'], note: 'ANEP 2025 inventory sheet gives Año de creación 2020 and no other official source found disagrees. Its footnote on CODICEN Resolution 2301/020 (24/11/2020) reads "Creada" and attaches to the directorate heading, not to the centers, so no creating resolution is cited. Implemented in 61 centers in 2025.' },
  { name: 'National Basic Education Accreditation Test', nameLocal: 'Prueba Nacional de Acreditación de la Educación Básica Integrada', acronym: 'Acredita EBI', instrument: { type: 'program' }, yearStart: 2020, active: true, types: ['assessment', 'adult-ed'], pops: ['secondary'], summary: 'Lets Uruguayan citizens and residents aged 21 or older who finished primary school certify lower secondary education by passing a national test.', urls: [MAPEO, ANEP_MEM], yearUrl: ANEP_PDE25, yearExpect: ['Indicadores de participación y aprobación en Acredita EBI 2020-2024', '20/2/2020'], statusUrl: MAPEO, statusExpect: ['Prueba Nacional de Acreditación de la Educación Básica Integrada (Acredita EBI) Subsistema al que pertenece'], note: 'ANEP\'s 2025-2029 plan tabulates the first edition on 20/02/2020, and ANEP\'s 2020-2024 report says the test was called AcreditaCB until 2024. ANEP\'s 2025 inventory agrees (Año de creación 2020) and lists it as current.' },
  { name: 'National Plan for School Coexistence and Participation', nameLocal: 'Plan Nacional de Convivencia y Participación', instrument: { type: 'plan', reference: 'Resolución CODICEN Nº 3274, Acta Nº 36, 11/10/2023' }, yearStart: 2023, active: true, types: ['governance'], pops: ['primary', 'secondary'], summary: 'Guides ANEP schools in designing actions to promote democratic and inclusive school life, resolve conflicts and encourage student participation.', urls: [MAPEO], yearUrl: 'https://www.anep.edu.uy/sites/default/files/images/Archivos/publicaciones-direcciones/DDHH/noticias/2024/240223/Plan%20Nacional%20de%20Convivencia%20y%20Participaci%C3%B3n-1.pdf', yearExpect: ['Plan Nacional de Convivencia y Participación', 'Aprobado por resolución del Codicen n.o 3274 del Acta n.o 36 de fecha 11 de octubre de 2023'], statusUrl: MAPEO, statusExpect: ['Plan Nacional de Convivencia y Participación Subsistema al que pertenece'], note: 'The plan states its approval by CODICEN Resolution 3274, Acta 36, of 11 October 2023. ANEP\'s 2025 inventory agrees on 2023 and lists it as current.' },
  { name: 'Plan ASISTE (school attendance)', nameLocal: 'Plan ASISTE', instrument: { type: 'plan' }, yearStart: 2023, active: true, types: ['access'], pops: ['early-childhood', 'primary'], summary: 'Coordinates action to improve public school attendance, with targets averaging at least 160 days in primary education and 140 days in early education.', urls: [MAPEO], yearUrl: DGEIP_PLANES, yearExpect: ['El Plan de acción para mejorar la asistencia en Educación Inicial y Primaria', 'Publicado: 15 Agosto 2023'], statusUrl: MAPEO, statusExpect: ['Plan ASISTE Subsistema al que pertenece'], note: 'DGEIP presented the plan on 15 August 2023, so the 2024 that ANEP\'s 2025 inventory gives is too late. The inventory lists it as current.' },
  { name: 'Second National Human Rights Education Plan 2026-2030', nameLocal: 'Segundo Plan Nacional de Educación en Derechos Humanos 2026-2030', instrument: { type: 'plan' }, yearStart: 2026, active: true, types: ['curriculum'], pops: ['all'], summary: 'Sets guidelines and challenges for human rights education across education institutions for 2026 to 2030.', yearUrl: 'https://www.gub.uy/ministerio-educacion-cultura/comunicacion/noticias/se-presento-segundo-plan-nacional-educacion-derechos-humanos-2026-2030', yearExpect: ['Segundo Plan Nacional de Educación en Derechos Humanos', '11/11/2026'], statusUrl: 'https://www.gub.uy/ministerio-educacion-cultura/comunicacion/noticias/se-presento-segundo-plan-nacional-educacion-derechos-humanos-2026-2030', statusExpect: ['Segundo Plan Nacional de Educación en Derechos Humanos'], note: 'Presented publicly in November 2026 (MEC news of 11/11/2026).' },
  { name: 'Private tertiary education regulation (2026)', nameLocal: 'Decreto 125/026 de reglamentación del sistema de enseñanza terciaria privada', instrument: { type: 'decree', reference: 'Decreto Nº 125/026 de 04/06/2026' }, yearStart: 2026, active: true, types: ['governance'], pops: ['tertiary'], summary: 'Regulates authorization and recognition in private tertiary education, with earlier rules still applying to pending applications and medical postgraduate programs.', yearUrl: DEC('125-2026'), yearExpect: ['Decreto N° 125/026', 'Promulgación: 04/06/2026'], statusUrl: DEC('125-2026'), statusExpect: ['Documento Actualizado', 'ENSEÑANZA TERCIARIA PRIVADA', 'entrará en vigencia a partir de los noventa días de su aprobación'], note: 'IMPO text in force; it took effect ninety days after approval (September 2026).' },

  // Historical national policies and institutions, promulgated or approved by 1969.
  // Already covered in the catalog
  //   uruguay-ley-organica-sobre-ensenanza-secundaria-1935 (secondary education)
  //   uruguay-decreto-ley-de-creacion-de-la-universidad-del-1942 (UTU)
  //   uruguay-ley-organica-de-la-universidad-de-la-republica-1958 (university charter)
  { name: "Installation of the University of the Republic", nameLocal: "Universidad Mayor de la República", instrument: {"type": "decree", "reference": "Decreto de 14 de julio de 1849"}, yearStart: 1849, yearEnd: 1885, active: false, types: ["higher-ed-access", "governance"], pops: ["tertiary"], summary: "Put the 1833 and 1838 university norms into effect and installed the University of the Republic, which its 1849 regulation placed over all public instruction.", yearUrl: "https://udelar.edu.uy/historia", yearExpect: ["Decreto del 14 de julio de 1849", "Universidad Mayor de la República"], statusUrl: "https://udelar.edu.uy/historia", statusExpect: ["La universidad vieja", "desde la Ley Orgánica del 14 de julio de 1885"], note: "Round 6 second read: the row records the 1849 founding decree, not the present university. Udelar's official history dates the first institutional structure (the 1849 decree and its Reglamento Orgánico) to 1850-1885 and opens the next period with the organic law of 14 July 1885. The 1958 organic law has its own row." },
  { name: "Ministry of Justice, Worship and Public Instruction", nameLocal: "Ley 1.603", instrument: { type: "law", reference: "Ley 1.603" }, yearStart: 1883, yearEnd: 1891, active: false, types: ["governance"], pops: ["all"], summary: "Established the Ministry of Justice, Worship and Public Instruction as the part of government responsible for education.", yearUrl: "https://www.impo.com.uy/bases/leyes/1603-1883", yearExpect: ["Ley N° 1603", "1883"], statusUrl: "https://www.gub.uy/ministerio-educacion-cultura/institucional/creacion-evolucion-historica", statusExpect: ["1891", "Ministerio de Fomento"], note: "The ministry’s official history records the transfer of public instruction to the Ministry of Development in 1891." },
  { name: "Secular Public Primary Schools Law", nameLocal: "Ley 3.441", instrument: { type: "law", reference: "Ley 3.441" }, yearStart: 1909, active: false, types: ["governance"], pops: ["primary"], summary: "Prohibited public schools from providing religious instruction or holding religious practices.", yearUrl: "https://www.impo.com.uy/bases/leyes/3441-1909", yearExpect: ["Ley N° 3441", "06/04/1909"], note: "IMPO records the two-article ban and current Ley 18.437 sets a wider principle of laicidad. Historical legal research identifies the 1909 law’s effect on article 18 of the 1877 law, without dating the 1909 law’s own repeal or establishing its current force." },
  { name: "Departmental Secondary Schools Law", nameLocal: "Ley 3.939", instrument: { type: "law", reference: "Ley 3.939" }, yearStart: 1912, yearEnd: 1935, active: false, types: ["access", "governance"], pops: ["secondary"], summary: "Created 18 public secondary schools in department capitals outside Montevideo under the national university.", yearUrl: "https://repositorio.cfe.edu.uy/bitstream/handle/123456789/550/Delio%2CL.Algunas.pdf?sequence=2", yearExpect: ["3939", "promulgada el 5 de Enero de 1912"],
    statusUrl: "https://www.impo.com.uy/bases/leyes-originales/9523-1935", statusExpect: ["todos los establecimientos oficiales de Enseñanza Secundaria", "inmediatamente de promulgada la presente ley"], note: "Articles 14 and 18 of Ley 9.523 transferred authority over the public secondary schools to the new autonomous system in 1935. The successor date marks replacement of the governance framework; the schools continued." },
  { name: "Industrial Schools Organization Law", nameLocal: "Ley 5.463", instrument: { type: "law", reference: "Ley 5.463" }, yearStart: 1916, yearEnd: 1942, active: false, types: ["tvet", "governance"], pops: ["primary", "secondary", "teachers"], summary: "Organized free public industrial education in primary and secondary industrial schools, teacher courses and worker courses, made attendance compulsory for boys aged 14 to 17 and licensed private schools.", yearUrl: "https://www.impo.com.uy/bases/leyes/5463-1916", yearExpect: ["Ley N° 5463", "12/07/1916"],
    statusUrl: "https://www.impo.com.uy/bases/decretos-leyes-originales/10225-1942/1", statusExpect: ["universidad del trabajo del uruguay", "Dirección General de la Enseñanza Industrial"], urls: ["https://www.gub.uy/ministerio-educacion-cultura/sites/ministerio-educacion-cultura/files/2020-01/A%20140%20a%C3%B1os%20de%20educacion%20del%20pueblo.pdf"], note: "MEC’s history traces the 1916 council to the 1934 directorate. Decreto-Ley 10.225 reorganized the industrial education system under UTU in 1942, the successor framework." },
  { name: "Artigas Teacher Training Institute", nameLocal: "Instituto de Profesores Artigas", instrument: { type: "program", reference: "Ley 11.285, artículo 49" }, yearStart: 1949, active: true, types: ["teacher-reform"], pops: ["teachers", "secondary"], summary: "Trains teachers for secondary education through a specialized public institute.", yearUrl: "https://www.impo.com.uy/bases/leyes/11285-1949/49", yearExpect: ["Ley N° 11285", "1949", "Instituto de Profesores de Enseñanza Secundaria"], statusUrl: "https://ipa.cfe.edu.uy/", statusExpect: ["Instituto de Profesores Artigas", "2026"], note: "The institute originated as the Instituto de Profesores and was subsequently named for José Artigas." },
  { name: "La Mina Experimental School Cluster", nameLocal: "Primer Núcleo Escolar Experimental de La Mina", instrument: { type: "program", reference: "Consejo Nacional de Enseñanza Primaria y Normal" }, yearStart: 1954, yearEnd: 1961, active: false, types: ["governance", "access"], pops: ["rural", "primary"], summary: "Linked rural public schools in Cerro Largo with health and agricultural services to extend the schools’ work into their communities.", yearUrl: "https://archivo.mides.gub.uy/42720/los-60-de-la-60", yearExpect: ["1954", "Núcleo Experimental de la Mina"], statusUrl: "https://www.anep.edu.uy/el-maestro-miguel-soler-estara-siempre-presente-en-la-escuela-rural-uruguaya", statusExpect: ["Núcleo Escolar Experimental de La Mina", "funcionó desde 1954 hasta 1961"], note: "ANEP dates the original experiment to 1954–1961. The entry covers the Council’s local pilot in Cerro Largo." },

  // Round 7 historical and national policy gaps.
  { name: "Education Coordinating Commission and Interim Councils Law", nameLocal: "Ley 13.971", instrument: { type: "law", reference: "Ley Nº 13.971" }, yearStart: 1971, yearEnd: 1973, active: false, types: ["governance"], pops: ["all"], summary: "Created a commission to coordinate public education and established interim governing councils for secondary education and the University of Labour.", yearUrl: "https://www.impo.com.uy/bases/leyes-originales/13971-1971", yearExpect: ["Ley N° 13971", "13 de Junio de 1971", "Créase una Comisión Coordinadora de la Enseñanza"], statusUrl: "https://www.impo.com.uy/bases/leyes-originales/14101-1973/70", statusExpect: ["Deróganse los decretos-", "13.971, de 13 de junio de 1971"], note: "Article 70 of Ley 14.101 repealed Ley 13.971 when the new national education framework took effect." },
  // Round 14 second read: World Bank loan 1594-UR (P008122) removed as out of scope. Its completion report
  // (Report 7272, 1988) puts the COCAP vocational training component at US$4.92 million of US$16.5 million
  // appraised and US$2.23 million of US$22.3 million actual; the rest built the LATU technology laboratory.
  // The education share is under half (loan rule, round 7).
  { name: "Vocational Training Council Founding Law", nameLocal: "Decreto-Ley 14.869", acronym: "COCAP", instrument: { type: "law", reference: "Decreto-Ley Nº 14.869, modificado por Ley Nº 18.133" }, yearStart: 1979, active: true, types: ["governance", "tvet"], pops: ["all"], summary: "Establishes a public vocational training council that coordinates training with national education bodies and can organize courses and certify completion.", yearUrl: "https://www.impo.com.uy/bases/decretos-ley/14869-1979", yearExpect: ["Decreto Ley N° 14869", "Promulgación: 23/02/1979"], statusUrl: "https://www.impo.com.uy/bases/decretos-ley/14869-1979", statusExpect: ["Documento Actualizado", "Redacción dada por: Ley Nº 18.133", "El Consejo de Capacitación Profesional deberá ejecutar políticas de capacitación"] },
  { name: "First Basic Education Quality Improvement Project", nameLocal: "Proyecto de Mejoramiento de la Calidad de la Educación Primaria I", acronym: "MECAEP I", instrument: { type: "program", reference: "Préstamo BIRF 3729-UY (P008171)" }, yearStart: 1994, yearEnd: 2001, active: false, types: ["early-childhood", "infrastructure", "assessment"], pops: ["early-childhood", "primary"], summary: "Expanded preschool access and financed primary school improvements and stronger education management and assessment.", yearUrl: "https://search.worldbank.org/api/v2/projects?format=json&id=P008171", yearExpect: ["P008171", "1994-05-03"], statusUrl: "https://search.worldbank.org/api/v2/projects?format=json&id=P008171", statusExpect: ["P008171", "\"status\":\"Closed\"", "6/30/2001"], note: "The project register and the later completion report give the board approval as May 1994. An earlier assessment gives January.", urls: ["https://documents1.worldbank.org/curated/en/251421468309848744/pdf/ICR25950ICR0Ur00Box377354B00PUBLIC0.pdf"] },
  { name: "Regional Teacher Training Centers", nameLocal: "Centros Regionales de Profesores", acronym: "CERP", instrument: { type: "program", reference: "Consejo Directivo Central de la ANEP" }, yearStart: 1997, active: true, types: ["teacher-reform", "higher-ed-access"], pops: ["teachers", "tertiary"], summary: "Provide secondary teacher training through regional centers outside Montevideo.", yearUrl: "https://www.anep.edu.uy/correo-uruguayo-presento-sello-conmemorativo-por-25-anos-de-centros-regionales-de-profesores", yearExpect: ["Centros Regionales de Profesores", "26 de mayo de 1997"], statusUrl: "https://www.cfe.edu.uy/images/stories/pdfs/eleccion_horas/2026/marzo/eleccion_conjunta_rivera_5-3.pdf", statusExpect: ["CENTRO REGIONAL DE PROFESORES DEL NORTE", "2026"], note: "ANEP dates the first two centers to 1997. The Council for Training in Education documents the operation of the Rivera center in 2026." },
  { name: "Second Basic Education Quality Improvement Project", nameLocal: "Proyecto de Mejoramiento de la Calidad de la Educación Primaria II", acronym: "MECAEP II", instrument: { type: "program", reference: "World Bank project P041994" }, yearStart: 1998, yearEnd: 2004, active: false, types: ["extended-day", "infrastructure", "teacher-reform"], pops: ["primary", "teachers", "low-income"], summary: "Helped convert schools serving disadvantaged students to full-time schools and supported teacher training and education management.", yearUrl: "https://search.worldbank.org/api/v2/projects?format=json&id=P041994", yearExpect: ["P041994", "1998-07-30"], statusUrl: "https://search.worldbank.org/api/v2/projects?format=json&id=P041994", statusExpect: ["P041994", "\"status\":\"Closed\"", "2/29/2004"], urls: ["https://documents1.worldbank.org/curated/en/708581468309325444/pdf/35012.pdf"] },
  { name: "Third Basic Education Quality Improvement Project", nameLocal: "Proyecto de Mejoramiento de la Calidad de la Educación Primaria III", acronym: "MECAEP III", instrument: { type: "program", reference: "Préstamo BIRF 7113-UR (P070937)" }, yearStart: 2002, yearEnd: 2012, active: false, types: ["extended-day", "infrastructure", "teacher-reform"], pops: ["primary", "teachers", "low-income"], summary: "Financed additional full-time primary schools and improved facilities, teacher training and classroom resources.", yearUrl: "https://search.worldbank.org/api/v2/projects?format=json&id=P070937", yearExpect: ["P070937", "2002-04-25"], statusUrl: "https://search.worldbank.org/api/v2/projects?format=json&id=P070937", statusExpect: ["P070937", "\"status\":\"Closed\"", "12/31/2012"], urls: ["https://documents1.worldbank.org/curated/en/251421468309848744/pdf/ICR25950ICR0Ur00Box377354B00PUBLIC0.pdf"] },
  { name: "National Education and Work Program", nameLocal: "Programa Nacional de Educación y Trabajo", acronym: "PNET", instrument: { type: "program", reference: "Ley Nº 17.930, artículo 232" }, yearStart: 2005, active: true, types: ["access", "tvet"], pops: ["secondary", "low-income"], summary: "Offers workshops, work-oriented training and support for returning to formal education through CECAP centers for youth who have left lower secondary education.", yearUrl: "https://www.gub.uy/ministerio-educacion-cultura/cecap", yearExpect: ["Programa Nacional de Educación y Trabajo nace en 2005", "artículo 232 de la ley 17.930"], statusUrl: "https://www.gub.uy/ministerio-educacion-cultura/sites/ministerio-educacion-cultura/files/2026-10/BASES%20LLAMADO%20COORDINADOR-A%20PARA%20CECAP%20TREINTA%20Y%20TRES.pdf", statusExpect: ["Programa Nacional de Educación y Trabajo", "2026"], note: "MEC dates the national program to 2005 and dates its first predecessor center to 1981. The 2026 call identifies CECAP as part of PNET." },
  { name: "Learning Assessment System", nameLocal: "Sistema de Evaluación de Aprendizajes", acronym: "SEA", instrument: { type: "program", reference: "Administración Nacional de Educación Pública" }, yearStart: 2009, active: true, types: ["assessment"], pops: ["primary", "secondary", "teachers"], summary: "Provides online formative and adaptive assessments and gives teachers feedback on student responses to guide classroom instruction.", yearUrl: "https://sea.anep.edu.uy/node", yearExpect: ["Desde 2009 el Departamento de Evaluación de Aprendizajes", "plataforma SEA"], statusUrl: "https://sea.anep.edu.uy/", statusExpect: ["Sistema de Evaluación de Aprendizajes", "ciclo 2026 de SEA+"], note: "ANEP dates its online formative assessment rollout to 2009. SEA is separate from INEEd’s Aristas system." },
  { name: "Support to Uruguayan Public Schools Project", nameLocal: "Proyecto de Apoyo a la Escuela Pública Uruguaya", instrument: { type: "program", reference: "World Bank project P126408" }, yearStart: 2012, yearEnd: 2017, active: false, types: ["extended-day", "infrastructure", "teacher-reform"], pops: ["primary", "teachers"], summary: "Supported the expansion of full-time primary schools through classroom construction, teacher training and school management improvements.", yearUrl: "https://search.worldbank.org/api/v2/projects?format=json&id=P126408", yearExpect: ["P126408", "2012-09-27"], statusUrl: "https://search.worldbank.org/api/v2/projects?format=json&id=P126408", statusExpect: ["P126408", "\"status\":\"Closed\"", "5/31/2017"], urls: ["https://documentos.bancomundial.org/es/publication/documents-reports/documentdetail/162271468334219276"] },
  { name: "Initial and Primary Education Quality Improvement Project", nameLocal: "Proyecto de Mejora de la Calidad de la Educación Inicial y Primaria en Uruguay", instrument: { type: "program", reference: "Préstamo BIRF 8675-UY (P159771)" }, yearStart: 2016, yearEnd: 2023, active: false, types: ["early-childhood", "extended-day", "teacher-reform"], pops: ["early-childhood", "primary", "teachers"], summary: "Financed expanded access to early childhood education and full-time primary schooling, alongside teacher training and school improvement.", yearUrl: "https://search.worldbank.org/api/v2/projects?format=json&id=P159771", yearExpect: ["P159771", "2016-12-16"], statusUrl: "https://search.worldbank.org/api/v2/projects?format=json&id=P159771", statusExpect: ["P159771", "\"status\":\"Closed\"", "2/28/2023"], urls: ["https://documents1.worldbank.org/curated/en/099082423130512778/pdf/BOSIB0644ab12f03f0862e0c2ee85d4929b.pdf"] },
  { name: "Strengthening Pedagogy and Governance in Public Schools", nameLocal: "Proyecto de Fortalecimiento de la Pedagogía y la Gobernanza en las Escuelas Públicas de Uruguay", instrument: { type: "program", reference: "World Bank project P176105" }, yearStart: 2022, active: true, types: ["governance", "teacher-reform"], pops: ["early-childhood", "primary", "teachers"], summary: "Supports changes to teaching and school management in Uruguay’s public schools, including professional development and tools for school leaders.", yearUrl: "https://search.worldbank.org/api/v2/projects?format=json&id=P176105", yearExpect: ["P176105", "2022-01-19"], statusUrl: "https://search.worldbank.org/api/v2/projects?format=json&id=P176105", statusExpect: ["P176105", "\"status\":\"Active\""], urls: ["https://documents1.worldbank.org/curated/en/228361643156045621/pdf/Uruguay-Strengthening-Pedagogy-and-Governance-in-Uruguayan-Public-Schools-Project.pdf"] },
  { name: "National and Intersectoral Comprehensive Sexuality Education Plan 2026-2030", nameLocal: "Plan Nacional e Intersectorial de Educación Sexual Integral de Uruguay 2026-2030", instrument: { type: "plan", reference: "Resolución CODICEN 2953/026" }, yearStart: 2026, active: true, types: ["curriculum", "teacher-reform", "governance"], pops: ["all", "teachers"], summary: "Coordinates sexuality education across public institutions and sets actions on teacher development, educational resources and implementation monitoring.", yearUrl: "https://www.anep.edu.uy/aaa0260382953", yearExpect: ["2953/026", "Aprobar el Plan Nacional e Intersectorial de Educación Sexual Integral de Uruguay 2026"], statusUrl: "https://www.anep.edu.uy/aaa0260382953", statusExpect: ["Aprobar el Plan Nacional e Intersectorial de Educación Sexual Integral de Uruguay 2026"] },

  // Round 8 landmark audit.
  { name: "Secondary Education Modernization and Teacher Training Program", nameLocal: "Programa de Modernización de la Educación Media y Formación Docente", instrument: {"type":"program","reference":"IDB project UR0132, loan 1361/OC-UR"}, yearStart: 2001, yearEnd: 2010, active: false, types: ["curriculum","teacher-reform","infrastructure"], pops: ["secondary","teachers"], summary: "Supported secondary school curriculum changes, upgrades to general and technical schools, and initial and in-service teacher training.", yearUrl: "https://idbdocs.iadb.org/wsdocs/getdocument.aspx?docnum=36213063", yearExpect: ["UR0132","14 de noviembre de 2001"], statusUrl: "https://idbdocs.iadb.org/wsdocs/getdocument.aspx?docnum=36213063", statusExpect: ["Fecha actual desembolso final: 21 de diciembre de 2010"], acronym: "MEMFOD", note: "The IDB completion report records education as the loan sector and actual final disbursement in 2010." },
  { name: "Education Inclusion Protocol for Students with Disabilities", nameLocal: "Decreto Nº 72/017", instrument: {"type":"decree","reference":"Decreto Nº 72/017, art. 1 and annexed protocol"}, yearStart: 2017, yearEnd: 2022, active: false, types: ["inclusive-ed","access"], pops: ["all"], summary: "Required public and private education providers to apply a protocol on participation, accessibility and supports for people with disabilities.", yearUrl: "https://www.impo.com.uy/bases/decretos/72-2017", yearExpect: ["Decreto N° 72/017","20/03/2017","PROTOCOLO DE ACTUACION PARA LA INCLUSION"], statusUrl: "https://www.impo.com.uy/bases/decretos-originales/350-2022", statusExpect: ["Derógase el Decreto N° 72/017, de 20 de marzo de 2017, a excepción del artículo 2°"], note: "Decreto 350/022 replaced the protocol and repealed its binding provisions. It preserved article 2, which gave an advisory commission a follow-up role." },
  { name: "National Tertiary Education Accreditation and Evaluation Institute", nameLocal: "Ley Nº 19.852", instrument: {"type":"law","reference":"Ley Nº 19.852 de 23/12/2019"}, yearStart: 2019, active: true, types: ["assessment","governance"], pops: ["tertiary"], summary: "Creates an institute to evaluate and accredit public and private tertiary institutions and degree programs.", yearUrl: "https://www.impo.com.uy/bases/leyes/19852-2019", yearExpect: ["Ley N° 19852","23/12/2019","Instituto Nacional de Acreditación y Evaluación de la Educación Terciaria"], statusUrl: "https://inaeet.uy/uruguay-avanza-hacia-un-marco-nacional-de-evaluacion-y-acreditacion-de-la-educacion-terciaria/", statusExpect: ["20 de octubre de 2026","Creado por la Ley N.º 19.852"], acronym: "INAEET" },
  { name: "Inclusive Education for Students with Disabilities Decree", nameLocal: "Decreto Nº 350/022", instrument: {"type":"decree","reference":"Decreto Nº 350/022"}, yearStart: 2022, active: true, types: ["inclusive-ed","access"], pops: ["all"], summary: "Requires public and private education providers to apply an inclusive education protocol covering accessibility, participation and learning supports for people with disabilities.", yearUrl: "https://www.impo.com.uy/bases/decretos-originales/350-2022", yearExpect: ["Decreto N° 350/022","27 de Octubre de 2022","Protocolo de actuación para garantizar el derecho a la Educación Inclusiva"], statusUrl: "https://www.impo.com.uy/bases/decretos/350-2022", statusExpect: ["Documento Actualizado","Protocolo de actuación para garantizar el derecho a la Educación Inclusiva"] },
  { name: "National Education Policy Plan 2025-2030", nameLocal: "Plan de Política Educativa Nacional 2025-2030", instrument: {"type":"plan","reference":"Ley Nº 18.437, art. 51, en la redacción de Ley Nº 19.889, art. 145"}, yearStart: 2025, active: true, types: ["governance","access"], pops: ["all"], summary: "Sets national education priorities for 2025 to 2030 and coordinates education goals with policies on social, economic, cultural and technological development.", yearUrl: "https://documentos.diputados.gub.uy/docs/L50/Diario/d4581.pdf", yearExpect: ["Martes 2 de setiembre de 2025","SE ADJUNTA EL PLAN DE POLÍTICA EDUCATIVA NACIONAL"], statusUrl: "https://www.gub.uy/ministerio-educacion-cultura/institucional/plan-estrategico/plan-politica-educativa-nacional-2025-2030", statusExpect: ["Este documento es la continuidad del Compromiso de Política Educativa Nacional"], note: "The Chamber of Representatives recorded receipt of the plan on 2 September 2025. The March 2026 ministry publication confirms the plan continues the separate March 2025 Compromiso. SITEAL added nid 5294 after the supplied triage snapshot.", urls: ["https://siteal.iiep.unesco.org/node/5294"] },

  // Round 12 period landmark audit.
  {
    name: "Organic Law of the University of the Republic (1908)",
    nameLocal: "Ley Nº 3.425",
    instrument: {"type": "law", "reference": "Ley Nº 3.425"},
    yearStart: 1908,
    yearEnd: 1958,
    active: false,
    types: ["governance"],
    pops: ["tertiary", "secondary"],
    summary: "Reorganized the university around faculty councils, added faculty and indirect student representation, and divided secondary studies into two cycles.",
    yearUrl: "https://www.impo.com.uy/bases/leyes/3425-1908",
    yearExpect: ["Ley N° 3425", "Promulgación: 31/12/1908"],
    statusUrl: "https://www.impo.com.uy/bases/leyes/12549-1958",
    statusExpect: ["LEY ORGANICA DE LA UNIVERSIDAD DE LA REPUBLICA", "Promulgación: 16/10/1958", "Deróganse las disposiciones que se opongan"],
    note: "The university’s history identifies the 1908 framework. The 1934 law altered governance but explicitly continued to apply parts of the 1908 law. The 1958 organic law supplied the new institutional framework.",
    urls: ["https://www.impo.com.uy/bases/leyes/9292-1934", "https://udelar.edu.uy/historia"],
  },
  {
    name: "Secondary and Preparatory Education Section for Women",
    nameLocal: "Ley Nº 3.976",
    instrument: {"type": "law", "reference": "Ley Nº 3.976"},
    yearStart: 1912,
    yearEnd: 1935,
    active: false,
    types: ["access", "governance"],
    pops: ["secondary", "women-girls"],
    summary: "Created a women-only public secondary and preparatory education section within the national university.",
    yearUrl: "https://www.impo.com.uy/bases/leyes/3976-1912",
    yearExpect: ["Ley N° 3976", "Promulgación: 17/05/1912"],
    statusUrl: "https://www.impo.com.uy/bases/leyes-originales/9523-1935",
    statusExpect: ["Fecha de Publicación: 12/12/1935", "Con la actual Sección de Enseñanza Secundaria y Preparatoria"],
    note: "The 1935 organic law transferred public secondary and preparatory education out of the university into an autonomous entity. The school continued under the new governance framework.",
    urls: ["https://eva.interior.udelar.edu.uy/pluginfile.php/27490/mod_folder/content/0/ANEP_2008_Historia%20de%20educaci%C3%B3n%20secundaria%201935-2008.pdf?forcedownload=1"],
  },
  {
    name: "Secondary School Fee Exemption Law",
    nameLocal: "Ley Nº 5.383",
    instrument: {"type": "law", "reference": "Ley Nº 5.383"},
    yearStart: 1916,
    active: true,
    types: ["access", "financing"],
    pops: ["secondary"],
    summary: "Exempts regular public secondary students from registration and exam fees and extends the exam exemption to candidates for secondary school entry.",
    yearUrl: "https://www.impo.com.uy/bases/leyes/5383-1916",
    yearExpect: ["Ley N° 5383", "Promulgación: 18/01/1916"],
    statusUrl: "https://www.impo.com.uy/bases/leyes/5383-1916",
    statusExpect: ["Documento Actualizado", "no pagarán derechos de matrícula y de exámenes"],
    note: "IMPO’s consolidated text retains the fee exemption in article 1. The summary is limited to the secondary-school entitlement, separate from the discretionary university exemptions in article 2.",
    urls: ["https://www.mna.gub.uy/innovaportal/file/11078/1/mec-140-anios-educacion-pueblo.pdf"],
  },
  {
    name: "National Council of Primary and Normal Education Law",
    nameLocal: "Ley Nº 6.627",
    instrument: {"type": "law", "reference": "Ley Nº 6.627"},
    yearStart: 1918,
    yearEnd: 1973,
    active: false,
    types: ["governance", "teacher-reform"],
    pops: ["primary", "teachers"],
    summary: "Renamed the General Directorate of Public Instruction as the National Council of Primary and Normal Education and set the council's seven-member composition and appointment rules.",
    yearUrl: "https://www.impo.com.uy/bases/leyes/6627-1918",
    yearExpect: ["Ley N° 6627", "Promulgación: 26/07/1918"],
    statusUrl: "https://www.impo.com.uy/bases/leyes-originales/14101-1973/70",
    statusExpect: ["sucede de pleno derecho a los actuales", "Consejos Nacionales de Enseñanza Primaria y Normal", "Fecha de Publicación: 09/01/1973"],
    note: "Article 70 of the 1973 law transferred the old council’s obligations to the National Education Council and repealed contrary provisions.",
  },
  {
    name: "Organic Law of the University of the Republic (1934)",
    nameLocal: "Ley Nº 9.292",
    instrument: {"type": "law", "reference": "Ley Nº 9.292"},
    yearStart: 1934,
    yearEnd: 1958,
    active: false,
    types: ["governance"],
    pops: ["tertiary"],
    summary: "Expanded the central university council’s oversight of faculties and set rules for intervention in faculties and appeals against their decisions.",
    yearUrl: "https://www.impo.com.uy/bases/leyes/9292-1934",
    yearExpect: ["Ley N° 9292", "Promulgación: 02/03/1934"],
    statusUrl: "https://www.impo.com.uy/bases/leyes/12549-1958",
    statusExpect: ["Promulgación: 16/10/1958", "Deróganse las disposiciones que se opongan", "La Asamblea General del Claustro es órgano elector y de asesoramiento"],
    note: "Decreto-Ley 9.309 suspended articles 6 and 10 in March 1934. Universidad de la República identifies Ley 12.549 as the succeeding organic law.",
    urls: ["https://udelar.edu.uy/historia", "https://www.impo.com.uy/bases/decretos-ley/9309-1934"],
  },
  {
    name: "Industrial Education Directorate and Council Law",
    nameLocal: "Ley Nº 9.341",
    instrument: {"type": "law", "reference": "Ley Nº 9.341"},
    yearStart: 1934,
    yearEnd: 1942,
    active: false,
    types: ["governance", "tvet"],
    pops: ["all"],
    summary: "Put public industrial and agricultural-industrial schools and courses under a General Directorate and an eight-member council.",
    yearUrl: "https://www.impo.com.uy/bases/leyes/9341-1934",
    yearExpect: ["Ley N° 9341", "Promulgación: 05/04/1934", "Director General de Enseñanza"],
    statusUrl: "https://www.oitcinterfor.org/sites/default/files/file_publicacion/barreto.pdf",
    statusExpect: ["9.341 de 5 de abril de 1934", "10.225 de 9 de setiembre de 1942", "Dirección General de la Enseñanza Industrial"],
    note: "Article 1 approved the 1934 budget of the existing Dirección General de la Enseñanza Industrial; article 2 enacted the articles of the bill that placed industrial and agricultural-industrial schools under a Director General and an eight-member council. The ILO legal history reproduces the replacement of the directorate’s governance by the 1942 university act.",
  },
  {
    name: "Autonomy of the University of Labour of Uruguay",
    nameLocal: "Decreto-Ley Nº 10.335",
    instrument: {"type": "decree", "reference": "Decreto-Ley Nº 10.335"},
    yearStart: 1943,
    yearEnd: 1973,
    active: false,
    types: ["governance", "tvet"],
    pops: ["all"],
    summary: "Made the University of Labour an autonomous public body responsible for industrial and other vocational education.",
    yearUrl: "https://www.impo.com.uy/bases/decretos-ley/10335-1943",
    yearExpect: ["Decreto Ley N° 10335", "03/02/1943", "Este artículo dio nueva redacción a: Decreto Ley Nº 10.225"],
    statusUrl: "https://www.impo.com.uy/bases/leyes-originales/14101-1973/70",
    statusExpect: ["Deróganse los decretos- ley Nos. 10.225", "Fecha de Publicación: 09/01/1973"],
    note: "The 1943 decree rewrote article 1 of the 1942 founding decree. Article 70 of the 1973 law repealed the 1942 decree as amended and transferred its council’s obligations to the National Education Council.",
    urls: ["https://www.mna.gub.uy/innovaportal/file/11078/1/mec-140-anios-educacion-pueblo.pdf"],
  },
  {
    name: "Secondary Teachers Statute",
    nameLocal: "Ley Nº 10.973",
    instrument: {"type": "law", "reference": "Ley Nº 10.973"},
    yearStart: 1947,
    yearEnd: 1973,
    active: false,
    types: ["teacher-reform", "governance"],
    pops: ["secondary", "teachers"],
    summary: "Set rules for hiring, promotion, tenure and discipline for public secondary teachers and teaching assistants.",
    yearUrl: "https://www.impo.com.uy/bases/leyes-originales/10973-1947",
    yearExpect: ["Ley N° 10973", "2 de Diciembre de 1947", "Estatuto"],
    statusUrl: "https://www.impo.com.uy/bases/leyes/10973-1947",
    statusExpect: ["Derogada/o por: Ley Nº 14.101 de 04/01/1973 artículo 70"],
    note: "IMPO identifies the repeal. The February 1973 official erratum corrected the repealed law number in article 70 from 10.972 to 10.973.",
    urls: ["https://www.impo.com.uy/bases/fe-erratas/SN19730219001-1973"],
  },
  {
    name: "Rural Education Section",
    nameLocal: "Sección Educación Rural",
    instrument: {"type": "program", "reference": "Consejo Nacional de Enseñanza Primaria y Normal, 1958"},
    yearStart: 1958,
    yearEnd: 1960,
    active: false,
    types: ["governance", "teacher-reform"],
    pops: ["primary", "rural", "teachers"],
    summary: "Created a national rural education section to coordinate farm schools, training for rural teachers, school clusters and educational outreach missions.",
    yearUrl: "https://observatorio.anep.edu.uy/sites/default/files/documentos/estudios_estados_situacion/2014EMRinformeFinal.pdf",
    yearExpect: ["En 1958, el Consejo creó la Sección Educación Rural"],
    statusUrl: "https://observatorio.anep.edu.uy/sites/default/files/documentos/estudios_estados_situacion/2014EMRinformeFinal.pdf",
    statusExpect: ["30 de diciembre de 1960", "se suprimió la Sección Educación Rural"],
    note: "ANEP reports that the primary education council abolished the section in its 30 December 1960 reorganization. The change applied to the section, distinct from the La Mina pilot that continued into 1961.",
  },

  // Round 13: education instruments of 1800 to 1899.
  {
    name: "Mutual Instruction Schools Law",
    nameLocal: "Ley de 9 de febrero de 1826",
    instrument: { type: "law", reference: "Ley de la Sala de Representantes de la Provincia Oriental de 9 de febrero de 1826" },
    yearStart: 1826,
    active: false,
    types: ["access", "governance"],
    pops: ["primary"],
    summary: "Ordered first-letters schools using mutual instruction in the towns of the Provincia Oriental under a common director.",
    yearUrl: "https://revista.fder.edu.uy/index.php/rfd/article/download/197/219/",
    yearExpect: ["9 de febrero de 1826", "acreditado sistema de enseñanza mutua"],
    statusUrl: "https://repositorio.cfe.edu.uy/bitstream/handle/123456789/2609/Historia%20Educaci%C3%B3n%2C%20Espiga%2C%202.pdf?isAllowed=y&sequence=2",
    statusExpect: ["decreto-ley de Educación Común del 24 de agosto de 1877", "1826 y 1827"],
    note: "The historical study identifies the Provincia Oriental legislation as an earlier school regime succeeded by national organization and the Common Education reform. The date of formal replacement of the mutual-instruction requirement could not be established.",
  },
  {
    name: "Free Primary Instruction Decree of the Provincia Oriental",
    nameLocal: "Decreto de 16 de mayo de 1827 sobre instrucción primaria",
    instrument: { type: "decree", reference: "Decreto de la Provincia Oriental de 16 de mayo de 1827 sobre instrucción primaria" },
    yearStart: 1827,
    active: false,
    types: ["access"],
    pops: ["primary"],
    summary: "Ordered publicly funded Lancaster-method primary schools in the departmental head towns of the Provincia Oriental and admitted every child aged seven or older free of charge.",
    yearUrl: "https://repositorio.cfe.edu.uy/bitstream/handle/123456789/2609/Historia%20Educaci%C3%B3n%2C%20Espiga%2C%202.pdf?isAllowed=y&sequence=2",
    yearExpect: ["decreto de la Provincia Oriental del 16 de mayo de 1827", "garantizaba la gratuidad"],
    statusUrl: "https://www.impo.com.uy/bases/leyes/1350-1877",
    statusExpect: ["enseñanza primaria será obligatoria y gratuita", "24/08/1877"],
    note: "The 1877 Common Education Decree-Law established a nationwide statutory basis for free and compulsory schooling. No source was located that dates the formal end of this 1827 guarantee.",
  },
  {
    name: "Law Establishing the House of General Studies",
    nameLocal: "Ley de 11 de junio de 1833",
    instrument: { type: "law", reference: "Ley de 11 de junio de 1833" },
    yearStart: 1833,
    yearEnd: 1838,
    active: false,
    types: ["higher-ed-access", "governance"],
    pops: ["tertiary"],
    summary: "Established nine academic chairs and authorized their formal installation once a majority were operating.",
    yearUrl: "https://udelar.edu.uy/historia",
    yearExpect: ["11 de junio de 1833", "creación de nueve cátedras"],
    statusUrl: "https://udelar.edu.uy/historia",
    statusExpect: ["27 de mayo de 1838", "transformó la Casa de Estudios Generales"],
    note: "The university’s history names Oribe’s 1838 decree as the conversion of the Casa into the Universidad Mayor de la República. This row covers the predecessor institution.",
  },
  {
    name: "Institute of Public Instruction",
    nameLocal: "Decreto de 13 de setiembre de 1847",
    instrument: { type: "decree", reference: "Decreto de 13 de setiembre de 1847" },
    yearStart: 1847,
    yearEnd: 1875,
    active: false,
    types: ["governance"],
    pops: ["primary"],
    summary: "Created an institute to promote and standardize public instruction, particularly primary schooling.",
    yearUrl: "https://www.gub.uy/ministerio-educacion-cultura/institucional/creacion-evolucion-historica",
    yearExpect: ["Instituto de Instrucción Pública creado por el Decreto de 13 de setiembre de 1847"],
    statusUrl: "https://revista.fder.edu.uy/index.php/rfd/article/download/197/219/",
    statusExpect: ["14 de abril de 1875", "decreto", "Comisión de Instrucción Pública"],
    note: "Delio identifies the 14 April 1875 dissolution decree and the transfer of the institute’s duties to the capital’s education commission, which assumed national jurisdiction.",
  },
  {
    name: "Official Monopoly on University Teaching",
    nameLocal: "Decreto de 22 de octubre de 1850",
    instrument: { type: "decree", reference: "Decreto de 22 de octubre de 1850 sobre monopolio oficial de la enseñanza universitaria" },
    yearStart: 1850,
    yearEnd: 1885,
    active: false,
    types: ["governance", "higher-ed-access"],
    pops: ["tertiary"],
    summary: "Reserved university teaching to the official university.",
    yearUrl: "https://www.memoria.fahce.unlp.edu.ar/tesis/te.196/te.196.pdf",
    yearExpect: ["1850 (octubre", "Decreto de monopolio oficial de la enseñanza universitaria"],
    statusUrl: "https://www.impo.com.uy/bases/leyes/1825-1885",
    statusExpect: ["14/07/1885", "Declárase libre la enseñanza primaria, secundaria o superior"],
    note: "Article 1 of Law 1.825 authorized public and private teaching at all levels and retained the government’s right of inspection. Round 13 second read: the UNLP chronology (citing Ardao) dates the decree to 22 October 1850, so the title carries the day (id was uruguay-decreto-de-octubre-de-1850-1850).",
  },
  {
    name: "Transfer of National School Oversight to the Education Commission",
    nameLocal: "Decreto de 14 de abril de 1875",
    instrument: { type: "decree", reference: "Decreto de 14 de abril de 1875" },
    yearStart: 1875,
    yearEnd: 1877,
    active: false,
    types: ["governance"],
    pops: ["primary"],
    summary: "Abolished the Institute of Public Instruction and assigned its functions to the public instruction commission of the Montevideo administrative board.",
    yearUrl: "https://revista.fder.edu.uy/index.php/rfd/article/download/197/219/",
    yearExpect: ["14 de abril de 1875", "Comisión de Instrucción Pública"],
    statusUrl: "https://www.impo.com.uy/bases/leyes/1350-1877",
    statusExpect: ["24/08/1877", "enseñanza primaria será obligatoria y gratuita"],
    note: "The transfer organized national supervision from the capital until the Common Education Decree-Law created the new national directorate in 1877.",
  },
  {
    name: "Common Education Law (1877)",
    nameLocal: "Ley de Educación Común",
    instrument: { type: "law", reference: "Ley Nº 1.350 de 24/08/1877" },
    yearStart: 1877,
    active: false,
    types: ["access", "governance"],
    pops: ["primary"],
    summary: "Made primary education free and compulsory and established the government structure for providing and supervising it.",
    yearUrl: "https://www.impo.com.uy/bases/leyes/1350-1877",
    yearExpect: ["Ley N° 1350", "24/08/1877", "enseñanza primaria será obligatoria y gratuita"],
    statusUrl: "https://www.impo.com.uy/bases/leyes/1770-1885",
    statusExpect: ["Modifícanse determinados artículos de la Ley Nº 1.350", "12/01/1885"],
    urls: ["https://anaforas.fic.edu.uy/jspui/bitstream/123456789/42667/1/Las_representaciones_sociolinguisticas_en_textos_escolares_de_la_educacion%20primaria%20uruguaya_Mariela_Orono.pdf"],
    note: "Round 13 second read: IMPO, the official register, describes Law 1.770 of 12 January 1885 as amending specific articles of Law 1.350 (articles 1 to 3, 6, 7, 25, 28, 34, 35, 47 and 51 to 53), not replacing it. Oroño's footnote calls it a substitution, but the official compilation shows an amendment, so 1885 is not an end year. No source naming a law that repealed or replaced the decree-law was located, so yearEnd is left out.",
  },
  {
    name: "Constituting Rules of the National Normal Boarding Schools",
    nameLocal: "Bases Constitutivas de los Internatos Normales",
    instrument: { type: "decree", reference: "Bases Constitutivas de los Internatos Normales, Dirección General de Instrucción Pública, sesión de 26 de enero de 1882" },
    yearStart: 1882,
    active: false,
    types: ["teacher-reform", "access"],
    pops: ["teachers", "women-girls"],
    summary: "Provided for national boarding normal schools for women and men in Montevideo, each admitting three students from every department, and set their admission and service rules.",
    yearUrl: "https://repositorio.cfe.edu.uy/bitstream/handle/123456789/506/Basilio%2CJ.1882.pdf?isAllowed=y&sequence=2",
    yearExpect: ["26 de enero de 1882", "Internato Normal de Señoritas", "Libro de Actas de Sesiones"],
    statusUrl: "https://www.cfe.edu.uy/images/stories/pdfs/documentos_aprobados_cfe/2022/Marco_CurricularCFE_2023.pdf",
    statusExpect: ["se nuclearon en 1935 en los Institutos Normales de Montevideo"],
    note: "The ANEP archival study dates the constituting rules to 1882. The Council for Education Training reports the schools’ merger in 1935. The instrument completing the merger was not located.",
  },
  {
    name: "Common Education Reform under Law 1.770",
    nameLocal: "Ley Nº 1.770",
    instrument: { type: "law", reference: "Ley Nº 1.770 de 12 de enero de 1885" },
    yearStart: 1885,
    yearEnd: 1897,
    active: false,
    types: ["governance"],
    pops: ["primary"],
    summary: "Revised the common education framework and placed teacher appointments and approval of school texts and programs under closer executive oversight.",
    yearUrl: "https://www.impo.com.uy/bases/leyes/1770-1885",
    yearExpect: ["Ley N° 1770", "12/01/1885", "DIRECCION GENERAL DE INSTRUCCION PUBLICA"],
    statusUrl: "https://anaforas.fic.edu.uy/jspui/bitstream/123456789/42667/1/Las_representaciones_sociolinguisticas_en_textos_escolares_de_la_educacion%20primaria%20uruguaya_Mariela_Orono.pdf",
    statusExpect: ["fue sustituida por la ley de fecha 16 de julio de 1897"],
    note: "Oroño cites the 1904 Dirección General compilation for the succession from Law 1.770 to the law of 16 July 1897.",
  },
  {
    name: "Organic Law of the University of the Republic (1885)",
    nameLocal: "Ley Nº 1.825",
    instrument: { type: "law", reference: "Ley Nº 1.825 de 14 de julio de 1885" },
    yearStart: 1885,
    yearEnd: 1908,
    active: false,
    types: ["governance"],
    pops: ["tertiary"],
    summary: "Reorganized the university under a smaller governing council, established faculty deanships and authorized private teaching at all levels.",
    yearUrl: "https://udelar.edu.uy/historia",
    yearExpect: ["Ley Orgánica del 14 de julio de 1885", "se crearon los decanatos"],
    statusUrl: "https://udelar.edu.uy/historia",
    statusExpect: ["La Ley Orgánica del 31 de diciembre de 1908", "desmantelamiento de la estructura unitaria de la Universidad"],
    note: "The university identifies the 1908 organic law as the replacement of its unitary structure. The 1889 reform left that structure substantially intact.",
    urls: ["https://www.impo.com.uy/bases/leyes/1825-1885"],
  },
  {
    name: "Ministry of Development and Public Instruction",
    nameLocal: "Decreto de 6 de febrero de 1891",
    instrument: { type: "decree", reference: "Decreto de 6 de febrero de 1891" },
    yearStart: 1891,
    yearEnd: 1907,
    active: false,
    types: ["governance"],
    pops: ["all"],
    summary: "Created the Ministry of Development and assigned it public instruction alongside public works, communications, agriculture and industry.",
    yearUrl: "https://www.gub.uy/ministerio-educacion-cultura/institucional/creacion-evolucion-historica",
    yearExpect: ["Decreto de 6 de febrero de 1891", "crea el Ministerio de Fomento"],
    statusUrl: "https://www.gub.uy/ministerio-educacion-cultura/institucional/creacion-evolucion-historica",
    statusExpect: ["Ley 3.147 de 12 de marzo", "crea en sustitución del anterior"],
    note: "The education ministry’s institutional history identifies Law 3.147 of 1907 as the replacement.",
  },

  // Round 14: education landmarks and founding instruments.
  { name: "Intervention in the University of the Republic", nameLocal: "Decreto Nº 921/973", instrument: { type: "decree", reference: "Decreto Nº 921/973, de 28 de octubre de 1973"}, yearStart: 1973, yearEnd: 1984, active: false, types: ["governance"], pops: ["tertiary"], summary: "Transferred provisional administration of the University of the Republic to the education ministry and suspended teaching and administrative activity.", urls: ["https://udelar.edu.uy/historia"],
    yearUrl: "https://www.impo.com.uy/bases/decretos/921-1973", yearExpect: ["921/973", "28/10/1973", "intervención provisoria"],
    statusUrl: "https://www.impo.com.uy/bases/decretos/342-1984/1", statusExpect: ["22/08/1984", "Cese la intervención"],
    note: "IMPO records repeal by Decree 342/984. The formal intervention ended in 1984, and the restoration of university governance continued into 1985." },
  { name: "Teaching Personnel Statute of 1976", nameLocal: "Estatuto del Funcionario Docente (Ordenanza Nº 28)", instrument: { type: "decree", reference: "Ordenanza Nº 28 del Consejo Nacional de Educación"}, yearStart: 1976, yearEnd: 1986, active: false, types: ["teacher-reform", "governance"], pops: ["teachers"], summary: "Replaced the 1947 secondary teachers’ statute with a statute for teachers under the National Education Council, adopted by the council as an ordinance.", urls: ["https://impo.com.uy/bases/decretos-originales/172-1980"],
    yearUrl: "https://www.dges.edu.uy/sites/default/files/images/atd/libros/Libro%20XXXIV%20ATD%20Nacional%2C%20mayo%202014.%20Tomo%202..pdf", yearExpect: ["nuevo texto en 1976", "Estatuto del Funcionario Docente"],
    statusUrl: "https://www.dges.edu.uy/sites/default/files/images/atd/libros/Libro%20XXXIV%20ATD%20Nacional%2C%20mayo%202014.%20Tomo%202..pdf", statusExpect: ["Un tercer Estatuto fue aprobado en marzo de 1986"],
    note: "The official secondary teachers’ assembly dates approval to 1976 and identifies the March 1986 successor. The CONAE printing cited by the Udelar archival study dates to 1978." },
  { name: "First Private University Authorization", nameLocal: "Decreto Nº 343/984", instrument: { type: "decree", reference: "Decreto Nº 343/984, de 22 de agosto de 1984"}, yearStart: 1984, active: true, types: ["governance", "higher-ed-access"], pops: ["tertiary"], summary: "Authorized the Catholic University of Uruguay to operate and recognized its initial degree programs.", urls: [],
    yearUrl: "https://www.impo.com.uy/bases/decretos/343-1984", yearExpect: ["343/984", "22/08/1984", "Autorízase el funcionamiento"],
    statusUrl: "https://www.gub.uy/ministerio-educacion-cultura/sites/ministerio-educacion-cultura/files/2024-04/Autorizaci%C3%B3n%20Instituciones%20Terciarias%20MEC-%20abril%202024.pdf", statusExpect: ["Universidad Católica del Uruguay", "22/08/1984"],
    note: "This was the first individual state authorization of a private university in Uruguay. The MEC still recognizes the institution under the authorization dated 22 August 1984." },
  { name: "Unified Lower Secondary Cycle (Plan 1986)", nameLocal: "Ciclo Básico Único de la Educación Media (Plan 1986)", instrument: { type: "decree", reference: "Plan 1986 del Ciclo Básico Único, Consejo Directivo Central (CODICEN) de la ANEP"}, yearStart: 1986, acronym: "CBU", yearEnd: 2006, active: false, types: ["governance", "access"], pops: ["secondary"], summary: "Set a common three-year lower secondary cycle meant to unify general and technical secondary education; it did not fully unify them, but technical education later created an equivalent cycle.", urls: ["https://www.ineed.edu.uy/wp-content/uploads/2016/10/TRef-Llamado-Curriculum.pdf"],
    yearUrl: "https://www.ineed.edu.uy/images/pdf/informe-educacion-2014.pdf", yearExpect: ["ciclo básico único", "CBU Plan 86", "1986"],
    statusUrl: "https://www.anep.edu.uy/sites/default/files/images/Archivos/presupuestos-rendicion-balances/Rendici%C3%B3n%20de%20Cuentas%20Per%C3%ADodo%202005%20-%202008.pdf", statusExpect: ["Plan Reformulación 2006", "aceptada por todos"],
    note: "CODICEN adopted the common cycle across two subsectors as Plan 1986 (INEEd 2014). Round 14 second read: the creating resolution (cited by the author as Resolution 1, extraordinary session 1/86 of 8 January 1986) is in none of the sources and was not found, so the reference names the plan only. Plan 1996 began to replace it, and both operated in general secondary education until Reformulación 2006." },
  { name: "Teaching Personnel Statute of 1986", nameLocal: "Estatuto del Funcionario Docente de 1986", instrument: { type: "decree", reference: "Resolución Nº 1, Acta Extraordinaria Nº 19 del CODICEN, de 7 de marzo de 1986"}, yearStart: 1986, yearEnd: 1994, active: false, types: ["teacher-reform", "governance"], pops: ["teachers"], summary: "Adopted a national personnel statute for public teachers under the National Administration of Public Education.", urls: [],
    yearUrl: "https://www.anep.edu.uy/sites/default/files/images/Archivos/normativa/estatutos/Estatuto%20del%20Funcionario%20DOCENTE%202025.pdf", yearExpect: ["Estatuto del Funcionario Docente", "7 de marzo de 1986", "Acta Ext. Nº19"],
    statusUrl: "https://www.anep.edu.uy/sites/default/files/images/Archivos/normativa/estatutos/Estatuto%20del%20Funcionario%20DOCENTE%202025.pdf", statusExpect: ["Derógase el Estatuto del Funcionario Docente", "Este Estatuto entrará en vigencia el 1º de marzo de 1994"],
    note: "Article 96 of the successor statute expressly repealed the 1986 statute. The successor was approved in December 1993 and entered into force on 1 March 1994." },
  { name: "Basic Sciences Development Program", nameLocal: "Programa de Desarrollo de las Ciencias Básicas", instrument: { type: "program", reference: "Convenio MEC–Universidad de la República, octubre de 1986"}, yearStart: 1986, acronym: "PEDECIBA", active: true, types: ["higher-ed-access", "access"], pops: ["tertiary"], summary: "Supports postgraduate training and research in the basic sciences through a joint program of the education ministry and the University of the Republic.", urls: ["https://www.pedeciba.edu.uy/es/institucional/"],
    yearUrl: "https://archivosdocumentales.udelar.edu.uy/index.php/pedeciba-2", yearExpect: ["Programa de Desarrollo de las Ciencias Básicas", "octubre de 1986"],
    statusUrl: "https://udelar.edu.uy/noticias/40-anos-del-pedeciba", statusExpect: ["PEDECIBA", "programa permanente"],
    note: "The 1986 agreement established the program with UNDP participation. The national budget for 1995 made it permanent and the University of the Republic documents ongoing work in 2026." },
  { name: "University of the Republic Development Project", nameLocal: "Proyecto de Mejoramiento de la Universidad de la República", instrument: { type: "program", reference: "Préstamo BID 382/OC-UR (UR0058)"}, yearStart: 1980, yearEnd: 1984, active: false, types: ["higher-ed-access", "infrastructure"], pops: ["tertiary"], summary: "Planned to upgrade the University of the Republic’s institutions, staff, buildings and equipment, but disbursed about US$285,000 of its US$32.5 million before the IDB canceled it in 1984.", urls: ["https://ojs.fhce.edu.uy/index.php/cont/article/download/1995/2553/7530"],
    yearUrl: "https://data.iadb.org/api/3/action/datastore_search?resource_id=814b7b54-477a-4c25-b3bf-6be05412069d&filters=%7B%22oper_num%22%3A%22UR0058%22%7D", yearExpect: ["UR0058", "1980-09-11"],
    statusUrl: "https://idbdocs.iadb.org/wsdocs/getdocument.aspx?docnum=EZSHARE-1028574637-32804", statusExpect: ["19 de enero de 1984", "canceló la operación"],
    note: "The IDB execution report’s cancellation section gives January 1984, corroborated by the Udelar archival study and contemporary press. The report’s summary gives 1985, which conflicts with both." },

  // Round 16 recoveries.
  {
    name: "State Normal School Founding Decree",
    nameLocal: "Decreto de 16 de mayo de 1827 (Escuela Normal)",
    instrument: {"type": "decree", "reference": "Decreto de 16 de mayo de 1827, Establecimiento de la Escuela Normal"},
    yearStart: 1827,
    active: false,
    types: ["governance", "teacher-reform"],
    pops: ["teachers"],
    summary: "Established a normal school for Lancaster-method teacher training and made study there or an examination a qualification for schoolteachers.",
    yearUrl: "https://archive.org/download/historiadealescu00arau/historiadealescu00arau_djvu.txt",
    yearExpect: ["Establecimiento  de  la  Escuela  Normal", "16  de  1827", "según  el  método  lancasteriano"],
    statusUrl: "https://revista.liberato.com.br/revista/article/download/1070/566",
    statusExpect: ["Tomás Julián Ortiz", "16 de julio de 1849", "creación de una Escuela Normal"],
    note: "Araújo reproduces the 1827 founding decree separately from the decree expanding primary schools. Scagliola dates opening to 1829, traces the original school through its last director and records a new normal school authorized in 1849. The first school’s exact closure date is unverified.",
  },
  {
    name: "Provisional Regulations for Primary Education",
    nameLocal: "Reglamento Provisorio de la Enseñanza Primaria",
    instrument: {"type": "decree", "reference": "Reglamento Provisorio de la Enseñanza Primaria, de 13 de marzo de 1848"},
    yearStart: 1848,
    active: false,
    types: ["governance", "access"],
    pops: ["primary", "teachers"],
    summary: "Set a common framework for primary instruction, school oversight and teacher appointments under the Institute of Public Instruction.",
    yearUrl: "https://revista.fder.edu.uy/index.php/rfd/article/download/197/219/",
    yearExpect: ["13 de marzo de 1848", "Reglamento Provisorio"],
    statusUrl: "https://revista.fder.edu.uy/index.php/rfd/article/download/197/219/",
    statusExpect: ["14 de abril de 1875", "Varela que lo suprime"],
    note: "Delio identifies the regulation as the framework of the Institute of Public Instruction and documents the institute’s dissolution in 1875. The 1877 Common Education Decree-Law established the successor national framework. The formal expiry of the 1848 provisions is unverified.",
    urls: ["https://www.impo.com.uy/bases/leyes/1350-1877"],
  },
];

await author({ country: 'uruguay', label, dup: DUP, drop: DROP, kept: K, gaps: G });
