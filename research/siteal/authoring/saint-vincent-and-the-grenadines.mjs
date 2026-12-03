// National policy authoring table. Run node research/siteal/authoring/saint-vincent-and-the-grenadines.mjs.
import { author } from '../../../scripts/siteal/author.mjs';

const schoolFeedingProgramme = "https://education.gov.vc/education/index.php/school-feeding-program";
const schoolFeedingAudit = "https://audit.gov.vc/audit/images/stories/pdf_files/The_School_Feeding_Programme_Report.pdf";
const schoolMealsCoalition = "https://www.gov.vc/index.php/media-center/3345-svg-joins-school-meals-coalition";
const educationAct = "https://education.gov.vc/education/images/PDF/education_act_2006.pdf";
const educationDevelopmentCompletion = "https://documents1.worldbank.org/curated/en/817181468302689190/pdf/ICR22390P086660Official0Use0Only090.pdf";
const actsOf2005 = "https://assembly.gov.vc/assembly/images/Acts/2005.pdf";
const actsOf2006 = "https://assembly.gov.vc/assembly/images/Acts/2006.pdf";
const educationActMinistryPage = "https://education.gov.vc/education/index.php/publications/242-education-act-2006";
const accreditationBoardProfile = "https://nabsvg.gov.vc/nabsvg/index.php/about-us";
const studentLoanCompletion = "https://www.caribank.org/sites/default/files/publication-resources/Seventh%20Loan%20St.%20Vincent%20and%20the%20Grenadines%20%28redacted%29_0.pdf";
const actsOf2010 = "https://assembly.gov.vc/assembly/images/Acts/2010.pdf";
const sectorSkillsAgencyProfile = "https://education.gov.vc/education/index.php/ssda";
const humanDevelopmentCompletion = "https://documents1.worldbank.org/curated/en/099110824132515498/pdf/P154253114d2760c01b62b17bc395248fac.pdf";
const tvetProjectApproval = "https://www.caribank.org/newsroom/news-and-events/cdb-provides-additional-funding-tvet-development-project-st-vincent-and-grenadines";
const tvetProjectStatus = "https://www.caribank.org/our-work/projects-map/technical-and-vocational-education-and-training-development-plus-add-loan-7-317-0";
const nationalReportToUN = "https://digitallibrary.un.org/record/826528/files/A_HRC_WG.6_25_VCT_1-EN.pdf";
const humanDevelopmentAgreementUpdate = "https://documents1.worldbank.org/curated/en/099125006302226021/pdf/P1542530c8e9010b20b63a00d5180f2e0a4.pdf";
const schoolImprovementApproval = "https://www.caribank.org/newsroom/news-and-events/cdb-supporting-schools-improvement-project-st-vincent-and-grenadines-0";
const schoolImprovementProcurement = "https://www.caribank.org/work-with-us/procurement/procurement-notices/school-improvement-project-phase-1-1";

function label(url) {
  const host = new URL(url).hostname;
  if (host === "summaedu.org") return "SUMMA, Desafíos de la formación docente";
  if (host === "comsec-web-static.s3.eu-west-1.amazonaws.com") return "Commonwealth Secretariat, Educational Administration and Supervision";
  if (host === "svgcc.vc") return "Saint Vincent and the Grenadines Community College";
  if (host.endsWith('education.gov.vc')) return "Ministry of Education, Saint Vincent and the Grenadines";
  if (host === 'assembly.gov.vc') return "House of Assembly, Saint Vincent and the Grenadines";
  if (host === 'audit.gov.vc') return "Audit Office, Saint Vincent and the Grenadines";
  if (host === 'nabsvg.gov.vc') return "National Accreditation Board, Saint Vincent and the Grenadines";
  if (host.endsWith('gov.vc')) return "Government of Saint Vincent and the Grenadines";
  if (host.endsWith('worldbank.org')) return "World Bank";
  if (host.endsWith('caribank.org')) return "Caribbean Development Bank";
  if (host === 'digitallibrary.un.org') return "Government of Saint Vincent and the Grenadines national report to the UN";
  throw new Error(`Missing source label for ${url}`);
}

