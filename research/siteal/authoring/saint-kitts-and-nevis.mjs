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
  if (url === "https://www.cloudshare.regeneratedidentities.org/LA/Irish%20Publishing%20Press/Slave%20Trade%2084/Slavery%20Abolition%20Act.%20Papers%20outlining%20the%20measures%20adopted%20by%20Her%20Majesty%27s%20Government%20for%20giving%20effect%20to%20the%20Slavery%20Abolition%20Act.%28Part-1%29.pdf") return "UK Parliamentary Papers, Papers Relative to the Abolition of Slavery, Part I, Schedule A";
  if (url === "https://www.cambridge.org/core/journals/history-of-education-quarterly/article/abs/scramble-for-souls-the-impact-of-the-negro-education-grant-on-evangelical-missionaries-in-the-british-west-indies/E034997BE8BB68D49CB705B38CB69EBB") return "Patricia T. Rooke, A Scramble for Souls: The Impact of the Negro Education Grant";
  if (url === "https://www.dbnl.org/tekst/kol_002naar01_01/kol_002naar01_01_0007.php") return "Henri van Kol, Naar de Antillen en Venezuela, Dominica chapter";
  if (url === "https://uwispace.sta.uwi.edu/server/api/core/bitstreams/6c93a089-8157-4be1-a1fc-c2c267fd409d/content") return "Howard A. Fergus, Foundations of Elementary Education in Antigua-Barbuda 1838-1914";
  const host = new URL(url).hostname;
  if (host === "nevisblog.com") return "St. Kitts and Nevis Information Service (NevisBlog copy)";
  if (host === "gem-report-education-profiles.unesco.org") return "UNESCO Global Education Monitoring Report";
  if (host === "www.gov.kn") return "Government of Saint Kitts and Nevis";
  if (host === "lawcommission.gov.kn") return "Saint Kitts and Nevis Law Commission";
  if (host === "www.mof.gov.kn") return "Ministry of Finance, Saint Kitts and Nevis";
  if (host === "uwispace.sta.uwi.edu") return "University of the West Indies institutional repository";
  if (host.endsWith('education.gov.kn')) return "Ministry of Education, Saint Kitts and Nevis";
  if (host.endsWith('sknis.gov.kn')) return "St. Kitts and Nevis Information Service";
  if (host === 'technology.gov.kn') return "Department of Information Technology, Saint Kitts and Nevis";
  if (host.endsWith('worldbank.org')) return "World Bank";
  if (host.endsWith('caribank.org')) return "Caribbean Development Bank";
  if (host === 'media.unesco.org') return "Saint Kitts and Nevis Law Commission (UNESCO copy)";
  if (host === 'digitallibrary.un.org') return "Government of Saint Kitts and Nevis submission to the UN";
  if (host.endsWith('fao.org')) return "Food and Agriculture Organization";
  if (host === 'skndb.com') return "Development Bank of St. Kitts and Nevis";
  throw new Error(`Missing source label for ${url}`);
}

