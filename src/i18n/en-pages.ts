import type { PolicyLayer, PolicyType } from '@/types/policy';
import type { ColonialInstrumentType, ColonialPower } from '@/types/colonial';

// English prose that only server-rendered pages read (policy, country and topic
// pages, About, Contribute, the 404). Kept apart from en.ts so client bundles,
// which carry en.ts, do not carry it. es-pages.ts has the same shape.

const plural = (n: number, one: string, many: string) => (n === 1 ? one : many);

export const enPages = {
  policyPage: {
    breadcrumb: 'Breadcrumb',
    related: 'Related policies',
    reportError: { before: 'Found an error, or an evaluation study we missed? See the ', link: 'contribution guide', after: '.' },
    country: 'Country',
    jurisdiction: 'Jurisdiction',
    layer: 'Layer',
    instrument: 'Instrument',
    years: 'Years',
    status: 'Status',
    evidence: 'Evidence',
    studies: 'Studies',
    categories: 'Categories',
    populations: 'Target populations',
    compare: 'Compare with other policies',
    allInCountry: (country: string) => `All policies in ${country}`,
    serviceType: 'Education policy',
    government: (place: string) => `Government of ${place}`,
  },

  countryPage: {
    metaTitle: (country: string) => `Education policies in ${country}`,
    metaDescription: (n: number, country: string) =>
      `${n} education ${plural(n, 'policy', 'policies')} from ${country}, with implementation details and evaluation studies where research exists.`,
    lede: (country: string) =>
      `Education policies from ${country}, national programs and local pilots alike, evaluated or not.`,
    policies: (n: number) => plural(n, 'Policy', 'Policies'),
    // Policies with at least one evaluation study, in any layer.
    evaluated: 'With evaluation studies',
    active: 'Active',
    empty: 'No policies cataloged yet',
    emptyBody: (country: string) => `The catalog has no policies from ${country} yet. If you know one, add it.`,
    openInBrowser: {
      before: 'To filter by type, population, or evidence, ',
      link: (country: string) => `open ${country} in the browser`,
      after: '.',
    },
    colonial: (n: number) => `${n} colonial-era ${plural(n, 'policy', 'policies')}`,
  },

  topicPage: {
    metaTitle: (topic: string) => `${topic} policies in Latin America`,
    metaDescription: (n: number, topic: string) =>
      `${n} ${topic.toLowerCase()} ${plural(n, 'policy', 'policies')} from Latin America and the Caribbean, with evaluation studies where research exists.`,
    policies: (n: number) => plural(n, 'Policy', 'Policies'),
    countries: (n: number) => plural(n, 'Country', 'Countries'),
    order: 'Listed oldest first.',
    empty: 'No policies cataloged yet',
    emptyBody: (topic: string) => `The catalog has no ${topic.toLowerCase()} policies yet. If you know one, add it.`,
    openInBrowser: {
      before: 'To combine this topic with country or evidence filters, ',
      link: 'open it in the browser',
      after: '.',
    },
    descriptions: {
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
    } as Record<PolicyType, string>,
  },

  about: {
    metaTitle: 'About and methodology',
    metaDescription:
      'How the catalog rates evidence, which study methods it weighs most, where the data comes from, and its limits.',
    title: 'About this database',
    lede: (countries: number) =>
      `A searchable catalog of education policies from ${countries} countries in Latin America and the Caribbean.`,
    whoTitle: 'Who it is for',
    whoBody:
      'Researchers who study education policy and development economics. Evaluators who design impact studies and look for evidence gaps. Policymakers who want to know what has been tried in the region and what the evaluation studies found.',
    affiliationTitle: 'Affiliation',
    affiliation: {
      before: 'This project is affiliated with the ',
      link: 'Education Lab for Latin America (ELLA)',
      after: ' at the Harvard Graduate School of Education.',
    },
    layersTitle: 'Policy layers',
    layersBody: [
      'Every policy sits in one of four layers, by what its instrument mainly does. The layers stack: a law creates a ministry or a university, a framework law sets the rules the system runs on, a plan sets its goals for a period, and programs deliver services, money or goods to students, teachers, families and schools.',
      'Impact evaluations estimate what a program changed for the people it reached, against a comparison that did not get it. The instrument that founds a body or sets the rules of the whole system has no such comparison, so it is not an impact-evaluation target. When a search finds no study of one, its evidence reads Not an impact-evaluation target instead of No evaluation found. When studies exist, it keeps its rating like any other policy.',
    ],
    layerGlosses: {
      institution:
        'Creates, refounds, merges or reorganizes a public body: a university, ministry, council, agency, institute, college, normal school or training service. Includes the organic law of a single institution.',
      framework:
        'Sets general rules for the education system or a whole level: general education laws, compulsory and free schooling, teacher statutes and careers, decentralization, inclusion and language of instruction.',
      plan: 'A national plan, strategy or agenda, usually for a set period.',
      program:
        'Delivers services, goods, money, training or testing: programs and projects, loans, transfers, scholarships, school feeding, textbooks, infrastructure, national examinations, and educational radio and television.',
    } as Record<PolicyLayer, string>,
    ratingsTitle: 'Evidence ratings',
    ratingsBody:
      'Each documented policy gets one of five ratings, based on how rigorous and consistent its evaluation studies are. A listed policy has its instrument, year, summary and sources. It shows Not reviewed until someone searches for its evaluation studies, and No evaluation found if the search turns up none, or Not an impact-evaluation target for an institution, framework law or plan.',
    methodsTitle: 'Study methods',
    methodsBody: 'Ratings give the most weight to evaluation studies whose methods can identify causal effects.',
    methods: [
      {
        title: 'Randomized controlled trials',
        acronym: 'RCTs',
        description: 'Participants are randomly assigned to treatment or control groups.',
      },
      {
        title: 'Regression discontinuity',
        acronym: 'RDD',
        description: 'Compares outcomes just above and just below a sharp eligibility cutoff.',
      },
      {
        title: 'Difference-in-differences',
        acronym: 'DiD',
        description: 'Compares changes over time between treatment and comparison groups.',
      },
      {
        title: 'Instrumental variables',
        acronym: 'IV',
        description: 'Uses exogenous variation to estimate causal effects when randomization is not possible.',
      },
      {
        title: 'Matching',
        acronym: 'PSM',
        description: 'Compares participants with similar non-participants, often matched on a propensity score.',
      },
      {
        title: 'Synthetic control',
        acronym: 'SCM',
        description:
          'Builds a weighted mix of untreated places that tracks the treated one before the policy. Counted as quasi-experimental.',
      },
      {
        title: 'Descriptive or correlational studies',
        description:
          'Report outcomes or associations without a comparison that isolates the effect. They support a low rating at most.',
      },
    ] as Array<{ title: string; acronym?: string; description: string }>,
    categoriesTitle: 'Policy categories',
    categoriesBody: 'Each policy is tagged with one or more intervention types.',
    categoryGlosses: {
      cct: 'Payments conditional on school attendance',
      'school-feeding': 'Free meals or snacks at school',
      'extended-day': 'Increased instructional time',
      'digital-inclusion': 'Technology and connectivity programs',
      'teacher-reform': 'Training, evaluation, and incentives',
      vouchers: 'Subsidies for private school attendance',
      'higher-ed-access': 'Scholarships and affirmative action',
      'early-childhood': 'Programs for children 0-5',
      'indigenous-ed': 'Bilingual and intercultural programs',
      tutoring: 'One-on-one or small group instruction',
      curriculum: 'Curriculum reforms, literacy programs, and structured pedagogy',
      infrastructure: 'School construction and facilities',
      governance: 'Decentralization, school management, and accountability',
      tvet: 'Technical schools, apprenticeships, and job training',
      'inclusive-ed': 'Disability, special education, and inclusion',
      assessment: 'National tests and quality agencies',
      'adult-ed': 'Adult literacy and second-chance schooling',
      financing: 'Funding formulas and transfers',
      access: 'New schools, community and distance services, and coverage expansion',
    } as Record<PolicyType, string>,
    sourcesTitle: 'Data sources',
    sourcesBody: [
      "For 19 Latin American countries, the starting list of national laws, programs and plans comes from SITEAL, the education policy information system of UNESCO's International Institute for Educational Planning (IIEP-UNESCO) in Buenos Aires. Each entry drawn from it links to its SITEAL record. Summaries, years and status were written and checked against official sources such as gazettes, ministries and legislatures. Caribbean entries come from those official sources directly.",
      'Evaluation studies come from peer-reviewed research and official reports, found through these collections:',
    ],
    sources: [
      { name: 'SITEAL (IIEP-UNESCO)', url: 'https://siteal.iiep.unesco.org/' },
      { name: 'IADB Publications', url: 'https://publications.iadb.org/' },
      { name: 'World Bank Documents', url: 'https://documents.worldbank.org/' },
      { name: 'J-PAL Evaluations', url: 'https://www.povertyactionlab.org/' },
      { name: 'ECLAC Social Protection', url: 'https://dds.cepal.org/bpsnc/' },
      { name: 'NBER Working Papers', url: 'https://www.nber.org/' },
      { name: 'VoxDev Education', url: 'https://voxdev.org/topic/education' },
    ],
    checksTitle: 'How entries are checked',
    checksBody: 'Every entry is checked against the documents it cites.',
    checks: [
      'A listed entry needs an official source for its year and another for its current status. An entry without both is held back until they are found.',
      'A second model read every entry against its sources and flagged claims the sources did not support.',
      'Documented entries were audited against the web in December 2026. Studies that were invented or misreported were removed, and ratings were lowered where the studies did not support them.',
      'Every record shows the date it was last checked against its sources, with a link to the check log.',
      'A monthly job rechecks every cited link and lists dated items that are due, such as a law waiting to take effect.',
    ],
    accuracyTitle: 'How accurate is it',
    accuracyBody:
      'In December 2026 a model that had not done the original work re-checked random samples of the catalog, drawn with a fixed seed so anyone can draw them again (research/quality/ in the repository).',
    accuracy: [
      'Of 100 entries marked No evaluation found, 1 had a qualifying evaluation study the search had missed and 1 belonged with a documented entry that holds its evidence. Two more cite an evaluation nobody has been able to locate. The estimated miss rate is 2 percent (95 percent interval 0.6 to 7 percent), and at most 4 percent.',
      'Of 80 listed entries re-read against their sources, 2 had a claim in the summary that the sources do not support (2.5 percent, interval 0.7 to 8.7 percent). None had a wrong year, end year or status. Nine more had minor issues, such as a dead link with a working replacement.',
      'A second reader decided every borderline layer and re-checked a random 15 percent of the rest: 20 of 262 borderline entries changed layer, and none of the 276 sampled entries was wrong.',
      'Of 60 entries added later in December 2026 for 1800 to 1989, re-read against their sources by a model from a different family than the two that wrote and checked them, 2 had an error: one cited the wrong decree, which was corrected, and one was judged out of scope, a call that conflicts with the catalog\'s rule for national colleges and is recorded with the sample (3.3 percent, interval 0.9 to 11.4 percent; 1.7 percent if that rule stands). None had a wrong year, end year or status. Twelve had minor issues, mostly how a source is labeled.',
      'Every problem the earlier samples found was corrected.',
    ],
    languageTitle: 'Spanish version',
    languageBody: {
      before:
        'The site is also in Spanish. Its interface was written in Spanish; policy summaries and reviews were translated from English with a language model. ',
      link: 'Read it in Spanish',
      after: '.',
    },
    downloadsTitle: 'Download the data',
    downloadsBody:
      'The catalog is free to download. The CSV files have one row per policy and one row per evaluation study, joined on the policy id. They are UTF-8 and open in Excel with accents intact. The JSON file holds every field of every entry.',
    downloads: { policies: 'Policies', studies: 'Evaluation studies', catalog: 'Full catalog' },
    rows: (n: string) => `${n} rows`,
    records: (n: string) => `${n} records`,
    downloadsNote:
      'Codes such as country, policy type and evidence level match policies.json. List fields are separated by semicolons. The study count is empty for a listed policy, because listed entries do not carry a list of evaluation studies.',
    /** A note that the downloads are English. Null on the English site. */
    downloadsLanguage: null as string | null,
    license:
      'The data is released under the Creative Commons Attribution 4.0 license (CC BY 4.0): you can reuse it for any purpose if you credit the source. The code is released under the MIT license.',
    citeTitle: 'How to cite',
    version: 'Version',
    citeOne: {
      before: 'To cite one policy, cite its page, which has a stable address under /policies. The ',
      link: 'repository',
      after: ' has a CITATION.cff file, so GitHub can export this citation as APA or BibTeX.',
    },
    colonialTitle: 'Colonial era',
    colonialBody: {
      before:
        'The catalog starts in 1800. Education policies made under colonial rule before then, and the catalog policies a country adopted while it was still a colony, are on a separate page: ',
      link: 'colonial-era policies',
      after: '. It is new and still growing, and its pre-1800 entries are not counted in the catalog or its downloads.',
    },
    limitsTitle: 'Limitations',
    limitsBody:
      'The catalog aims to include every policy, but it has gaps. Many policies have no rigorous evaluation, and we may have missed relevant studies. Evidence ratings are our own judgment, and other reviewers could rate a policy differently. Read impact findings in context. Effects depend on how well a policy was implemented, whom it reached, and local conditions.',
  },

  contribute: {
    metaTitle: 'Contribute',
    metaDescription:
      'How to add a policy, correct an entry, or add an evaluation study to the Latin America Education Policy Database.',
    title: 'Contribute to the database',
    lede: 'Anyone can add a policy, correct an entry, or add an evaluation study.',
    howTitle: 'How to contribute',
    github: 'On GitHub',
    recommended: 'Recommended',
    githubBody: { before: 'Fork the repository, add or edit entries in ', after: ', and open a pull request. Cite a source for every claim.' },
    viewRepo: 'View repository',
    email: 'By email',
    emailBody: 'Send the policy details or the correction to the team, with a source for each claim.',
    templateTitle: 'Entry template',
    templateBody: {
      before:
        'An entry is documented or listed. A documented entry, below, has the full review. A listed entry has the instrument, the year, one sentence on what the policy does, and at least one source with the date you opened it. Its evidence is ',
      middle: ' until someone searches for evaluation studies. A search that finds none makes it ',
      after:
        ', with the date and the search log; one that finds studies makes it a documented entry. CONTRIBUTING.md in the repository has the listed template and its rules.',
    },
    checklistTitle: 'Before you submit',
    checklist: [
      'All required fields are filled out',
      'Country codes match the list below',
      'Policy types and populations use the values listed below',
      'Dates and numbers are accurate',
      'Summaries are clear and factual',
      'The evidence rating follows the scale on the About page',
      'Every evaluation study has a full citation',
      'DOIs or URLs are included where available',
      'Key findings are supported by the cited sources',
      'npm run validate passes',
    ],
    fieldsTitle: 'Valid field values',
    fields: {
      countries: 'Countries',
      policyTypes: 'Policy types',
      instruments: 'Instrument types',
      populations: 'Affected populations',
      methods: 'Study methods',
    },
    questionsTitle: 'Questions',
    questionsBody: 'Open an issue on GitHub with questions about contributing or for help with a submission.',
  },

  changes: {
    metaTitle: 'What changed',
    metaDescription:
      'Dated changes to the catalog of education policies of Latin America and the Caribbean, and to this site, newest first.',
    title: 'What changed',
    lede: 'Changes to the catalog and to this site, newest first. Each group is one merged pull request, linked to its description on GitHub.',
    pullRequest: (n: number) => `Pull request ${n} on GitHub`,
  },

  colonialPage: {
    metaTitle: 'Colonial-era education policies',
    metaDescription:
      'Education policies made under colonial rule in Latin America and the Caribbean, from the first universities to the colonial ordinances in the main catalog, with sources.',
    title: 'Colonial-era education policies',
    lede: 'Education laws, decrees and institutions made under colonial rule in what are now the 33 countries of the catalog.',
    aboutTitle: 'What this page covers',
    intro: (before1800: string, inCatalog: string) => [
      `This page is a separate, smaller part of the database. The main catalog starts in 1800, so it cannot hold the royal decrees, charters and ordinances that came before. They are listed here, ${before1800} so far, together with ${inCatalog} catalog policies that a country adopted while it was still a colony.`,
      'It is new and still growing. It does not yet cover most colonial instruments, schools that no ruler decreed, or places outside the 33 countries. Its pre-1800 entries are never counted in the main catalog, its filters or its downloads.',
    ],
    checks: {
      before:
        'Every entry from before 1800 was read against at least one official or scholarly source, and shows the date of that check with a link to its log. Catalog policies are checked the way ',
      link: 'the About page describes',
      after: '.',
    },
    ruleTitle: 'Which catalog policies appear here',
    rule: 'A catalog policy appears here when it started before its country\'s independence year, the year its colonial rule ended. Its name links to its own page, with its sources and checks.',
    independenceTitle: 'Independence years and their sources',
    counts: { policies: (n: number) => plural(n, 'Policy', 'Policies'), before1800: 'Before 1800', inCatalog: 'In the main catalog' },
    filters: 'Narrow the list',
    byPower: 'Colonial power',
    byCountry: 'Present-day country',
    all: 'All',
    filtered: { before: 'Showing one colonial power or country. ', link: 'Show all', after: '.' },
    century: (century: number) => `${century}th century`,
    issuedBy: 'Issued by ',
    inCatalog: 'In the main catalog',
    successor: { before: 'Continued in the main catalog by ', after: '.' },
    sources: 'Sources',
    powers: {
      spain: 'Spain',
      portugal: 'Portugal',
      britain: 'Britain',
      france: 'France',
      netherlands: 'The Netherlands',
      denmark: 'Denmark',
      other: 'Other',
    } as Record<ColonialPower, string>,
    instruments: {
      law: 'Law',
      decree: 'Decree',
      charter: 'Charter',
      ordinance: 'Ordinance',
      program: 'Program',
      institution: 'Institution',
      plan: 'Plan',
    } as Record<ColonialInstrumentType, string>,
  },

  notFound: {
    title: 'Page not found',
    body: 'There is no page at this address. The policy may have moved, or the link may be mistyped.',
    home: 'Browse all policies',
  },
};

export type PagesDictionary = typeof enPages;
