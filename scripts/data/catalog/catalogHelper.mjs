// Domain-accurate helper to expand structured career definitions into full D1 records
// with genuine Indian + Global routes, real entrance/syllabus info, and 100% free verified OER links.

const RESOURCE_CATALOG = {
  cyber: [
    { stage_label: '1. Foundations', title: 'CS50 Introduction to Computer Science', provider: 'Harvard CS50', url: 'https://cs50.harvard.edu', resource_type: 'course', cost_type: '100% Free', language: 'English' },
    { stage_label: '2. Core Syllabus', title: 'Web Security Academy (Interactive Labs)', provider: 'PortSwigger', url: 'https://portswigger.net/web-security', resource_type: 'lab', cost_type: '100% Free', language: 'English' },
    { stage_label: '3. Hands-On / Practice', title: 'PicoCTF Cybersecurity Challenges', provider: 'Carnegie Mellon (PicoCTF)', url: 'https://picoctf.org', resource_type: 'lab', cost_type: '100% Free', language: 'English' },
    { stage_label: '3. Hands-On / Practice', title: 'NPTEL & SWAYAM Information Security Courses', provider: 'NPTEL (IITs/IISc)', url: 'https://nptel.ac.in', resource_type: 'course', cost_type: '100% Free', language: 'English' },
  ],
  software: [
    { stage_label: '1. Foundations', title: 'freeCodeCamp Full-Stack & Systems Curriculum', provider: 'freeCodeCamp', url: 'https://www.freecodecamp.org', resource_type: 'course', cost_type: '100% Free', language: 'English' },
    { stage_label: '2. Core Syllabus', title: 'NPTEL Computer Science & Engineering Syllabus', provider: 'NPTEL (IITs/IISc)', url: 'https://nptel.ac.in', resource_type: 'course', cost_type: '100% Free', language: 'English' },
    { stage_label: '3. Hands-On / Practice', title: 'Interactive Developer Roadmaps', provider: 'roadmap.sh', url: 'https://roadmap.sh', resource_type: 'syllabus', cost_type: '100% Free', language: 'English' },
    { stage_label: '1. Foundations', title: 'Harvard CS50 Open Courseware', provider: 'Harvard CS50', url: 'https://cs50.harvard.edu', resource_type: 'course', cost_type: '100% Free', language: 'English' },
  ],
  ai_data: [
    { stage_label: '1. Foundations', title: 'Khan Academy Linear Algebra, Calculus & Probability', provider: 'Khan Academy', url: 'https://www.khanacademy.org', resource_type: 'course', cost_type: '100% Free', language: 'English' },
    { stage_label: '2. Core Syllabus', title: 'Kaggle Learn (Python, SQL, ML & GenAI Labs)', provider: 'Kaggle', url: 'https://www.kaggle.com/learn', resource_type: 'lab', cost_type: '100% Free', language: 'English' },
    { stage_label: '3. Hands-On / Practice', title: 'Practical Deep Learning for Coders', provider: 'fast.ai', url: 'https://www.fast.ai', resource_type: 'course', cost_type: '100% Free', language: 'English' },
    { stage_label: '2. Core Syllabus', title: 'NPTEL AI, Data Science & Statistics', provider: 'NPTEL (IITs)', url: 'https://nptel.ac.in', resource_type: 'course', cost_type: '100% Free', language: 'English' },
  ],
  bio_science: [
    { stage_label: '1. Foundations', title: 'NCERT Class 11–12 Biology & Chemistry (Free PDF)', provider: 'NCERT e-Pathshala', url: 'https://epathshala.ncert.gov.in', resource_type: 'textbook', cost_type: '100% Free', language: 'English / Hindi' },
    { stage_label: '2. Core Syllabus', title: 'SWAYAM Life Sciences, Genetics & Ecology', provider: 'SWAYAM (Govt of India)', url: 'https://swayam.gov.in', resource_type: 'course', cost_type: '100% Free', language: 'English' },
    { stage_label: '3. Hands-On / Practice', title: 'iBiology Open Research Lectures & Lab Protocols', provider: 'iBiology', url: 'https://www.ibiology.org', resource_type: 'archive', cost_type: '100% Free', language: 'English' },
    { stage_label: '2. Core Syllabus', title: 'National Digital Library of India (NDLI) Bio Archives', provider: 'NDLI (IIT Kharagpur)', url: 'https://ndl.iitkgp.ac.in', resource_type: 'archive', cost_type: '100% Free', language: 'English / Multilingual' },
  ],
  phys_earth: [
    { stage_label: '1. Foundations', title: 'PhET Interactive Physics & Chemistry Simulations', provider: 'PhET (CU Boulder)', url: 'https://phet.colorado.edu', resource_type: 'lab', cost_type: '100% Free', language: 'English / Multilingual' },
    { stage_label: '2. Core Syllabus', title: 'MIT OpenCourseWare Physics, Maths & Earth Sciences', provider: 'MIT OCW', url: 'https://ocw.mit.edu', resource_type: 'course', cost_type: '100% Free', language: 'English' },
    { stage_label: '1. Foundations', title: 'NCERT Physics, Chemistry & Geography Textbooks', provider: 'NCERT e-Pathshala', url: 'https://epathshala.ncert.gov.in', resource_type: 'textbook', cost_type: '100% Free', language: 'English / Hindi' },
    { stage_label: '3. Hands-On / Practice', title: 'NDLI Open Research Theses & Exam Papers', provider: 'NDLI (IIT Kharagpur)', url: 'https://ndl.iitkgp.ac.in', resource_type: 'archive', cost_type: '100% Free', language: 'English' },
  ],
  space_geo: [
    { stage_label: '1. Foundations', title: 'NCERT Physics, Maths & Geography Foundations', provider: 'NCERT e-Pathshala', url: 'https://epathshala.ncert.gov.in', resource_type: 'textbook', cost_type: '100% Free', language: 'English / Hindi' },
    { stage_label: '2. Core Syllabus', title: 'ISRO Space Science, Remote Sensing & IIRS Outreach', provider: 'ISRO (Govt of India)', url: 'https://www.isro.gov.in', resource_type: 'course', cost_type: '100% Free', language: 'English' },
    { stage_label: '3. Hands-On / Practice', title: 'NASA Open Science & Earth Observation Data', provider: 'NASA Science', url: 'https://www.nasa.gov', resource_type: 'archive', cost_type: '100% Free', language: 'English' },
    { stage_label: '2. Core Syllabus', title: 'USGS Earth, Water & Geological Open Guides', provider: 'USGS', url: 'https://www.usgs.gov', resource_type: 'archive', cost_type: '100% Free', language: 'English' },
  ],
  agri_env: [
    { stage_label: '1. Foundations', title: 'ICAR Agricultural, Soil & Crop Science Portals', provider: 'ICAR India', url: 'https://icar.org.in', resource_type: 'archive', cost_type: '100% Free', language: 'English / Hindi' },
    { stage_label: '2. Core Syllabus', title: 'SWAYAM Agriculture, Forestry & Environment', provider: 'SWAYAM (Govt of India)', url: 'https://swayam.gov.in', resource_type: 'course', cost_type: '100% Free', language: 'English' },
    { stage_label: '3. Hands-On / Practice', title: 'FAO Open Knowledge Repository & Field Manuals', provider: 'FAO (United Nations)', url: 'https://www.fao.org', resource_type: 'archive', cost_type: '100% Free', language: 'English' },
    { stage_label: '1. Foundations', title: 'eGyanKosh Open Agribusiness & Rural Studies', provider: 'IGNOU eGyanKosh', url: 'https://egyankosh.ac.in', resource_type: 'textbook', cost_type: '100% Free', language: 'English / Hindi' },
  ],
  health: [
    { stage_label: '1. Foundations', title: 'OpenStax Anatomy, Physiology & Biology Textbooks', provider: 'OpenStax (Rice Univ)', url: 'https://openstax.org', resource_type: 'textbook', cost_type: '100% Free', language: 'English' },
    { stage_label: '2. Core Syllabus', title: 'NCERT Biology & DIKSHA Allied Health Modules', provider: 'DIKSHA / NCERT', url: 'https://diksha.gov.in', resource_type: 'course', cost_type: '100% Free', language: 'English / Regional' },
    { stage_label: '3. Hands-On / Practice', title: 'OpenWHO & WHO Public Health Training', provider: 'World Health Organization', url: 'https://www.who.int', resource_type: 'archive', cost_type: '100% Free', language: 'English' },
    { stage_label: '2. Core Syllabus', title: 'SWAYAM Clinical, Nursing & Nutrition Courses', provider: 'SWAYAM (Govt of India)', url: 'https://swayam.gov.in', resource_type: 'course', cost_type: '100% Free', language: 'English' },
  ],
  engg_trades: [
    { stage_label: '1. Foundations', title: 'BharatSkills & NCVET ITI Trade Textbooks (PDF)', provider: 'BharatSkills (DGT Govt of India)', url: 'https://bharatskills.gov.in', resource_type: 'textbook', cost_type: '100% Free', language: 'English / Multilingual' },
    { stage_label: '1. Foundations', title: 'Skill India Digital Hub (Free Skill Courses)', provider: 'Skill India Digital', url: 'https://www.skillindiadigital.gov.in', resource_type: 'course', cost_type: '100% Free', language: 'English / Regional' },
    { stage_label: '2. Core Syllabus', title: 'NPTEL Core Engineering & VLSI Lectures', provider: 'NPTEL (IITs/IISc)', url: 'https://nptel.ac.in', resource_type: 'course', cost_type: '100% Free', language: 'English' },
    { stage_label: '3. Hands-On / Practice', title: 'MIT OpenCourseWare Engineering Labs', provider: 'MIT OCW', url: 'https://ocw.mit.edu', resource_type: 'course', cost_type: '100% Free', language: 'English' },
  ],
  design_media: [
    { stage_label: '1. Foundations', title: 'Figma Design, Typography & UX Free Library', provider: 'Figma', url: 'https://www.figma.com/resource-library', resource_type: 'course', cost_type: '100% Free', language: 'English' },
    { stage_label: '2. Core Syllabus', title: 'SWAYAM Design, Visual Arts & Mass Communication', provider: 'SWAYAM / NPTEL', url: 'https://swayam.gov.in', resource_type: 'course', cost_type: '100% Free', language: 'English' },
    { stage_label: '3. Hands-On / Practice', title: 'Blender Open-Source 3D, VFX & Animation Docs', provider: 'Blender Foundation', url: 'https://www.blender.org', resource_type: 'lab', cost_type: '100% Free', language: 'English' },
    { stage_label: '3. Hands-On / Practice', title: 'Godot Engine Interactive World & Game Docs', provider: 'Godot Engine', url: 'https://godotengine.org', resource_type: 'lab', cost_type: '100% Free', language: 'English' },
  ],
  law_policy: [
    { stage_label: '1. Foundations', title: 'NCERT Political Science, Law & Economics', provider: 'NCERT e-Pathshala', url: 'https://epathshala.ncert.gov.in', resource_type: 'textbook', cost_type: '100% Free', language: 'English / Hindi' },
    { stage_label: '2. Core Syllabus', title: 'SWAYAM Constitutional Law & Public Policy', provider: 'SWAYAM (Govt of India)', url: 'https://swayam.gov.in', resource_type: 'course', cost_type: '100% Free', language: 'English' },
    { stage_label: '3. Hands-On / Practice', title: 'eGyanKosh IGNOU Governance & Social Work PDFs', provider: 'IGNOU eGyanKosh', url: 'https://egyankosh.ac.in', resource_type: 'textbook', cost_type: '100% Free', language: 'English / Hindi' },
    { stage_label: '3. Hands-On / Practice', title: 'NDLI Legal & Constitutional Archives', provider: 'NDLI (IIT Kharagpur)', url: 'https://ndl.iitkgp.ac.in', resource_type: 'archive', cost_type: '100% Free', language: 'English' },
  ],
  business: [
    { stage_label: '1. Foundations', title: 'NCERT Accountancy, Business & Economics PDFs', provider: 'NCERT e-Pathshala', url: 'https://epathshala.ncert.gov.in', resource_type: 'textbook', cost_type: '100% Free', language: 'English / Hindi' },
    { stage_label: '2. Core Syllabus', title: 'SWAYAM Management, Banking & Commerce', provider: 'SWAYAM / IIMs', url: 'https://swayam.gov.in', resource_type: 'course', cost_type: '100% Free', language: 'English' },
    { stage_label: '3. Hands-On / Practice', title: 'Khan Academy Finance, Markets & Macroeconomics', provider: 'Khan Academy', url: 'https://www.khanacademy.org', resource_type: 'course', cost_type: '100% Free', language: 'English' },
    { stage_label: '2. Core Syllabus', title: 'eGyanKosh Co-operatives, Trade & Accounting Books', provider: 'IGNOU eGyanKosh', url: 'https://egyankosh.ac.in', resource_type: 'textbook', cost_type: '100% Free', language: 'English / Hindi' },
  ],
  aviation_mobility: [
    { stage_label: '1. Foundations', title: 'NCERT Physics, Maths & Khan Academy Calculus', provider: 'NCERT e-Pathshala', url: 'https://epathshala.ncert.gov.in', resource_type: 'textbook', cost_type: '100% Free', language: 'English / Hindi' },
    { stage_label: '2. Core Syllabus', title: 'NPTEL Aerospace, Marine & Transportation Engg', provider: 'NPTEL (IITs)', url: 'https://nptel.ac.in', resource_type: 'course', cost_type: '100% Free', language: 'English' },
    { stage_label: '3. Hands-On / Practice', title: 'NCS & Skill India Aviation/Logistics Guides', provider: 'NCS / Skill India', url: 'https://www.ncs.gov.in', resource_type: 'syllabus', cost_type: '100% Free', language: 'English' },
    { stage_label: '2. Core Syllabus', title: 'BharatSkills Marine, Rail & Mechanic Manuals', provider: 'BharatSkills (DGT)', url: 'https://bharatskills.gov.in', resource_type: 'textbook', cost_type: '100% Free', language: 'English / Multilingual' },
  ],
  education_sports: [
    { stage_label: '1. Foundations', title: 'DIKSHA Teacher & Inclusive Education Modules', provider: 'DIKSHA (Govt of India)', url: 'https://diksha.gov.in', resource_type: 'course', cost_type: '100% Free', language: 'English / Regional' },
    { stage_label: '2. Core Syllabus', title: 'NIOS Vocational, Special Ed & Open Schooling', provider: 'NIOS (Govt of India)', url: 'https://www.nios.ac.in', resource_type: 'syllabus', cost_type: '100% Free', language: 'English / Hindi' },
    { stage_label: '3. Hands-On / Practice', title: 'SWAYAM Pedagogy, Fitness & Youth Coaching', provider: 'SWAYAM (Govt of India)', url: 'https://swayam.gov.in', resource_type: 'course', cost_type: '100% Free', language: 'English' },
    { stage_label: '1. Foundations', title: 'NCERT Foundation & NCERT Exemplar Texts', provider: 'NCERT e-Pathshala', url: 'https://epathshala.ncert.gov.in', resource_type: 'textbook', cost_type: '100% Free', language: 'English / Hindi' },
  ],
};

