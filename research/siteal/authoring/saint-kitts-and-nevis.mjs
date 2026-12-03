// National policy authoring table. Run node research/siteal/authoring/saint-kitts-and-nevis.mjs.
import { author } from '../../../scripts/siteal/author.mjs';

const educationAct = "https://education.gov.kn/wp-content/uploads/2022/11/The-Education-Act-2005.pdf";
const revisedEducationAct = "https://media.unesco.org/sites/default/files/webform/r2e002/b38ea9156aebe96a7dde71c508e8ebfcb3b85e3a.pdf";
const schoolMealsProfile = "https://www.fao.org/platforms/school-food/around-the-world/latin-america-and-the-caribbean/saint-kitts-and-nevis/en";
const schoolMealsUpdate = "https://education.gov.kn/2026/05/06/wfp-technical-mission-engages-stakeholders-to-strengthen-st-kitts-school-meals-programme/";
const childRightsSubmission = "https://digitallibrary.un.org/record/4068206/files/CRC_C_KNA_RQ_2-EN.pdf";
const sectorPlan = "https://education.gov.kn/wp-content/uploads/2022/11/2017-2021-GOSKN-Education-Sector-Plan-.pdf";
const studentLoanCompletion = "https://www.caribank.org/sites/default/files/publication-resources/Student%20Loan%20Scheme_SKN%20PCVR%20Finalredacted.pdf";
const tvetProjectApproval = "https://www.caribank.org/newsroom/news-and-events/cdb-supports-reforms-technical-and-vocational-education-st-kitts-and-nevis";
const tvetProjectStatus = "https://www.caribank.org/our-work/projects-map/technical-and-vocational-education-and-training-enhancement-project-0";
const sectorPlanLaunch = "https://sknis.gov.kn/2017/11/17/education-sector-plan-2017-2021-underscores-importance-of-change-and-sustainability/";
const learningContinuityProject = "https://www.caribank.org/our-work/projects-map/supporting-learning-continuity-skn-0";
const learningContinuityProcurement = "https://www.caribank.org/work-with-us/procurement/procurement-notices/enhancing-learning-continuity-and-inclusion-project";
const graduateFinanceLaunch = "https://www.sknis.gov.kn/2023/04/06/government-of-st-kitts-and-nevis-launches-its-graduate-finance-project-to-reduce-the-interest-rate-on-student-loans/";
const graduateFinanceApplications = "https://skndb.com/student-loan/";
const laptopDistribution = "https://www.education.gov.kn/2023/11/27/one-to-one-laptop-program-continues-with-the-distribution-of-devices-to-students/";
const laptopProgrammeUpdate = "https://www.sknis.gov.kn/2026/11/13/mrs-prince-drew-calls-for-greater-investment-in-digital-education-and-innovation-to-prepare-caribbean-children-for-the-future/";
const aspireProgramme = "https://technology.gov.kn/portfolio/aspire/";
const aspireUpdate = "https://sknis.gov.kn/2026/07/16/aspire-banking-exercise-gives-students-a-practical-head-start-on-their-financial-future/";
const technologyInstituteLaunch = "https://www.sknis.gov.kn/2025/09/23/government-of-saint-kitts-and-nevis-launches-groundbreaking-national-institute-of-training/";
const technologyInstituteUpdate = "https://www.education.gov.kn/2026/08/05/cwits-general-construction-studies-students-aim-for-nvq-level-2-certification/";
const sustainableDevelopmentApproval = "https://sknis.gov.kn/2025/12/29/federal-cabinet-approves-landmark-national-education-for-sustainable-development-policy-and-action-plan/";
const sustainableDevelopmentUpdate = "https://www.sknis.gov.kn/2026/05/29/st-kitts-and-nevis-pioneers-education-for-sustainable-development-with-unesco-support/";

function label(url) {
  const host = new URL(url).hostname;
  if (host === "lawcommission.gov.kn") return "Saint Kitts and Nevis Law Commission";
  if (host === "uwispace.sta.uwi.edu") return "University of the West Indies institutional repository";
  if (host.endsWith('education.gov.kn')) return "Ministry of Education, Saint Kitts and Nevis";
  if (host.endsWith('sknis.gov.kn')) return "St. Kitts and Nevis Information Service";
  if (host === 'technology.gov.kn') return "Department of Information Technology, Saint Kitts and Nevis";
  if (host.endsWith('caribank.org')) return "Caribbean Development Bank";
  if (host === 'media.unesco.org') return "Saint Kitts and Nevis Law Commission (UNESCO copy)";
  if (host === 'digitallibrary.un.org') return "Government of Saint Kitts and Nevis submission to the UN";
  if (host.endsWith('fao.org')) return "Food and Agriculture Organization";
  if (host === 'skndb.com') return "Development Bank of St. Kitts and Nevis";
  throw new Error(`Missing source label for ${url}`);
}

