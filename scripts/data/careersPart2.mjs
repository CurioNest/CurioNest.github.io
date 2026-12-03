export const careersPart2 = [
  {
    slug: 'doctor-mbbs-physician',
    title: 'Medical Doctor (MBBS / Physician)',
    category: 'Healthcare & Life Sciences',
    is_niche: 0,
    remote_friendly: 0,
    summary:
      'Diagnose and treat patients across hospitals, clinics, or public health—combining deep clinical science with patient care.',
    daily_reality:
      'Long hospital shifts, OPD consultations, reading diagnostic labs, continuous medical studying, and high-stakes teamwork.',
    myths_vs_facts: [
      {
        myth: 'MBBS always costs ₹70+ lakhs.',
        fact: 'Government medical colleges (like Medical College Kolkata, NRS, AIIMS) charge very low tuition (often ₹5,000–₹15,000/yr); private colleges are expensive.'
      }
    ],
    interest_tags: ['helping-health', 'lab-research', 'science-discovery'],
    try_it_week:
      'Read NCERT Class 11 Human Physiology chapters on e-Pathshala and shadow/interview a local clinic doctor if possible.',
    translations: {
      bn: { title: 'চিকিৎসক (এমবিবিএস ডাক্তার)', summary: 'রোগ নির্ণয় ও চিকিৎসা সেবা প্রদান—সরকারি বা বেসরকারি মেডিক্যাল কলেজে পড়াশোনা।' },
      hi: { title: 'चिकित्सक (एमबीबीएस डॉक्टर)', summary: 'रोग निदान और मरीजों का इलाज—सरकारी या निजी मेडिकल कॉलेज से शिक्षा।' }
    },
    paths: [
      {
        country_code: 'IN',
        region_code: 'IN-WB',
        entry_stage: 'after_10th',
        route_type: 'degree',
        route_title: 'West Bengal / India NEET-UG → Govt Medical College Route',
        steps: [
          'Class 11–12: Science with Physics, Chemistry, Biology (PCB).',
          'Master NCERT Biology, Chemistry & Physics thoroughly for NEET-UG.',
          'Qualify NEET-UG → State Quota (85% in WB via WBMCC) or All India Quota (15% via MCC).',
          '5.5 years MBBS (4.5 yrs study + 1 yr paid internship) → Optional MD/MS via NEET-PG / INI-CET.'
        ],
        syllabus_focus: 'NCERT Class 11–12 Physics, Chemistry, Biology (Botany & Zoology).',
        duration_months: 66,
        cost_tier: 'low_govt',
        fee_estimate_local: '₹5,000 – ₹15,000/yr Govt Medical College (₹10L–₹20L/yr Private)',
        source_url: 'https://neet.nta.nic.in'
      },
      {
        country_code: 'GLOBAL',
        region_code: 'ALL',
        entry_stage: 'after_12th',
        route_type: 'degree',
        route_title: 'Global Pre-Med / MBBS Medical Track',
        steps: [
          'High School Biology & Chemistry → Country medical entrance (MCAT/UCAT/BMAT/NEET).',
          '5–6 year MBBS or 4-yr Pre-Med + 4-yr MD.',
          'Complete residency & medical licensing exam.'
        ],
        syllabus_focus: 'Anatomy, Physiology, Biochemistry, Pathology, Clinical Medicine.',
        duration_months: 72,
        cost_tier: 'high',
        fee_estimate_local: 'Varies sharply by country (Public vs Private)',
        source_url: 'https://openstax.org'
      }
    ],
    resources: [
      {
        stage_label: '1. Foundations',
        title: 'NCERT Class 11 & 12 PCB Textbooks',
        provider: 'NCERT e-Pathshala',
        url: 'https://epathshala.ncert.gov.in',
        resource_type: 'textbook',
        cost_type: '100% Free',
        language: 'English / Hindi'
      },
      {
        stage_label: '2. Core Syllabus',
        title: 'DIKSHA NEET & Board Practice Modules',
        provider: 'DIKSHA (Govt of India)',
        url: 'https://diksha.gov.in',
        resource_type: 'course',
        cost_type: '100% Free',
        language: 'English / Regional'
      }
    ],
    stories: []
  },
  {
    slug: 'clinical-psychologist',
    title: 'Clinical & Counseling Psychologist',
    category: 'Healthcare & Life Sciences',
    is_niche: 1,
    remote_friendly: 1,
    summary:
      'Support mental health through therapy, psychological assessment, cognitive research, and school/hospital counseling.',
    daily_reality:
      'Active listening in therapy sessions, administering standardized mental health assessments, documenting progress notes, and ongoing supervision.',
    myths_vs_facts: [
      {
        myth: 'Psychology requires Science/Biology in Class 11–12.',
        fact: 'In India and globally, Arts/Humanities, Commerce, and Science students can all take B.A./B.Sc. Psychology.'
      }
    ],
    interest_tags: ['helping-health', 'law-society', 'lab-research'],
    try_it_week:
      'Read NCERT Class 11 Psychology textbook chapters for free on e-Pathshala to see if human behavior & brain science excites you.',
    translations: {},
    paths: [
      {
        country_code: 'IN',
        region_code: 'ALL',
        entry_stage: 'after_10th',
        route_type: 'degree',
        route_title: 'India B.A./B.Sc. Psychology → RCI Clinical Track',
        steps: [
          'Class 11–12: Any stream (Psychology elective helpful, not mandatory).',
          'B.A. / B.Sc. Psychology (3–4 yrs via CUET or State Universities like CU, DU, TISS).',
          'M.A. / M.Sc. Clinical or Counseling Psychology (2 yrs).',
          'For Clinical Psychologist license: RCI-approved M.Phil / Psy.D Clinical Psychology (NIMHANS, CIP Ranchi, IHBAS, CU).'
        ],
        syllabus_focus: 'Cognitive Psychology, Abnormal Psychology, Research Methods, Statistics, Counseling Ethics.',
        duration_months: 84,
        cost_tier: 'low_govt',
        fee_estimate_local: '₹5,000 – ₹30,000/yr Govt Universities',
        source_url: 'https://swayam.gov.in'
      },
      {
        country_code: 'GLOBAL',
        region_code: 'ALL',
        entry_stage: 'after_12th',
        route_type: 'degree',
        route_title: 'Global Mental Health & Behavioral Science Track',
        steps: [
          'B.A./B.S. Psychology + Statistics.',
          'Master’s or Doctorate in Clinical/Counseling Psychology with supervised clinical hours.'
        ],
        syllabus_focus: 'Neuropsychology, Psychotherapy Modalities, Psychometrics.',
        duration_months: 72,
        cost_tier: 'moderate',
        fee_estimate_local: 'Varies by country',
        source_url: 'https://openstax.org'
      }
    ],
    resources: [
      {
        stage_label: '1. Foundations',
        title: 'NCERT Class 11 & 12 Psychology Textbooks',
        provider: 'NCERT e-Pathshala',
        url: 'https://epathshala.ncert.gov.in',
        resource_type: 'textbook',
        cost_type: '100% Free',
        language: 'English / Hindi'
      },
      {
        stage_label: '2. Core Syllabus',
        title: 'SWAYAM / NPTEL Psychology Courses',
        provider: 'SWAYAM',
        url: 'https://swayam.gov.in',
        resource_type: 'course',
        cost_type: '100% Free',
        language: 'English'
      }
    ],
    stories: []
  },
  {
    slug: 'pharmacist-drug-researcher',
    title: 'Pharmacist & Drug Discovery Researcher',
    category: 'Healthcare & Life Sciences',
    is_niche: 1,
    remote_friendly: 0,
    summary:
      'Formulate safe medicines, run clinical drug trials, ensure pharmaceutical quality, or discover new therapeutic molecules.',
    daily_reality:
      'Organic synthesis, analytical testing (HPLC/spectrometry), regulatory compliance documentation, and formulation trials.',
    myths_vs_facts: [
      {
        myth: 'B.Pharm graduates only run medicine shops.',
        fact: 'Pharmaceutical R&D, regulatory affairs, clinical trial management, and biopharma QA offer strong research and industry careers worldwide.'
      }
    ],
    interest_tags: ['lab-research', 'helping-health', 'science-discovery'],
    try_it_week:
      'Explore how medicines work on Khan Academy Health & Medicine and read Organic Chemistry basics on OpenStax.',
    translations: {},
    paths: [
      {
        country_code: 'IN',
        region_code: 'IN-WB',
        entry_stage: 'after_10th',
        route_type: 'degree',
        route_title: 'West Bengal / India D.Pharm or B.Pharm → NIPER GPAT Track',
        steps: [
          'Class 11–12: PCM or PCB (or 2-yr D.Pharm after 12th).',
          'Appear for WBJEE (for Jadavpur University B.Pharm!) or state pharmacy entrance.',
          'Complete 4-yr B.Pharm → Qualify GPAT → M.Pharm / MS Pharm at NIPER (with monthly stipend).'
        ],
        syllabus_focus: 'Organic & Medicinal Chemistry, Pharmacology, Pharmaceutics, Biochemistry.',
        duration_months: 48,
        cost_tier: 'low_govt',
        fee_estimate_local: '₹5,000 – ₹30,000/yr Govt (JU/State); ₹90k+/yr Private',
        source_url: 'https://swayam.gov.in'
      },
      {
        country_code: 'GLOBAL',
        region_code: 'ALL',
        entry_stage: 'after_12th',
        route_type: 'degree',
        route_title: 'Global Pharmaceutical Sciences Track',
        steps: [
          'B.S. Pharmaceutical Sciences or Chemistry.',
          'M.S./PhD in Medicinal Chemistry or Clinical Pharmacology.'
        ],
        syllabus_focus: 'Pharmacokinetics, Drug Design, Clinical Trials.',
        duration_months: 60,
        cost_tier: 'moderate',
        fee_estimate_local: 'Varies by country',
        source_url: 'https://openstax.org'
      }
    ],
    resources: [
      {
        stage_label: '1. Foundations',
        title: 'NCERT Chemistry Class 11–12',
        provider: 'NCERT e-Pathshala',
        url: 'https://epathshala.ncert.gov.in',
        resource_type: 'textbook',
        cost_type: '100% Free',
        language: 'English / Hindi'
      },
      {
        stage_label: '2. Core Syllabus',
        title: 'SWAYAM Pharmacy & Medicinal Chemistry',
        provider: 'SWAYAM',
        url: 'https://swayam.gov.in',
        resource_type: 'course',
        cost_type: '100% Free',
        language: 'English'
      }
    ],
    stories: []
  },
  {
    slug: 'physiotherapist-sports-rehab',
    title: 'Physiotherapist & Sports Rehab Specialist',
    category: 'Healthcare & Life Sciences',
    is_niche: 1,
    remote_friendly: 0,
    summary:
      'Help athletes, accident survivors, and chronic-pain patients recover movement and strength without surgery.',
    daily_reality:
      'Hands-on manual therapy, gait and posture biomechanics analysis, designing custom rehab exercise plans, and tracking mobility recovery.',
    myths_vs_facts: [
      {
        myth: 'Physiotherapy is just simple massage.',
        fact: 'BPT is a rigorous 4.5-year clinical medical degree covering human anatomy, neurology, orthopedics, and biomechanics.'
      }
    ],
    interest_tags: ['helping-health', 'sports-movement', 'science-discovery'],
    try_it_week:
      'Learn musculoskeletal anatomy fundamentals for free on Khan Academy and OpenStax Anatomy & Physiology.',
    translations: {},
    paths: [
      {
        country_code: 'IN',
        region_code: 'ALL',
        entry_stage: 'after_10th',
        route_type: 'degree',
        route_title: 'India PCB → BPT (Bachelor of Physiotherapy) Track',
        steps: [
          'Class 11–12: Science with Biology (PCB).',
          'Appear for JENPAS-UG (West Bengal) or state/national BPT admissions (NIOH Kolkata, NIRTAR, IP University, etc.).',
          'Complete 4.5-year BPT (4 yrs + 6 months clinical internship) → Optional MPT Sports/Neuro.'
        ],
        syllabus_focus: 'Human Anatomy, Physiology, Biomechanics, Exercise Therapy, Orthopedics, Neurology.',
        duration_months: 54,
        cost_tier: 'low_govt',
        fee_estimate_local: '₹15,000 – ₹40,000/yr Govt Institutes (e.g., NIOH); ₹80k–₹1.5L/yr Private',
        source_url: 'https://openstax.org'
      },
      {
        country_code: 'GLOBAL',
        region_code: 'ALL',
        entry_stage: 'after_12th',
        route_type: 'degree',
        route_title: 'Global Physiotherapy / Kinesiology Track',
        steps: [
          'B.Sc. Physiotherapy or Kinesiology + Master/DPT.',
          'Complete clinical licensing in target country.'
        ],
        syllabus_focus: 'Kinesiology, Musculoskeletal Rehab, Neuro-rehab.',
        duration_months: 48,
        cost_tier: 'moderate',
        fee_estimate_local: 'Varies by country',
        source_url: 'https://www.khanacademy.org'
      }
    ],
    resources: [
      {
        stage_label: '1. Foundations',
        title: 'OpenStax Anatomy & Physiology (Free Textbook)',
        provider: 'OpenStax',
        url: 'https://openstax.org',
        resource_type: 'textbook',
        cost_type: '100% Free',
        language: 'English'
      },
      {
        stage_label: '2. Core Syllabus',
        title: 'Khan Academy Health & Medicine',
        provider: 'Khan Academy',
        url: 'https://www.khanacademy.org',
        resource_type: 'course',
        cost_type: '100% Free',
        language: 'English'
      }
    ],
    stories: []
  },
  {
    slug: 'nutritionist-sports-scientist',
    title: 'Clinical Nutritionist & Sports Scientist',
    category: 'Healthcare & Life Sciences',
    is_niche: 1,
    remote_friendly: 1,
    summary:
      'Use biochemistry, metabolic science, and diet planning to prevent disease, support hospital recovery, and optimize athletic performance.',
    daily_reality:
      'Analyzing blood biomarkers and dietary intake, creating evidence-based nutrition plans, busting fad-diet myths, and counseling clients.',
    myths_vs_facts: [
      {
        myth: 'Anyone with a weekend gym certificate is a clinical nutritionist.',
        fact: 'Certified clinical dietitians (Registered Dietitian / RD) study biochemistry and clinical physiology through accredited B.Sc./M.Sc. programs.'
      }
    ],
    interest_tags: ['helping-health', 'sports-movement', 'lab-research'],
    try_it_week:
      'Explore SWAYAM Food & Nutrition courses and learn how macronutrients and micronutrients work scientifically.',
    translations: {},
    paths: [
      {
        country_code: 'IN',
        region_code: 'ALL',
        entry_stage: 'after_10th',
        route_type: 'degree',
        route_title: 'India B.Sc. Food & Nutrition → Registered Dietitian (RD) Track',
        steps: [
          'Class 11–12: Biology/Chemistry/Home Science (PCB recommended).',
          'B.Sc. Food & Nutrition / Clinical Nutrition & Dietetics (CUET / State Universities).',
          'M.Sc. Clinical Nutrition + 6-month hospital internship → Clear RD Exam (Indian Dietetic Association).'
        ],
        syllabus_focus: 'Human Physiology, Nutritional Biochemistry, Therapeutic Diets, Food Microbiology.',
        duration_months: 60,
        cost_tier: 'low_govt',
        fee_estimate_local: '₹5,000 – ₹30,000/yr Govt Colleges',
        source_url: 'https://swayam.gov.in'
      },
      {
        country_code: 'GLOBAL',
        region_code: 'ALL',
        entry_stage: 'after_12th',
        route_type: 'degree',
        route_title: 'Global Dietetics & Exercise Science Track',
        steps: [
          'B.S. Nutrition Science or Sports Science.',
          'Supervised clinical/sports internship & credentialing.'
        ],
        syllabus_focus: 'Metabolism, Sports Physiology, Clinical Nutrition.',
        duration_months: 48,
        cost_tier: 'moderate',
        fee_estimate_local: 'Varies by country',
        source_url: 'https://openstax.org'
      }
    ],
    resources: [
      {
        stage_label: '1. Foundations',
        title: 'SWAYAM Food, Nutrition & Health Courses',
        provider: 'SWAYAM',
        url: 'https://swayam.gov.in',
        resource_type: 'course',
        cost_type: '100% Free',
        language: 'English'
      },
      {
        stage_label: '2. Core Syllabus',
        title: 'NDLI Nutrition & Biochemistry Library',
        provider: 'NDLI',
        url: 'https://ndl.iitkgp.ac.in',
        resource_type: 'archive',
        cost_type: '100% Free',
        language: 'English'
      }
    ],
    stories: []
  },
  {
    slug: 'ui-ux-product-designer',
    title: 'UI/UX & Digital Product Designer',
    category: 'Creative & Design',
    is_niche: 1,
    remote_friendly: 1,
    summary:
      'Design intuitive, accessible mobile apps and websites by researching user behavior, sketching wireframes, and crafting visual interfaces.',
    daily_reality:
      'Interviewing users, mapping flows in Figma, testing prototypes with real people, fixing confusing screens, and working with software engineers.',
    myths_vs_facts: [
      {
        myth: 'UI/UX is only about making pretty colors and logos.',
        fact: 'UX is 60% user psychology, accessibility, and problem-solving—and anyone from Arts, Commerce, or Science can excel.'
      }
    ],
    interest_tags: ['art-design', 'problem-solving', 'self-taught-friendly'],
    try_it_week:
      'Open Figma (free for students) and redesign 2 screens of a local school or bus-ticket app to make them easier for your parents to use.',
    translations: {},
    paths: [
      {
        country_code: 'IN',
        region_code: 'ALL',
        entry_stage: 'after_10th',
        route_type: 'skill_first',
        route_title: 'India B.Des (UCEED/NID) OR Self-Taught Portfolio Track',
        steps: [
          'Class 11–12: Any stream! (Drawing, observation, and logical thinking matter most).',
          'Option A (Top Govt Design): Prepare for UCEED (IITs) & NID DAT for B.Des.',
          'Option B (Zero-Cost Skill Track): Any affordable UG degree + master Figma, UX research, accessibility, and build 3 real case studies.'
        ],
        syllabus_focus: 'Design Thinking, Typography, Color & Layout, Figma Prototyping, Usability Testing.',
        duration_months: 24,
        cost_tier: 'free',
        fee_estimate_local: '₹0 (Self-taught + free Figma) or ₹20k–₹2L/yr at IIT/NID',
        source_url: 'https://www.figma.com/resource-library'
      },
      {
        country_code: 'GLOBAL',
        region_code: 'ALL',
        entry_stage: 'any',
        route_type: 'skill_first',
        route_title: 'Global Portfolio-First Product Design Track',
        steps: [
          'Learn UX principles via Figma Resource Library & free Interaction Design guides.',
          'Publish 3 deep problem-solving case studies (redesigns + real user tests).',
          'Apply for remote product design internships.'
        ],
        syllabus_focus: 'User Research, Wireframing, Design Systems, Accessibility (WCAG).',
        duration_months: 12,
        cost_tier: 'free',
        fee_estimate_local: '$0 (Figma free tier + open resources)',
        source_url: 'https://www.figma.com/resource-library'
      }
    ],
    resources: [
      {
        stage_label: '1. Foundations',
        title: 'Figma Design & UX Resource Library',
        provider: 'Figma',
        url: 'https://www.figma.com/resource-library',
        resource_type: 'course',
        cost_type: '100% Free',
        language: 'English'
      },
      {
        stage_label: '2. Core Syllabus',
        title: 'NPTEL Interaction Design & Ergonomics',
        provider: 'NPTEL (IITs)',
        url: 'https://nptel.ac.in',
        resource_type: 'course',
        cost_type: '100% Free',
        language: 'English'
      }
    ],
    stories: []
  },
  {
    slug: 'industrial-product-designer',
    title: 'Industrial & Hardware Product Designer',
    category: 'Creative & Design',
    is_niche: 1,
    remote_friendly: 0,
    summary:
      'Design everyday physical objects—from ergonomic prosthetics, solar lamps, and EV scooters to medical devices and sustainable packaging.',
    daily_reality:
      'Sketching concepts, building foam/cardboard mockups, 3D CAD modeling, material testing, and working with manufacturing engineers.',
    myths_vs_facts: [
      {
        myth: 'Industrial design is just fine-art sketching.',
        fact: 'It blends sketching, ergonomics, materials science, manufacturing physics, and empathy for real users.'
      }
    ],
    interest_tags: ['art-design', 'machines-hardware', 'problem-solving'],
    try_it_week:
      'Sketch 5 improvements to a school backpack or water bottle, then try modeling one in free Blender or FreeCAD.',
    translations: {},
    paths: [
      {
        country_code: 'IN',
        region_code: 'ALL',
        entry_stage: 'after_10th',
        route_type: 'degree',
        route_title: 'India UCEED / NID DAT → B.Des Industrial Design Track',
        steps: [
          'Class 11–12: Any stream (PCM opens all IIT B.Des seats too).',
          'Prepare sketching, spatial visualization & design aptitude for UCEED / NID DAT.',
          'Complete 4-year B.Des in Industrial / Product Design → Hardware, Mobility, or Medical Device firms.'
        ],
        syllabus_focus: 'Perspective Sketching, Spatial Reasoning, Materials & Manufacturing, CAD, Ergonomics.',
        duration_months: 48,
        cost_tier: 'moderate',
        fee_estimate_local: '₹1L – ₹3.5L/yr at IITs/NID (scholarships available for low income)',
        source_url: 'https://nptel.ac.in'
      },
      {
        country_code: 'GLOBAL',
        region_code: 'ALL',
        entry_stage: 'after_12th',
        route_type: 'degree',
        route_title: 'Global Industrial Design & CAD Track',
        steps: [
          'Build a physical + CAD sketch portfolio.',
          'B.Des / B.S. Industrial Design.',
          'Intern at hardware, consumer tech, or sustainable packaging studios.'
        ],
        syllabus_focus: 'CAD, Prototyping, Sustainable Materials, Human Factors.',
        duration_months: 48,
        cost_tier: 'moderate',
        fee_estimate_local: 'Varies by country',
        source_url: 'https://www.blender.org'
      }
    ],
    resources: [
      {
        stage_label: '1. Foundations',
        title: 'NPTEL Product Design & Manufacturing',
        provider: 'NPTEL',
        url: 'https://nptel.ac.in',
        resource_type: 'course',
        cost_type: '100% Free',
        language: 'English'
      },
      {
        stage_label: '3. Hands-On / Practice',
        title: 'Blender 3D Modeling & Rendering',
        provider: 'Blender Foundation',
        url: 'https://www.blender.org',
        resource_type: 'lab',
        cost_type: '100% Free',
        language: 'English'
      }
    ],
    stories: []
  },
  {
    slug: 'animator-vfx-filmmaker',
    title: '3D Animator, VFX & Indie Filmmaker',
    category: 'Creative & Design',
    is_niche: 1,
    remote_friendly: 1,
    summary:
      'Bring stories to life through 2D/3D character animation, film visual effects, motion graphics, and educational/scientific visualization.',
    daily_reality:
      'Storyboarding, 3D modeling/rigging/lighting in Blender, frame-by-frame motion polishing, rendering, and editing sound + video.',
    myths_vs_facts: [
      {
        myth: 'You must pay ₹3–5 lakh to private animation institutes to get started.',
        fact: 'Blender is 100% free and open source (used by major studios), and a strong showreel matters far more than an expensive certificate.'
      }
    ],
    interest_tags: ['art-design', 'storytelling-media', 'self-taught-friendly'],
    try_it_week:
      'Download Blender (free) and animate a bouncing ball or 3D donut tutorial to learn keyframe timing.',
    translations: {},
    paths: [
      {
        country_code: 'IN',
        region_code: 'ALL',
        entry_stage: 'after_10th',
        route_type: 'skill_first',
        route_title: 'India Free Blender Showreel + B.Des/B.Sc. Animation Track',
        steps: [
          'Class 11–12: Any stream.',
          'Learn the 12 Principles of Animation, Blender (3D), Krita (2D), and DaVinci Resolve (Free editing/compositing).',
          'Option A: UCEED/NID for B.Des Animation. Option B: Any affordable degree + build a 60-second killer showreel.',
          'Apply to animation/VFX studios, edtech, gaming, or global freelance.'
        ],
        syllabus_focus: '12 Principles of Animation, Storyboarding, 3D Modeling, Lighting, Compositing.',
        duration_months: 24,
        cost_tier: 'free',
        fee_estimate_local: '₹0 using Blender, Krita & DaVinci Resolve (or Govt Design Degree)',
        source_url: 'https://www.blender.org'
      },
      {
        country_code: 'GLOBAL',
        region_code: 'ALL',
        entry_stage: 'any',
        route_type: 'skill_first',
        route_title: 'Global Open-Source Animation Showreel Track',
        steps: [
          'Master Blender + Krita + storyboarding.',
          'Create 3 short animated scenes showing weight, acting, and lighting.',
          'Publish showreel & pitch indie/remote studios.'
        ],
        syllabus_focus: 'Character Rigging, Keyframe Timing, Cinematography, VFX Compositing.',
        duration_months: 18,
        cost_tier: 'free',
        fee_estimate_local: '$0 (100% open-source tools)',
        source_url: 'https://www.blender.org'
      }
    ],
    resources: [
      {
        stage_label: '1. Foundations',
        title: 'Blender Open Source 3D & Animation Suite + Docs',
        provider: 'Blender Foundation',
        url: 'https://www.blender.org',
        resource_type: 'lab',
        cost_type: '100% Free',
        language: 'English'
      },
      {
        stage_label: '2. Core Syllabus',
        title: 'SWAYAM Animation & Visual Media Courses',
        provider: 'SWAYAM',
        url: 'https://swayam.gov.in',
        resource_type: 'course',
        cost_type: '100% Free',
        language: 'English'
      }
    ],
    stories: []
  },
  {
    slug: 'technical-writer-science-communicator',
    title: 'Technical Writer & Science Communicator',
    category: 'Creative & Design',
    is_niche: 1,
    remote_friendly: 1,
    summary:
      'Translate complex science, medicine, software APIs, and research into crystal-clear docs, explainers, videos, and public knowledge.',
    daily_reality:
      'Interviewing engineers/scientists, testing software or reading research papers, writing structured guides, creating diagrams, and editing for clarity.',
    myths_vs_facts: [
      {
        myth: 'Writing careers don’t pay well or have no tech future.',
        fact: 'Senior technical writers and medical/science communicators earn strong remote salaries worldwide—especially as AI & software docs grow.'
      }
    ],
    interest_tags: ['storytelling-media', 'science-discovery', 'coding-building', 'self-taught-friendly'],
    try_it_week:
      'Pick a scientific topic or software tool you just learned and write a 500-word beginner guide with 1 simple diagram.',
    translations: {},
    paths: [
      {
        country_code: 'GLOBAL',
        region_code: 'ALL',
        entry_stage: 'any',
        route_type: 'skill_first',
        route_title: 'Global Open Docs & Science Writing Track',
        steps: [
          'Any stream (English clarity + curiosity in tech or science).',
          'Learn Markdown, Git, API docs basics (MDN/Google Tech Writing free courses).',
          'Contribute docs to open-source projects (Google Season of Docs!) or write verified science explainers.'
        ],
        syllabus_focus: 'Information Architecture, Plain Language Editing, Markdown/Git, Scientific Literacy.',
        duration_months: 12,
        cost_tier: 'free',
        fee_estimate_local: '$0 (100% free open-source portfolio)',
        source_url: 'https://developer.mozilla.org'
      },
      {
        country_code: 'IN',
        region_code: 'ALL',
        entry_stage: 'after_10th',
        route_type: 'degree',
        route_title: 'India Science/Arts/CS Degree + Documentation Track',
        steps: [
          'Class 11–12: Any stream.',
          'B.Sc. / B.A. English / Mass Comm / BCA / B.Tech.',
          'Build a public portfolio of 5 tutorials/API guides or science summaries.'
        ],
        syllabus_focus: 'Technical Communication, Domain Basics (Software or Life Sciences), Editing.',
        duration_months: 36,
        cost_tier: 'low_govt',
        fee_estimate_local: '₹5,000 – ₹25,000/yr Govt Colleges',
        source_url: 'https://swayam.gov.in'
      }
    ],
    resources: [
      {
        stage_label: '1. Foundations',
        title: 'SWAYAM Technical English & Communication',
        provider: 'SWAYAM / NPTEL',
        url: 'https://swayam.gov.in',
        resource_type: 'course',
        cost_type: '100% Free',
        language: 'English'
      },
      {
        stage_label: '2. Core Syllabus',
        title: 'MDN Contributing to Open Technical Documentation',
        provider: 'Mozilla (MDN)',
        url: 'https://developer.mozilla.org',
        resource_type: 'syllabus',
        cost_type: '100% Free',
        language: 'English'
      }
    ],
    stories: []
  },
  {
    slug: 'sound-designer-audio-engineer',
    title: 'Sound Designer & Audio Engineer',
    category: 'Creative & Design',
    is_niche: 1,
    remote_friendly: 1,
    summary:
      'Craft film/game soundscapes, acoustic spaces, music production, podcasts, and spatial audio using physics of sound and DAWs.',
    daily_reality:
      'Recording foley/field audio, mixing & mastering tracks in digital audio workstations, cleaning dialogue noise, and syncing sound to games/video.',
    myths_vs_facts: [
      {
        myth: 'Audio engineering is only for Bollywood singers.',
        fact: 'Games, apps, films, podcasts, AR/VR, and acoustics companies all need skilled sound designers.'
      }
    ],
    interest_tags: ['art-design', 'storytelling-media', 'machines-hardware', 'self-taught-friendly'],
    try_it_week:
      'Download Audacity or Cakewalk/LMMS (free) and design the sound effects for a 30-second silent video clip using household objects.',
    translations: {},
    paths: [
      {
        country_code: 'IN',
        region_code: 'ALL',
        entry_stage: 'after_10th',
        route_type: 'diploma_vocational',
        route_title: 'India FTII/SRFTI/Free-DAW Audio Track',
        steps: [
          'Class 11–12: Any stream (Physics acoustics helpful for premier film institutes!).',
          'Practice recording, EQ, compression, and mixing with free Audacity/Reaper.',
          'Target SRFTI (Kolkata!) or FTII (Pune) Sound Recording & Design OR build a game/podcast freelance portfolio.'
        ],
        syllabus_focus: 'Acoustics Physics, Signal Flow, Microphones, Mixing/Mastering, Game Audio.',
        duration_months: 24,
        cost_tier: 'free',
        fee_estimate_local: '₹0 self-taught DAWs; ₹30k–₹80k/yr at Govt Film Institutes (SRFTI/FTII)',
        source_url: 'https://swayam.gov.in'
      },
      {
        country_code: 'GLOBAL',
        region_code: 'ALL',
        entry_stage: 'any',
        route_type: 'skill_first',
        route_title: 'Global Game & Film Sound Design Track',
        steps: [
          'Master a DAW + FMOD/Wwise (free to learn for indie game audio).',
          'Join indie game jams as the sound designer.',
          'Build a demo reel for remote game/media teams.'
        ],
        syllabus_focus: 'Foley, Synthesis, Spatial Audio, Mixing.',
        duration_months: 18,
        cost_tier: 'free',
        fee_estimate_local: '$0 using free/open audio tools',
        source_url: 'https://ocw.mit.edu'
      }
    ],
    resources: [
      {
        stage_label: '1. Foundations',
        title: 'Khan Academy Sound & Waves Physics',
        provider: 'Khan Academy',
        url: 'https://www.khanacademy.org',
        resource_type: 'course',
        cost_type: '100% Free',
        language: 'English'
      },
      {
        stage_label: '2. Core Syllabus',
        title: 'MIT OCW Music & Acoustics Resources',
        provider: 'MIT OpenCourseWare',
        url: 'https://ocw.mit.edu',
        resource_type: 'course',
        cost_type: '100% Free',
        language: 'English'
      }
    ],
    stories: []
  },
  {
    slug: 'mechanical-civil-engineer',
    title: 'Mechanical / Civil Core Engineer',
    category: 'Engineering & Trades',
    is_niche: 0,
    remote_friendly: 0,
    summary:
      'Design and build bridges, metros, EV powertrains, manufacturing machines, and resilient urban infrastructure.',
    daily_reality:
      'CAD/FEA simulations, structural calculations, site/factory inspections, safety testing, and managing large project teams.',
    myths_vs_facts: [
      {
        myth: 'Core engineering has zero innovation left.',
        fact: 'EVs, bullet/metro rail, green buildings, 3D metal printing, and aerospace manufacturing rely heavily on mechanical & civil engineers.'
      }
    ],
    interest_tags: ['machines-hardware', 'math-logic', 'environment'],
    try_it_week:
      'Watch a free NPTEL Strength of Materials or Engineering Drawing intro lecture and sketch a truss bridge design.',
    translations: {
      bn: { title: 'মেকানিক্যাল / সিভিল ইঞ্জিনিয়ার', summary: 'সেতু, মেট্রো, ইভি এবং আধুনিক যন্ত্রপাতি ও পরিকাঠামো নির্মাণ।' },
      hi: { title: 'मैकेनिकल / सिविल इंजीनियर', summary: 'पुल, मेट्रो, ईवी और आधुनिक मशीनों व बुनियादी ढांचे का निर्माण।' }
    },
    paths: [
      {
        country_code: 'IN',
        region_code: 'IN-WB',
        entry_stage: 'after_10th',
        route_type: 'diploma_vocational',
        route_title: 'West Bengal / India JEXPO Diploma OR WBJEE/JEE → B.Tech',
        steps: [
          'After 10th: Option A — 3-yr Polytechnic Diploma (JEXPO) → Junior Engineer jobs or JELET lateral entry into 2nd yr B.Tech.',
          'Option B — Class 11–12 PCM → WBJEE / JEE Main → Govt Engineering College / JU / NIT / IIT.',
          'Learn AutoCAD/SolidWorks/ANSYS & prepare for GATE/PSU/SSC-JE if aiming for public sector.'
        ],
        syllabus_focus: 'Physics (Mechanics, Thermodynamics), Maths, Engineering Drawing, CAD, Materials.',
        duration_months: 48,
        cost_tier: 'low_govt',
        fee_estimate_local: '₹5,000 – ₹40,000/yr Govt Polytechnic / Govt Engg College',
        source_url: 'https://jeemain.nta.nic.in'
      },
      {
        country_code: 'GLOBAL',
        region_code: 'ALL',
        entry_stage: 'after_12th',
        route_type: 'degree',
        route_title: 'Global Accredited Mechanical/Civil Engineering Track',
        steps: [
          'B.Eng./B.S. Mechanical or Civil Engineering.',
          'Gain CAD/BIM/FEA tool proficiency & site internships.',
          'Obtain professional engineer licensing where required.'
        ],
        syllabus_focus: 'Statics, Dynamics, Fluid Mechanics, Structural Design, Thermodynamics.',
        duration_months: 48,
        cost_tier: 'moderate',
        fee_estimate_local: 'Varies by country',
        source_url: 'https://ocw.mit.edu'
      }
    ],
    resources: [
      {
        stage_label: '1. Foundations',
        title: 'NCERT Class 11–12 Physics & Maths',
        provider: 'NCERT e-Pathshala',
        url: 'https://epathshala.ncert.gov.in',
        resource_type: 'textbook',
        cost_type: '100% Free',
        language: 'English / Hindi'
      },
      {
        stage_label: '2. Core Syllabus',
        title: 'NPTEL Mechanical & Civil Engineering Lectures',
        provider: 'NPTEL',
        url: 'https://nptel.ac.in',
        resource_type: 'course',
        cost_type: '100% Free',
        language: 'English'
      }
    ],
    stories: []
  },
  {
    slug: 'iti-technician-ev-solar',
    title: 'Skilled Technician (ITI / EV / Precision Trades)',
    category: 'Engineering & Trades',
    is_niche: 0,
    remote_friendly: 0,
    summary:
      'Enter the workforce rapidly within 1–2 years after Class 10 as a certified Electrician, EV Mechanic, CNC Machinist, or Fitter.',
    daily_reality:
      'Hands-on diagnostics, wiring, precision assembly, safety compliance, and servicing industrial or EV equipment.',
    myths_vs_facts: [
      {
        myth: 'ITI stops your education forever.',
        fact: 'After a 2-year ITI trade, you can enter 2nd-year Polytechnic Diploma directly (lateral entry) and even build your own service business.'
      }
    ],
    interest_tags: ['machines-hardware', 'problem-solving'],
    try_it_week:
      'Browse Skill India Digital Hub (SIDH) for free 10th-pass certified technical courses near your district.',
    translations: {
      bn: { title: 'দক্ষ টেকনিশিয়ান (আইটিআই / ইভি)', summary: 'দশম শ্রেণির পর দ্রুত হাতে-কলমে কারিগরি প্রশিক্ষণ ও চাকরি।' },
      hi: { title: 'कुशल तकनीशियन (आईटीआई / ईवी)', summary: '10वीं के बाद कम समय में व्यावहारिक तकनीकी प्रशिक्षण और रोजगार।' }
    },
    paths: [
      {
        country_code: 'IN',
        region_code: 'IN-WB',
        entry_stage: 'after_10th',
        route_type: 'diploma_vocational',
        route_title: 'West Bengal / India Govt ITI + Apprenticeship + Lateral Diploma',
        steps: [
          'After Class 10 (Madhyamik/CBSE): Apply to WB State Govt ITI counseling (Electrician, Fitter, Electronics Mechanic, EV Mechanic) or PMKVY on SIDH.',
          'Complete 1–2 year NCVT certified ITI training.',
          'Join paid Apprenticeship (NAPS) at Railways, Metro, Tata Motors, or Power Utilities—or enter 2nd yr Polytechnic via VOCLET.'
        ],
        syllabus_focus: 'Trade Theory, Workshop Calculation & Science, Engineering Drawing, Practical Safety.',
        duration_months: 24,
        cost_tier: 'free',
        fee_estimate_local: '₹1,000 – ₹5,000 total in Govt ITIs (often zero via PMKVY/scholarships)',
        source_url: 'https://www.skillindiadigital.gov.in'
      },
      {
        country_code: 'GLOBAL',
        region_code: 'ALL',
        entry_stage: 'after_10th',
        route_type: 'diploma_vocational',
        route_title: 'Global Vocational Apprenticeship & Trade Track',
        steps: [
          'Enroll in national vocational/apprenticeship college.',
          'Earn paid on-the-job apprentice hours.',
          'Obtain licensed master electrician/EV technician certification.'
        ],
        syllabus_focus: 'Electrical Safety, Diagnostics, Precision Tooling.',
        duration_months: 24,
        cost_tier: 'low_govt',
        fee_estimate_local: 'Often paid during apprenticeship',
        source_url: 'https://www.ncs.gov.in'
      }
    ],
    resources: [
      {
        stage_label: '1. Foundations',
        title: 'Skill India Digital Hub (Free Courses & Centers)',
        provider: 'Ministry of Skill Development (SIDH)',
        url: 'https://www.skillindiadigital.gov.in',
        resource_type: 'course',
        cost_type: '100% Free',
        language: 'English / Bengali / Hindi'
      },
      {
        stage_label: '2. Core Syllabus',
        title: 'National Career Service Vocational Guides',
        provider: 'NCS (Govt of India)',
        url: 'https://www.ncs.gov.in',
        resource_type: 'syllabus',
        cost_type: '100% Free',
        language: 'English / Hindi'
      }
    ],
    stories: []
  },
  {
    slug: 'renewable-energy-engineer',
    title: 'Renewable Energy & Solar Grid Specialist',
    category: 'Engineering & Trades',
    is_niche: 1,
    remote_friendly: 0,
    summary:
      'Design, install, and optimize solar microgrids, wind turbines, battery storage, and green hydrogen systems.',
    daily_reality:
      'Calculating roof/field solar irradiance, sizing inverters & lithium batteries, inspecting grid connections, and managing clean-energy projects.',
    myths_vs_facts: [
      {
        myth: 'Only PhDs work in clean energy.',
        fact: 'Clean energy needs people at every level: 10th-pass solar technicians (Surya Mitra), Diploma electrical engineers, and B.Tech grid engineers.'
      }
    ],
    interest_tags: ['environment', 'machines-hardware', 'math-logic'],
    try_it_week:
      'Take a free Solar PV / Clean Energy module on Skill India Digital Hub or NPTEL.',
    translations: {},
    paths: [
      {
        country_code: 'IN',
        region_code: 'ALL',
        entry_stage: 'after_10th',
        route_type: 'diploma_vocational',
        route_title: 'India Dual Track: Surya Mitra / Diploma OR B.Tech Electrical/Energy',
        steps: [
          'Fast Track (After 10th): ITI Electrician / SIDH Solar PV Installer (Surya Mitra) or 3-yr Diploma Electrical Engineering.',
          'Engineering Track: Class 11–12 PCM → B.Tech Electrical / Energy Engineering.',
          'Learn solar sizing, smart grids, and battery storage systems (NPTEL/NISE).'
        ],
        syllabus_focus: 'Electrical Circuits, Power Electronics, Solar PV Physics, Battery Storage.',
        duration_months: 36,
        cost_tier: 'low_govt',
        fee_estimate_local: '₹0 (Surya Mitra/SIDH) to ₹35,000/yr Govt Engineering',
        source_url: 'https://www.skillindiadigital.gov.in'
      },
      {
        country_code: 'GLOBAL',
        region_code: 'ALL',
        entry_stage: 'after_12th',
        route_type: 'degree',
        route_title: 'Global Clean Energy Systems Track',
        steps: [
          'B.S. Electrical or Renewable Energy Engineering.',
          'Specialize in grid integration, wind/solar, or energy storage.'
        ],
        syllabus_focus: 'Power Systems, Thermodynamics, Clean Grid Integration.',
        duration_months: 48,
        cost_tier: 'moderate',
        fee_estimate_local: 'Varies by country',
        source_url: 'https://ocw.mit.edu'
      }
    ],
    resources: [
      {
        stage_label: '1. Foundations',
        title: 'Skill India Digital Hub Clean Energy Tracks',
        provider: 'SIDH',
        url: 'https://www.skillindiadigital.gov.in',
        resource_type: 'course',
        cost_type: '100% Free',
        language: 'English / Regional'
      },
      {
        stage_label: '2. Core Syllabus',
        title: 'NPTEL Solar Photovoltaics & Energy Storage',
        provider: 'NPTEL',
        url: 'https://nptel.ac.in',
        resource_type: 'course',
        cost_type: '100% Free',
        language: 'English'
      }
    ],
    stories: []
  },
  {
    slug: 'lawyer-cyber-ipr',
    title: 'Lawyer (Corporate, Cyber & IP Law)',
    category: 'Law, Policy & Society',
    is_niche: 0,
    remote_friendly: 0,
    summary:
      'Protect digital rights, software/patent intellectual property, constitutional justice, or corporate agreements in courts and global tech firms.',
    daily_reality:
      'Heavy reading of case precedents, drafting tight legal contracts, researching regulations (like data privacy/AI law), and arguing logically.',
    myths_vs_facts: [
      {
        myth: 'Law is a backup option only for low-scoring students.',
        fact: 'National Law Universities (NLUs like WBNUJS Kolkata!) and Cyber/IP law specialists are among the most competitive and respected careers.'
      }
    ],
    interest_tags: ['law-society', 'storytelling-media', 'security-puzzles'],
    try_it_week:
      'Read NCERT Class 11 Indian Constitution at Work on e-Pathshala and analyze one recent Supreme Court privacy/tech news summary.',
    translations: {},
    paths: [
      {
        country_code: 'IN',
        region_code: 'IN-WB',
        entry_stage: 'after_10th',
        route_type: 'degree',
        route_title: 'West Bengal / India CLAT → 5-Yr Integrated LL.B (WBNUJS / CU)',
        steps: [
          'Class 11–12: ANY stream (Arts, Commerce, or Science—Science/CS helps in Patent & Cyber Law!).',
          'Prepare for CLAT / AILET / Calcutta University Law Entrance (focus: Reading Comprehension, Legal Reasoning, Logical Reasoning, Current Affairs).',
          'Complete 5-year BA LL.B / B.Sc. LL.B (e.g., WBNUJS Kolkata, Dept of Law CU, NLUs).',
          'Clear All India Bar Examination (AIBE) → Litigation, Law Firms, Judicial Services, or Cyber/IP Counsel.'
        ],
        syllabus_focus: 'English Comprehension, Legal & Logical Reasoning, Constitutional Law, Data Privacy & IP Law.',
        duration_months: 60,
        cost_tier: 'low_govt',
        fee_estimate_local: '₹5,000/yr (Calcutta Univ) to ₹2.5L/yr (NLUs, with scholarships/loans)',
        source_url: 'https://www.consortiumofnlus.ac.in'
      },
      {
        country_code: 'GLOBAL',
        region_code: 'ALL',
        entry_stage: 'after_12th',
        route_type: 'degree',
        route_title: 'Global LL.B / JD Tech & International Law Track',
        steps: [
          'Undergraduate LL.B (UK/Commonwealth) or Bachelor’s + JD (US/Canada).',
          'Pass regional Bar/Solicitor qualification.',
          'Specialize in IP, AI Governance, or International Trade.'
        ],
        syllabus_focus: 'Contract Law, Tort, Constitutional Law, Tech Regulation.',
        duration_months: 48,
        cost_tier: 'high',
        fee_estimate_local: 'Varies by country',
        source_url: 'https://openstax.org'
      }
    ],
    resources: [
      {
        stage_label: '1. Foundations',
        title: 'NCERT Political Science & Constitution Textbooks',
        provider: 'NCERT e-Pathshala',
        url: 'https://epathshala.ncert.gov.in',
        resource_type: 'textbook',
        cost_type: '100% Free',
        language: 'English / Hindi'
      },
      {
        stage_label: '2. Core Syllabus',
        title: 'SWAYAM Constitutional, Cyber & IPR Law Courses',
        provider: 'SWAYAM',
        url: 'https://swayam.gov.in',
        resource_type: 'course',
        cost_type: '100% Free',
        language: 'English'
      }
    ],
    stories: []
  },
  {
    slug: 'civil-services-public-policy',
    title: 'Civil Services & Public Policy Analyst',
    category: 'Law, Policy & Society',
    is_niche: 0,
    remote_friendly: 0,
    summary:
      'Lead public administration (IAS/IPS/WBCS) or design evidence-based government policies on education, health, and economics.',
    daily_reality:
      'Analyzing census/budget data, drafting policy briefs, coordinating across government departments, and solving grassroots district challenges.',
    myths_vs_facts: [
      {
        myth: 'Only Arts students clear UPSC/WBCS, and you must quit everything for 5 years.',
        fact: 'Graduates from every background qualify—and pairing a solid degree/job with Public Policy keeps strong career backups open.'
      }
    ],
    interest_tags: ['law-society', 'business-numbers', 'storytelling-media'],
    try_it_week:
      'Read 1 chapter each of NCERT Class 11 Indian Economic Development & Constitution, and summarize a local district welfare scheme.',
    translations: {
      bn: { title: 'সিভিল সার্ভিস ও পাবলিক পলিসি', summary: 'প্রশাসনিক সেবা (IAS/WBCS) ও জননীতি গবেষণা।' },
      hi: { title: 'सिविल सेवा और लोक नीति विशेषज्ञ', summary: 'प्रशासनिक सेवा (UPSC/राज्य PCS) और जन-नीति विश्लेषण।' }
    },
    paths: [
      {
        country_code: 'IN',
        region_code: 'IN-WB',
        entry_stage: 'after_10th',
        route_type: 'degree',
        route_title: 'India / West Bengal Graduation + UPSC / WBCS / Policy Track',
        steps: [
          'Class 11–12: Any stream (choose a subject you genuinely enjoy and can build a backup career in).',
          'Complete Graduation (B.A./B.Sc./B.Com/B.Tech) while building strong NCERT Classes 6–12 foundations & newspaper analysis.',
          'Appear for UPSC CSE / WBCS — OR pursue M.A. Public Policy (TISS, IITs, JNU) to work with think tanks, UN, and state govts.'
        ],
        syllabus_focus: 'NCERT Polity, Economy, Geography, History, Ethics, Quantitative Data Interpretation.',
        duration_months: 60,
        cost_tier: 'low_govt',
        fee_estimate_local: '₹3,000 – ₹20,000/yr Govt Degree + Free NCERT/DIKSHA resources',
        source_url: 'https://upsc.gov.in'
      },
      {
        country_code: 'GLOBAL',
        region_code: 'ALL',
        entry_stage: 'after_12th',
        route_type: 'degree',
        route_title: 'Global Public Policy & International Development Track',
        steps: [
          'B.A./B.S. Economics, Political Science, or Data Science.',
          'MPP (Master of Public Policy) with impact evaluation skills.',
          'Work in multilateral orgs (UN/World Bank) or civic tech.'
        ],
        syllabus_focus: 'Econometrics, Policy Evaluation, Governance, Behavioral Economics.',
        duration_months: 60,
        cost_tier: 'moderate',
        fee_estimate_local: 'Varies; many MPP fellowships available',
        source_url: 'https://ocw.mit.edu'
      }
    ],
    resources: [
      {
        stage_label: '1. Foundations',
        title: 'NCERT Social Sciences (Class 6–12 Free PDFs)',
        provider: 'NCERT e-Pathshala',
        url: 'https://epathshala.ncert.gov.in',
        resource_type: 'textbook',
        cost_type: '100% Free',
        language: 'English / Hindi'
      },
      {
        stage_label: '2. Core Syllabus',
        title: 'SWAYAM Public Policy & Economics',
        provider: 'SWAYAM',
        url: 'https://swayam.gov.in',
        resource_type: 'course',
        cost_type: '100% Free',
        language: 'English'
      }
    ],
    stories: []
  },
  {
    slug: 'chartered-accountant-fintech',
    title: 'Chartered Accountant & FinTech Analyst',
    category: 'Business & Finance',
    is_niche: 0,
    remote_friendly: 1,
    summary:
      'Master corporate auditing, taxation, startup valuation, and modern digital finance systems.',
    daily_reality:
      'Reviewing balance sheets, tax compliance modeling, auditing company controls, building financial forecasts in Excel/Python.',
    myths_vs_facts: [
      {
        myth: 'CA requires spending lakhs on coaching.',
        fact: 'ICAI registration & official study modules are affordable compared to MBA/B.Tech, and ICAI provides free live/recorded classes.'
      }
    ],
    interest_tags: ['business-numbers', 'math-logic', 'law-society'],
    try_it_week:
      'Download NCERT Class 11 Accountancy on e-Pathshala and build a simple monthly household budget balance sheet.',
    translations: {},
    paths: [
      {
        country_code: 'IN',
        region_code: 'ALL',
        entry_stage: 'after_10th',
        route_type: 'degree',
        route_title: 'India Class 12 → ICAI CA + B.Com Track',
        steps: [
          'Class 11–12: Commerce (Accountancy, Economics, Business Studies; Maths recommended) — though any stream can register for CA!',
          'Register for CA Foundation right after Class 10 (eligible to sit after 12th) alongside B.Com.',
          'Clear CA Intermediate → 2 years paid Articleship → CA Final.'
        ],
        syllabus_focus: 'Accounting, Corporate Law, Taxation, Costing, Financial Management, Auditing.',
        duration_months: 60,
        cost_tier: 'low_govt',
        fee_estimate_local: '₹70,000 – ₹1,00,000 total official ICAI fees across 5 years (plus paid articleship)',
        source_url: 'https://www.icai.org'
      },
      {
        country_code: 'GLOBAL',
        region_code: 'ALL',
        entry_stage: 'after_12th',
        route_type: 'degree',
        route_title: 'Global Accounting / Finance / ACCA / CFA Track',
        steps: [
          'B.Com / B.S. Finance + Excel/SQL financial modeling.',
          'Pursue ACCA / CPA / CFA depending on country.',
          'Work in audit, corporate finance, or fintech.'
        ],
        syllabus_focus: 'IFRS Accounting, Corporate Finance, Quantitative Finance.',
        duration_months: 48,
        cost_tier: 'moderate',
        fee_estimate_local: 'Varies by credential',
        source_url: 'https://openstax.org'
      }
    ],
    resources: [
      {
        stage_label: '1. Foundations',
        title: 'NCERT Accountancy & Economics Class 11–12',
        provider: 'NCERT e-Pathshala',
        url: 'https://epathshala.ncert.gov.in',
        resource_type: 'textbook',
        cost_type: '100% Free',
        language: 'English / Hindi'
      },
      {
        stage_label: '2. Core Syllabus',
        title: 'ICAI Official BoS Knowledge Portal',
        provider: 'ICAI',
        url: 'https://www.icai.org',
        resource_type: 'syllabus',
        cost_type: '100% Free',
        language: 'English'
      }
    ],
    stories: []
  },
  {
    slug: 'commercial-pilot-aviation',
    title: 'Commercial Pilot & Aviation Specialist',
    category: 'Aviation & Future Mobility',
    is_niche: 1,
    remote_friendly: 0,
    summary:
      'Fly passenger/cargo aircraft or manage air traffic control, flight dispatch, and aviation safety operations.',
    daily_reality:
      'Pre-flight weather & weight calculations, strict simulator checks, instrument navigation, high-responsibility cockpit coordination, and irregular shift schedules.',
    myths_vs_facts: [
      {
        myth: 'Only rich kids can enter aviation.',
        fact: 'While CPL flying hours are expensive (₹35–55L), **IGRUA scholarships**, **Air Force / NDA flying branch (free!)**, and **Air Traffic Control (AAI ATC via B.Sc. Physics/Maths)** offer affordable/zero-fee aviation careers!'
      }
    ],
    interest_tags: ['machines-hardware', 'math-logic', 'problem-solving'],
    try_it_week:
      'Read DGCA CPL syllabus overview and practice basic aviation navigation & meteorology physics on Khan Academy.',
    translations: {},
    paths: [
      {
        country_code: 'IN',
        region_code: 'ALL',
        entry_stage: 'after_10th',
        route_type: 'degree',
        route_title: 'India Dual Track: NDA Air Force (Zero Fee) OR DGCA CPL / ATC',
        steps: [
          'Class 11–12: MUST take Physics & Mathematics (PCM; or via NIOS On-Demand if missed).',
          'Zero-Fee Track: Clear NDA Exam → Indian Air Force Flying Branch — OR B.Sc. Physics/Maths → AAI Air Traffic Controller (ATC).',
          'Commercial Track: DGCA Class 2 & Class 1 Medical → DGCA Ground Exams (Air Nav, Met, Regs) → 200 hrs Flying Training at DGCA-approved FTO (like IGRUA).'
        ],
        syllabus_focus: 'Class 11–12 Physics & Maths, Air Navigation, Aviation Meteorology, Air Regulations.',
        duration_months: 36,
        cost_tier: 'high',
        fee_estimate_local: '₹0 (NDA/IAF/ATC) OR ₹35L–₹55L (Commercial Pilot License)',
        source_url: 'https://www.dgca.gov.in'
      },
      {
        country_code: 'GLOBAL',
        region_code: 'ALL',
        entry_stage: 'after_12th',
        route_type: 'diploma_vocational',
        route_title: 'Global ICAO Commercial Pilot / Flight Dispatch Track',
        steps: [
          'Complete Aviation Medical Class 1.',
          'Ground school + PPL → CPL + Multi-Engine Instrument Rating (200–250 hrs).',
          'Join airline cadet program or flight instruction.'
        ],
        syllabus_focus: 'Aerodynamics, Instrument Flight Rules (IFR), Human Factors.',
        duration_months: 24,
        cost_tier: 'high',
        fee_estimate_local: '$50,000 – $90,000 USD (or Airline Cadet Sponsored)',
        source_url: 'https://www.dgca.gov.in'
      }
    ],
    resources: [
      {
        stage_label: '1. Foundations',
        title: 'NCERT Physics & Maths Class 11–12',
        provider: 'NCERT e-Pathshala',
        url: 'https://epathshala.ncert.gov.in',
        resource_type: 'textbook',
        cost_type: '100% Free',
        language: 'English / Hindi'
      },
      {
        stage_label: '2. Core Syllabus',
        title: 'DGCA Official Licensing & Syllabus Notices',
        provider: 'DGCA India',
        url: 'https://www.dgca.gov.in',
        resource_type: 'syllabus',
        cost_type: '100% Free',
        language: 'English'
      }
    ],
    stories: []
  }
];