function buildMyths(title, routeType, costTier) {
  if (routeType === 'skill_first' || costTier === 'free') {
    return [
      {
        myth: `You must spend lakhs on private bootcamps or Tier-1 degrees to become a ${title}.`,
        fact: 'Free open educational portals (SWAYAM, NPTEL, BharatSkills, Khan Academy) plus real portfolio work let motivated students enter at minimal cost.',
      },
    ];
  }
  if (routeType === 'research') {
    return [
      {
        myth: `Research careers like ${title} have no funding and don’t pay in India.`,
        fact: 'Top research institutes (IISERs, NISER, CSIR, ICAR, IITs) charge subsidized tuition and offer DST-INSPIRE / JRF fellowships with monthly stipends.',
      },
    ];
  }
  if (routeType === 'diploma_vocational') {
    return [
      {
        myth: `Choosing an ITI or Polytechnic path for ${title} locks you out of higher degrees.`,
        fact: 'Vocational ITI & Diploma tracks let you earn early via NAPS apprenticeships AND enter 2nd-year engineering/diploma via lateral entry.',
      },
    ];
  }
  return [
    {
      myth: `Only expensive private colleges lead to ${title}.`,
      fact: 'Government universities, central institutions (via CUET/JEE/NEET/CLAT), and state scholarships (NSP/SVMCM/MahaDBT) make quality education affordable.',
    },
  ];
}