const G = [
  {
    name: "Education Ordinance (1964)",
    nameLocal: "Education Ordinance",
    instrument: { type: "law", reference: "Ordinance No. 6 of 1964" },
    yearStart: 1964,
    yearEnd: 1975,
    active: false,
    types: ["governance"],
    pops: ["primary", "secondary"],
    summary: "Replaced the earlier Education Ordinance governing schooling in Saint Christopher, Nevis and Anguilla.",
    yearUrl: "https://lawcommission.gov.kn/wp-content/documents/Revised-Edition-Indices/2020-St-Kitts-and-Nevis-Rev-Ed-Index-as-at-31-Dec-2020.pdf",
    yearExpect: ["6/1964", "Education Ordinance"],
    statusUrl: "https://lawcommission.gov.kn/wp-content/documents/Revised-Edition-Indices/2020-St-Kitts-and-Nevis-Rev-Ed-Index-as-at-31-Dec-2020.pdf",
    statusExpect: ["Repealed by Act No. 18/1975", "Education Ordinance"],
    note: "The Law Commission records both the 1964 replacement of former Cap. 141 and the subsequent repeal by Act No. 18 of 1975. The original 1964 text was not located.",
  },
  {
    name: "Free universal secondary education",
    nameLocal: "Free secondary education",
    instrument: { type: "program" },
    yearStart: 1966,
    active: true,
    types: ["access", "governance"],
    pops: ["secondary"],
    summary: "Provides tuition-free secondary schooling in public schools, subject to statutory exceptions.",
    yearUrl: "https://uwispace.sta.uwi.edu/server/api/core/bitstreams/a6e19df2-6504-4744-9740-cbe694dabb15/content",
    yearExpect: ["The Education Act of 1966 page one", "Free Secondary Education for all who could benefit from it."],
    statusUrl: "https://lawcommission.gov.kn/wp-content/documents/Act02and09TOC/Ch-13_01-Education-Act.pdf",
    statusExpect: ["No tuition fees consequent to", "Free tuition", "public school"],
    note: "The education history dates universal secondary schooling to 1966. It calls the instrument the Education Act, 1966, but the Law Commission records Ordinance No. 6 of 1964. This entry dates the rollout. Section 16 of the 2005 Act governs free tuition.",
  },
  {
    name: "Education Act (1975)",
    nameLocal: "Education Act, 1975",
    instrument: { type: "law", reference: "Act No. 18 of 1975" },
    yearStart: 1975, yearEnd: 2005, active: false,
    types: ["governance"], pops: ["all"],
    summary: "Provided the statutory framework for education until the Education Act, 2005 repealed it.",
    urls: [revisedEducationAct],
    yearUrl: educationAct, yearExpect: ["Education Act, No. 18 of 1975"],
    statusUrl: educationAct, statusExpect: ["The Education Act, No. 18 of 1975 is hereby repealed"],
    note: "Section 173 of the assented 2005 Act repeals the law of the predecessor state of Saint Christopher, Nevis and Anguilla. The revised edition records that the 2005 Act came into force on 1 June 2005.",
  },
  {
    name: "School Meal Programme",
    nameLocal: "School Meal Programme",
    instrument: { type: "program", reference: "Ministry of Education national School Meal Programme" },
    yearStart: 1982, active: true,
    types: ["school-feeding"], pops: ["primary","secondary","low-income"],
    summary: "Provides hot lunches to primary pupils on both islands and to eligible secondary students on Saint Kitts.",
    yearUrl: schoolMealsProfile, yearExpect: ["national School Meal Programme that was first set up in 1982"],
    statusUrl: schoolMealsUpdate, statusExpect: ["Posted on May 6, 2026","SCHOOL MEALS PROGRAMME"],
    note: "FAO describes centrally prepared meals in Saint Kitts and a school-based, subsidised model in Nevis. Secondary coverage is targeted and limited to Saint Kitts.",
  },
  {
    name: "Accreditation of institutions (1999)",
    nameLocal: "Saint Christopher and Nevis Accreditation of Institutions Act",
    instrument: { type: "law", reference: "Act No. 21 of 1999, Cap. 13.04" },
    yearStart: 1999, yearEnd: 2017, active: false,
    types: ["higher-ed-access","governance"], pops: ["tertiary"],
    summary: "Provided for the accreditation of educational institutions before the 2017 legislation replaced it.",
    note: "The 1999 and 2017 revised acts are indexed by the Law Commission. The PDFs failed the URL check.",
  },
  {
    name: "Education Act",
    nameLocal: "Education Act, 2005",
    instrument: { type: "law", reference: "Act No. 9 of 2005, Cap. 13.01" },
    yearStart: 2005, active: true,
    types: ["governance","access"], pops: ["all"],
    summary: "Regulates public and private education, sets compulsory school attendance rules and provides for oversight from early childhood through tertiary education.",
    urls: [revisedEducationAct],
    yearUrl: educationAct, yearExpect: ["No. 9 of 2005","26th May 2005"],
    statusUrl: childRightsSubmission, statusExpect: ["25 November 2024","Section 26 of the Education Act (2005)"],
    note: "The assented Act dates to 26 May 2005. The official consolidation includes the 2007 amendment, and the government's November 2024 submission to the UN cites the Act as the basis for compulsory school attendance.",
  },
  {
    name: "Education Act amendment (2007)",
    nameLocal: "Education (Amendment) Act, 2007",
    instrument: { type: "law", reference: "Act No. 17 of 2007, amending Cap. 13.01" },
    yearStart: 2007, active: true,
    types: ["governance","teacher-reform","access"], pops: ["primary","secondary","teachers"],
    summary: "Amends attendance rules, adds teacher disqualification rules, and requires each school to have a guidance counsellor who protects students' confidential information.",
    yearUrl: revisedEducationAct, yearExpect: ["Amended by: Act 17 of 2007"],
    statusUrl: revisedEducationAct, statusExpect: ["Inserted by Act 17 of 2007","the guidance counselor shall continue to treat such information as being confidential"],
    note: "The official consolidation attributes these provisions to Act 17 of 2007.",
  },
  {
    name: "Clarence Fitzroy Bryant College Act",
    nameLocal: "Clarence Fitzroy Bryant College Act",
    instrument: { type: "law", reference: "Act No. 9 of 2008, Cap. 13.05" },
    yearStart: 2008, active: true,
    types: ["higher-ed-access","governance"], pops: ["tertiary"],
    summary: "Provides for a public tertiary college and a board of governors to direct its operations.",
    yearUrl: sectorPlan, yearExpect: ["2008a. Saint Christopher and Nevis Clarence Fitzroy Bryant Act 2008"],
    note: "The Ministry's bibliography identifies the 2008 law. The Law Commission's 2017 revised text gives Act 9 of 2008 and staggered commencement, but its PDF failed the URL check.",
  },
  {
    name: "Education (Student Discipline) Regulations",
    nameLocal: "Education (Student Discipline) Regulations",
    instrument: { type: "decree", reference: "Statutory Rules and Orders No. 26 of 2008, under Cap. 13.01" },
    yearStart: 2008, active: true,
    types: ["governance"], pops: ["primary","secondary","teachers"],
    summary: "Requires schools to adopt student discipline policies and to give students a fair hearing in disciplinary matters.",
    yearUrl: sectorPlan, yearExpect: ["No. 26 of 2008 Education (Student Discipline) Regulations"],
    statusUrl: revisedEducationAct, statusExpect: ["EDUCATION (STUDENT DISCIPLINE) REGULATIONS","respect the rights of students to be heard in their own defense"],
    note: "The Ministry sector plan cites the original statutory rules. The revised Education Act carries the operative regulations in its ninth schedule.",
  },
  {
    name: "Student Loan Scheme (2008 CDB project)",
    nameLocal: "Student Loan Scheme",
    instrument: { type: "program", reference: "Caribbean Development Bank Loan No. 9-OR-SKN" },
    yearStart: 2008, yearEnd: 2014, active: false,
    types: ["higher-ed-access","financing"], pops: ["tertiary"],
    summary: "Financed student loans for postsecondary education and training through the St. Kitts-Nevis-Anguilla National Bank.",
    yearUrl: studentLoanCompletion, yearExpect: ["In October 2008, the Caribbean Development Bank approved a loan","Student Loan Scheme"],
    statusUrl: studentLoanCompletion, statusExpect: ["Closing Date of June 30, 2014","At the time of cancellation in August 2014"],
    note: "This row covers the 2008 CDB loan. The completion validation reports cancellation of the undisbursed balance in 2014.",
  },
  {
    name: "White Paper on Education Development and Policy 2009-2019",
    nameLocal: "White Paper on Education Development and Policy 2009-2019",
    instrument: { type: "plan", reference: "Government education policy white paper" },
    yearStart: 2009, yearEnd: 2017, active: false,
    types: ["governance","access"], pops: ["all"],
    summary: "Set priorities for education across all subsectors, including wider participation in higher education and stronger planning and oversight.",
    yearUrl: sectorPlan, yearExpect: ["2009. White Paper on education development and policy 2009-2019"],
    statusUrl: sectorPlan, statusExpect: ["The plan builds on its predecessor, the White Paper on Education Development and Policy 2009-2019"],
    note: "The Ministry bibliography dates publication to 2009. The 2017 sector plan calls the White Paper its predecessor and superseded it during the White Paper's titled term.",
  },
  {
    name: "Technical and Vocational Education and Training Policy",
    nameLocal: "Technical and Vocational Education and Training Policy",
    instrument: { type: "plan", reference: "Government of St. Kitts and Nevis TVET policy" },
    yearStart: 2013, active: true,
    types: ["tvet","governance"], pops: ["secondary","tertiary"],
    summary: "Sets a national policy for technical and vocational education and training.",
    yearUrl: tvetProjectApproval, yearExpect: ["2013 TVET Policy"],
    note: "The 2015 CDB approval notice identifies the 2013 policy. Later projects show TVET activity but do not establish that the 2013 policy itself still applies.",
  },
  {
    name: "Technical and Vocational Education and Training Enhancement Project",
    nameLocal: "Technical and Vocational Education and Training Enhancement Project",
    instrument: { type: "program", reference: "Caribbean Development Bank board approval, 10 December 2015" },
    yearStart: 2015, active: true,
    types: ["tvet","infrastructure","teacher-reform"], pops: ["secondary","teachers"],
    summary: "Upgrades vocational workshops and equipment, trains teachers and assessors, and strengthens student support and career guidance.",
    yearUrl: tvetProjectApproval, yearExpect: ["Dec 17, 2015","On Thursday, December 10, the Board of Directors of the Caribbean Development Bank (CDB) approved","TVET Enhancement Project"],
    statusUrl: tvetProjectStatus, statusExpect: ["Technical and Vocational Education and Training Enhancement Project","Date of Approval December, 2015 Country Saint Kitts and Nevis","Status Under Implementation"],
    note: "The project card identifies Saint Kitts and Nevis and reports it under implementation. Its overview mistakenly names Saint Lucia, so the summary follows the lender's country-specific approval notice.",
  },
  {
    name: "Accreditation of institutions (2017)",
    nameLocal: "Saint Christopher and Nevis Accreditation of Institutions Act",
    instrument: { type: "law", reference: "Act No. 9 of 2017, Cap. 13.06" },
    yearStart: 2017, active: true,
    types: ["higher-ed-access","governance"], pops: ["tertiary"],
    summary: "Establishes a board to register and accredit tertiary institutions and programmes of study.",
    note: "Act 9 of 2017 is identifiable in the Law Commission's revised PDF, but a reachable copy of the enacted text or a current government citation is needed.",
  },
  {
    name: "Education Sector Plan 2017-2021",
    nameLocal: "2017-2021 Education Sector Plan",
    instrument: { type: "plan", reference: "Ministry of Education launch, 17 November 2017" },
    yearStart: 2017, yearEnd: 2021, active: false,
    types: ["governance","access","teacher-reform"], pops: ["all"],
    summary: "Set priorities for equitable access, better teaching and learning, and stronger planning and accountability across the education sector.",
    yearUrl: sectorPlanLaunch, yearExpect: ["November 17, 2017","marked the launch of the Education Sector Plan 2017-2021"],
    statusUrl: sectorPlan, statusExpect: ["2017-2021 Education Sector Plan"],
    note: "The plan's own title fixes the term through 2021.",
  },
  {
    name: "Enhancing Learning Continuity and Inclusion Project",
    nameLocal: "Enhancing Learning Continuity and Inclusion Project",
    instrument: { type: "program", reference: "Caribbean Development Bank approval, March 2022" },
    yearStart: 2022, active: true,
    types: ["inclusive-ed","digital-inclusion"], pops: ["primary","secondary","teachers"],
    summary: "Funds learning resources and support for struggling learners and students with special educational needs to reduce disruption from school closures.",
    urls: [learningContinuityProcurement],
    yearUrl: learningContinuityProject, yearExpect: ["Supporting Learning Continuity - SKN","Date of Approval March, 2022"],
    statusUrl: learningContinuityProject, statusExpect: ["Supporting Learning Continuity - SKN","Status Under Implementation"],
    note: "CDB's project map uses the shorter title Supporting Learning Continuity - SKN. The procurement notice identifies the project by its full name.",
  },
  {
    name: "Graduate Finance Project",
    nameLocal: "Graduate Finance Project",
    instrument: { type: "program", reference: "Government launch, 6 April 2023" },
    yearStart: 2023, active: true,
    types: ["higher-ed-access","financing"], pops: ["tertiary"],
    summary: "Reduces interest on eligible higher education loans from the Development Bank of St. Kitts and Nevis and offers a credit toward interest during the grace period.",
    yearUrl: graduateFinanceLaunch, yearExpect: ["April 06, 2023","officially launched the Government's Graduate Finance Project"],
    statusUrl: graduateFinanceApplications, statusExpect: ["Graduate Finance Project - Phase 1","Graduate Finance Project - Phase 2","Interest Rate 5% per annum"],
    note: "The Development Bank lists current application deadlines and terms for new borrowers and separate relief for eligible existing borrowers.",
  },
  {
    name: "One-to-one laptop programme (2023 relaunch)",
    nameLocal: "One-to-One Laptop Programme",
    instrument: { type: "program", reference: "Ministry of Education relaunch, 2023" },
    yearStart: 2023, active: true,
    types: ["digital-inclusion"], pops: ["primary","secondary"],
    summary: "Distributes laptops and tablets to students for classroom and home learning.",
    yearUrl: laptopDistribution, yearExpect: ["November 27, 2023","distribution of laptops and tablets to students under the Government's One-to-One Laptop Programme"],
    statusUrl: laptopProgrammeUpdate, statusExpect: ["November 13, 2026","reintroduction of the one-to-one laptop programme"],
    note: "Dates the relaunch and device distribution in 2023. The earlier phase needs its own creation and closure evidence.",
  },
  {
    name: "ASPIRE Programme",
    nameLocal: "Achieving Success through Personal Investment, Resources, and Education",
    acronym: "ASPIRE",
    instrument: { type: "program", reference: "Government of Saint Kitts and Nevis launch, September 2024" },
    yearStart: 2024, active: true,
    types: ["curriculum","financing"], pops: ["primary","secondary"],
    summary: "Pairs savings and investment accounts for eligible children and teenagers with financial education and practical banking activities.",
    yearUrl: aspireProgramme, yearExpect: ["Achieving Success through Personal Investment, Resources, and Education","was established by the Government of Saint Kitts and Nevis in September 2024"],
    statusUrl: aspireUpdate, statusExpect: ["July 16, 2026","ASPIRE Students received valuable hands-on exposure to the banking system"],
  },
  {
    name: "Christopher-Wilkin Institute of Technology",
    nameLocal: "Christopher-Wilkin Institute of Technology",
    acronym: "CWIT",
    instrument: { type: "program", reference: "Ministry of Education launch, 22 September 2025" },
    yearStart: 2025, active: true,
    types: ["tvet","higher-ed-access"], pops: ["tertiary"],
    summary: "Merges three public training providers into a national technical institute that offers practical training and vocational certification.",
    yearUrl: technologyInstituteLaunch, yearExpect: ["September 23, 2025","officially launched the Christopher-Wilkin Institute of Technology (CWIT)"],
    statusUrl: technologyInstituteUpdate, statusExpect: ["August 5, 2026","Christopher-Wilkin Institute of Technology (CWIT)"],
    note: "The launch notice names the Advanced Vocational Education Centre, Project Strong and the National Skills Training Programme as the merging providers.",
  },
  {
    name: "National Education for Sustainable Development Policy and Action Plan",
    nameLocal: "National Education for Sustainable Development Policy and Action Plan",
    instrument: { type: "plan", reference: "Federal Cabinet approval, 27 October 2025" },
    yearStart: 2025, active: false, status: "approved",
    types: ["curriculum","teacher-reform"], pops: ["primary","secondary","teachers"],
    summary: "Sets a framework for incorporating sustainable development into teaching, teacher training and school operations.",
    yearUrl: sustainableDevelopmentApproval, yearExpect: ["On 27 October 2025","officially approved the National ESD Policy and the National ESD Strategy and Action Plan"],
    statusUrl: sustainableDevelopmentUpdate, statusExpect: ["A pilot of the enhanced curriculum will launch in the 2026-2027 academic year"],
    note: "Cabinet approved the national policy and its strategy and action plan together. The May 2026 report announces a curriculum pilot, with national rollout planned in stages.",
  },
];

await author({
  country: "saint-kitts-and-nevis", label, dup: {}, drop: {}, kept: [], gaps: G,
});
