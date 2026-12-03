// National policy authoring table. Run node research/siteal/authoring/saint-lucia.mjs.
import { author } from '../../../scripts/siteal/author.mjs';

const teachingServiceAppeal = "https://www.law.cornell.edu/sites/default/files/women-and-justice/CIVIL%20APPEAL%20NO.%2012%20of%201986.pdf";
const schoolFeedingSurvey = "https://gcnf.org/wp-content/uploads/2024/07/Saint-Lucia_2024_Report_R2.pdf";
const schoolFeedingGazette = "https://npc.govt.lc/files/documents/gazettes/2026/3/Gazette%20March%202%2C%202026.pdf";
const socialProtectionPolicy = "https://www.govt.lc/media.govt.lc/www/resources/publications/slu-nspp-book-for-web.pdf";
const communityCollegeProfile = "https://pmd.govt.lc/statutory-body/sir-arthur-lewis-community-college/";
const revisedEducationAct = "https://pmd.govt.lc/wp-content/uploads/2025/10/Education-Act-Cap.18.01.pdf";
const educationDevelopmentCompletion = "https://documents1.worldbank.org/curated/en/895641468302684052/pdf/ICR10700P077711C0Disclosed061261091.pdf";
const sectorPlan = "https://www.govt.lc/media.govt.lc/www/resources/publications/education-sector-development-plan-2015-20200.pdf";
const educationQualityProject = "https://www.caribank.org/our-work/projects-map/st-lucia-education-quality-improvement-project-0";
const actsOf2017 = "https://npc.govt.lc/laws/acts/2017";
const accreditationCouncilProfile = "https://pmd.govt.lc/statutory-body/national-accreditation-council/";
const digitalEducationStrategy = "https://uwispace.sta.uwi.edu/server/api/core/bitstreams/40d52c56-5f38-4dcf-9676-1c5573c301c9/content";
const humanCapitalCompletion = "https://documents1.worldbank.org/curated/en/099042126110023498/pdf/P170445-7ff0bac4-0474-4583-b259-0e761931a054.pdf";
const skillsProjectApproval = "https://www.worldbank.org/en/news/press-release/2024/01/11/world-bank-supports-investment-in-youth-skills-and-innovation-in-oecs-countries";
const skillsProjectImplementation = "https://documents1.worldbank.org/curated/en/099121825094533637/pdf/P179210-e8b1a2f0-576d-4ff2-82e5-53db68195dd2.pdf";
const skillsFinancingAgreement = "https://documents1.worldbank.org/curated/en/099022624093539006/pdf/P1792101e03cc2025185d618a720823a2e4.pdf";

function label(url) {
  const host = new URL(url).hostname;
  if (host === "salcc.edu.lc") return "Sir Arthur Lewis Community College";
  if (host === "digitallibrary.un.org") return "United Kingdom report to the United Nations";
  if (host === "cdn.unicaf.org") return "Angelina Phera Polius, Unicaf University";
  if (host === "thevoiceslu.com") return "The Voice Saint Lucia, coverage of the college anniversary";
  if (host === 'pmd.govt.lc') return "Parastatal Monitoring Department, Saint Lucia";
  if (host === 'npc.govt.lc') return "National Printing Corporation, Saint Lucia";
  if (host.endsWith('govt.lc')) return "Government of Saint Lucia";
  if (host.endsWith('worldbank.org')) return "World Bank";
  if (host.endsWith('caribank.org')) return "Caribbean Development Bank";
  if (host === 'www.law.cornell.edu') return "Eastern Caribbean Court of Appeal (Cornell Law School copy)";
  if (host === 'uwispace.sta.uwi.edu') return "Saint Lucia Ministry of Education (University of the West Indies copy)";
  if (host === 'gcnf.org') return "Global Child Nutrition Foundation";
  if (host === 'statistics.caricom.org') return "Government of Saint Lucia national review (CARICOM copy)";
  throw new Error(`Missing source label for ${url}`);
}