/**
 * Domain-accurate career record builder with regional + global roadmaps and 100% free OER syllabus links.
 */
export function makeCareer(def) {
  const baseResources = RESOURCE_CATALOG[def.resGroup] || RESOURCE_CATALOG.software;
  const resources = def.extraResources ? [...baseResources.slice(0, 3), ...def.extraResources] : baseResources;
  const isNiche = def.isNiche ?? 1;
  const remote = def.remote ?? 0;
  const earnWhileLearn = def.earnWhileLearn ?? (def.routeType === 'skill_first' || def.routeType === 'diploma_vocational' ? 1 : 0);

  const indiaSteps =
    def.routeType === 'skill_first'
      ? [
          `After Class 10: Choose ${def.stream11_12 || 'any Class 11–12 stream or Polytechnic Diploma'} while building fundamentals.`,
          `Master core syllabus (${def.syllabus}) using 100% free portals (${resources[0].provider}, ${resources[1].provider}).`,
          `Build 3–4 verifiable public projects or case portfolios and pursue an affordable Govt/Open degree (IGNOU/CUET/State Univ) if needed.`,
          `Apply for paid apprenticeships, remote internships, or entry roles in ${def.title}.`,
        ]
      : def.routeType === 'diploma_vocational'
        ? [
            `After Class 10: Enroll in Govt ITI / 3-year State Polytechnic Diploma or Skill India Digital Hub (SIDH) program aligned with ${def.title}.`,
            `Master hands-on workshop safety, tools, and official NCVET/DGT syllabus (${def.syllabus}).`,
            `Join paid NAPS apprenticeship or industry roles—with optional lateral entry to higher Diploma/B.Tech.`,
          ]
        : def.routeType === 'research'
          ? [
              `Class 11–12: Choose ${def.stream11_12 || 'Science (PCM/PCB)'} with strong conceptual NCERT mastery.`,
              `Appear for national/state entrances (${def.syllabus}) for IISERs, NISER, Central/State Universities.`,
              `Apply for DST INSPIRE-SHE or state merit scholarships (SVMCM/NSP/MahaDBT) during B.Sc./BS-MS.`,
              `Clear CSIR-NET / GATE / JEST for funded PhD & scientist positions in ${def.title}.`,
            ]
          : [
              `Class 11–12: Take ${def.stream11_12 || 'the relevant academic stream'} and build strong NCERT foundations.`,
              `Qualify required entrance / university admission (${def.syllabus}).`,
              `Complete accredited undergraduate/professional degree at a Government or scholarship-supported college.`,
              `Complete supervised internships, licensing (if applicable), and specialized projects to launch in ${def.title}.`,
            ];

  const globalSteps = [
    `High School / Secondary: Build core foundations in ${def.syllabus} using free OERs (${resources[0].provider}).`,
    def.routeType === 'skill_first'
      ? `Complete self-paced projects and open-source/public portfolio work in ${def.title}.`
      : `Complete accredited vocational diploma, Bachelor's, or Master's degree in ${def.title}.`,
    `Gain supervised internships, lab experience, or international credentials for global roles.`,
  ];

  return {
    slug: def.slug,
    title: def.title,
    category: def.category,
    is_niche: isNiche,
    remote_friendly: remote,
    earn_while_learn: earnWhileLearn,
    summary: def.summary,
    daily_reality: def.daily,
    myths_vs_facts: buildMyths(def.title, def.routeType, def.costTier),
    interest_tags: def.tags,
    try_it_week: def.tryWeek,
    translations: {},
    paths: [
      {
        country_code: 'IN',
        region_code: 'ALL',
        entry_stage: def.entryStage || 'after_10th',
        route_type: def.routeType,
        route_title: `India ${def.routeType === 'skill_first' ? 'Skill-First & Affordable Degree' : def.routeType === 'diploma_vocational' ? 'ITI / Polytechnic / SIDH' : def.routeType === 'research' ? 'Funded Research' : 'Accredited Degree'} Route`,
        steps: indiaSteps,
        syllabus_focus: def.syllabus,
        duration_months: def.months,
        cost_tier: def.costTier,
        fee_estimate_local: def.feeLocal,
        source_url: def.sourceUrl || resources[0].url,
      },
      {
        country_code: 'GLOBAL',
        region_code: 'ALL',
        entry_stage: def.routeType === 'skill_first' ? 'any' : 'after_12th',
        route_type: def.routeType,
        route_title: `Global ${def.title} Pathway`,
        steps: globalSteps,
        syllabus_focus: def.syllabus,
        duration_months: Math.max(12, def.months - 6),
        cost_tier: def.costTier === 'free' ? 'free' : 'moderate',
        fee_estimate_local: def.costTier === 'free' ? '$0 using open resources' : 'Varies by country (scholarships/grants available)',
        source_url: resources[1]?.url || resources[0].url,
      },
    ],
    resources,
    stories: [],
  };
}
