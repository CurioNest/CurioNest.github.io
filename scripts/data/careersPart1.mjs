export const careersPart1 = [
  {
    slug: 'white-hat-hacker-bug-bounty',
    title: 'White-Hat Hacker & Bug Bounty Hunter',
    category: 'Cyber & Tech',
    is_niche: 1,
    remote_friendly: 1,
    summary:
      'Legally find security vulnerabilities in websites, mobile apps, and cloud systems before malicious attackers do—earning bounties or full-time security engineering salaries.',
    daily_reality:
      'Most of your day is reading source code, inspecting HTTP requests/APIs, testing authentication flows, writing clear vulnerability reports, and continuously studying new exploit techniques—not movie-style green code scrolling.',
    myths_vs_facts: [
      {
        myth: 'You need an expensive B.Tech from an IIT or a ₹1 lakh coaching course.',
        fact: 'Top global bug bounty hunters often start after Class 10/12 using 100% free labs like PortSwigger Web Security Academy and PicoCTF.'
      },
      {
        myth: 'Hacking is illegal everywhere.',
        fact: 'Testing companies with explicit permission via HackerOne, Bugcrowd, or India’s NCIIPC Responsible Disclosure is 100% legal and respected.'
      }
    ],
    interest_tags: ['security-puzzles', 'coding-building', 'problem-solving', 'self-taught-friendly'],
    try_it_week:
      'Create a free account on PortSwigger Web Security Academy or PicoCTF and solve your first 3 beginner Web SQL/XSS labs this weekend.',
    translations: {
      bn: {
        title: 'এথিক্যাল হ্যাকার ও বাগ বাউন্টি হান্টার',
        summary: 'ওয়েবসাইট ও অ্যাপের নিরাপত্তা দুর্বলতা আইনিভাবে খুঁজে বের করে পুরস্কার ও ক্যারিয়ার গড়া।'
      },
      hi: {
        title: 'व्हाइट-हैट हैकर और बग बाउंटी हंटर',
        summary: 'वेबसाइट और ऐप्स की सुरक्षा कमजोरियां कानूनी तरीके से खोजकर इनाम और करियर बनाना।'
      }
    },
    paths: [
      {
        country_code: 'IN',
        region_code: 'IN-WB',
        entry_stage: 'after_10th',
        route_type: 'skill_first',
        route_title: 'West Bengal / India Skill-First + Affordable Degree Route',
        steps: [
          'After Class 10 (WBBSE/CBSE/ICSE): Choose Class 11–12 (any stream; Maths/Computer Application helpful) OR 3-year Diploma in CST/IT via JEXPO.',
          'Parallel (Free): Learn Linux basics, Computer Networking, Python, and Web HTTP fundamentals.',
          'Complete PortSwigger Web Security Academy & PicoCTF challenges while in Class 11–12.',
          'Pursue BCA / B.Sc. Computer Science (affordable govt colleges like Calcutta/Jadavpur/CU-affiliated or IGNOU) while hunting bugs on VDP/HackerOne.',
          'Optional later certifications once earning: eJPT, PNPT, or OSCP.'
        ],
        syllabus_focus: 'Class 11–12 Maths/CS or JEXPO Diploma CST + TCP/IP Networking, Linux CLI, OWASP Top 10, Python/JS.',
        duration_months: 36,
        cost_tier: 'free',
        fee_estimate_local: '₹0 – ₹25,000/yr (Free online labs + Govt HS/Diploma/B.Sc.)',
        source_url: 'https://portswigger.net/web-security'
      },
      {
        country_code: 'GLOBAL',
        region_code: 'ALL',
        entry_stage: 'any',
        route_type: 'skill_first',
        route_title: 'Global Self-Taught Bug Bounty & AppSec Track',
        steps: [
          'Master HTML, JavaScript, HTTP, and Linux command line using free MDN & Linux resources.',
          'Complete PortSwigger Web Security Academy labs (100% free).',
          'Practice on TryHackMe free rooms and CTFtime beginner competitions.',
          'Start on Vulnerability Disclosure Programs (VDPs) to build valid report track record, then move to paid programs on HackerOne/Bugcrowd.'
        ],
        syllabus_focus: 'HTTP/S, Web Auth, OWASP Top 10, API Security, Burp Suite, Recon Scripting.',
        duration_months: 18,
        cost_tier: 'free',
        fee_estimate_local: '$0 (100% free labs & platforms; internet + laptop only)',
        source_url: 'https://portswigger.net/web-security'
      }
    ],
    resources: [
      {
        stage_label: '1. Foundations',
        title: 'CS50 Introduction to Computer Science',
        provider: 'Harvard CS50',
        url: 'https://cs50.harvard.edu',
        resource_type: 'course',
        cost_type: '100% Free',
        language: 'English'
      },
      {
        stage_label: '2. Core Syllabus',
        title: 'Web Security Academy (Interactive Labs)',
        provider: 'PortSwigger',
        url: 'https://portswigger.net/web-security',
        resource_type: 'lab',
        cost_type: '100% Free',
        language: 'English'
      },
      {
        stage_label: '3. Hands-On / Practice',
        title: 'PicoCTF Beginner Hacking Challenges',
        provider: 'Carnegie Mellon CyLab',
        url: 'https://picoctf.org',
        resource_type: 'lab',
        cost_type: '100% Free',
        language: 'English'
      },
      {
        stage_label: '2. Core Syllabus',
        title: 'SWAYAM / NPTEL Ethical Hacking Course',
        provider: 'NPTEL (IIT Kharagpur)',
        url: 'https://nptel.ac.in',
        resource_type: 'course',
        cost_type: '100% Free',
        language: 'English'
      }
    ],
    stories: [
      {
        author_name: 'Arjun D.',
        author_location: 'Howrah, West Bengal',
        background: 'WBCHSE Science + Govt College B.Sc. CS',
        story: 'Started reading OWASP guides on a second-hand laptop in Class 11. Reported my first valid XSS on a public VDP during 2nd year college and landed a remote AppSec internship before graduation.',
        advice_for_10th: 'Do not buy ₹50,000 hacking courses. Finish PortSwigger labs and learn how websites are actually built first.'
      }
    ]
  },
  {
    slug: 'botany-plant-researcher',
    title: 'Botany & Plant Science Researcher',
    category: 'Pure Science & Research',
    is_niche: 1,
    remote_friendly: 0,
    summary:
      'Study plant genetics, medicinal flora, climate-resilient crops, and ecosystems—working in national institutes (BSI, ICAR, CSIR), universities, or biotech R&D.',
    daily_reality:
      'Combines field expeditions (collecting specimens in forests/wetlands), microscopy, DNA/molecular lab experiments, data analysis, and publishing peer-reviewed papers.',
    myths_vs_facts: [
      {
        myth: 'Botany only leads to low-paid school teaching.',
        fact: 'Plant scientists work in high-impact agricultural genomics, pharma drug discovery, BSI/CSIR labs, and climate biotech—and PhD fellows earn government stipends.'
      },
      {
        myth: 'Research families have to spend lakhs on degrees.',
        fact: 'IISERs, NISER, state universities, and DST-INSPIRE / CSIR-JRF scholarships heavily subsidize or pay students to study basic sciences.'
      }
    ],
    interest_tags: ['nature-plants', 'lab-research', 'environment', 'science-discovery'],
    try_it_week:
      'Pick 5 local plants around your home, photograph leaf venation & flowers, and identify their scientific family using the Botanical Survey of India portal or free iNaturalist.',
    translations: {
      bn: {
        title: 'উদ্ভিদবিজ্ঞান ও উদ্ভিদ গবেষক (বোটানি রিসার্চার)',
        summary: 'উদ্ভিদের জিনতত্ত্ব, ভেষজ গুণ, ফসল উন্নতি ও পরিবেশ নিয়ে গবেষণা।'
      },
      hi: {
        title: 'वनस्पति विज्ञान और पादप शोधकर्ता (बॉटनी रिसर्चर)',
        summary: 'पौधों के जीन, औषधीय वनस्पतियों, फसलों और पारिस्थितिकी पर वैज्ञानिक शोध।'
      }
    },
    paths: [
      {
        country_code: 'IN',
        region_code: 'IN-WB',
        entry_stage: 'after_10th',
        route_type: 'research',
        route_title: 'West Bengal / India Funded Research Track (IISER / CU / BSI)',
        steps: [
          'Class 11–12: Choose Science with Biology (PCB; Maths optional but useful for IISER IAT).',
          'Appear for IISER Aptitude Test (IAT), NISER (NEST), CUET-UG, or WB state university admissions (Presidency, Calcutta University, Kalyani, Visva-Bharati).',
          'Apply for DST INSPIRE-SHE (₹80,000/yr if eligible via board top 1% or rank) and WB SVMCM scholarship.',
          'Complete B.Sc./BS-MS in Botany or Biological Sciences → M.Sc. Botany / Plant Molecular Biology.',
          'Clear CSIR-UGC NET (JRF) or GATE Life Sciences → Paid PhD → Scientist at BSI (HQ in Kolkata!), ICAR, or CSIR-NBRI.'
        ],
        syllabus_focus: 'NCERT Class 11–12 Biology (Plant Physiology, Genetics, Ecology), WBCHSE Biology, CUET/IAT syllabus.',
        duration_months: 84,
        cost_tier: 'low_govt',
        fee_estimate_local: '₹3,000 – ₹20,000/yr in Govt Colleges/IISERs (often offset by INSPIRE/SVMCM)',
        source_url: 'https://online-inspire.gov.in'
      },
      {
        country_code: 'GLOBAL',
        region_code: 'ALL',
        entry_stage: 'after_12th',
        route_type: 'research',
        route_title: 'Global Plant Biology & Biotech Track',
        steps: [
          'High School Biology & Chemistry + basic Statistics/R or Python.',
          'B.Sc. in Plant Science / Botany / Molecular Biology.',
          'Summer research internships (e.g., IASc-INSA-NASI or international Erasmus/DAAD programs).',
          'M.Sc. / Funded PhD in Plant Genomics or Climate-Resilient Agriculture.'
        ],
        syllabus_focus: 'Botany, Molecular Genetics, Biochemistry, Bioinformatics, Biostatistics.',
        duration_months: 84,
        cost_tier: 'moderate',
        fee_estimate_local: 'Varies by country; funded PhDs worldwide typically pay a living stipend',
        source_url: 'https://www.iiseradmission.in'
      }
    ],
    resources: [
      {
        stage_label: '1. Foundations',
        title: 'NCERT Class 11 & 12 Biology Textbooks (Free PDF)',
        provider: 'NCERT / e-Pathshala',
        url: 'https://epathshala.ncert.gov.in',
        resource_type: 'textbook',
        cost_type: '100% Free',
        language: 'English / Hindi'
      },
      {
        stage_label: '2. Core Syllabus',
        title: 'WBCHSE Class 11–12 Biological Sciences Resources',
        provider: 'Banglar Shiksha / WBCHSE',
        url: 'https://wbchse.wb.gov.in',
        resource_type: 'syllabus',
        cost_type: '100% Free',
        language: 'Bengali / English'
      },
      {
        stage_label: '3. Hands-On / Practice',
        title: 'SWAYAM / NPTEL Plant Biology & Biotech Courses',
        provider: 'SWAYAM (Ministry of Education)',
        url: 'https://swayam.gov.in',
        resource_type: 'course',
        cost_type: '100% Free',
        language: 'English'
      },
      {
        stage_label: '3. Hands-On / Practice',
        title: 'Botanical Survey of India Flora Archives',
        provider: 'BSI (Govt of India, Kolkata)',
        url: 'https://bsi.gov.in',
        resource_type: 'archive',
        cost_type: '100% Free',
        language: 'English'
      }
    ],
    stories: [
      {
        author_name: 'Sohini M.',
        author_location: 'Hooghly, West Bengal',
        background: 'WBCHSE PCB → B.Sc. Botany (Calcutta Univ) → CSIR-JRF PhD',
        story: 'Everyone told me to take NEET coaching, but I loved studying wild medicinal plants. With SVMCM in college and CSIR-JRF later, I funded my entire education and now research drought-resistant rice.',
        advice_for_10th: 'Master NCERT Biology diagrams and concepts deeply—they carry you all the way to national research exams.'
      }
    ]
  },
  {
    slug: 'software-engineer',
    title: 'Software & Full-Stack Engineer',
    category: 'Cyber & Tech',
    is_niche: 0,
    remote_friendly: 1,
    summary:
      'Design, build, and maintain web apps, mobile applications, backend APIs, and distributed cloud software used by millions.',
    daily_reality:
      'Writing and reviewing code, debugging edge cases, collaborating with designers/product teams, writing automated tests, and reading technical docs.',
    myths_vs_facts: [
      {
        myth: 'Only CSE from Tier-1 engineering colleges gets software jobs.',
        fact: 'Employers value deployed projects, DSA problem-solving, and open-source contributions; Diploma/BCA/B.Sc./self-taught engineers succeed globally.'
      }
    ],
    interest_tags: ['coding-building', 'problem-solving', 'self-taught-friendly'],
    try_it_week:
      'Build and publish a simple 1-page personal website using HTML & CSS on freeCodeCamp Responsive Web Design.',
    translations: {
      bn: { title: 'সফটওয়্যার ও ফুল-স্ট্যাক ইঞ্জিনিয়ার', summary: 'ওয়েব, মোবাইল অ্যাপ এবং ক্লাউড সফটওয়্যার তৈরি ও পরিচালনা করা।' },
      hi: { title: 'सॉफ्टवेयर और फुल-स्टैक इंजीनियर', summary: 'वेब, मोबाइल ऐप और क्लाउड सॉफ्टवेयर बनाना और संचालित करना।' }
    },
    paths: [
      {
        country_code: 'IN',
        region_code: 'IN-WB',
        entry_stage: 'after_10th',
        route_type: 'degree',
        route_title: 'West Bengal / India Polytechnic or HS → B.Tech / BCA',
        steps: [
          'After 10th: Either Class 11–12 (PCM) OR 3-Year Diploma in CST via JEXPO.',
          'Appear for WBJEE / JEE Main (for B.Tech, e.g., Jadavpur University, Govt Engg Colleges) OR JELET lateral entry after Diploma OR pursue BCA.',
          'Build real full-stack projects (React, SQL, Node/Python) alongside college syllabus.',
          'Contribute to open source & apply for internships.'
        ],
        syllabus_focus: 'Class 11–12 Physics, Chemistry, Maths (WBJEE/JEE) + Programming (C/Python/JS), Data Structures, Databases.',
        duration_months: 48,
        cost_tier: 'low_govt',
        fee_estimate_local: '₹10,000 – ₹45,000/yr in Govt Colleges (e.g., JU/Govt Engg); ₹80k–₹2L/yr Private',
        source_url: 'https://jeemain.nta.nic.in'
      },
      {
        country_code: 'GLOBAL',
        region_code: 'ALL',
        entry_stage: 'any',
        route_type: 'skill_first',
        route_title: 'Global Open-Source & Self-Taught Track',
        steps: [
          'Complete CS50x + freeCodeCamp or The Odin Project.',
          'Build 4–5 full-stack deployed apps on GitHub.',
          'Practice Data Structures & System Design.',
          'Apply for remote internships, GSoC, or junior developer roles.'
        ],
        syllabus_focus: 'HTML/CSS/JS, TypeScript, SQL, Git, Data Structures & Algorithms, REST APIs.',
        duration_months: 18,
        cost_tier: 'free',
        fee_estimate_local: '$0 (100% free curriculum)',
        source_url: 'https://www.freecodecamp.org'
      }
    ],
    resources: [
      {
        stage_label: '1. Foundations',
        title: 'CS50x: Introduction to Computer Science',
        provider: 'Harvard University',
        url: 'https://cs50.harvard.edu',
        resource_type: 'course',
        cost_type: '100% Free',
        language: 'English'
      },
      {
        stage_label: '2. Core Syllabus',
        title: 'freeCodeCamp Full-Stack Certification',
        provider: 'freeCodeCamp',
        url: 'https://www.freecodecamp.org',
        resource_type: 'course',
        cost_type: '100% Free',
        language: 'English'
      },
      {
        stage_label: '2. Core Syllabus',
        title: 'NPTEL Programming & Data Structures',
        provider: 'NPTEL / IITs',
        url: 'https://nptel.ac.in',
        resource_type: 'course',
        cost_type: '100% Free',
        language: 'English'
      }
    ],
    stories: []
  },
  {
    slug: 'ai-ml-researcher',
    title: 'AI & Machine Learning Researcher',
    category: 'Cyber & Tech',
    is_niche: 1,
    remote_friendly: 1,
    summary:
      'Design neural networks, language models, computer vision, and scientific AI systems that solve medicine, climate, and reasoning problems.',
    daily_reality:
      'Heavy mathematics (linear algebra, probability), running training experiments in PyTorch, reading arXiv papers, cleaning datasets, and evaluating model failures.',
    myths_vs_facts: [
      {
        myth: 'AI is just writing ChatGPT prompts.',
        fact: 'True AI/ML research relies deeply on Class 11–12 Calculus, Matrices, Probability, Statistics, and Python programming.'
      }
    ],
    interest_tags: ['math-logic', 'coding-building', 'lab-research', 'science-discovery'],
    try_it_week:
      'Complete Kaggle’s free "Intro to Machine Learning" micro-course and train your first housing-price model in browser without installing anything.',
    translations: {
      bn: { title: 'এআই ও মেশিন লার্নিং গবেষক', summary: 'নিউরাল নেটওয়ার্ক, কম্পিউটার ভিশন এবং বৈজ্ঞানিক এআই সিস্টেম নিয়ে গবেষণা।' },
      hi: { title: 'एआई और मशीन लर्निंग शोधकर्ता', summary: 'न्यूरल नेटवर्क, कंप्यूटर विज़न और वैज्ञानिक एआई सिस्टम पर शोध।' }
    },
    paths: [
      {
        country_code: 'IN',
        region_code: 'ALL',
        entry_stage: 'after_10th',
        route_type: 'research',
        route_title: 'India Math + Computing Research Track (ISI / IIT / IIIT)',
        steps: [
          'Class 11–12: PCM with strong focus on Calculus, Vectors, Matrices & Probability.',
          'Target ISI (Indian Statistical Institute, Kolkata B.Stat/B.Math!), CMI, IISc, IITs, or B.Tech CSE/AI via JEE/WBJEE/CUET.',
          'Learn Python, NumPy, PyTorch via fast.ai & NPTEL Deep Learning.',
          'Pursue M.Tech / MS / PhD via GATE CS/DA or international fellowships.'
        ],
        syllabus_focus: 'Class 11–12 Maths (Calculus, Probability, Linear Algebra), Python, ML/DL Theory.',
        duration_months: 60,
        cost_tier: 'low_govt',
        fee_estimate_local: '₹0 (ISI Kolkata pays stipend!) to ₹50,000/yr at Govt Institutes',
        source_url: 'https://nptel.ac.in'
      },
      {
        country_code: 'GLOBAL',
        region_code: 'ALL',
        entry_stage: 'after_12th',
        route_type: 'degree',
        route_title: 'Global Applied ML & Open Research Track',
        steps: [
          'B.S. in Computer Science, Statistics, or Applied Mathematics.',
          'Complete Stanford CS229 / fast.ai Practical Deep Learning.',
          'Reproduce 2–3 arXiv papers on GitHub and enter Kaggle competitions.'
        ],
        syllabus_focus: 'Linear Algebra, Multivariable Calculus, Probability, PyTorch, Transformers.',
        duration_months: 48,
        cost_tier: 'moderate',
        fee_estimate_local: 'Free online study; university tuition varies by country',
        source_url: 'https://www.fast.ai'
      }
    ],
    resources: [
      {
        stage_label: '1. Foundations',
        title: 'Khan Academy Linear Algebra & Calculus',
        provider: 'Khan Academy',
        url: 'https://www.khanacademy.org',
        resource_type: 'course',
        cost_type: '100% Free',
        language: 'English'
      },
      {
        stage_label: '2. Core Syllabus',
        title: 'Kaggle Learn (Python & Intro to ML)',
        provider: 'Kaggle',
        url: 'https://www.kaggle.com/learn',
        resource_type: 'lab',
        cost_type: '100% Free',
        language: 'English'
      },
      {
        stage_label: '3. Hands-On / Practice',
        title: 'Practical Deep Learning for Coders',
        provider: 'fast.ai',
        url: 'https://www.fast.ai',
        resource_type: 'course',
        cost_type: '100% Free',
        language: 'English'
      }
    ],
    stories: []
  },
  {
    slug: 'data-scientist-analyst',
    title: 'Data Scientist & Business Analyst',
    category: 'Cyber & Tech',
    is_niche: 0,
    remote_friendly: 1,
    summary:
      'Turn raw numbers from healthcare, finance, sports, or governance into clear dashboards, forecasts, and decisions.',
    daily_reality:
      'Writing SQL queries, cleaning messy CSV/database tables in Python/R, building charts, and explaining insights to non-technical decision makers.',
    myths_vs_facts: [
      {
        myth: 'Only science-stream students can enter Data Analytics.',
        fact: 'Commerce and Economics/Statistics students with strong SQL, Excel, and analytical thinking make excellent data analysts.'
      }
    ],
    interest_tags: ['math-logic', 'business-numbers', 'problem-solving', 'self-taught-friendly'],
    try_it_week:
      'Take Kaggle’s free "Intro to SQL" mini-course and analyze a public cricket or weather dataset.',
    translations: {},
    paths: [
      {
        country_code: 'IN',
        region_code: 'ALL',
        entry_stage: 'after_10th',
        route_type: 'degree',
        route_title: 'India Statistics / Economics / IITM BS Data Science Route',
        steps: [
          'Class 11–12: Commerce/Science/Arts WITH Mathematics or Statistics.',
          'Pursue B.Sc. Statistics / Economics / BCA / B.Tech OR IIT Madras Online BS in Data Science (open to any stream after Class 12!).',
          'Master SQL, Excel, Python (Pandas), PowerBI/Tableau, and A/B testing.'
        ],
        syllabus_focus: 'Statistics, Probability, SQL, Python/R, Data Visualization.',
        duration_months: 36,
        cost_tier: 'low_govt',
        fee_estimate_local: '₹5,000 – ₹35,000/yr Govt B.Sc./BCA (IITM BS has fee waivers)',
        source_url: 'https://swayam.gov.in'
      },
      {
        country_code: 'GLOBAL',
        region_code: 'ALL',
        entry_stage: 'any',
        route_type: 'skill_first',
        route_title: 'Global Portfolio-Driven Data Analyst Track',
        steps: [
          'Learn Spreadsheets, SQL, and Python Pandas via freeCodeCamp & Kaggle.',
          'Publish 3 public case studies analyzing open govt/UN datasets.',
          'Apply for remote junior analyst roles.'
        ],
        syllabus_focus: 'SQL, Data Cleaning, Exploratory Analysis, Statistics.',
        duration_months: 12,
        cost_tier: 'free',
        fee_estimate_local: '$0 using free open courses',
        source_url: 'https://www.kaggle.com/learn'
      }
    ],
    resources: [
      {
        stage_label: '1. Foundations',
        title: 'Khan Academy Statistics & Probability',
        provider: 'Khan Academy',
        url: 'https://www.khanacademy.org',
        resource_type: 'course',
        cost_type: '100% Free',
        language: 'English'
      },
      {
        stage_label: '2. Core Syllabus',
        title: 'Data Analysis with Python',
        provider: 'freeCodeCamp',
        url: 'https://www.freecodecamp.org',
        resource_type: 'course',
        cost_type: '100% Free',
        language: 'English'
      }
    ],
    stories: []
  },
  {
    slug: 'cloud-devops-engineer',
    title: 'Cloud & DevOps Infrastructure Engineer',
    category: 'Cyber & Tech',
    is_niche: 1,
    remote_friendly: 1,
    summary:
      'Keep websites, apps, and global servers running smoothly, securely, and automatically using Linux, containers, and cloud platforms.',
    daily_reality:
      'Automating deployments (CI/CD), managing Docker/Kubernetes, monitoring uptime, fixing server outages, and optimizing cloud costs.',
    myths_vs_facts: [
      {
        myth: 'You need expensive paid cloud labs to learn DevOps.',
        fact: 'Linux, Docker, Git, and Cloudflare/AWS/GCP free tiers let you practice real infrastructure for free.'
      }
    ],
    interest_tags: ['coding-building', 'security-puzzles', 'problem-solving', 'self-taught-friendly'],
    try_it_week:
      'Follow the DevOps roadmap on roadmap.sh and run your first static site inside a free Docker container or Linux VM.',
    translations: {},
    paths: [
      {
        country_code: 'IN',
        region_code: 'ALL',
        entry_stage: 'after_10th',
        route_type: 'skill_first',
        route_title: 'India Diploma/B.Sc./B.Tech + Linux/Cloud Track',
        steps: [
          'Class 11–12 or 3-year Diploma in CS/IT.',
          'Learn Linux administration, Shell scripting, Networking, Git, and Docker.',
          'Complete BCA/B.Tech/B.Sc. while building CI/CD pipelines on GitHub Actions (free).',
          'Start as Junior Cloud/System Admin or SRE.'
        ],
        syllabus_focus: 'Linux OS, Bash, Networking, Docker, CI/CD, Terraform basics.',
        duration_months: 36,
        cost_tier: 'free',
        fee_estimate_local: '₹0 – ₹30,000/yr',
        source_url: 'https://roadmap.sh'
      },
      {
        country_code: 'GLOBAL',
        region_code: 'ALL',
        entry_stage: 'any',
        route_type: 'skill_first',
        route_title: 'Global DevOps Open Roadmap',
        steps: [
          'Follow roadmap.sh DevOps path step by step.',
          'Deploy open-source projects on Linux + containers.',
          'Earn entry cloud certifications later if needed.'
        ],
        syllabus_focus: 'Linux, Containers, Cloud Networking, Observability.',
        duration_months: 18,
        cost_tier: 'free',
        fee_estimate_local: '$0 (Free tiers + open source)',
        source_url: 'https://roadmap.sh'
      }
    ],
    resources: [
      {
        stage_label: '1. Foundations',
        title: 'DevOps Interactive Roadmap',
        provider: 'roadmap.sh',
        url: 'https://roadmap.sh',
        resource_type: 'syllabus',
        cost_type: '100% Free',
        language: 'English'
      },
      {
        stage_label: '2. Core Syllabus',
        title: 'NPTEL Cloud Computing',
        provider: 'NPTEL / IIT Kharagpur',
        url: 'https://nptel.ac.in',
        resource_type: 'course',
        cost_type: '100% Free',
        language: 'English'
      }
    ],
    stories: []
  },
  {
    slug: 'game-developer',
    title: 'Game Developer & Simulation Engineer',
    category: 'Cyber & Tech',
    is_niche: 1,
    remote_friendly: 1,
    summary:
      'Create interactive video games, physics engines, educational simulations, and VR/AR worlds using programming, math, and art.',
    daily_reality:
      'Implementing gameplay mechanics in C#/C++/GDScript, tuning physics & frame rates, fixing collision bugs, and collaborating with 3D artists and sound designers.',
    myths_vs_facts: [
      {
        myth: 'Game development is just playing games all day.',
        fact: 'It is intense programming, vector math, physics, and iterative testing—plus you can release indie games solo from home.'
      }
    ],
    interest_tags: ['coding-building', 'art-design', 'math-logic', 'self-taught-friendly'],
    try_it_week:
      'Download Godot Engine (100% free, tiny size, works on normal laptops) and build a 2D coin-collector game in 3 hours.',
    translations: {},
    paths: [
      {
        country_code: 'IN',
        region_code: 'ALL',
        entry_stage: 'after_10th',
        route_type: 'skill_first',
        route_title: 'India CS/Design + Indie Game Jam Route',
        steps: [
          'Class 11–12 (Maths/Physics very helpful for 3D vectors & game physics) or Diploma CS.',
          'Learn Godot (GDScript), Unity (C#), or Unreal (C++) alongside Blender for 3D assets.',
          'Join free weekend online Game Jams (itch.io) to build playable portfolio games.',
          'Pursue B.Tech CS, BCA, or B.Des (IIT/NID) while freelancing or shipping indie titles.'
        ],
        syllabus_focus: '2D/3D Vector Math, Trigonometry, C#/C++, Game Loops, Shaders.',
        duration_months: 36,
        cost_tier: 'free',
        fee_estimate_local: '₹0 for Godot/Blender tools + regular college degree if chosen',
        source_url: 'https://cs50.harvard.edu'
      },
      {
        country_code: 'GLOBAL',
        region_code: 'ALL',
        entry_stage: 'any',
        route_type: 'skill_first',
        route_title: 'Global Indie & Studio Game Dev Path',
        steps: [
          'Complete CS50G / Godot documentation tutorials.',
          'Publish 3 small finished games on itch.io.',
          'Specialize in gameplay programming, technical art, or simulation.'
        ],
        syllabus_focus: 'Game Engines, Physics Simulation, Graphics Pipeline, State Machines.',
        duration_months: 18,
        cost_tier: 'free',
        fee_estimate_local: '$0 (Godot & Blender are open source)',
        source_url: 'https://www.blender.org'
      }
    ],
    resources: [
      {
        stage_label: '1. Foundations',
        title: 'Khan Academy Vectors & Physics',
        provider: 'Khan Academy',
        url: 'https://www.khanacademy.org',
        resource_type: 'course',
        cost_type: '100% Free',
        language: 'English'
      },
      {
        stage_label: '3. Hands-On / Practice',
        title: 'Blender Open Source 3D Creation',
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
    slug: 'robotics-drone-engineer',
    title: 'Robotics & Drone Engineer',
    category: 'Engineering & Trades',
    is_niche: 1,
    remote_friendly: 0,
    summary:
      'Build autonomous robots, agricultural mapping drones, warehouse automation, and surgical/industrial robotic arms.',
    daily_reality:
      'Mixing mechanical CAD, microcontrollers (Arduino/ROS2), sensor wiring, C++/Python control algorithms, and field flight/hardware testing.',
    myths_vs_facts: [
      {
        myth: 'You need expensive foreign labs to start robotics.',
        fact: 'School/college robotics clubs, Skill India Drone modules, and free ROS2/Gazebo simulators let you simulate robots on a regular PC.'
      }
    ],
    interest_tags: ['machines-hardware', 'coding-building', 'math-logic'],
    try_it_week:
      'Simulate a blinking LED and ultrasonic distance sensor circuit for free online using Tinkercad Circuits.',
    translations: {},
    paths: [
      {
        country_code: 'IN',
        region_code: 'ALL',
        entry_stage: 'after_10th',
        route_type: 'diploma_vocational',
        route_title: 'India Polytechnic / SIDH Drone Track OR PCM → B.Tech',
        steps: [
          'After 10th: Take Class 11–12 (PCM) for B.Tech Robotics/Mechatronics/ECE OR 3-year Polytechnic in Mechatronics/ECE + SIDH Drone Technician modules.',
          'Learn C/Python, electronics basics, CAD, and ROS2 (Robot Operating System).',
          'Participate in e-Yantra (IIT Bombay free robotics competition!) or Smart India Hackathon.'
        ],
        syllabus_focus: 'Physics (Mechanics, Electromagnetism), Maths, Embedded C, Control Systems, ROS2.',
        duration_months: 48,
        cost_tier: 'low_govt',
        fee_estimate_local: '₹10,000 – ₹45,000/yr in Govt Polytechnics/Engineering Colleges',
        source_url: 'https://www.skillindiadigital.gov.in'
      },
      {
        country_code: 'GLOBAL',
        region_code: 'ALL',
        entry_stage: 'after_12th',
        route_type: 'degree',
        route_title: 'Global Mechatronics & Autonomous Systems Track',
        steps: [
          'B.Eng./B.S. in Robotics, Mechatronics, or Electrical Engineering.',
          'Master Gazebo/ROS2 simulation & computer vision.',
          'Join university UAV/autonomous vehicle teams.'
        ],
        syllabus_focus: 'Kinematics, Control Theory, Embedded Linux, SLAM.',
        duration_months: 48,
        cost_tier: 'moderate',
        fee_estimate_local: 'Varies by country',
        source_url: 'https://ocw.mit.edu'
      }
    ],
    resources: [
      {
        stage_label: '1. Foundations',
        title: 'Skill India Digital Hub Drone & Electronics Modules',
        provider: 'Skill India Digital Hub (Govt of India)',
        url: 'https://www.skillindiadigital.gov.in',
        resource_type: 'course',
        cost_type: '100% Free',
        language: 'English / Regional'
      },
      {
        stage_label: '2. Core Syllabus',
        title: 'MIT OCW Introduction to Robotics',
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
    slug: 'marine-biologist',
    title: 'Marine Biologist & Ocean Researcher',
    category: 'Pure Science & Research',
    is_niche: 1,
    remote_friendly: 0,
    summary:
      'Research ocean ecosystems, coral reefs, coastal mangroves (like the Sundarbans), fisheries conservation, and marine biodiversity.',
    daily_reality:
      'Collecting water and plankton samples on coastal expeditions, analyzing biodiversity data, studying climate impact on oceans, and writing conservation reports.',
    myths_vs_facts: [
      {
        myth: 'India has no jobs for marine biologists.',
        fact: 'India has 7,500+ km of coastline with institutes like NIO (Goa), CMFRI, INCOIS, ZSI (Kolkata), and coastal ecology centers.'
      }
    ],
    interest_tags: ['nature-plants', 'lab-research', 'environment', 'science-discovery'],
    try_it_week:
      'Explore ocean plankton and marine conservation lectures on iBiology and read about Sundarbans mangrove ecology.',
    translations: {},
    paths: [
      {
        country_code: 'IN',
        region_code: 'IN-WB',
        entry_stage: 'after_10th',
        route_type: 'research',
        route_title: 'India Coastal & Marine Sciences Research Track',
        steps: [
          'Class 11–12: Science with Biology & Chemistry (PCB).',
          'B.Sc. in Zoology / Marine Biology / Life Sciences / Fishery Science (WB University of Animal & Fishery Sciences or CU/Annamalai/CUSAT/IISER).',
          'M.Sc. in Marine Biology / Oceanography.',
          'Clear CSIR-NET / ICAR-NET → PhD / Scientist at CSIR-NIO, ZSI, or coastal conservation NGOs.'
        ],
        syllabus_focus: 'Class 11–12 Biology & Chemistry, Ecology, Oceanography, Biostatistics.',
        duration_months: 84,
        cost_tier: 'low_govt',
        fee_estimate_local: '₹5,000 – ₹25,000/yr Govt Universities',
        source_url: 'https://swayam.gov.in'
      },
      {
        country_code: 'GLOBAL',
        region_code: 'ALL',
        entry_stage: 'after_12th',
        route_type: 'research',
        route_title: 'Global Marine Ecology & Conservation Track',
        steps: [
          'B.S. in Marine Science or Ecology.',
          'Field internships in coastal monitoring & GIS mapping.',
          'M.Sc./PhD in Marine Conservation.'
        ],
        syllabus_focus: 'Marine Ecology, GIS, Chemical Oceanography, Statistics.',
        duration_months: 72,
        cost_tier: 'moderate',
        fee_estimate_local: 'Varies; funded MSc/PhD options via Erasmus/research grants',
        source_url: 'https://www.ibiology.org'
      }
    ],
    resources: [
      {
        stage_label: '1. Foundations',
        title: 'NCERT Biology & Ecology Chapters',
        provider: 'NCERT e-Pathshala',
        url: 'https://epathshala.ncert.gov.in',
        resource_type: 'textbook',
        cost_type: '100% Free',
        language: 'English / Hindi'
      },
      {
        stage_label: '2. Core Syllabus',
        title: 'iBiology Open Research Seminars',
        provider: 'iBiology',
        url: 'https://www.ibiology.org',
        resource_type: 'course',
        cost_type: '100% Free',
        language: 'English'
      }
    ],
    stories: []
  },
  {
    slug: 'astrophysicist-space-scientist',
    title: 'Astrophysicist & Space Scientist',
    category: 'Pure Science & Research',
    is_niche: 1,
    remote_friendly: 0,
    summary:
      'Study stars, exoplanets, black holes, cosmology, or build satellite payloads and space missions at ISRO, IUCAA, IIA, or global observatories.',
    daily_reality:
      'Writing Python simulations, processing telescope data, solving differential equations, and building optical/radio instruments—not just looking through telescopes.',
    myths_vs_facts: [
      {
        myth: 'You must study Aerospace Engineering to work at ISRO or do space science.',
        fact: 'Astrophysicists come from B.Sc./BS-MS Physics & Maths (IISER, IIST, IIT, DU, CU) as well as Physics/CS/ECE.'
      }
    ],
    interest_tags: ['math-logic', 'lab-research', 'science-discovery'],
    try_it_week:
      'Explore PhET Gravity & Orbits simulations and watch ISRO mission technical briefings or MIT OCW Astrophysics lectures.',
    translations: {},
    paths: [
      {
        country_code: 'IN',
        region_code: 'ALL',
        entry_stage: 'after_10th',
        route_type: 'research',
        route_title: 'India Physics & Space Research Track (IIST / IISER / IISc)',
        steps: [
          'Class 11–12: PCM (Physics & Mathematics are essential).',
          'Appear for IISER IAT, JEE Advanced (for IIST Thiruvananthapuram / IITs), NEST, or CUET for B.Sc. Physics.',
          'Apply for DST INSPIRE-SHE if eligible.',
          'M.Sc. Physics / Astronomy (via JAM/JEST) → PhD at IUCAA (Pune), IIA (Bengaluru), TIFR, or ISRO ICRB.'
        ],
        syllabus_focus: 'Class 11–12 Mechanics, Electrodynamics, Optics, Calculus + Quantum/Statistical Physics.',
        duration_months: 96,
        cost_tier: 'low_govt',
        fee_estimate_local: '₹5,000 – ₹40,000/yr Govt/IISER/IIST (with strong scholarships)',
        source_url: 'https://www.isro.gov.in'
      },
      {
        country_code: 'GLOBAL',
        region_code: 'ALL',
        entry_stage: 'after_12th',
        route_type: 'research',
        route_title: 'Global Astronomy & Space Data Science Track',
        steps: [
          'B.S. Physics & Mathematics + Python data analysis.',
          'Analyze open NASA/ESA telescope datasets.',
          'Funded PhD in Astrophysics.'
        ],
        syllabus_focus: 'Classical & Quantum Mechanics, Electromagnetism, Astro-statistics, Python.',
        duration_months: 96,
        cost_tier: 'moderate',
        fee_estimate_local: 'Varies; PhDs in Physics are typically funded',
        source_url: 'https://www.nasa.gov'
      }
    ],
    resources: [
      {
        stage_label: '1. Foundations',
        title: 'PhET Physics & Astronomy Interactive Simulations',
        provider: 'University of Colorado Boulder',
        url: 'https://phet.colorado.edu',
        resource_type: 'lab',
        cost_type: '100% Free',
        language: 'English / Multilingual'
      },
      {
        stage_label: '2. Core Syllabus',
        title: 'MIT OpenCourseWare Physics & Astrophysics',
        provider: 'MIT OCW',
        url: 'https://ocw.mit.edu',
        resource_type: 'course',
        cost_type: '100% Free',
        language: 'English'
      }
    ],
    stories: []
  },
  {
    slug: 'forensic-scientist',
    title: 'Forensic Scientist & Crime Lab Analyst',
    category: 'Pure Science & Research',
    is_niche: 1,
    remote_friendly: 0,
    summary:
      'Analyze DNA, toxicology, digital devices, fingerprints, and ballistics to support justice and criminal investigations scientifically.',
    daily_reality:
      'Careful lab testing (chromatography, DNA PCR, digital disk imaging), documenting chain-of-custody logs, and presenting unbiased evidence reports to courts.',
    myths_vs_facts: [
      {
        myth: 'Forensic scientists chase criminals with guns like TV shows.',
        fact: 'Real forensic scientists work calmly inside state/central forensic labs (CFSL/SFSL) or cyber-forensics units.'
      }
    ],
    interest_tags: ['lab-research', 'law-society', 'security-puzzles', 'science-discovery'],
    try_it_week:
      'Take a free SWAYAM / Coursera audit overview of Forensic Science or learn basic digital forensics metadata inspection.',
    translations: {},
    paths: [
      {
        country_code: 'IN',
        region_code: 'ALL',
        entry_stage: 'after_10th',
        route_type: 'degree',
        route_title: 'India NFSU / CFSL Forensic Science Route',
        steps: [
          'Class 11–12: Science (PCB or PCM—both open forensic specializations; PCM great for cyber forensics).',
          'B.Sc. Forensic Science / Chemistry / Biotechnology / CS (via CUET or NFSU NFAT entrance).',
          'M.Sc. Forensic Science at National Forensic Sciences University (NFSU) or central universities.',
          'Apply for State/Central Forensic Science Labs (SFSL/CFSL) via PSC/UPSC/SSC.'
        ],
        syllabus_focus: 'Organic Chemistry, Genetics/DNA, Analytical Instrumentation, Criminal Law basics, Cyber Forensics.',
        duration_months: 60,
        cost_tier: 'low_govt',
        fee_estimate_local: '₹10,000 – ₹60,000/yr in Govt/NFSU campuses',
        source_url: 'https://cuet.nta.nic.in'
      },
      {
        country_code: 'GLOBAL',
        region_code: 'ALL',
        entry_stage: 'after_12th',
        route_type: 'degree',
        route_title: 'Global Forensic Chemistry / Digital Forensics Track',
        steps: [
          'B.S. in Chemistry, Biochemistry, or Computer Forensics.',
          'Lab accreditation & internship in toxicology or DFIR.',
          'Work in crime labs or corporate incident response.'
        ],
        syllabus_focus: 'Analytical Chemistry, Molecular Biology, Digital Forensics (DFIR).',
        duration_months: 48,
        cost_tier: 'moderate',
        fee_estimate_local: 'Varies by country',
        source_url: 'https://openstax.org'
      }
    ],
    resources: [
      {
        stage_label: '1. Foundations',
        title: 'OpenStax Chemistry & Biology Textbooks',
        provider: 'OpenStax (Rice University)',
        url: 'https://openstax.org',
        resource_type: 'textbook',
        cost_type: '100% Free',
        language: 'English'
      },
      {
        stage_label: '2. Core Syllabus',
        title: 'SWAYAM Forensic Science & Criminology Courses',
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
    slug: 'biotechnologist-geneticist',
    title: 'Biotechnologist & Genetic Researcher',
    category: 'Pure Science & Research',
    is_niche: 1,
    remote_friendly: 0,
    summary:
      'Use CRISPR, vaccines, bioinformatics, and microbial engineering to develop medicines, sustainable biofuels, and disease diagnostics.',
    daily_reality:
      'Pipetting, PCR/gene sequencing, running Python bioinformatics pipelines, sterile lab work, and reading biomedical literature.',
    myths_vs_facts: [
      {
        myth: 'Biotech requires going abroad immediately after 12th.',
        fact: 'India has thriving research hubs (IISc, NCBS, DBT institutes, Biocon/Serum/biopharma) plus funded GAT-B / CSIR-NET routes.'
      }
    ],
    interest_tags: ['lab-research', 'nature-plants', 'helping-health', 'science-discovery'],
    try_it_week:
      'Explore Khan Academy’s free Molecular Biology & CRISPR lessons and inspect a real gene sequence on NCBI.',
    translations: {},
    paths: [
      {
        country_code: 'IN',
        region_code: 'ALL',
        entry_stage: 'after_10th',
        route_type: 'research',
        route_title: 'India B.Sc./B.Tech Biotech → GAT-B / CSIR-NET Track',
        steps: [
          'Class 11–12: PCB (or PCMB for B.Tech Biotechnology).',
          'B.Sc. Biotechnology/Microbiology (CUET/State) OR B.Tech Biotech OR BS-MS at IISERs.',
          'M.Sc. via GAT-B (DBT offers monthly stipend at top institutes!) or IIT JAM.',
          'Enter Biopharma R&D, Bioinformatics, or funded PhD.'
        ],
        syllabus_focus: 'Cell Biology, Biochemistry, Genetics, Microbiology, Basic Coding (Python/R).',
        duration_months: 60,
        cost_tier: 'low_govt',
        fee_estimate_local: '₹10,000 – ₹50,000/yr Govt Universities',
        source_url: 'https://swayam.gov.in'
      },
      {
        country_code: 'GLOBAL',
        region_code: 'ALL',
        entry_stage: 'after_12th',
        route_type: 'research',
        route_title: 'Global Genomics & Computational Biology Track',
        steps: [
          'B.S. Molecular Biology or Bioinformatics.',
          'Learn Python/R genomic sequence analysis.',
          'M.Sc./PhD in Biomedical Engineering or Genetics.'
        ],
        syllabus_focus: 'Molecular Genetics, Bioinformatics, Bioprocess Engineering.',
        duration_months: 72,
        cost_tier: 'moderate',
        fee_estimate_local: 'Varies by country',
        source_url: 'https://www.ibiology.org'
      }
    ],
    resources: [
      {
        stage_label: '1. Foundations',
        title: 'Khan Academy AP Biology & Genetics',
        provider: 'Khan Academy',
        url: 'https://www.khanacademy.org',
        resource_type: 'course',
        cost_type: '100% Free',
        language: 'English'
      },
      {
        stage_label: '2. Core Syllabus',
        title: 'NPTEL Biotechnology & Bioinformatics',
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
    slug: 'environmental-climate-scientist',
    title: 'Environmental & Climate Scientist',
    category: 'Pure Science & Research',
    is_niche: 1,
    remote_friendly: 1,
    summary:
      'Measure air/water pollution, model climate risks, plan flood resilience, and advise cities & industries on net-zero sustainability.',
    daily_reality:
      'GIS satellite mapping, environmental impact assessments (EIA), water/soil testing, carbon accounting, and policy writing.',
    myths_vs_facts: [
      {
        myth: 'Environmental work is only unpaid volunteering.',
        fact: 'ESG consulting, climate tech startups, UN agencies, and state pollution control boards actively hire trained climate/EIA specialists.'
      }
    ],
    interest_tags: ['environment', 'nature-plants', 'law-society', 'science-discovery'],
    try_it_week:
      'Explore NASA Earth Observatory satellite maps and read an Environmental Impact Assessment summary on NDLI.',
    translations: {},
    paths: [
      {
        country_code: 'IN',
        region_code: 'ALL',
        entry_stage: 'after_10th',
        route_type: 'degree',
        route_title: 'India Environmental Science / Engineering Track',
        steps: [
          'Class 11–12: Science (PCB/PCM) or Geography+Maths.',
          'B.Sc. Environmental Science / Geography (GIS) OR B.Tech Environmental/Civil.',
          'M.Sc. Environmental Studies / Climate Science (e.g., TERI, JNU, DU, CU, IITs).',
          'Work with CPCB/SPCB, ESG firms, climate research centers, or NGOs.'
        ],
        syllabus_focus: 'Ecology, Atmospheric Science, GIS/Remote Sensing, Environmental Law.',
        duration_months: 60,
        cost_tier: 'low_govt',
        fee_estimate_local: '₹5,000 – ₹35,000/yr Govt Colleges',
        source_url: 'https://ndl.iitkgp.ac.in'
      },
      {
        country_code: 'GLOBAL',
        region_code: 'ALL',
        entry_stage: 'after_12th',
        route_type: 'degree',
        route_title: 'Global Climate Modeling & Sustainability Track',
        steps: [
          'B.S. Earth Sciences or Environmental Engineering.',
          'Learn QGIS (free open-source GIS) and Python climate data tools.',
          'Work in climate analytics, clean energy, or international policy.'
        ],
        syllabus_focus: 'Climate Physics, QGIS, Carbon Accounting, Sustainability Policy.',
        duration_months: 48,
        cost_tier: 'moderate',
        fee_estimate_local: 'Varies by country',
        source_url: 'https://ocw.mit.edu'
      }
    ],
    resources: [
      {
        stage_label: '1. Foundations',
        title: 'NDLI Environmental Science Archive',
        provider: 'National Digital Library of India',
        url: 'https://ndl.iitkgp.ac.in',
        resource_type: 'archive',
        cost_type: '100% Free',
        language: 'English / Multilingual'
      },
      {
        stage_label: '2. Core Syllabus',
        title: 'SWAYAM Environmental Studies & GIS',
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
    slug: 'mathematician-cryptographer',
    title: 'Mathematician & Cryptographer',
    category: 'Pure Science & Research',
    is_niche: 1,
    remote_friendly: 1,
    summary:
      'Use number theory, algebra, and proofs to secure banking, internet encryption, post-quantum cryptography, and quantitative modeling.',
    daily_reality:
      'Proving theorems on paper/whiteboard, checking cryptographic protocols for mathematical flaws, and implementing algorithms in Python/Rust/C++.',
    myths_vs_facts: [
      {
        myth: 'Pure Maths graduates only become school teachers.',
        fact: 'Cryptographers, quantitative analysts, and theoretical CS researchers are among the highest-demand specialists worldwide.'
      }
    ],
    interest_tags: ['math-logic', 'security-puzzles', 'lab-research'],
    try_it_week:
      'Read MIT OCW or Khan Academy intro to Modular Arithmetic and try solving a Caesar/RSA puzzle on PicoCTF.',
    translations: {},
    paths: [
      {
        country_code: 'IN',
        region_code: 'IN-WB',
        entry_stage: 'after_10th',
        route_type: 'research',
        route_title: 'India ISI Kolkata / CMI / IISER Math Track',
        steps: [
          'Class 11–12: Strong Mathematics focus; prepare for IOQM/RMO math olympiads alongside boards.',
          'Target ISI Kolkata (B.Math/B.Stat), Chennai Mathematical Institute (CMI), IISERs, or B.Sc. Maths Honours.',
          'Learn Cryptography & Discrete Math (NPTEL/MIT OCW).',
          'M.Math / PhD or enter cybersecurity cryptography & quant research.'
        ],
        syllabus_focus: 'Number Theory, Combinatorics, Linear Algebra, Real Analysis, Abstract Algebra.',
        duration_months: 60,
        cost_tier: 'free',
        fee_estimate_local: '₹0 (ISI Kolkata has zero tuition + monthly stipend!) to ₹15k/yr Govt B.Sc.',
        source_url: 'https://nptel.ac.in'
      },
      {
        country_code: 'GLOBAL',
        region_code: 'ALL',
        entry_stage: 'after_12th',
        route_type: 'research',
        route_title: 'Global Pure Math & Applied Cryptography Track',
        steps: [
          'B.S. Mathematics or Theoretical Computer Science.',
          'Study Dan Boneh Cryptography & Number Theory.',
          'Work in security protocol R&D or academia.'
        ],
        syllabus_focus: 'Number Theory, Elliptic Curves, Zero-Knowledge Proofs, Complexity Theory.',
        duration_months: 60,
        cost_tier: 'moderate',
        fee_estimate_local: 'Varies by country',
        source_url: 'https://ocw.mit.edu'
      }
    ],
    resources: [
      {
        stage_label: '1. Foundations',
        title: 'Khan Academy Higher Mathematics',
        provider: 'Khan Academy',
        url: 'https://www.khanacademy.org',
        resource_type: 'course',
        cost_type: '100% Free',
        language: 'English'
      },
      {
        stage_label: '2. Core Syllabus',
        title: 'MIT OCW Mathematics for Computer Science',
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
    slug: 'agritech-soil-scientist',
    title: 'Agricultural & Agritech Scientist',
    category: 'Pure Science & Research',
    is_niche: 1,
    remote_friendly: 0,
    summary:
      'Modernize farming with soil health science, precision irrigation, smart sensors, plant breeding, and sustainable food supply chains.',
    daily_reality:
      'Testing soil nutrients, designing crop trials with farmers, interpreting drone/satellite crop health data, and collaborating with ICAR or agritech startups.',
    myths_vs_facts: [
      {
        myth: 'Agriculture degrees are outdated or low-tech.',
        fact: 'Modern agritech combines genetics, IoT moisture sensors, drone spraying, and climate analytics—vital for food security.'
      }
    ],
    interest_tags: ['nature-plants', 'environment', 'machines-hardware', 'science-discovery'],
    try_it_week:
      'Browse ICAR (Indian Council of Agricultural Research) student guides and test soil pH/moisture concepts via free FAO/SWAYAM modules.',
    translations: {},
    paths: [
      {
        country_code: 'IN',
        region_code: 'IN-WB',
        entry_stage: 'after_10th',
        route_type: 'degree',
        route_title: 'West Bengal / India ICAR B.Sc. Agriculture Track',
        steps: [
          'Class 11–12: PCB or PCM or Agriculture stream.',
          'Appear for ICAR AIEEA (via CUET-ICAR) or state exams for BCKV (Mohanpur, WB) / UBKV (Cooch Behar) / Visva-Bharati.',
          'Complete 4-year B.Sc. (Hons) Agriculture.',
          'Option A: M.Sc. Agronomy/Soil Science via ICAR PG → ARS Scientist. Option B: NABARD/Agri Officer or Agritech startups.'
        ],
        syllabus_focus: 'Biology, Chemistry, Soil Science, Crop Physiology, Agrometeorology.',
        duration_months: 48,
        cost_tier: 'low_govt',
        fee_estimate_local: '₹8,000 – ₹30,000/yr at State Agri Universities (BCKV/UBKV)',
        source_url: 'https://icar.org.in'
      },
      {
        country_code: 'GLOBAL',
        region_code: 'ALL',
        entry_stage: 'after_12th',
        route_type: 'degree',
        route_title: 'Global Sustainable Agriculture & Food Systems Track',
        steps: [
          'B.S. Agronomy, Plant Breeding, or Agricultural Engineering.',
          'Gain hands-on experience in precision farming & GIS.',
          'Work with FAO, ag-biotech, or food resilience projects.'
        ],
        syllabus_focus: 'Soil Chemistry, Plant Genetics, Precision Ag, Hydrology.',
        duration_months: 48,
        cost_tier: 'moderate',
        fee_estimate_local: 'Varies by country',
        source_url: 'https://icar.org.in'
      }
    ],
    resources: [
      {
        stage_label: '1. Foundations',
        title: 'ICAR Educational & Crop Science Resources',
        provider: 'ICAR India',
        url: 'https://icar.org.in',
        resource_type: 'archive',
        cost_type: '100% Free',
        language: 'English / Hindi'
      },
      {
        stage_label: '2. Core Syllabus',
        title: 'SWAYAM Agricultural Sciences Courses',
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
    slug: 'archaeologist-heritage-researcher',
    title: 'Archaeologist & Heritage Researcher',
    category: 'Law, Policy & Society',
    is_niche: 1,
    remote_friendly: 0,
    summary:
      'Uncover ancient civilizations, conserve monuments, study inscriptions (epigraphy), and curate museums using history plus scientific dating tech.',
    daily_reality:
      'Field excavation documentation, LiDAR/GIS mapping, cataloging artifacts, lab conservation chemistry, and archival research.',
    myths_vs_facts: [
      {
        myth: 'Archaeology has no science in it.',
        fact: 'Modern archaeology uses radiocarbon dating, satellite imaging, 3D photogrammetry, and ancient DNA.'
      }
    ],
    interest_tags: ['storytelling-media', 'law-society', 'lab-research', 'science-discovery'],
    try_it_week:
      'Explore open digital museum collections and epigraphy papers on National Digital Library of India (NDLI).',
    translations: {},
    paths: [
      {
        country_code: 'IN',
        region_code: 'ALL',
        entry_stage: 'after_10th',
        route_type: 'research',
        route_title: 'India History / Archaeology / ASI Track',
        steps: [
          'Class 11–12: Humanities (History) or Science (great for archaeological science/GIS!).',
          'B.A. History / Ancient Indian History & Culture / Anthropology via CUET or state universities (CU, Visva-Bharati, BHU, DU).',
          'M.A. Archaeology + PG Diploma at Institute of Archaeology (ASI) or Deccan College Pune.',
          'Appear for UPSC/SSC/State Archaeology & Museum Curator exams or UGC-NET for research.'
        ],
        syllabus_focus: 'Ancient/Medieval History, Epigraphy, Field Excavation Methods, GIS, Art History.',
        duration_months: 72,
        cost_tier: 'low_govt',
        fee_estimate_local: '₹3,000 – ₹18,000/yr Govt Universities',
        source_url: 'https://ndl.iitkgp.ac.in'
      },
      {
        country_code: 'GLOBAL',
        region_code: 'ALL',
        entry_stage: 'after_12th',
        route_type: 'research',
        route_title: 'Global Digital Heritage & Archaeology Track',
        steps: [
          'B.A./B.S. Archaeology or Heritage Conservation.',
          'Learn 3D photogrammetry & GIS mapping.',
          'Work in museums, heritage GIS, or academic digs.'
        ],
        syllabus_focus: 'Field Archaeology, Conservation Science, 3D Scanning.',
        duration_months: 60,
        cost_tier: 'moderate',
        fee_estimate_local: 'Varies by country',
        source_url: 'https://ndl.iitkgp.ac.in'
      }
    ],
    resources: [
      {
        stage_label: '1. Foundations',
        title: 'NCERT History & Heritage Textbooks',
        provider: 'NCERT e-Pathshala',
        url: 'https://epathshala.ncert.gov.in',
        resource_type: 'textbook',
        cost_type: '100% Free',
        language: 'English / Hindi'
      },
      {
        stage_label: '2. Core Syllabus',
        title: 'NDLI History & Archaeology Collection',
        provider: 'NDLI',
        url: 'https://ndl.iitkgp.ac.in',
        resource_type: 'archive',
        cost_type: '100% Free',
        language: 'English / Regional'
      }
    ],
    stories: []
  },
  {
    slug: 'embedded-iot-engineer',
    title: 'Embedded Systems & IoT Hardware Engineer',
    category: 'Engineering & Trades',
    is_niche: 1,
    remote_friendly: 0,
    summary:
      'Design the firmware and circuit boards inside smart meters, medical devices, EV battery controllers, and industrial sensors.',
    daily_reality:
      'Writing memory-efficient C/C++ code, designing PCBs in KiCad, using multimeters/oscilloscopes, and debugging sensor communication (I2C/SPI/UART).',
    myths_vs_facts: [
      {
        myth: 'Hardware jobs have disappeared in India.',
        fact: 'EVs, semiconductor missions, medical devices, and IoT manufacturing have created strong demand for embedded firmware engineers.'
      }
    ],
    interest_tags: ['machines-hardware', 'coding-building', 'problem-solving'],
    try_it_week:
      'Download free KiCad or use Tinkercad Circuits online to wire a simulated temperature sensor with C++ code.',
    translations: {},
    paths: [
      {
        country_code: 'IN',
        region_code: 'IN-WB',
        entry_stage: 'after_10th',
        route_type: 'diploma_vocational',
        route_title: 'India Diploma ECE / B.Tech ECE Firmware Track',
        steps: [
          'After 10th: 3-year Diploma in Electronics & Telecomm (ETCE) OR Class 11–12 PCM → B.Tech ECE.',
          'Learn C, Digital Electronics, Microcontrollers (AVR/ARM/ESP32), RTOS, and KiCad PCB layout.',
          'Build 3 real sensor/IoT prototypes and document them on GitHub.'
        ],
        syllabus_focus: 'Digital Logic, Analog Circuits, Embedded C, Microcontrollers, Communication Protocols.',
        duration_months: 48,
        cost_tier: 'low_govt',
        fee_estimate_local: '₹8,000 – ₹45,000/yr Govt Polytechnic / Engg College',
        source_url: 'https://nptel.ac.in'
      },
      {
        country_code: 'GLOBAL',
        region_code: 'ALL',
        entry_stage: 'after_12th',
        route_type: 'degree',
        route_title: 'Global Firmware & VLSI Track',
        steps: [
          'B.S. Electrical/Computer Engineering.',
          'Master Embedded C/Rust, Linux kernel drivers, or Verilog.',
          'Apply to semiconductor, automotive, or IoT companies.'
        ],
        syllabus_focus: 'Computer Architecture, Embedded C/Rust, RTOS, PCB Design.',
        duration_months: 48,
        cost_tier: 'moderate',
        fee_estimate_local: 'Varies by country',
        source_url: 'https://ocw.mit.edu'
      }
    ],
    resources: [
      {
        stage_label: '1. Foundations',
        title: 'NPTEL Digital Circuits & Embedded Systems',
        provider: 'NPTEL',
        url: 'https://nptel.ac.in',
        resource_type: 'course',
        cost_type: '100% Free',
        language: 'English'
      },
      {
        stage_label: '2. Core Syllabus',
        title: 'MIT OCW Computation Structures',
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
    slug: 'open-source-maintainer-devrel',
    title: 'Open-Source Software & Developer Advocate',
    category: 'Cyber & Tech',
    is_niche: 1,
    remote_friendly: 1,
    summary:
      'Build public open-source tools, write developer documentation, give workshops, and connect global developer communities with software products.',
    daily_reality:
      'Triaging GitHub issues, writing sample apps and tutorials, recording crisp technical demos, reviewing community pull requests, and speaking at meetups.',
    myths_vs_facts: [
      {
        myth: 'You have to be a famous senior engineer to start open source.',
        fact: 'High school and college students contribute docs, bug fixes, and tests to major global projects—even earning stipends in Google Summer of Code.'
      }
    ],
    interest_tags: ['coding-building', 'storytelling-media', 'self-taught-friendly'],
    try_it_week:
      'Learn Git basics and fix a typo or small documentation gap in a beginner-friendly GitHub repository.',
    translations: {},
    paths: [
      {
        country_code: 'GLOBAL',
        region_code: 'ALL',
        entry_stage: 'any',
        route_type: 'skill_first',
        route_title: 'Global Open-Source Contribution & DevRel Track',
        steps: [
          'Learn Git, Markdown, and one core language (JavaScript/TypeScript or Python) via freeCodeCamp/MDN.',
          'Start contributing documentation, bug reproductions, and small fixes on GitHub.',
          'Write clear technical blog posts explaining what you learned.',
          'Apply for paid open-source fellowships (GSoC, Outreachy, LFX Mentorship) and remote DevRel roles.'
        ],
        syllabus_focus: 'Git/GitHub, Technical Writing, Web/API Demos, Public Speaking.',
        duration_months: 18,
        cost_tier: 'free',
        fee_estimate_local: '$0 (100% free open-source ecosystem)',
        source_url: 'https://developer.mozilla.org'
      },
      {
        country_code: 'IN',
        region_code: 'ALL',
        entry_stage: 'after_10th',
        route_type: 'skill_first',
        route_title: 'India College + GSoC / Community Track',
        steps: [
          'Any stream after 10th → BCA / B.Sc. / B.Tech.',
          'Join campus/city developer communities and contribute to open source during college.',
          'Target Google Summer of Code / Outreachy stipends.'
        ],
        syllabus_focus: 'Software Engineering, Documentation, Community Building.',
        duration_months: 36,
        cost_tier: 'free',
        fee_estimate_local: '₹0 – ₹25,000/yr',
        source_url: 'https://www.freecodecamp.org'
      }
    ],
    resources: [
      {
        stage_label: '1. Foundations',
        title: 'MDN Web Docs & Developer Guides',
        provider: 'Mozilla (MDN)',
        url: 'https://developer.mozilla.org',
        resource_type: 'textbook',
        cost_type: '100% Free',
        language: 'English'
      },
      {
        stage_label: '2. Core Syllabus',
        title: 'freeCodeCamp Open Source Curriculum',
        provider: 'freeCodeCamp',
        url: 'https://www.freecodecamp.org',
        resource_type: 'course',
        cost_type: '100% Free',
        language: 'English'
      }
    ],
    stories: []
  }
];