const G = [
  {
    name: "Education Ordinance (1889)",
    nameLocal: "Education Ordinance",
    instrument: { type: "law" },
    yearStart: 1889,
    active: false,
    types: ["governance"],
    pops: ["primary"],
    summary: "Provided the statutory basis for rules governing primary schools.",
    note: "The University of the West Indies bibliography identifies the ordinance and the school rules made under it in the appendices to a colonial report. A repeal or successor clause was not located. The bibliography’s available text could not be verified by the URL checker.",
  },
  {
    name: "Elementary Instruction Ordinance (1889)",
    nameLocal: "Elementary Instruction Ordinance",
    instrument: { type: "law" },
    yearStart: 1889,
    active: false,
    types: ["governance", "access"],
    pops: ["primary"],
    summary: "Regulated elementary instruction.",
    note: "A University of the West Indies bibliography identifies the ordinance as an appendix to a colonial report. The original text and repeal were not located. The bibliography’s available text could not be verified by the URL checker.",
  },
  {
    name: "Colonial Development and Welfare teacher training scheme",
    nameLocal: "Colonial Development and Welfare teacher training scheme",
    instrument: { type: "program" },
    yearStart: 1947,
    active: false,
    types: ["teacher-reform"],
    pops: ["teachers"],
    summary: "Trained teachers and provided for their salaries and subsistence.",
    yearUrl: "https://digitallibrary.un.org/record/4072437/files/A_1277_Add.2-EN.pdf",
    yearExpect: ["April 1947", "Colonio.l Development"],
    note: "A UK report to the UN describes the approved April 1947 to March 1950 term. No closure record was found, and a planned program term does not establish closure.",
  },
  {
    name: "Saint Lucia Teachers’ College",
    nameLocal: "Saint Lucia Teachers’ College",
    instrument: { type: "program" },
    yearStart: 1962,
    yearEnd: 1986,
    active: false,
    types: ["teacher-reform"],
    pops: ["teachers"],
    summary: "Provided professional training to primary school teachers, beginning with a one-year course.",
    yearUrl: "https://cdn.unicaf.org/websites/unicaf/wp-content/uploads/2023/08/aafM2onH-Angelina-P.-Polius-FINAL-thesis.pdf",
    yearExpect: ["established in 1962 but began operations in January 1963"],
    statusUrl: "https://thevoiceslu.com/2026/03/sir-arthur-lewis-community-college-celebrates-40-years-of-excellence/",
    statusExpect: ["formal establishment in 1986 through the merger", "Teachers’ College"],
    note: "The university dissertation distinguishes establishment in 1962 from first operations in 1963. The government dates the formal merger into Sir Arthur Lewis Community College to 1986. The Voice reproduces the same merger account from the college’s anniversary coverage.",
  },
  {
    name: "Teaching Service Commission Act",
    nameLocal: "Teaching Service Commission Act",
    instrument: { type: "law", reference: "Act No. 28 of 1970" },
    yearStart: 1970, active: true,
    types: ["teacher-reform","governance"], pops: ["teachers"],
    summary: "Sets rules for the Teaching Service Commission and the administration of the teaching service.",
    yearUrl: teachingServiceAppeal, yearExpect: ["Teaching Service Commission Act 1970 - No. 28/1970"],
    note: "The Eastern Caribbean Court of Appeal identifies Act 28 of 1970. The Attorney General's revised text did not respond to the checker, and the government profile discusses the constitutional commission without citing the Act.",
  },
  {
    name: "School Feeding Programme",
    nameLocal: "St. Lucia School Feeding Programme",
    instrument: { type: "program", reference: "Ministry of Education School Feeding Programme" },
    yearStart: 1983, active: true,
    types: ["school-feeding"], pops: ["primary","secondary","low-income"],
    summary: "Provides meals five days a week to primary and some secondary students, targeted at children from households facing financial difficulty.",
    urls: [socialProtectionPolicy],
    yearUrl: schoolFeedingSurvey, yearExpect: ["Large-scale school feeding was first introduced in St. Lucia in 1983","St. Lucia School Feeding Programme"],
    statusUrl: schoolFeedingGazette, statusExpect: ["Monday March 2, 2026","School Feeding National Programme"],
    note: "The country survey dates the first large-scale provision to 1983. The 2026 gazette assigns responsibility for the national programme, and the government's social protection policy describes its targeting.",
  },
  {
    name: "Sir Arthur Lewis Community College Act",
    nameLocal: "Sir Arthur Lewis Community College Act",
    instrument: { type: "law", reference: "Cap. 18.08" },
    yearStart: 1986, active: true,
    types: ["higher-ed-access","governance","tvet"], pops: ["tertiary"],
    summary: "Establishes a public tertiary college with a board of governors and provides for programmes in agriculture, the arts and sciences, health, teaching and technology.",
    statusUrl: communityCollegeProfile, statusExpect: ["operates under the authority of the Sir Arthur Lewis Community College Act"],
    note: "The government statutory-body profile dates college establishment to 1986, while the archive timeline says it opened in 1985. The enactment year still needs an accessible copy of the Act or gazette entry.",
  },
  {
    name: "Education Act",
    nameLocal: "Education Act",
    instrument: { type: "law", reference: "Act No. 41 of 1999, Cap. 18.01" },
    yearStart: 1999, active: true,
    types: ["governance","access","tvet"], pops: ["all"],
    summary: "Sets rules for compulsory attendance, public and private schools, special education, early childhood services and technical and vocational education.",
    yearUrl: revisedEducationAct, yearExpect: ["EDUCATION ACT","Act 41 of 1999"],
    statusUrl: revisedEducationAct, statusExpect: ["Showing the law as at 31 December 2022","ADMINISTRATION OF THE EDUCATION SYSTEM"],
    note: "The current official consolidated copy includes the 2007 amendment. The government's December 2025 submission to the UN still describes the replacement as a forthcoming bill.",
  },
  {
    name: "Education Sector Development Plan 2000 to 2005 and Beyond",
    nameLocal: "Education Sector Development Plan - 2000 to 2005 and Beyond",
    instrument: { type: "plan", reference: "Government of Saint Lucia education sector strategy adopted in 2000" },
    yearStart: 2000, active: false,
    types: ["governance","access"], pops: ["all"],
    summary: "Set priorities for education reform, including wider access to secondary school and improved teaching, learning and management.",
    yearUrl: educationDevelopmentCompletion, yearExpect: ["Development Plan (ESDP) - 2000 to 2005 and Beyond","in 2000"],
    note: "The World Bank completion report dates adoption to 2000. The phrase 'and Beyond' leaves the end open, and the next plan's approval date still needs a source.",
  },
  {
    name: "OECS Education Development Project (Saint Lucia)",
    nameLocal: "St. Lucia OECS Education Development Project",
    instrument: { type: "program", reference: "World Bank Loan 7124-SLU and IDA Credit 3661-SLU" },
    yearStart: 2002, yearEnd: 2008, active: false,
    types: ["access","infrastructure","governance"], pops: ["secondary"],
    summary: "Expanded access to secondary education, supported teaching and learning, and strengthened the Ministry of Education's planning and management.",
    yearUrl: educationDevelopmentCompletion, yearExpect: ["St. Lucia OECS Education Development Program","Approval Date: June 13, 2002"],
    statusUrl: educationDevelopmentCompletion, statusExpect: ["Closing: 09/30/2008 09/30/2008"],
    note: "This is Saint Lucia's separate World Bank operation. The completion report supplies its actual closure date.",
  },
  {
    name: "Education Sector Development Plan 2009-2014",
    nameLocal: "Education Sector Development Plan 2009-2014",
    instrument: { type: "plan", reference: "Government of Saint Lucia education sector development plan" },
    yearStart: 2009, yearEnd: 2014, active: false,
    types: ["governance","access"], pops: ["all"],
    summary: "Set priorities for teaching, learning, access and management across the education sector.",
    statusUrl: sectorPlan, statusExpect: ["The last Education Sector Development Plan (ESDP 2009 - 2014)"],
    note: "The government successor identifies the preceding plan and its term. The original Planipolis PDF is behind an access challenge, so the approval year remains unverified.",
  },
  {
    name: "Education Sector Development Plan 2015-2020",
    nameLocal: "Education Sector Development Plan 2015-2020",
    instrument: { type: "plan", reference: "Ministry of Education launch, 18 September 2015" },
    yearStart: 2015, yearEnd: 2020, active: false,
    types: ["governance","access","tvet"], pops: ["all"],
    summary: "Set priorities for learning achievement, access, educational quality and infrastructure from early childhood to tertiary education.",
    yearUrl: sectorPlan, yearExpect: ["EDUCATION SECTOR DEVELOPMENT PLAN Priorities and Strategies 2015-2020","endorse and adopt this new pathway"],
    statusUrl: sectorPlan, statusExpect: ["educational priorities for the period 2015 to 2020"],
    note: "The signed ministerial foreword endorses and adopts the plan. A Ministry article dated 23 September 2015 separately confirms the unveiling on 18 September.",
  },
  {
    name: "Education Quality Improvement Project",
    nameLocal: "St. Lucia Education Quality Improvement Project",
    instrument: { type: "program", reference: "Caribbean Development Bank approval, October 2016" },
    yearStart: 2016, active: true,
    types: ["inclusive-ed","governance"], pops: ["all"],
    summary: "Supports changes to education services so schools can meet a wider range of learning needs.",
    yearUrl: educationQualityProject, yearExpect: ["St. Lucia Education Quality Improvement Project","Date of Approval October, 2016"],
    statusUrl: educationQualityProject, statusExpect: ["St. Lucia Education Quality Improvement Project","Under Implementation"],
  },
  {
    name: "Accreditation Act",
    nameLocal: "Accreditation Act",
    instrument: { type: "law", reference: "Act No. 9 of 2017, Cap. 18.11" },
    yearStart: 2017, active: true,
    types: ["higher-ed-access","governance"], pops: ["tertiary"],
    summary: "Establishes the National Accreditation Council to oversee accreditation and quality assurance for tertiary institutions, programmes and awards.",
    yearUrl: actsOf2017, yearExpect: ["Act No. 9 of 2017 - Accreditation Act"],
    statusUrl: accreditationCouncilProfile, statusExpect: ["National Accreditation Council established as a corporate body under the Accreditation Act, Chapter 18.11"],
    note: "The official register dates enactment to 2017. The commencement order was gazetted later, and the government's current statutory-body profile identifies the Act as the council's governing instrument.",
  },
  {
    name: "ICT in Education Policy and Strategy 2019-2022",
    nameLocal: "ICT in Education Policy and Strategy for Saint Lucia 2019-2022",
    instrument: { type: "plan", reference: "Cabinet adoption, 28 January 2019" },
    yearStart: 2019, yearEnd: 2022, active: false,
    types: ["digital-inclusion","governance","teacher-reform"], pops: ["all"],
    summary: "Set priorities for school connectivity, digital learning resources, teacher training and the use of technology in education management.",
    yearUrl: digitalEducationStrategy, yearExpect: ["ICT in Education Policy and Strategy for Saint Lucia 2019-2022","endorse and adopt this new guide and framework"],
    statusUrl: digitalEducationStrategy, statusExpect: ["ICT in Education Policy and Strategy for Saint Lucia 2019-2022"],
    note: "The ministry's final text states its term and records the minister's adoption. The government's February 2019 announcement separately confirms Cabinet adoption on 28 January.",
  },
  {
    name: "National TVET Policy and Strategy 2019-2025",
    nameLocal: "Saint Lucia National Technical and Vocational Education and Training (TVET) Policy and Strategy 2019-2025",
    instrument: { type: "plan", reference: "Government of Saint Lucia national TVET policy and strategy" },
    yearStart: 2019, yearEnd: 2025, active: false,
    types: ["tvet","governance"], pops: ["secondary","tertiary"],
    summary: "Set priorities for vocational education governance, access, workforce relevance and quality assurance.",
    statusUrl: socialProtectionPolicy, statusExpect: ["Saint Lucia National Technical and Vocational Education and Training (TVET) Policy & Strategy 2019 - 2025"],
    note: "The government identifies the titled term in its National Social Protection Policy. The World Bank confirms Ministry approval without giving the adoption date. The original strategy PDF did not respond to the URL checker.",
  },
  {
    name: "Suspension and abolition of corporal punishment in schools",
    nameLocal: "Education (Suspension and Abolition of Corporal Punishment) Order",
    instrument: { type: "decree", reference: "Statutory Instrument 44/2019" },
    yearStart: 2019, active: true,
    types: ["governance"], pops: ["primary","secondary"],
    summary: "Suspends corporal punishment in public and assisted schools for one year and abolishes it in those schools from May 2020.",
    yearUrl: revisedEducationAct, yearExpect: ["Education (Suspension and Abolition of Corporal Punishment) Order","Statutory Instrument 44/2019"],
    statusUrl: revisedEducationAct, statusExpect: ["abolished from the 1st day of May, 2020"],
    note: "The termination date in the revised compilation precedes the permanent abolition and corresponds to the suspension period specified by paragraph 2(a).",
  },
  {
    name: "Human Capital Resilience Project (skills component)",
    nameLocal: "Saint Lucia Human Capital Resilience Project",
    instrument: { type: "program", reference: "World Bank IDA Credit 6556-SLU" },
    yearStart: 2020, yearEnd: 2025, active: false,
    types: ["tvet","teacher-reform"], pops: ["secondary","teachers"],
    summary: "Supported vocational skills and certification through training standards, teacher development and closer alignment between programmes and labour market needs.",
    yearUrl: humanCapitalCompletion, yearExpect: ["Saint Lucia Human Capital Resilience Project was approved on March 10, 2020"],
    statusUrl: humanCapitalCompletion, statusExpect: ["Closing Date (Actual) 10-Mar-2020 30-Apr-2025","two days before closing"],
    note: "The project also supported social protection. This entry describes the education component, and the World Bank completion review confirms actual closing.",
  },
  {
    name: "OECS Skills and Innovation Project (Saint Lucia)",
    nameLocal: "OECS Skills and Innovation Project",
    instrument: { type: "program", reference: "World Bank IDA Credit 7483-LC" },
    yearStart: 2024, active: true,
    types: ["tvet","higher-ed-access"], pops: ["tertiary"],
    summary: "Supports Saint Lucian postsecondary institutions in teaching technical and transferable skills and funds joint innovation projects with employers.",
    urls: [skillsFinancingAgreement],
    yearUrl: skillsProjectApproval, yearExpect: ["January 11, 2024","OECS Skills and Innovation Project provides","Grenada, Saint Lucia and the OECS Commission"],
    statusUrl: skillsProjectImplementation, statusExpect: ["OECS- Skills and Innovation Project","beneficiary post-secondary institutions are ongoing in Saint Lucia"],
    note: "This entry covers Saint Lucia's operation under its separate financing agreement. The project also funds regional activities and a separate Grenada operation.",
  },
  {
    name: "Special Needs Education Policy",
    nameLocal: "Special Needs Education Policy and Strategy",
    instrument: { type: "plan", reference: "Department of Education Special Needs Education Policy" },
    yearStart: 2024, active: false,
    types: ["inclusive-ed","governance"], pops: ["primary","secondary"],
    summary: "Sets a framework for identifying support needs and providing inclusive education for learners with disabilities and special educational needs.",
    note: "The 2025 national review describes a 2024 policy, but the government's December 2025 submission to the UN still calls it a draft. The public draft has a blank effective date. Adoption and implementation remain unverified.",
  },
  {
    name: "Windward Islands Sector Transformation for Learning Enhancement (Saint Lucia)",
    nameLocal: "Windward Islands Sector Transformation for Learning Enhancement",
    acronym: "WISTLE",
    instrument: { type: "program", reference: "World Bank project P508559, Saint Lucia component (Grant TF0C8595)" },
    yearStart: 2025, active: true,
    types: ["digital-inclusion","governance","curriculum"], pops: ["primary", "secondary","teachers"],
    summary: "Funds a condensed upper-primary and lower-secondary curriculum, an education technology pilot, teacher training and improvements to Saint Lucia’s education management information system.",
    urls: ["https://documents1.worldbank.org/curated/en/099070325095514961/pdf/P508559-461e0732-1d4a-42fd-a49b-bb11efb7a37a.pdf"],
    yearUrl: "https://documents1.worldbank.org/curated/en/099062326184034932/pdf/P508559-6097f475-8ef8-48a2-8688-06587a7ff888.pdf", yearExpect: ["Windward Islands Sector Transformation for Learning Enhancement","13-Jun-2025","Enhanced Resilience and Management for Inclusive and Quality Education in Saint Lucia"],
    statusUrl: "https://documents1.worldbank.org/curated/en/099062326184034932/pdf/P508559-6097f475-8ef8-48a2-8688-06587a7ff888.pdf", statusExpect: ["Jun 23, 2026","Two PIUs are in place in Saint Lucia"],
    note: "The listing covers the national component implemented by Saint Lucia's ministry under a regional World Bank project. The 2026 implementation report says its project unit is in place and lists a condensed curriculum, teacher training and the information system as next steps.",
  },
];

await author({
  country: "saint-lucia", label, dup: {}, drop: {}, kept: [], gaps: G,
});
