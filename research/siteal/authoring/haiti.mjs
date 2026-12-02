// Run with node research/siteal/authoring/haiti.mjs after checking the sources.
import { writeFile } from 'node:fs/promises';
import { pathToFileURL } from 'node:url';
import { author } from '../../../scripts/siteal/author.mjs';

const MIT = 'https://mit-ayiti.net/wp-content/uploads/2023/06/';
const WB = 'https://documents1.worldbank.org/curated/en/';
const FNE = 'https://fne.gouv.ht/';
const INFP = 'https://infp.gouv.ht/historique-et-mission/';
const PNCS = 'https://www.pncs.gouv.ht/';
const PNCS_2025 = `${PNCS}post/le-programme-national-de-cantines-scolaires-pncs-lance-officiellement-la-rentr%C3%A9e-scolaire-2025-202`;
const PDEF = `${MIT}Plan-decennal-d_education-et-de-formation-MENFP-2020.pdf`;
const OPERATIONAL = `${MIT}Plan-Operationnel-2010-2015-MENFP-2011.pdf`;
const EFA_STRATEGY = 'https://www.haiti.org/wp-content/uploads/2012/09/Strategie_Nationale_Action_Education_Pour_Tous_2007.pdf';
const PIPE = 'https://www.haiti-now.org/wp-content/uploads/2017/05/2013-12-GPE-PIPE201316.pdf';
const MONITEUR_2020 = 'https://assets.cdn.filesafe.space/9Vx7jhiQZqmmCFRxnAWc/media/6a4e90814ddb4a8e58de5aef.pdf';
const GPE = 'https://www.globalpartnership.org/fr/where-we-work/haiti';
const GPE_PACT = 'https://www.globalpartnership.org/fr/node/document/download?file=document%2Ffile%2F2024-08-gpe-pacte-de-partenariat-haiti.pdf';
const EFA1 = `${WB}162971495658830132/pdf/ICRR-Disclosable-P099918-05-24-2017-1495658818211.pdf`;
const EFA2 = `${WB}409591555103032908/pdf/Haiti-HT-Education-for-All-Project-Phase-II.pdf`;
const PEQH = `${WB}099010424102026004/pdf/P1551911f624b10981b2e01e94ab18e488e.pdf`;
const PAPDEF2 = 'https://idbdocs.iadb.org/wsdocs/getdocument.aspx?docnum=EZIDB0000578-522669563-44990';
const PAPDEF2_STATUS = 'https://www.ibe.unesco.org/sites/default/files/medias/fichiers/2025/11/C_75_3_PROPOSITION%20DE%20PROGRAMME%20ET%20DE%20BUDGET%20POUR%202026.pdf';

function label(url) {
  const host = new URL(url).hostname;
  if (host === 'www.haiti.org') return 'Embassy of Haiti (MENFP strategy copy)';
  if (host === 'fne.gouv.ht') return 'Fonds national de l’éducation';
  if (host === 'infp.gouv.ht') return 'Institut national de la formation professionnelle';
  if (host.endsWith('pncs.gouv.ht')) return 'Programme national de cantines scolaires';
  if (host.endsWith('onape.gouv.ht')) return 'Office national de partenariat en éducation';
  if (host.endsWith('omrh.gouv.ht') || host === 'assets.cdn.filesafe.space') return 'Le Moniteur';
  if (host === 'anesrs.ia.ht') return 'Agence nationale de l’enseignement supérieur et de la recherche scientifique';
  if (host.endsWith('worldbank.org')) return 'World Bank';
  if (host.endsWith('imf.org')) return 'International Monetary Fund';
  if (host.endsWith('iadb.org')) return 'Inter-American Development Bank';
  if (host.endsWith('unesco.org')) return 'UNESCO';
  if (host.endsWith('globalpartnership.org')) return 'Global Partnership for Education';
  if (host === 'www.haiti-now.org') return 'MENFP (plan copy on Haiti Now)';
  if (host === 'mit-ayiti.net') return 'MIT-Ayiti (official document copy)';
  if (host === 'www.haitidocs.org') return 'HaitiDocs (official document copy)';
  if (host === 'haiti.un.org') return 'United Nations in Haiti';
  if (host === 'www.icihaiti.com') return 'iciHaïti (MENFP circular coverage)';
  return 'République d’Haïti';
}