const G = [
  {
    name: "Education Ordinance (1937)",
    nameLocal: "Education Ordinance",
    instrument: { type: "law" },
    yearStart: 1937,
    active: false,
    types: ["governance"],
    pops: ["primary", "secondary"],
    summary: "Governed schooling through the education authorities and denominational boards of management.",
    yearUrl: "https://comsec-web-static.s3.eu-west-1.amazonaws.com/s3fs-public/ilibrary/pdfs/3423.pdf?VersionId=6sBjUIQJjllF9ixu0W1FzDOLOLtcDNoj",
    yearExpect: ["St. Vincent 1937", "The Education Ordinance"],
    note: "The Commonwealth Secretariat names this as the principal ordinance. The 2006 Act repeals the 1992 Education Act. The 1992 text or a history identifying the ordinance that it replaced is still missing.",
  },
  {
    name: "Pupil Teachers’ Centres",
    nameLocal: "Pupil Teachers’ Centres",
    instrument: { type: "program" },
    yearStart: 1950,
    yearEnd: 1988,
    active: false,
    types: ["teacher-reform"],
    pops: ["teachers"],
    summary: "Trained pupil teachers through part-time study alongside classroom teaching.",
    yearUrl: "https://svgcc.vc/wp-content/uploads/2023/07/DTE-55th-anniversary-Magazine.pdf",
    yearExpect: ["In 1950 an experimental system began", "pupil-teacher centres on mainland"],
    statusUrl: "https://svgcc.vc/wp-content/uploads/2023/07/DTE-55th-anniversary-Magazine.pdf",
    statusExpect: ["gradually gotten rid of between 1984 and 1988"],
    note: "The successor teacher-training division reports the opening of three centres in 1950 and the gradual closure of the centres between 1984 and 1988.",
  },
  {
    name: "St. Vincent Teachers’ College",
    nameLocal: "St. Vincent Teachers’ College",
    instrument: { type: "program" },
    yearStart: 1964,
    active: false,
    types: ["teacher-reform"],
    pops: ["teachers"],
    summary: "Provided formal teacher training, initially through a one-year course for experienced primary teachers.",
    yearUrl: "https://svgcc.vc/wp-content/uploads/2023/07/DTE-55th-anniversary-Magazine.pdf",
    yearExpect: ["The St. Vincent Teachers’ College", "1964 with a cohort of 30 students."],
    statusUrl: "https://assembly.gov.vc/assembly/images/Acts/2005.pdf",
    statusExpect: ["SVG Community College Act", "01. 07. 06", "No. 28 of 2005"],
    note: "The college’s history identifies the predecessor’s integration as the Division of Teacher Education. The 2015 budget address describes the merger under the 2005 Act, and the House of Assembly dates its proclamation to 1 July 2006.",
    yearEnd: 2006,
    urls: ["https://pmoffice.gov.vc/pmoffice/images/stories/Speeches/2015%20budget%20address%20-%20final.pdf"],
  },
  {
    name: "School Feeding Programme",
    nameLocal: "School Feeding Programme",
    instrument: { type: "program", reference: "Government Nutrition Support Programme, school feeding component" },
    yearStart: 1984, active: true,
    types: ["school-feeding"], pops: ["early-childhood","primary","low-income"],
    summary: "Provides nutritional supplements to preschool and primary pupils, with an emphasis on disadvantaged children and those at risk of malnutrition.",
    urls: [schoolFeedingAudit, schoolMealsCoalition],
    yearUrl: schoolFeedingProgramme, yearExpect: ["The School Feeding Programme became operational in St. Vincent and the Grenadines on the 1st February 1984"],
    statusUrl: schoolFeedingProgramme, statusExpect: ["To provide a nutritional supplement to children attending Primary and Pre-Schools"],
    note: "The government assumed full responsibility after World Food Programme funding ended and kept school feeding as a component of the Nutrition Support Programme from 1997.",
  },
  {
    name: "Education Act (1992)",
    nameLocal: "Education Act, 1992",
    instrument: { type: "law", reference: "Act No. 29 of 1992" },
    yearStart: 1992, yearEnd: 2006, active: false,
    types: ["governance"], pops: ["all"],
    summary: "Provided the statutory framework for education until the replacement Education Act repealed it in 2006.",
    yearUrl: educationAct, yearExpect: ["Education Act, 1992","Act No. 29 of 1992"],
    statusUrl: educationAct, statusExpect: ["The Education Act, 1992, is repealed","Date of commencement: 27th December, 2006"],
  },
  {
    name: "OECS Education Development Project (Saint Vincent and the Grenadines)",
    nameLocal: "St. Vincent and the Grenadines: OECS Education Development Project",
    instrument: { type: "program", reference: "World Bank Project P086664" },
    yearStart: 2004, yearEnd: 2011, active: false,
    types: ["access","infrastructure","governance"], pops: ["secondary"],
    summary: "Expanded access to secondary education, supported school-level improvements and student services, and strengthened management of schools and the education sector.",
    yearUrl: educationDevelopmentCompletion, yearExpect: ["P086664","06/29/2004"],
    statusUrl: educationDevelopmentCompletion, statusExpect: ["Closing: 12/30/2008 12/31/2011","The Project closing date was extended a second time"],
    note: "This is Saint Vincent and the Grenadines' separate loan and credit operation. The completion report records the revised actual closing date.",
  },
  {
    name: "Saint Vincent and the Grenadines Community College Act",
    nameLocal: "SVG Community College Act",
    instrument: { type: "law", reference: "Act No. 28 of 2005" },
    yearStart: 2005, active: true,
    types: ["higher-ed-access","governance","tvet"], pops: ["tertiary"],
    summary: "Consolidates four previously separate divisions into an autonomous tertiary college and provides for its administration.",
    yearUrl: actsOf2005, yearExpect: ["SVG Community College","29. 12. 05","of 2005"],
    note: "The 2005 parliamentary register records assent and the 2022 amending Act identifies the principal law as Chapter 204. The college still operates. The 2024-2026 sources located do not cite the Act, and a current consolidated Chapter 204 is still needed.",
  },
  {
    name: "Education Act (2006)",
    nameLocal: "Education Act",
    instrument: { type: "law", reference: "Act No. 34 of 2006, Cap. 202" },
    yearStart: 2006, active: true,
    types: ["governance","access"], pops: ["all"],
    summary: "Regulates education from preschool to tertiary level, defines school categories and sets rules for compulsory attendance and school management.",
    urls: [actsOf2006, educationActMinistryPage],
    yearUrl: educationAct, yearExpect: ["EDUCATION ACT","Act No. 34 of 2006"],
    statusUrl: educationAct, statusExpect: ["CHAPTER 202","An Act to repeal the Education Act, 1992"],
    note: "The House of Assembly's acts register gives assent on 27 December 2006. The Ministry of Education publishes the revised Chapter 202 as the sector's regulatory framework.",
  },
  {
    name: "Further and Higher Education (Accreditation) Act",
    nameLocal: "Further and Higher Education (Accreditation) Act",
    instrument: { type: "law", reference: "Act No. 35 of 2006" },
    yearStart: 2006, active: true,
    types: ["higher-ed-access","governance"], pops: ["tertiary"],
    summary: "Establishes the National Accreditation Board and gives it powers to register and accredit tertiary institutions and programmes of study.",
    yearUrl: accreditationBoardProfile, yearExpect: ["Further and Higher Education (Accreditation) Act Nos. 35 of 2006"],
    note: "The 2006 assent and the 2022 amending Act are identifiable. The Board’s site describes the Act without a date. The current consolidated Chapter 203 text or an official dated 2024-2026 citation remains unverified.",
  },
  {
    name: "Student Loan Scheme (seventh loan)",
    nameLocal: "Student Loan Scheme - Seventh Loan",
    instrument: { type: "program", reference: "Caribbean Development Bank Loan No. 15/SFR-OR-STV" },
    yearStart: 2008, yearEnd: 2018, active: false,
    types: ["higher-ed-access","financing"], pops: ["tertiary","low-income"],
    summary: "Financed study loans for vocational, technical and tertiary education through the bank now known as the Bank of Saint Vincent and the Grenadines.",
    yearUrl: studentLoanCompletion, yearExpect: ["In October 2008, the Caribbean Development Bank (CDB) approved a loan","STUDENT LOAN SCHEME - SEVENTH LOAN"],
    statusUrl: studentLoanCompletion, statusExpect: ["The undisbursed amount was cancelled on September 10, 2018"],
    note: "The end date is for the seventh CDB-financed operation. The local bank moved to financing student loans from its own resources.",
  },
  {
    name: "Sector Skills Development Agency Act",
    nameLocal: "Sector Skills Development Agency Act",
    instrument: { type: "law", reference: "Act No. 19 of 2010" },
    yearStart: 2010, active: true,
    types: ["tvet","governance","assessment"], pops: ["secondary","tertiary"],
    summary: "Establishes the national vocational training agency, which coordinates training standards, assessment and certification.",
    urls: [humanDevelopmentCompletion],
    yearUrl: actsOf2010, yearExpect: ["Sector Skills Development Agency Act","of 2010"],
    statusUrl: sectorSkillsAgencyProfile, statusExpect: ["Established under the SSDA Act, 2010, it operates under the Ministry of Education"],
    note: "The House of Assembly register records assent on 28 December 2010. The Ministry's agency page describes the agency's current functions under the Act.",
  },
  {
    name: "One Laptop Per Child",
    nameLocal: "One Laptop Per Child",
    instrument: { type: "program", reference: "Ministry of Education One Laptop Per Child initiative" },
    yearStart: 2011, active: true,
    types: ["digital-inclusion"], pops: ["primary","secondary"],
    summary: "Distributes computers to schoolchildren to increase access to digital learning.",
    note: "The October 2010 independence address announces implementation through an agreement with Portugal. The 2014 throne speech describes a later distribution phase. The available records do not settle the launch date of the original scheme or its closure or current operation.",
  },
  {
    name: "Technical and Vocational Education and Training Development Project",
    nameLocal: "Technical and Vocational Education and Training Development Project",
    instrument: { type: "program", reference: "Caribbean Development Bank approval, 2011, and additional financing, March 2016" },
    yearStart: 2011, active: true,
    types: ["tvet","infrastructure","teacher-reform"], pops: ["secondary","tertiary","teachers"],
    summary: "Upgrades vocational training facilities and equipment, trains instructors and assessors, and expands access to skills training.",
    yearUrl: tvetProjectApproval, yearExpect: ["Technical and Vocational Education and Training (TVET) Development Project initially approved for funding in 2011"],
    statusUrl: tvetProjectStatus, statusExpect: ["Technical and Vocational Education and Training Development, Plus Add Loan of $7 317","Status Under Implementation"],
    note: "The lender dates initial approval to 2011. Its project map dates the additional loan to 2016 and records the expanded project as under implementation.",
  },
  {
    name: "Education Sector Development Plan 2014-2019",
    nameLocal: "Education Sector Development Plan 2014-2019",
    instrument: { type: "plan", reference: "Ministry of Education sector plan" },
    yearStart: 2014,
    yearEnd: 2019,
    active: false,
    types: ["governance", "access"],
    pops: ["all"],
    summary: "Set sector priorities around the quality, relevance and equity of education and widened access and participation.",
    statusUrl: nationalReportToUN,
    statusExpect: ["The Education Sector Development Plan (ESDP, 2014-2019)"],
    note: "SUMMA dates the ministry plan to 2014. The government’s 2016 UN report identifies the plan as the operative sector framework and gives the fixed 2014-2019 term. No extension was located.",
    yearUrl: "https://summaedu.org/wp-content/uploads/2025/10/informepolitica_3.pdf",
    yearExpect: ["Ministry of Education from Saint Vincent and the Grenadines (2014) Education Sector Development Plan", "the Grenadines, 2014-2019"],
  },
  {
    name: "Human Development Service Delivery Project (education components)",
    nameLocal: "Human Development Service Delivery Project",
    instrument: { type: "program", reference: "World Bank IDA Credit 6060-VC" },
    yearStart: 2017, yearEnd: 2023, active: false,
    types: ["teacher-reform","inclusive-ed","tvet"], pops: ["primary","secondary","teachers"],
    summary: "Trained teachers and school leaders, piloted support for learners with special educational needs, and expanded access to vocational training and certification.",
    yearUrl: humanDevelopmentAgreementUpdate, yearExpect: ["HUMAN DEVELOPMENT SERVICE DELIVERY PROJECT","APPROVED ON MAY 25, 2017"],
    statusUrl: humanDevelopmentCompletion, statusExpect: ["Closing Date (Actual) 25-May-2017 31-Dec-2023"],
    note: "The project also covered social protection and labour market systems. This entry describes the education and training components.",
  },
  {
    name: "School Improvement Project (phase 1)",
    nameLocal: "School Improvement Project - Phase 1",
    instrument: { type: "program", reference: "Caribbean Development Bank board approval, 10 December 2020" },
    yearStart: 2020, active: true,
    types: ["infrastructure","inclusive-ed"], pops: ["primary","secondary"],
    summary: "Rebuilds or upgrades schools, equips classrooms with learning technology and trains teachers to use it.",
    yearUrl: schoolImprovementApproval, yearExpect: ["CDB Supporting Schools Improvement Project in St. Vincent and the Grenadines","Dec 11, 2020","Board of Directors approved CDB's support of the project"],
    statusUrl: schoolImprovementProcurement, statusExpect: ["School Improvement Project - Phase 1","Feb 23, 2026","Sandy Bay Secondary School"],
    note: "CDB approved the package in December 2020. Its 2026 procurement notice covers one of the school rebuilds in the same project.",
  },
  {
    name: "Windward Islands Sector Transformation for Learning Enhancement (Saint Vincent and the Grenadines)",
    nameLocal: "Windward Islands Sector Transformation for Learning Enhancement",
    acronym: "WISTLE",
    instrument: { type: "program", reference: "World Bank project P508559, Saint Vincent and the Grenadines component" },
    yearStart: 2025, active: true,
    types: ["digital-inclusion","teacher-reform","governance"], pops: ["primary", "secondary","teachers"],
    summary: "Funds smart classroom pilots in selected primary and secondary schools, better internet access and upgrades to Saint Vincent and the Grenadines’ education management information system.",
    urls: ["https://documents1.worldbank.org/curated/en/099070325095514961/pdf/P508559-461e0732-1d4a-42fd-a49b-bb11efb7a37a.pdf"],
    yearUrl: "https://documents1.worldbank.org/curated/en/099062326184034932/pdf/P508559-6097f475-8ef8-48a2-8688-06587a7ff888.pdf", yearExpect: ["Windward Islands Sector Transformation for Learning Enhancement","13-Jun-2025","Technology Integration for Enhanced Education in Saint Vincent and the Grenadines"],
    statusUrl: "https://documents1.worldbank.org/curated/en/099062326184034932/pdf/P508559-6097f475-8ef8-48a2-8688-06587a7ff888.pdf", statusExpect: ["Jun 23, 2026","EMIS, a smart classroom pilot, and"],
    note: "The listing covers the national component implemented by the ministry under a regional World Bank project. The 2026 implementation report says its project unit is in place and lists the information system, a smart classroom pilot and internet connectivity as next steps.",
  },
  // Round 7 additions.
  {
    name: "Regional Vocational and Technical Education Project (Saint Vincent and the Grenadines)",
    nameLocal: "Regional Vocational and Technical Education Project",
    instrument: { type: "program", reference: "IDA Credit 1785-CRG and CDB loan 46/SFR-ST.V" },
    yearStart: 1987,
    yearEnd: 1994,
    active: false,
    types: ["tvet", "infrastructure"],
    pops: ["secondary", "tertiary"],
    summary: "Expanded vocational education through school and college workshops, equipment and technical assistance.",
    yearUrl: "https://documents1.worldbank.org/curated/en/170361468225587421/pdf/multi-page.pdf",
    yearExpect: ["Regional Vocational and Technical Education Project", "approved on April 28, 1987", "Vincent and the Grenadines", "46/SFR-ST.V"],
    statusUrl: "https://documents1.worldbank.org/curated/en/170361468225587421/pdf/multi-page.pdf",
    statusExpect: ["Credit was closed on June 30, 1994"],
    note: "The World Bank completion report names the country and the Caribbean Development Bank loan. The final disbursement in 1995 followed the 1994 credit closing.",
  },
  {
    name: "Universal Secondary Education (Saint Vincent and the Grenadines)",
    nameLocal: "Universal Secondary Education",
    instrument: { type: "program", reference: "Government of Saint Vincent and the Grenadines universal secondary education policy" },
    yearStart: 2002,
    active: true,
    types: ["access"],
    pops: ["secondary"],
    summary: "Provides secondary school places to students completing primary education through a national placement exercise.",
    yearUrl: "https://stats.gov.vc/wp-content/uploads/2018/10/2012_Education_Statistical_Digest_SVG.pdf",
    yearExpect: ["The policy of universal secondary education was introduced in September, 2002", "completely implemented by September 2005"],
    statusUrl: "https://education.gov.vc/education/index.php/news/252-2026-caribbean-primary-exit-assessment-cpea-grade-six-students-to-sit-exams-across-eighteen-centres",
    statusExpect: ["Following the release of results, the Ministry of Education will conduct the secondary school placement exercise", "May, 2026"],
    note: "The official statistics digest distinguishes phased introduction in 2002 from full implementation in 2005. The Ministry describes the continuing nationwide placement exercise in 2026.",
  },
  {
    name: "Caribbean Primary Exit Assessment (Saint Vincent and the Grenadines)",
    nameLocal: "Caribbean Primary Exit Assessment",
    instrument: { type: "program", reference: "Ministry of Education adoption of the Caribbean Examinations Council assessment" },
    yearStart: 2014,
    active: true,
    types: ["assessment"],
    pops: ["primary"],
    summary: "Assesses Grade 6 students through classroom work and external tests before secondary school placement.",
    yearUrl: "https://education.gov.vc/education/images/Stories/pdf/education_statistical_digest_of_svg_2013-14.pdf",
    yearExpect: ["For the first time in June of 2014", "Caribbean Primary Exit Assessment (CPEA)"],
    statusUrl: "https://education.gov.vc/education/index.php/news/252-2026-caribbean-primary-exit-assessment-cpea-grade-six-students-to-sit-exams-across-eighteen-centres",
    statusExpect: ["2026 Caribbean Primary Exit Assessment", "final component of the CPEA constitutes sixty percent"],
    note: "The 2014 Ministry digest dates national rollout. The current Ministry description confirms the combined internal and external assessment.",
    acronym: "CPEA",
  },
  {
    name: "Support to Implementation of the Regional Education Strategy (Saint Vincent and the Grenadines)",
    nameLocal: "Support to Implementation of the Regional Education Strategy",
    instrument: { type: "program", reference: "Global Partnership for Education Grant TF-A2937, World Bank project P158836" },
    yearStart: 2016,
    yearEnd: 2019,
    active: false,
    types: ["teacher-reform", "assessment", "governance"],
    pops: ["primary", "teachers"],
    summary: "Developed common primary learning standards, trained teachers and school leaders, and introduced tools for evaluating school performance.",
    yearUrl: "https://documents1.worldbank.org/curated/en/348351585251407757/pdf/Implementation-Completion-and-Results-Report-ICR-Document-Support-to-Implementation-of-the-Regional-Education-Strategy-P158836.pdf",
    yearExpect: ["Support to Implementation of the Regional Education Strategy", "05-Jul-2016", "Dominica, Grenada, Saint Lucia, and St. Vincent and the Grenadines"],
    statusUrl: "https://documents1.worldbank.org/curated/en/348351585251407757/pdf/Implementation-Completion-and-Results-Report-ICR-Document-Support-to-Implementation-of-the-Regional-Education-Strategy-P158836.pdf",
    statusExpect: ["Actual Closing", "30-Sep-2019"],
    note: "The World Bank completion report names all four participating ministries and documents their joint work under the grant.",
  },
];

await author({
  country: "saint-vincent-and-the-grenadines", label, dup: {}, drop: {}, kept: [], gaps: G,
});