const G = [
  // Nineteenth-century education instruments.
  {
    name: "Negro Education Grant",
    nameLocal: "Negro Education Grant",
    instrument: {"type": "program", "reference": "UK parliamentary vote for Negro education, 1835"},
    yearStart: 1835,
    active: false,
    types: ["access"],
    pops: ["primary"],
    summary: "Subsidized schooling for formerly enslaved people and their children through religious societies and other education providers.",
    yearUrl: "https://www.cloudshare.regeneratedidentities.org/LA/Irish%20Publishing%20Press/Slave%20Trade%2084/Slavery%20Abolition%20Act.%20Papers%20outlining%20the%20measures%20adopted%20by%20Her%20Majesty%27s%20Government%20for%20giving%20effect%20to%20the%20Slavery%20Abolition%20Act.%28Part-1%29.pdf",
    yearExpect: ["voted by Parliament in the Years 1835 and 1836", "for the Promotion of Negro Education", "Nevis:"],
    statusUrl: "https://www.cambridge.org/core/journals/history-of-education-quarterly/article/abs/scramble-for-souls-the-impact-of-the-negro-education-grant-on-evangelical-missionaries-in-the-british-west-indies/E034997BE8BB68D49CB705B38CB69EBB",
    statusExpect: ["Negro Education Grant, which spanned a decade from 1835-45"],
    note: "Territorial application of the imperial grant. Schedule A lists the territory under allocations to education providers. The published history dates the end of the imperial grant to 1845. No single successor instrument was identified.",
  },
  {
    name: "Leeward Islands compulsory education legislation (1890)",
    nameLocal: "Leeward Islands Education Act",
    instrument: {"type": "law", "reference": "Leeward Islands Act No. 14 of 1890"},
    yearStart: 1890,
    yearEnd: 1925,
    active: false,
    types: ["governance", "access"],
    pops: ["primary"],
    summary: "Required elementary instruction for children aged 5 to 12 and provided for school buildings and limits on child labor.",
    yearUrl: "https://www.dbnl.org/tekst/kol_002naar01_01/kol_002naar01_01_0007.php",
    yearExpect: ["Wet van 1890", "is het onderwijs verplichtend", "overal op Nevis"],
    statusUrl: "https://uwispace.sta.uwi.edu/server/api/core/bitstreams/6c93a089-8157-4be1-a1fc-c2c267fd409d/content",
    statusExpect: ["Elementary Education Consolidation Act of 1925", "obligation to ensure that their children received efficient elementary education"],
    note: "Van Kol identifies Act No. 14 of 1890 and describes its application across the Leeward Islands, including St. Kitts and Nevis. Fergus identifies the later consolidating attendance framework, Act No. 8 of 1925. A repeal clause and separate commencement proclamation were not located.",
  },
  // Round 12 historical instruments.
  {
    name: "Teachers College",
    nameLocal: "Teachers College",
    instrument: {"type":"program","reference":"Government establishment of the Teachers College"},
    yearStart: 1967,
    yearEnd: 1988,
    active: false,
    types: ["teacher-reform"],
    pops: ["teachers","tertiary"],
    summary: "Opened a college to train teachers who were already working in schools.",
    yearUrl: "https://uwispace.sta.uwi.edu/server/api/core/bitstreams/499fff18-fbb9-401c-9eae-21491430805a/content",
    yearExpect: ["The Teachers college was established in 1967","teachers who were already teaching in the system"],
    statusUrl: "https://uwispace.sta.uwi.edu/server/api/core/bitstreams/499fff18-fbb9-401c-9eae-21491430805a/content",
    statusExpect: ["started in 1988 with the amalgamation","The Teachers College formed the Division of Teacher Education"],
    note: "The national higher education report identifies the founding and the merger into the College of Further Education. No founding instrument surfaced.",
  },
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
    yearStart: 1999, active: false,
    types: ["higher-ed-access","governance"], pops: ["tertiary"],
    summary: "Established a board and a process for accrediting educational institutions.",
    note: "The Law Commission’s revised text identifies Act 21 of 1999 and its 19 April 2000 commencement. The 2017 Act includes transitional provisions, but neither repeals the 1999 Act by name nor explains why both chapters remain in the 2020 revision index.",
    yearUrl: "https://lawcommission.gov.kn/wp-content/documents/Act02and09TOC/Ch-13_04-Saint-Christopher-Nevis-Accreditation-of-Institutions-Act.pdf?download=1",
    yearExpect: ["Accreditation of Institutions Act", "Act 21 of 1999"],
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
    summary: "Establishes Clarence Fitzroy Bryant College as a statutory tertiary institution and creates a board of governors to manage it.",
    yearUrl: "https://lawcommission.gov.kn/wp-content/documents/Act17TOC/Ch-13_05-Clarence-Fitzroy-Bryant-College-Act.pdf?download=1",
    yearExpect: ["Clarence Fitzroy Bryant College Act", "Act 9 of 2008"],
    note: "The Law Commission’s revised chapter identifies Act 9 of 2008. Sections 3 and 7 establishing the college and board took effect in 2009. The text records later phased commencements and does not show every section in force.",
    statusUrl: "https://lawcommission.gov.kn/wp-content/documents/Act17TOC/Ch-13_05-Clarence-Fitzroy-Bryant-College-Act.pdf?download=1",
    statusExpect: ["Clarence Fitzroy Bryant College Act", "showing the law as at 31 December 2017", "College Board of Governors"],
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
    note: "The CDB approval notice confirms the 2013 policy. The 2017–2021 sector plan and the current vocational project and institute materials did not establish an end date or confirm the policy itself remains operative.",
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
    note: "The Law Commission’s revised chapter identifies Act 9 of 2017 and commencement on 3 August 2017. The Ministry documents ongoing board activity in 2025.",
    yearUrl: "https://lawcommission.gov.kn/wp-content/documents/Act17TOC/Ch-13_06-St-Christopher-and-Nevis-Accreditation-of-Inst-Act.pdf?download=1",
    yearExpect: ["Accreditation of Institutions Act", "Act 9 of 2017"],
    statusUrl: "https://lawcommission.gov.kn/wp-content/documents/Act17TOC/Ch-13_06-St-Christopher-and-Nevis-Accreditation-of-Inst-Act.pdf?download=1",
    statusExpect: ["showing the law as at 31 December 2017", "in force 3rd August 2017"],
    urls: ["https://education.gov.kn/2025/11/10/the-st-kitts-and-nevis-accreditation-board-secretariat-conducts-accreditation-sensitization-workshop/"],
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
  // Round 7 additions.
  {
    name: "Regional Vocational and Technical Education Project (Saint Kitts and Nevis)",
    nameLocal: "Regional Vocational and Technical Education Project",
    instrument: { type: "program", reference: "IDA Credit 1785-CRG and CDB loan 6/SFR-ST.K" },
    yearStart: 1987,
    yearEnd: 1994,
    active: false,
    types: ["tvet", "infrastructure"],
    pops: ["secondary", "tertiary"],
    summary: "Expanded vocational education through school and college workshops, equipment and technical assistance.",
    yearUrl: "https://documents1.worldbank.org/curated/en/170361468225587421/pdf/multi-page.pdf",
    yearExpect: ["Regional Vocational and Technical Education Project", "approved on April 28, 1987", "St. Kitts and Nevis", "6/SFR-ST.K"],
    statusUrl: "https://documents1.worldbank.org/curated/en/170361468225587421/pdf/multi-page.pdf",
    statusExpect: ["Credit was closed on June 30, 1994"],
    note: "The World Bank completion report names the country and the Caribbean Development Bank loan. The final disbursement in 1995 followed the 1994 credit closing.",
  },
  {
    name: "College of Further Education (Saint Kitts and Nevis)",
    nameLocal: "College of Further Education",
    instrument: { type: "program", reference: "Government of Saint Kitts and Nevis establishment of the College of Further Education" },
    yearStart: 1988, yearEnd: 2009, active: false,
    types: ["higher-ed-access", "tvet"],
    pops: ["tertiary"],
    summary: "Established a public tertiary college by combining four existing institutions.",
    yearUrl: "https://www.gov.kn/in-skn-clarence-fitzroy-bryant-college/",
    yearExpect: ["Established in 1988, under the name College of Further Education"],
    statusUrl: "https://lawcommission.gov.kn/wp-content/documents/Act17TOC/Ch-13_05-Clarence-Fitzroy-Bryant-College-Act.pdf?download=1",
    statusExpect: ["in force 19th August 2009", "College Board of Governors"],
    urls: [
      "https://www.mof.gov.kn/wp-content/uploads/2016/02/2010_Budget_Address_20100323-1.pdf",
      "https://digitallibrary.un.org/record/4038039/files/CRC_C_KNA_2-EN.pdf",
    ],
    note: "Sections 3 and 7 of the 2008 Act, in force 19 August 2009, establish the Clarence Fitzroy Bryant College as a body corporate and vest its general direction in a College Board of Governors. The Act does not name the College of Further Education, and its transitional sections on transferring the government's property and undertakings (33 and 34) were not yet in force at the 2017 revision; the succession rests on the college's name and on the 2010 budget address, which reports the CFBC board established and operational. The government's UN report says the ministry ran the college until 2012 and dates staff secondment and the start of subvention to 2012-2013, so 2012 is the alternative end year if the administrative handover is preferred to the statutory one.",
  },
  {
    name: "OECS Education Development Project (Saint Kitts and Nevis)",
    nameLocal: "OECS Education Development Project",
    instrument: { type: "program", reference: "World Bank Loan 7125-SC, project P075978" },
    yearStart: 2002,
    yearEnd: 2009,
    active: false,
    types: ["access", "infrastructure", "teacher-reform"],
    pops: ["secondary", "teachers"],
    summary: "Built and rehabilitated secondary schools, supported teacher training and helped schools develop extracurricular activities and improvement plans.",
    yearUrl: "https://documents1.worldbank.org/curated/en/217741468102549787/pdf/ICR12560P075971C0Disclosed011221101.pdf",
    yearExpect: ["Education Development Project", "Approval Date: June 13, 2002"],
    statusUrl: "https://documents1.worldbank.org/curated/en/217741468102549787/pdf/ICR12560P075971C0Disclosed011221101.pdf",
    statusExpect: ["Closing:", "06/30/2009"],
    note: "The World Bank completion report records the country-specific 2002 loan approval and actual closing in June 2009.",
  },
  {
    name: "School-Based Assistance Programme",
    nameLocal: "School-Based Assistance Programme",
    instrument: { type: "program", reference: "Ministry of Social Development, School-Based Assistance Programme" },
    yearStart: 2025,
    active: true,
    types: ["access", "financing"],
    pops: ["early-childhood", "primary", "secondary", "low-income"],
    summary: "Combines applications for uniform assistance, early childhood subsidies, textbook loans and Caribbean Examinations Council fee waivers.",
    yearUrl: "https://www.sknis.gov.kn/2025/07/09/social-development-launches-new-online-portal-for-school-based-assistance-programmes/",
    yearExpect: ["July 9, 2025", "school-based assistance programmes", "new online portal"],
    statusUrl: "https://www.sknis.gov.kn/wp-content/uploads/2025/12/Budget-Address-2026_FINAL.pdf",
    statusExpect: ["creation of a single-window School-Based Assistance", "the Ministry will undertake the review of existing"],
    note: "The government launched the single portal in July 2025 and reported the new arrangement in the 2026 budget address. The underlying benefits predate the portal.",
  },
  // Round 8 landmark audit.
  {
    name: "Special Education Units",
    nameLocal: "Special Education Unit",
    instrument: { type: "program", reference: "Government special education units on Saint Kitts and on Nevis" },
    yearStart: 1982,
    active: true,
    types: ["inclusive-ed", "access"],
    pops: ["primary", "secondary"],
    summary: "Provides education and training for learners with disabilities through special education units on Saint Kitts and on Nevis, the first of which opened in 1982.",
    yearUrl: "https://gem-report-education-profiles.unesco.org/node/562.html",
    yearExpect: ["One of the units began operating in 1982", "Cotton Thomas Comprehensive School"],
    statusUrl: "https://education.gov.kn/2025/03/21/cotton-thomas-comprehensive-school-hosts-concert-in-celebration-of-down-syndrome-week/",
    statusExpect: ["March 21, 2025", "Cotton Thomas Comprehensive School"],
    note: "UNESCO says one of the two units (one on Saint Kitts, one on Nevis) began in 1982 but does not say which. The row therefore covers the national special education units from the first one's opening; the Saint Kitts unit is now the Cotton Thomas Comprehensive School.",
    urls: ["https://nevisblog.com/cotton-thomas-school-holds-first-pageant.html"],
  },
  {
    name: "One-to-One Laptop Project (original rollout)",
    nameLocal: "One-to-One Laptop Project",
    instrument: { type: "program", reference: "Ministry of Education national laptop distribution programme" },
    yearStart: 2011,
    active: false,
    types: ["digital-inclusion", "access"],
    pops: ["secondary"],
    summary: "Distributed laptops to secondary students to expand access to digital learning.",
    yearUrl: "https://sknis.gov.kn/2016/08/17/computer-labs-in-st-kitts-and-nevis-to-be-upgraded/",
    yearExpect: ["One-to-One Laptop Project that was implemented from 2011 to 2014"],
    statusUrl: "https://sknis.gov.kn/2016/08/17/computer-labs-in-st-kitts-and-nevis-to-be-upgraded/",
    statusExpect: ["A decision was made to discontinue the programme after the elections of 2015"],
    yearEnd: 2015,
    note: "The government’s news service dates the rollout to 2011 and the decision to discontinue it to 2015. The 2023 relaunch is already listed separately.",
  },
];

await author({
  country: "saint-kitts-and-nevis", label, dup: {}, drop: {}, kept: [], gaps: G,
});