export const documentedDuplicate = {
  title: 'Programme de scolarisation universelle gratuite et obligatoire (PSUGO)',
  decision: 'duplicate',
  documentedId: 'haiti-psugo',
  reason: 'The documented entry covers the government-funded tuition waiver programme launched in 2011.',
  source: `${WB}273291631544796429/pdf/Haiti-Promoting-an-Efficient-Education-System-in-Haiti-Project.pdf`,
  expect: ['Programme de Scolarisation Universelle Gratuite et Obligatoire', 'PSUGO) beginning 2011'],
};

export const G = [
  { name: 'Bernard education reform decree', nameLocal: 'Décret du 30 mars 1982', yearStart: 1982,
    yearUrl: `${MIT}Decret-Organisant-le-Systeme-Educatif-Haitien-DEN-1982.pdf`, yearExpect: ['système éducatif haïtien', '30 Mars 1982'],
    note: "The signed decree establishes the 1982 reform. World Bank and MENFP reports discuss later curriculum use. The independently indexed 2026 school administration guide was available for review only on a document platform and still lacks a text-checkable copy.",
  },
  { name: 'Decree reorganizing vocational training', nameLocal: 'Décret réorganisant la formation professionnelle d’Haïti', yearStart: 1985,
    yearUrl: INFP, yearExpect: ['décret du 14 mars 1985', 'politique nationale de formation professionnelle'],
    note: "The INFP still cites Article 37 of the 1985 decree. A recent ILO agreement documents the regulator’s current activity. The operative 2018 transition and repeal clauses remain unverified, so the older decree’s retained scope is uncertain.",
  },
  { name: 'National School Meals Programme', nameLocal: 'Programme national de cantines scolaires', acronym: 'PNCS', yearStart: 1997, active: true,
    instrument: { type: 'program', reference: 'Programme national de cantines scolaires, established 25 July 1997' },
    types: ['school-feeding'], pops: ['early-childhood', 'primary', 'low-income'],
    summary: 'Coordinates school meal provision across Haiti and works with schools and local producers to supply nutritious meals.',
    yearUrl: `${PNCS}au-sujet-du-pncs`, yearExpect: ['25 juillet 1997', 'Programme National de Cantines Scolaires', 'réguler et d’harmoniser'],
    statusUrl: PNCS_2025, statusExpect: ['Programme National de Cantines Scolaires', 'rentrée scolaire pour l’année 2025-2026'],
    note: 'The start year is the creation of the national programme. School canteens operated before then.',
  },
  { name: 'National Education and Training Plan', nameLocal: 'Le plan national d’éducation et de formation', acronym: 'PNEF', yearStart: 1997, yearEnd: 2007, active: false,
    instrument: { type: 'plan', reference: 'Plan national d’éducation et de formation (1997-2007)' },
    types: ['access', 'teacher-reform', 'tvet'], pops: ['all', 'teachers'],
    summary: 'Set out a decade of actions to expand basic schooling, improve teaching and learning, and reorganize vocational education and training.',
    yearUrl: 'https://www.elibrary.imf.org/view/journals/002/2001/004/article-A005-en.xml',
    yearExpect: ['National Education and Training Plan (PNEF) in early 1997'],
    statusUrl: EFA_STRATEGY, statusExpect: ['PNEF (1997-2007)', 'Stratégie Nationale d’Action pour l’Education pour Tous'],
    urls: ['https://mit-ayiti.net/wp-content/uploads/2023/07/MENFS.-1998.-Le-plan-national-deducation-et-de-formation.pdf'],
    note: 'The government’s submission to UNESCO dates implementation to October 1997. The surviving plan copy is from 1998 and the successor strategy identifies its 1997-2007 term.',
  },
  { name: 'Law establishing the National Office for Education Partnerships', nameLocal: 'Loi créant et organisant l’Office national de partenariat en éducation', yearStart: 2007, active: true,
    instrument: { type: 'law', reference: 'Loi du 3 octobre 2007, Le Moniteur no 102 du 19 novembre 2007' },
    types: ['governance'], pops: ['all'],
    summary: 'Establishes the National Office for Education Partnerships to organize cooperation between the state, non-public education providers, and other partners.',
    yearUrl: 'https://www.onape.gouv.ht/qui-sommes-nous', yearExpect: ['créé et organisé par la loi du 19 Novembre 2007', 'Office National de Partenariat en Éducation'],
    statusUrl: 'https://www.onape.gouv.ht/qui-sommes-nous', statusExpect: ['créé et organisé par la loi du 19 Novembre 2007', 'Office National de Partenariat en Éducation'],
    urls: [GPE_PACT], note: 'The office dates its founding law by gazette publication. The 2024 Haiti partnership compact names the office as an active ministry partner.',
  },
  { name: 'Education for All Project, phase I', nameLocal: 'Projet Éducation pour tous - phase I', yearStart: 2007, yearEnd: 2012, active: false,
    instrument: { type: 'program', reference: 'World Bank grants IDA-H2860 and IDA-H5880 (P099918)' },
    types: ['access', 'financing', 'school-feeding'], pops: ['primary', 'low-income'],
    summary: 'Funded tuition waivers, school meals, and improvements in primary education for children in underserved communities.',
    yearUrl: EFA1, yearExpect: ['P099918', 'Education For All', '26-Apr-2007'],
    statusUrl: EFA1, statusExpect: ['Closing Date (Actual)', '31-May-2012'],
    note: 'A donor-financed project. The Haitian government’s PSUGO tuition waiver programme was a distinct intervention.',
  },
  { name: 'National Action Strategy for Education for All', nameLocal: 'La stratégie nationale d’action pour l’éducation pour tous', yearStart: 2007,
    yearUrl: EFA_STRATEGY, yearExpect: ['La stratégie nationale d’action', 'septembre 2007'],
    note: "The external partner evaluation describes a 2007-2015 planning horizon. The strategy title does not state the term. Subsequent sector plans and research on implementation do not date an explicit closure or replacement of the strategy.",
  },
  { name: 'Operational Plan to Rebuild Haiti’s Education System 2010-2015', nameLocal: 'Vers la refondation du système éducatif haïtien - Plan opérationnel 2010-2015', yearStart: 2011, yearEnd: 2015, active: false,
    instrument: { type: 'plan', reference: 'MENFP, Plan opérationnel 2010-2015' },
    types: ['access', 'governance', 'infrastructure'], pops: ['all', 'teachers'],
    summary: 'Set out post-earthquake reforms to expand schooling, rebuild education infrastructure, improve teaching, and strengthen education management.',
    yearUrl: OPERATIONAL, yearExpect: ['Plan Opérationnel 2010-2015', 'Mai 2011'],
    statusUrl: PDEF, statusExpect: ['plan opérationnel (PO) 2010-2015'],
    note: 'The archived plan is dated 2011. The PDEF discusses its implementation retrospectively. The transition plan reprioritized a subset of its measures.',
  },
  { name: 'Education for All Project, phase II', nameLocal: 'Projet Éducation pour tous - phase II', yearStart: 2011, yearEnd: 2018, active: false,
    instrument: { type: 'program', reference: 'World Bank grant IDA-H7400 (P124134)' },
    types: ['access', 'school-feeding', 'teacher-reform'], pops: ['primary', 'teachers', 'low-income'],
    summary: 'Supported primary school access and quality through tuition waivers, school meals, teacher training, and stronger education management.',
    yearUrl: EFA2, yearExpect: ['P124134', '01-Dec-2011'],
    statusUrl: EFA2, statusExpect: ['Closing Date (Actual)', '30-Jun-2018'],
    urls: [`${WB}608251468251117579/pdf/582380FRENCH0B0uite0190janvier02012.pdf`],
  },
  { name: 'Priority Education Interventions Programme 2013-2016', nameLocal: 'Programme d’interventions prioritaires en éducation 2013-2016', acronym: 'PIPE', yearStart: 2013, yearEnd: 2016, active: false,
    instrument: { type: 'plan', reference: 'MENFP, Programme d’interventions prioritaires en éducation 2013-2016' },
    types: ['access', 'governance', 'inclusive-ed'], pops: ['all', 'primary'],
    summary: 'Prioritized access to basic education, improvements at other education levels, and stronger ministry management during the post-earthquake transition.',
    yearUrl: PIPE, yearExpect: ['Programme d’Interventions Prioritaires en Education', 'décembre 2013'],
    statusUrl: PIPE, statusExpect: ['2013-2016', 'Programme d’Interventions Prioritaires en Education'],
    note: 'The ministry finalized this transition plan in 2013 to prioritize selected measures from the broader operational plan.',
  },
  { name: 'Order setting the special status of education personnel', nameLocal: 'Arrêté fixant le statut particulier des personnels éducatifs du Ministère de l’Éducation nationale et de la Formation professionnelle', yearStart: 2014, active: true,
    instrument: { type: 'decree', reference: 'Arrêté du 13 février 2014, Le Moniteur no 54 du 21 mars 2014' },
    types: ['teacher-reform', 'governance'], pops: ['teachers'],
    summary: 'Sets duties, qualifications, working conditions, and career rules for education personnel employed by the ministry.',
    yearUrl: 'https://www.omrh.gouv.ht/Media/2-DocumentsStrategiques/fp/statut_particulier_personnels_educatifs_du_menfp.pdf',
    yearExpect: ['Statut particulier des personnels éducatifs', '2014'],
    statusUrl: 'https://www.icihaiti.com/article-47530-icihaiti-semaine-d-appreciation-des-educateurs-en-haiti.html',
    statusExpect: ['13 mai 2026', 'fixant le statut particulier des personnels éducatifs'],
    note: 'A May 2026 MENFP circular applies the order’s personnel categories. The report quotes the circular, while the original gazette establishes the March 21 publication date.',
  },
  { name: 'National School Feeding Policy and Strategy', nameLocal: 'Politique et stratégie nationales d’alimentation scolaire', acronym: 'PSNAS', yearStart: 2015, yearEnd: 2024, active: false,
    instrument: { type: 'plan', reference: 'MENFP, Politique et stratégie nationales d’alimentation scolaire' },
    types: ['school-feeding'], pops: ['early-childhood', 'primary'],
    summary: 'Set a strategy for expanding school meals, coordinating partners, setting nutrition standards, and using locally produced food.',
    yearUrl: 'https://www.globalpartnership.org/fr/blog/nourrir-lespoir-lexperience-haitienne-dune-politique-nationale-dalimentation-scolaire',
    yearExpect: ['En 2015', 'l’élaboration et l’adoption de la Politique et stratégie nationales d’alimentation scolaire'],
    statusUrl: PNCS_2025, statusExpect: ['document révisé', '2024-2030'],
    urls: ['https://www.haitidocs.org/doc/menfp-2016-politique-alimentation-scolaire?lang=fr'],
    note: 'The minister who led adoption dates it to 2015 and distinguishes public release in January 2016. The 2024 revision superseded this version.',
  },
  { name: 'Providing an Education of Quality in Haiti Project', nameLocal: 'Projet pour une éducation de qualité en Haïti', acronym: 'PEQH', yearStart: 2016, yearEnd: 2023, active: false,
    instrument: { type: 'program', reference: 'World Bank grant IDA-D1230 (P155191)' },
    types: ['access', 'financing', 'governance'], pops: ['primary', 'low-income'],
    summary: 'Supported primary school tuition assistance and improvements at selected schools while strengthening national education information and quality assurance systems.',
    yearUrl: PEQH, yearExpect: ['P155191', '10-Nov-2016'],
    statusUrl: PEQH, statusExpect: ['Closing Date (Actual)', '30-Jan-2023'],
    urls: [`${WB}974391616013545693/pdf/Haiti-LATIN-AMERICA-AND-CARIBBEAN-P155191-Providing-an-Education-of-Quality-in-Haiti-PEQH-Procurement-Plan.pdf`],
    note: 'School support targeted southern departments. The project also strengthened national education management and quality assurance systems.',
  },
  { name: 'Law establishing the National Education Fund', nameLocal: 'Loi portant création, organisation et fonctionnement du Fonds national de l’éducation', acronym: 'FNE', yearStart: 2017, active: true,
    instrument: { type: 'law', reference: 'Loi promulguée le 6 septembre 2017, Le Moniteur spécial no 30 du 22 septembre 2017' },
    types: ['financing', 'infrastructure'], pops: ['all'],
    summary: 'Establishes an autonomous fund to finance schooling costs, education projects and studies, and school construction and improvement.',
    yearUrl: 'https://www.haitidocs.org/doc/cl-2017-loi-fne?lang=fr', yearExpect: ['Fonds National de l’Éducation', '22 septembre 2017'],
    statusUrl: `${FNE}wp-content/uploads/2025/04/2025-04-28-13-53-1.pdf`, statusExpect: ['Se référant à la loi du 17 août 2017', '28 avril 2025'],
    urls: ['https://docs.haitidocs.org/cl-2017-loi-fne.pdf'],
    note: 'The gazette records presidential promulgation on 6 September. The fund uses the Chamber voting date of 17 August to identify the same law.',
  },
  { name: 'Law regulating school fees', nameLocal: 'Loi portant régularisation des frais scolaires', yearStart: 2016,
    yearUrl: "https://docs.haitidocs.org/cl-2017-loi-regularisation-frais-scolaires.pdf",    yearExpect: ["Loi portant regularisation des frais scolaires", "19 decembre 2016"],    note: "The HaitiDocs copy of Le Moniteur records promulgation on 19 December 2016. The August 2026 MENFP circular covers public-school contributions, while this law regulates fees at non-public schools. A readable current reference to the law remains missing.",
  },
  { name: 'Law reorganizing and modernizing technical and vocational training', nameLocal: 'Loi portant réorganisation et modernisation de la formation technique et professionnelle', yearStart: 2018, active: true,
    instrument: { type: 'law', reference: 'Loi de 2018 portant réorganisation et modernisation de la formation technique et professionnelle' },
    types: ['tvet', 'governance'], pops: ['secondary', 'tertiary'],
    summary: 'Designates the National Vocational Training Institute as the sector regulator and gives it oversight of recognition of prior learning.',
    yearUrl: INFP, yearExpect: ['loi du 21 mai 2018', 'organe régulateur du système de la formation professionnelle'],
    statusUrl: 'https://infp.gouv.ht/infp/', statusExpect: ['L’Institut National de Formation Professionnelle est l’organe étatique régulateur', 'Validation des Acquis de l’Expérience'],
    note: 'The regulator dates the law to 21 May 2018. Other references cite 10 April 2018. Both support the same year. The institutional description supports the two powers stated here.',
  },
  { name: 'National Non-formal Education Policy', nameLocal: 'Politique nationale d’éducation non formelle', yearStart: 2019, active: true,
    instrument: { type: 'plan', reference: 'MENFP, Politique nationale d’éducation non formelle' },
    types: ['adult-ed', 'access'], pops: ['all'],
    summary: 'Sets national priorities for non-formal learning, including literacy and alternative education for out-of-school learners.',
    yearUrl: 'https://haiti.un.org/fr/download/110802/189058',
    yearExpect: ['2019. Politique nationale', 'd’éducation non-formelle'],
    statusUrl: GPE_PACT, statusExpect: ['le PDEF est complété par', 'politique nationale d’éducation non-formelle'],
    urls: ['https://media.unesco.org/sites/default/files/webform/ed3002/Haiti_NC_report.pdf'],
    note: 'The UN’s country analysis dates the MENFP policy to 2019. Haiti’s 2024 compact identifies it by name as a policy complementing the sector plan.',
  },
  { name: 'Decree organizing and modernizing higher education', nameLocal: 'Décret portant organisation, fonctionnement et modernisation de l’enseignement supérieur', yearStart: 2020, active: true,
    instrument: { type: 'decree', reference: 'Décret du 11 mars 2020, Le Moniteur spécial no 11 du 30 juin 2020' },
    types: ['governance'], pops: ['tertiary'],
    summary: 'Sets rules for degree structures, institutional authorization and accreditation, and quality assurance in higher education.',
    yearUrl: MONITEUR_2020, yearExpect: ['modernisation de l’enseignement supérieur', '11 mars 2020'],
    statusUrl: 'https://anesrs.ia.ht/post/decret-30-juin-2020-enseignement-superieur-haiti',
    statusExpect: ['décret du 30 juin 2020 portant organisation, fonctionnement et modernisation de l’enseignement supérieur'],
    note: 'The decree is dated March and was published in June. The higher education agency treats it as operative. The state university formally disputes its constitutionality.',
  },
  { name: 'Decree organizing the National Higher Education and Research Agency', nameLocal: 'Décret portant organisation et fonctionnement de l’Agence nationale de l’enseignement supérieur et de la recherche scientifique', yearStart: 2020, active: true,
    instrument: { type: 'decree', reference: 'Décret du 11 mars 2020, Le Moniteur spécial no 11 du 30 juin 2020' },
    types: ['governance'], pops: ['tertiary'],
    summary: 'Organizes the national higher education and research agency and assigns it regulatory, evaluation, and accreditation functions.',
    yearUrl: MONITEUR_2020, yearExpect: ['de l’agence nationale de l’enseignement supérieur et de la recherche scientifique', '11 mars 2020'],
    statusUrl: 'https://anesrs.ia.ht/post/metier-enseignant-chercheur-haiti', statusExpect: ['Décret du 30 juin 2020 portant organisation et fonctionnement de l’Agence Nationale'],
    note: 'The governing council was appointed in late 2025 and installed in 2026, after the 2020 creating decree. The state university contests the sector reform.',
  },
  { name: 'Decree on compulsory undergraduate social service', nameLocal: 'Décret établissant un service social obligatoire pour les étudiants du premier cycle d’études universitaires', yearStart: 2020,
    yearUrl: MONITEUR_2020, yearExpect: ['établissant un service social obligatoire', '11 mars 2020'],
    note: "Le Moniteur supplies the decree. A recent PAHO report documents social-service preparation for health graduates, which predates the broader requirement. ANESRS and health ministry materials did not establish application of the 2020 decree to the covered universities.",
  },
  { name: 'Decennial Education and Training Plan 2020-2030', nameLocal: 'Plan décennal d’éducation et de formation 2020-2030', acronym: 'PDEF', yearStart: 2020, active: true,
    instrument: { type: 'plan', reference: 'MENFP, Plan décennal d’éducation et de formation 2020-2030' },
    types: ['access', 'governance', 'tvet'], pops: ['all', 'teachers'],
    summary: 'Sets priorities for education governance, learning quality, and equitable access across the school and training system through 2030.',
    yearUrl: PDEF, yearExpect: ['Plan décennal d’éducation et de formation', 'Décembre 2020'],
    statusUrl: GPE_PACT, statusExpect: ['mise en œuvre du PDEF', 'Le MENFP dispose d’un cadre d’orientation stratégique'],
    note: 'The final ministry instrument is dated December 2020 and was publicly presented in January 2021.',
  },
  { name: 'Promoting a More Equitable, Sustainable and Safer Education Project', nameLocal: 'Projet Promouvoir une éducation plus équitable, durable et sûre', acronym: 'PROMESSE', yearStart: 2021, active: true,
    instrument: { type: 'program', reference: 'World Bank project P174707, restructured with additional financing in 2022' },
    types: ['access', 'infrastructure', 'governance'], pops: ['primary', 'low-income'],
    summary: 'Supports ministry planning and learning assessment, grants and subsidies to targeted public and non-public primary schools, and safer school infrastructure.',
    yearUrl: `${WB}099305110202231216/pdf/P17470700963c80c90abbb0b5e04121a2a5.pdf`, yearExpect: ['P174707', '25-Jun-2021'],
    statusUrl: 'https://financesone.worldbank.org/countries/Haiti', statusExpect: ['Promoting a more Equitable, Sustainable and Safer Education', 'Jun 02, 2026'],
    urls: [`${WB}099020225162033690/pdf/P174707-7237341f-7391-4caf-9f06-cc53ec38ccfc.pdf`,
      'https://documents.worldbank.org/pt/publication/documents-reports/documentdetail/099102726103518892'],
    note: 'The parent grant was approved in 2021 as PEES and renamed at restructuring. The 2026 financing and procurement record show continued operation past the old planned closing date.',
  },
  { name: 'Support to the Haiti Education Sector Plan 2.0', nameLocal: 'Projet d’appui au Plan décennal d’éducation et de formation 2.0', acronym: 'PAPDEF 2.0', yearStart: 2023, active: true,
    instrument: { type: 'program', reference: 'IDB operation HA-J0006 and co-financing HA-G1055 and HA-G1059' },
    types: ['access', 'governance', 'inclusive-ed'], pops: ['primary', 'teachers', 'low-income'],
    summary: 'Supports ministry reforms, school attendance, and teaching quality, with measures for out-of-school children and students at risk of dropping out.',
    yearUrl: PAPDEF2, yearExpect: ['HA-J0006', 'Second period Jan-Dec 2023', 'Approved/Pending Signature'],
    statusUrl: PAPDEF2_STATUS, statusExpect: ['PAPDEF 2.0', '2025-2027'],
  },
  { name: 'National School Feeding Policy and Strategy 2024-2030', nameLocal: 'Politique et stratégie nationales de l’alimentation scolaire 2024-2030', acronym: 'PSNAS', yearStart: 2024, active: true,
    instrument: { type: 'plan', reference: 'Politique et stratégie nationales de l’alimentation scolaire, révision de janvier 2024' },
    types: ['school-feeding'], pops: ['early-childhood', 'primary'],
    summary: 'Updates school feeding priorities through 2030 and promotes nutritious meals prepared with locally sourced food.',
    yearUrl: 'https://www.globalpartnership.org/fr/blog/nourrir-lespoir-lexperience-haitienne-dune-politique-nationale-dalimentation-scolaire',
    yearExpect: ['Politique et stratégie nationales d’alimentation scolaire', 'mis à jour en janvier 2024'],
    statusUrl: PNCS_2025, statusExpect: ['PSNAS', '2024-2030', '2025-2026'],
  },
  { name: 'Haiti education partnership compact', nameLocal: 'Pacte de partenariat', yearStart: 2024, active: true,
    instrument: { type: 'plan', reference: 'Pacte de partenariat du MENFP et du Groupe local des partenaires en éducation, 2024' },
    types: ['access', 'curriculum', 'inclusive-ed'], pops: ['all', 'teachers'],
    summary: 'Aligns government and partner financing with reforms to curricula, teacher support, and access to inclusive education.',
    yearUrl: GPE_PACT, yearExpect: ['Pacte de partenariat', '2024'],
    statusUrl: GPE, statusExpect: ['Pacte de partenariat', 'assurer une réforme des programmes scolaires'],
  },
  { name: 'National policy for training teachers and education supervisors', nameLocal: 'Politique nationale de formation des enseignant(e)s et des personnels d’encadrement', yearStart: 2018,
    statusUrl: GPE_PACT, statusExpect: ['Politique Nationale de Formation des Enseignant(e)s et des Personnels d’Encadrement'],
    note: "HaitiDocs identifies a jointly published ministry and UNESCO policy copy without a printed date. The FNE reports use of the policy in 2022 and the 2024 partnership compact refers to it. A formal approval date remains unverified.",
  },
];

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  await author({ country: 'haiti', label, dup: {}, drop: {}, kept: [], gaps: G });
  // The merge tool assigns SITEAL provenance from duplicateOf. This match has no nid.
  await writeFile(new URL('../triage/haiti.json', import.meta.url), `${JSON.stringify([documentedDuplicate], null, 2)}\n`);
}
