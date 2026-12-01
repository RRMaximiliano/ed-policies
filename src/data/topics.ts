import { PolicyType } from '@/types/policy';

// One-paragraph editorial descriptions for each policy instrument. Shown on
// /topics/[type] pages and used for their meta descriptions.
export const TOPIC_DESCRIPTIONS: Record<PolicyType, string> = {
  cct: "Cash transfers paid to poor households on the condition that children attend school and receive health care. Pioneered in the region by Mexico and Brazil in the late 1990s, conditional cash transfers became Latin America's most studied and most exported social policy.",
  'school-feeding':
    "Programs that provide meals in school to improve nutrition, attendance, and learning. Several of the world's largest school feeding operations run in this region.",
  'digital-inclusion':
    'Device distribution, connectivity, and educational technology programs, including one-laptop-per-child schemes and national platforms for remote instruction.',
  'teacher-reform':
    'Reforms to how teachers are recruited, paid, evaluated, and promoted, including career ladders, performance pay, and professional development at scale.',
  vouchers:
    "School choice and subsidy schemes in which public funding follows students to public or private providers. Chile hosts the region's longest-running universal voucher system.",
  'higher-ed-access':
    'Scholarships, tuition-free policies, affirmative action, and student finance programs that broaden who reaches and completes tertiary education.',
  'early-childhood':
    'Preschool expansion, comprehensive early-development systems, and parenting programs targeting children before primary school age.',
  'extended-day':
    'Reforms that lengthen the school day or year, adding instructional time, meals, and enrichment, often with major infrastructure investment.',
  'indigenous-ed':
    'Intercultural and bilingual education policies serving indigenous students in their own languages and contexts.',
  tutoring:
    'Targeted small-group or remote instruction for students who have fallen behind, including volunteer corps and phone-based tutoring tested during the pandemic.',
  curriculum:
    'National curriculum reforms, literacy programs, and structured pedagogy interventions that change what and how students are taught.',
  infrastructure:
    'School construction and facility investment programs, including rural one-room schools and flagship campus networks.',
  governance:
    'Reforms to who runs schools and how: decentralization, community management, accountability systems, and the framework laws that organize the education system.',
  tvet: 'Technical and vocational education and training: technical secondary schools, apprenticeships, and national training services that prepare students and workers for a trade.',
  'inclusive-ed':
    'Policies for students with disabilities and special educational needs, from special schools to the inclusion of every student in regular classrooms.',
  assessment:
    'National tests, evaluation institutes, and quality assurance agencies that measure what students learn and how schools and universities perform.',
  'adult-ed':
    'Literacy campaigns, second-chance schooling, and basic education programs for adults and young people who left school early.',
  financing:
    'Rules that decide how education is paid for: per-student formulas, transfers to schools and to subnational governments, and spending targets set in law.',
  access:
    'Policies that bring school to children who lacked it: new schools and places, community schools in remote towns, distance and televised schooling, and services for migrant families.',
};
