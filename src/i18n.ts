import type { LanguageCode } from './types';

export const UI_TEXT: Record<
  LanguageCode,
  {
    brandName: string;
    brandSub: string;
    heroBadge: string;
    heroTitle: string;
    heroDesc: string;
    statCareers: string;
    statNiche: string;
    statResources: string;
    statScholarships: string;
    statStories: string;
    statLocal: string;
    navFinder: string;
    navExplore: string;
    navScholarships: string;
    navStories: string;
    navContribute: string;
    navReview: string;
    darkMode: string;
    lightMode: string;
    nicheBadge: string;
    remoteBadge: string;
    freeResources: string;
    viewRoadmap: string;
    printPdf: string;
    shareLink: string;
    linkCopied: string;
    likesLabel: string;
    topLovedTitle: string;
    topLovedSub: string;
    shareStoryBtn: string;
    // Wizard
    wizardTitle: string;
    wizardSub: string;
    noLoginBadge: string;
    q1Location: string;
    q2Stage: string;
    q3Interests: string;
    q4Style: string;
    q5Budget: string;
    locWB: string;
    locIN: string;
    locGlobal: string;
    stage10: string;
    stage12: string;
    stageAny: string;
    styleAny: string;
    styleSkill: string;
    styleResearch: string;
    styleDiploma: string;
    styleDegree: string;
    budgetFree: string;
    budgetLow: string;
    budgetMod: string;
    budgetAny: string;
    findMyPaths: string;
    matchingBtn: string;
    selectedCount: string;
    topMatchesTitle: string;
    prioritizedFor: string;
    matchedScholarshipsTitle: string;
    officialPortal: string;
    missingTitle: string;
    missingSub: string;
    missingPlaceholder: string;
    draftWithAiBtn: string;
    // Explore
    searchPlaceholder: string;
    allCategories: string;
    filtersLabel: string;
    filterNiche: string;
    filterFreeLow: string;
    filterRemote: string;
    sortLikes: string;
    sortDefault: string;
    showingOf: string;
    sampleCost: string;
    emptyAtlasTitle: string;
    emptyAtlasSub: string;
    // Modal & Road
    loadingRoadmap: string;
    dailyRealityTitle: string;
    tryWeekTitle: string;
    mythsFactsTitle: string;
    mythLabel: string;
    factLabel: string;
    roadmapTitle: string;
    roadmapSub: string;
    timeLabel: string;
    yearsLabel: string;
    monthsLabel: string;
    costLabel: string;
    syllabusLabel: string;
    freeStudyTitle: string;
    scholarshipsModalTitle: string;
    storiesModalTitle: string;
    shareStoryHeading: string;
    yourNamePh: string;
    yourCityPh: string;
    yourBgPh: string;
    yourStoryPh: string;
    yourAdvicePh: string;
    submitStoryBtn: string;
    submittingBtn: string;
    storySubmittedMsg: string;
    startPoint: string;
    goalDestination: string;
    stepLabel: string;
    // Scholarships Tab
    schHubTitle: string;
    schHubSub: string;
    schSearchPh: string;
    allLocations: string;
    allStages: string;
    eligibilityLabel: string;
    incomeLabel: string;
    windowLabel: string;
    visitPortal: string;
    // Stories Tab
    storiesHubTitle: string;
    storiesHubSub: string;
    selectCareerLabel: string;
    advice10Label: string;
    // Contribute Tab
    aiDraftTitle: string;
    aiDraftSub: string;
    careerNameLabel: string;
    careerNamePh: string;
    countryLabel: string;
    stateLabel: string;
    notesLabel: string;
    notesPh: string;
    genAiBtn: string;
    genAiBusy: string;
    volTitle: string;
    volSub: string;
    addSchBtn: string;
    addCareerBtn: string;
    submitContribBtn: string;
    // Review Tab
    reviewTitle: string;
    reviewSub: string;
    approvePublishBtn: string;
    rejectBtn: string;
    refreshBtn: string;
    pendingOpt: string;
    approvedOpt: string;
    rejectedOpt: string;
    allOpt: string;
    // Read Aloud, Share Parents & Social, Bookmarks, Compare, Docs, Support
    listenBtn: string;
    stopListenBtn: string;
    shareParentsBtn: string;
    shareWhatsApp: string;
    shareTelegram: string;
    shareX: string;
    nativeShareBtn: string;
    copyParentSummary: string;
    parentSummaryCopied: string;
    saveBtn: string;
    savedBtn: string;
    savedFilterBtn: string;
    compareBtn: string;
    comparingBadge: string;
    compareNowBtn: string;
    clearCompareBtn: string;
    compareTitle: string;
    scamAlertTitle: string;
    scamAlertBody: string;
    docsChecklistTitle: string;
    docsChecklistSub: string;
    doc10Marksheet: string;
    docAadhaar: string;
    docIncome: string;
    docDomicile: string;
    docCaste: string;
    docBank: string;
    supportTitle: string;
    supportSub: string;
    helplineStress: string;
    aptitudePortal: string;
    tabMore: string;
    // Bharsha-inspired Clean Redesign & Animated Guide
    alwaysSearchPh: string;
    searchBtnLabel: string;
    glanceTitle: string;
    glanceSub: string;
    howToTitle: string;
    howToSub: string;
    howStep1Title: string;
    howStep1Desc: string;
    howStep2Title: string;
    howStep2Desc: string;
    howStep3Title: string;
    howStep3Desc: string;
    simpleFinderTitle: string;
    simpleFinderSub: string;
    showMoreTags: string;
    showLessTags: string;
  }
> = {
  en: {
    brandName: 'CurioNest',
    brandSub: 'Nest of Curiosity & Careers • No Login',
    heroBadge: '100% Free • Non-Profit • Community + AI CurioNest',
    heroTitle: 'Find what truly fits you—beyond just Doctor, Engineer, ITI & Govt Jobs',
    heroDesc:
      'No signup or phone number needed. Answer 5 quick questions to explore real roadmaps (from White-Hat Hacking & Botany Research to Aviation & Skilled Trades), expected fees, free syllabus links, and state-to-global scholarships.',
    statCareers: 'Verified Careers',
    statNiche: 'Beyond-Conventional',
    statResources: 'Free Study & Syllabus Links',
    statScholarships: 'State, National & Global Scholarships',
    statStories: 'Real Stories',
    statLocal: 'Local D1 Mode (Not Deployed)',
    navFinder: 'Career Finder',
    navExplore: 'Explore All',
    navScholarships: 'Scholarships',
    navStories: 'Stories',
    navContribute: 'AI & Add',
    navReview: 'Review Queue',
    darkMode: 'Dark',
    lightMode: 'Light',
    nicheBadge: 'Beyond Conventional',
    remoteBadge: 'Global Remote',
    freeResources: 'Free Study Links',
    viewRoadmap: 'Open Road Map',
    printPdf: 'Print / Save PDF',
    shareLink: 'Copy Share Link',
    linkCopied: 'Link Copied!',
    likesLabel: 'likes',
    topLovedTitle: 'Most Loved Careers by Students',
    topLovedSub: 'Tap the heart on any career you love—top liked paths inspire other students!',
    shareStoryBtn: 'Share Your Story',
    wizardTitle: '5-Step Zero-Login Career Matcher',
    wizardSub: 'Pick what makes you curious—our D1 engine matches conventional, specialized, skill-first, and research paths with scholarships.',
    noLoginBadge: 'No Login Required',
    q1Location: '1. Where are you located?',
    q2Stage: '2. Where are you right now?',
    q3Interests: '3. Pick up to 5 things that make you curious:',
    q4Style: '4. Preferred Learning Style',
    q5Budget: '5. Family Budget Comfort',
    locWB: 'India — West Bengal (SVMCM, Aikyashree, Oasis, WBJEE/JEXPO)',
    locIN: 'India — Other States / National (NSP, CUET, JEE, NEET, INSPIRE)',
    locGlobal: 'Global / Outside India (Open Self-Taught & International Tracks)',
    stage10: 'Completed / Studying Class 10 (Secondary / Madhyamik)',
    stage12: 'Completed / Studying Class 12 (HS / High School)',
    stageAny: 'Any Stage / Career Switch / Self-Learner',
    styleAny: 'Show All Paths (Degree, Research, Diploma & Skill-First)',
    styleSkill: 'Skill-First / Self-Taught / Portfolio (Fastest & Free)',
    styleResearch: 'Pure Science & Deep Research (IISER / CSIR / PhD)',
    styleDiploma: 'Practical Diploma / Polytechnic / ITI',
    styleDegree: 'Formal University Degree',
    budgetFree: 'Free / Zero-Tuition / Open Resources Only',
    budgetLow: 'Government College / Scholarship-Supported',
    budgetMod: 'Moderate College Fees',
    budgetAny: 'Any Budget',
    findMyPaths: 'Find My Career Paths',
    matchingBtn: 'Matching from D1...',
    selectedCount: 'Selected interests',
    topMatchesTitle: 'Top Personalized Career Matches',
    prioritizedFor: 'Paths prioritized for',
    matchedScholarshipsTitle: 'Scholarships Matching Your Location & Stage',
    officialPortal: 'Official Portal ↗',
    missingTitle: "Didn't see the exact career in your mind?",
    missingSub: 'Ask CurioNest AI + Community to draft a roadmap & free study links for any career worldwide.',
    missingPlaceholder: 'e.g., Quantum Computing, Tea Taster...',
    draftWithAiBtn: 'Draft with AI',
    searchPlaceholder: 'Search all 1,000+ careers (e.g., hacker, botany, pilot, drone, forensic, UX...)',
    allCategories: 'All Categories',
    filtersLabel: 'Filters:',
    filterNiche: 'Beyond Doctor/Engg/Gov/ITI',
    filterFreeLow: 'Free / Low-Cost Govt',
    filterRemote: 'Global Remote',
    sortLikes: 'Most Liked First',
    sortDefault: 'Explore Order',
    showingOf: 'Showing',
    sampleCost: 'Estimated Cost:',
    emptyAtlasTitle: 'is not in the verified Atlas yet!',
    emptyAtlasSub: 'Use our AI + Community Career Drafter to generate a roadmap & free study links.',
    loadingRoadmap: 'Loading full career roadmap from D1...',
    dailyRealityTitle: 'What You Actually Do Daily (Reality Check)',
    tryWeekTitle: 'Try It This Week (Free Starter Challenge)',
    mythsFactsTitle: 'Myths vs. Facts',
    mythLabel: 'Myth:',
    factLabel: 'Fact:',
    roadmapTitle: 'Interactive Journey Road & Map Milestones',
    roadmapSub: 'Follow each map pointer along the road from where you are today to your goal.',
    timeLabel: 'Time:',
    yearsLabel: 'yrs',
    monthsLabel: 'months',
    costLabel: 'Expected Cost:',
    syllabusLabel: 'Core Syllabus & Exams:',
    freeStudyTitle: '100% Free Syllabus & Study Material Links',
    scholarshipsModalTitle: 'Applicable Scholarships & Grants',
    storiesModalTitle: 'Real Community Stories',
    shareStoryHeading: 'Share Your Career Story (Appears Instantly with Like Button!)',
    yourNamePh: 'Your Name / Initials',
    yourCityPh: 'City / State / Country',
    yourBgPh: 'Your education path (e.g., WBBSE -> Govt B.Sc -> PhD)',
    yourStoryPh: 'Share what helped you, challenges, and low-cost/free resources you used...',
    yourAdvicePh: 'One piece of advice for a confused Class 10 student',
    submitStoryBtn: 'Publish Story',
    submittingBtn: 'Publishing...',
    storySubmittedMsg: 'Published! Your story is now live with a Like button.',
    startPoint: 'START: Where You Are Today',
    goalDestination: 'DESTINATION: Career Ready!',
    stepLabel: 'Milestone',
    schHubTitle: 'State, National & Global Scholarships Hub',
    schHubSub: 'Official .gov & verified portals—never pay an agent. Always verify deadlines on the official link.',
    schSearchPh: 'Search SVMCM, INSPIRE, Pragati, Aikyashree, GSoC...',
    allLocations: 'All Locations (WB + India + Global)',
    allStages: 'All Education Stages',
    eligibilityLabel: 'Eligibility:',
    incomeLabel: 'Income Limit:',
    windowLabel: 'Typical Open Window:',
    visitPortal: 'Visit Official Portal',
    storiesHubTitle: 'Real Student & Mentor Career Stories',
    storiesHubSub: 'Real journeys from students & professionals who chose paths they love—like the stories that inspire you or share your own!',
    selectCareerLabel: 'Which career is your story about?',
    advice10Label: 'Advice for Class 10 students:',
    aiDraftTitle: 'Ask AI to Draft Any Missing Career',
    aiDraftSub: 'Type any career in the world—AI drafts the step-by-step path, expected cost, and free study links, then sends it to the Review Queue.',
    careerNameLabel: 'Career Name',
    careerNamePh: 'e.g., Quantum Computing Researcher, Wildlife Filmmaker...',
    countryLabel: 'Country',
    stateLabel: 'State / Region',
    notesLabel: 'Optional Student Focus / Notes',
    notesPh: 'e.g., After 10th class with low budget, prefers open-source tools...',
    genAiBtn: 'Generate AI Career Draft',
    genAiBusy: 'Synthesizing Roadmap & Free Links...',
    volTitle: 'Volunteer Contribution (Worldwide)',
    volSub: 'Teachers, researchers, and seniors worldwide can add verified scholarships or careers without logging in.',
    addSchBtn: 'Add Scholarship',
    addCareerBtn: 'Add Missing Career',
    submitContribBtn: 'Submit Contribution',
    reviewTitle: 'Community & AI Moderation Queue (Local Test Mode)',
    reviewSub: 'AI drafts & volunteer submissions land here first before publishing live into D1 tables.',
    approvePublishBtn: 'Approve & Publish to D1',
    rejectBtn: 'Reject',
    refreshBtn: 'Refresh',
    pendingOpt: 'Pending Review',
    approvedOpt: 'Approved',
    rejectedOpt: 'Rejected',
    allOpt: 'All Submissions',
    listenBtn: 'Listen',
    stopListenBtn: 'Stop',
    shareParentsBtn: 'Share to Parents',
    shareWhatsApp: 'WhatsApp Parents',
    shareTelegram: 'Telegram',
    shareX: 'Post on X',
    nativeShareBtn: 'Share App / Link',
    copyParentSummary: 'Copy Parent Summary',
    parentSummaryCopied: 'Parent Summary Copied!',
    saveBtn: 'Save',
    savedBtn: 'Saved',
    savedFilterBtn: 'My Saved',
    compareBtn: 'Compare',
    comparingBadge: 'Comparing',
    compareNowBtn: 'Compare 2 Now',
    clearCompareBtn: 'Clear',
    compareTitle: 'Side-by-Side Career Comparison',
    scamAlertTitle: 'Student Safety Guardrail (Zero Agents / Zero Debt Trap)',
    scamAlertBody:
      'Never pay any middleman for government scholarships (use only .gov.in portals), and remember you do not need ₹1 lakh coaching to start skills or science.',
    docsChecklistTitle: 'Essential Documents Checklist (Keep Ready After Class 10)',
    docsChecklistSub: 'Saved privately on your phone—tick what you already have so you never miss a scholarship deadline:',
    doc10Marksheet: 'Class 10 Marksheet / Admit Card',
    docAadhaar: 'Aadhaar Card (Mobile linked for OTP)',
    docIncome: 'Family Income Certificate (from BDO/SDO/Municipality)',
    docDomicile: 'Domicile / Residence Certificate (for State Schemes)',
    docCaste: 'Caste / Minority / Disability Certificate (if applicable)',
    docBank: 'Student Bank Account (Aadhaar-seeded for DBT)',
    supportTitle: 'Free Official Helplines & Aptitude Tools (Every Student Deserves Support)',
    supportSub: 'Confused or feeling exam/family pressure after Class 10? You are never alone—these official Govt services are 100% free:',
    helplineStress: 'Tele-MANAS 24×7 Free Stress & Counseling Helpline: Call 14416',
    aptitudePortal: 'NCERT Tamanna Free Aptitude Test',
    tabMore: 'More / AI',
    alwaysSearchPh: 'Search any career anytime (e.g., hacker, botany, pilot, drone, UX)...',
    searchBtnLabel: 'Search',
    glanceTitle: 'CurioNest at a Glance',
    glanceSub: 'Zero login • Free OER links • Local & Global',
    howToTitle: 'How to Use CurioNest (3 Easy Steps)',
    howToSub: 'Watch our animated guides show how to search, compare 2 paths, and share with your family.',
    howStep1Title: '1. Search or Tap Likes',
    howStep1Desc: 'Use the top search bar anytime—or tap 1–3 things you enjoy below.',
    howStep2Title: '2. Compare Any 2 Careers',
    howStep2Desc: 'Tap Compare on any 2 cards to see time, fees, and daily life side-by-side.',
    howStep3Title: '3. Listen & Share to Parents',
    howStep3Desc: 'Tap Listen in your language, follow the road pins, and WhatsApp parents!',
    simpleFinderTitle: 'Quick 3-Step Career Finder',
    simpleFinderSub: 'Give 3 simple answers—no signup, no confusion.',
    showMoreTags: 'Show all 16 interests',
    showLessTags: 'Show fewer',
  },
  bn: {
    brandName: 'CurioNest (কিউরিওনেস্ট)',
    brandSub: 'কৌতূহল ও ক্যারিয়ারের নীড় • লগইন নেই',
    heroBadge: '১০০% বিনামূল্যে • কমিউনিটি + AI কিউরিওনেস্ট',
    heroTitle: 'শুধু ডাক্তার, ইঞ্জিনিয়ার বা সরকারি চাকরি নয়—আপনার আসল পছন্দের ক্যারিয়ার খুঁজুন',
    heroDesc:
      'কোনো লগইন বা ফোন নম্বর লাগবে না। ৫টি সহজ প্রশ্নের উত্তর দিন—হোয়াইট-হ্যাট হ্যাকিং ও উদ্ভিদবিজ্ঞান গবেষণা থেকে শুরু করে এভিয়েশন ও স্কিল ট্রেনিংয়ের পথ, খরচ, ফ্রি সিলেবাস লিংক ও স্কলারশিপ জানুন।',
    statCareers: 'যাচাইকৃত ক্যারিয়ার',
    statNiche: 'ব্যতিক্রমী পথ',
    statResources: 'ফ্রি পড়াশোনা ও সিলেবাস লিংক',
    statScholarships: 'রাজ্য, জাতীয় ও বিশ্ব স্কলারশিপ',
    statStories: 'বাস্তব গল্প',
    statLocal: 'লোকাল D1 মোড (আপলোড হয়নি)',
    navFinder: 'ক্যারিয়ার খুঁজুন',
    navExplore: 'সব দেখুন',
    navScholarships: 'স্কলারশিপ',
    navStories: 'বাস্তব গল্প',
    navContribute: 'AI ও যোগ করুন',
    navReview: 'রিভিউ কিউ',
    darkMode: 'ডার্ক',
    lightMode: 'লাইট',
    nicheBadge: 'ব্যতিক্রমী পথ',
    remoteBadge: 'গ্লোবাল রিমোট',
    freeResources: 'ফ্রি স্টাডি লিংক',
    viewRoadmap: 'রোড ম্যাপ দেখুন',
    printPdf: 'প্রিন্ট / PDF সেভ',
    shareLink: 'শেয়ার লিংক কপি',
    linkCopied: 'লিংক কপি হয়েছে!',
    likesLabel: 'পছন্দ',
    topLovedTitle: 'শিক্ষার্থীদের সবচেয়ে পছন্দের ক্যারিয়ার',
    topLovedSub: 'যেকোনো ক্যারিয়ারে ❤️ লাইক দিন—বেশি লাইক পাওয়া পথগুলো সবার সামনে দেখাবে!',
    shareStoryBtn: 'আপনার গল্প শেয়ার করুন',
    wizardTitle: '৫-ধাপের লগইন-ছাড়া ক্যারিয়ার ম্যাচিং',
    wizardSub: 'আপনার আগ্রহ বেছে নিন—আমাদের D1 ইঞ্জিন প্রথাগত, গবেষণামূলক ও স্কিল-ভিত্তিক পথ এবং স্কলারশিপ খুঁজে দেবে।',
    noLoginBadge: 'লগইন লাগবে না',
    q1Location: '১. আপনি কোথায় থাকেন?',
    q2Stage: '২. আপনার বর্তমান শিক্ষাগত ধাপ কী?',
    q3Interests: '৩. আপনার পছন্দের সর্বোচ্চ ৫টি বিষয় বেছে নিন:',
    q4Style: '৪. শেখার পছন্দের ধরন',
    q5Budget: '৫. পরিবারের বাজেট সুবিধা',
    locWB: 'ভারত — পশ্চিমবঙ্গ (SVMCM, ঐক্যশ্রী, ওয়েসিস, WBJEE/JEXPO)',
    locIN: 'ভারত — অন্যান্য রাজ্য / জাতীয় (NSP, CUET, JEE, NEET, INSPIRE)',
    locGlobal: 'বিশ্বব্যাপী / ভারতের বাইরে (ফ্রি অনলাইন ও আন্তর্জাতিক পথ)',
    stage10: 'দশম শ্রেণি / মাধ্যমিক সম্পন্ন বা পাঠরত',
    stage12: 'দ্বাদশ শ্রেণি / উচ্চমাধ্যমিক সম্পন্ন বা পাঠরত',
    stageAny: 'যেকোনো ধাপ / ক্যারিয়ার পরিবর্তন / স্ব-শিক্ষার্থী',
    styleAny: 'সব পথ দেখান (ডিগ্রি, গবেষণা, ডিপ্লোমা ও স্কিল-ফার্স্ট)',
    styleSkill: 'স্কিল-ফার্স্ট / সেল্ফ-লার্নিং / পোর্টফোলিও (দ্রুত ও ফ্রি)',
    styleResearch: 'বিশুদ্ধ বিজ্ঞান ও গবেষণা (IISER / CSIR / PhD)',
    styleDiploma: 'ব্যাবহারিক ডিপ্লোমা / পলিটেকনিক / আইটিআই',
    styleDegree: 'প্রথাগত বিশ্ববিদ্যালয় ডিগ্রি',
    budgetFree: 'সম্পূর্ণ ফ্রি / জিরো টিউশন / ওপেন রিসোর্স',
    budgetLow: 'সরকারি কলেজ / স্কলারশিপ নির্ভর',
    budgetMod: 'মাঝারি কলেজ ফি',
    budgetAny: 'যেকোনো বাজেট',
    findMyPaths: 'আমার ক্যারিয়ার পথ দেখুন',
    matchingBtn: 'D1 থেকে খোঁজা হচ্ছে...',
    selectedCount: 'নির্বাচিত আগ্রহ',
    topMatchesTitle: 'আপনার জন্য সেরা ক্যারিয়ার ম্যাচ',
    prioritizedFor: 'অগ্রাধিকার প্রাপ্ত এলাকা:',
    matchedScholarshipsTitle: 'আপনার এলাকা ও ধাপের উপযুক্ত স্কলারশিপ',
    officialPortal: 'অফিশিয়াল পোর্টাল ↗',
    missingTitle: 'আপনার মনের মতো ক্যারিয়ারটি এখানে নেই?',
    missingSub: 'আমাদের CurioNest AI ও কমিউনিটির সাহায্যে যেকোনো নতুন ক্যারিয়ারের রোডম্যাপ ও ফ্রি লিংক তৈরি করুন।',
    missingPlaceholder: 'যেমন: কোয়ান্টাম কম্পিউটিং, টি টেস্টার...',
    draftWithAiBtn: 'AI দিয়ে তৈরি করুন',
    searchPlaceholder: '১,০০০+ ক্যারিয়ার খুঁজুন (যেমন: হ্যাকার, বোটানি, পাইলট, ড্রোন, ফরেনসিক...)',
    allCategories: 'সব বিভাগ',
    filtersLabel: 'ফিল্টার:',
    filterNiche: 'প্রথাগতের বাইরে (Beyond Engg/Doc)',
    filterFreeLow: 'ফ্রি / কম খরচে সরকারি পথ',
    filterRemote: 'গ্লোবাল রিমোট',
    sortLikes: 'সবচেয়ে বেশি লাইক',
    sortDefault: 'সাধারণ ক্রম',
    showingOf: 'দেখানো হচ্ছে',
    sampleCost: 'আনুমানিক খরচ:',
    emptyAtlasTitle: 'এখনো অ্যাটলাসে যুক্ত হয়নি!',
    emptyAtlasSub: 'AI ক্যারিয়ার ড্রাফটার ব্যবহার করে এর রোডম্যাপ ও ফ্রি স্টাডি লিংক তৈরি করুন।',
    loadingRoadmap: 'D1 থেকে সম্পূর্ণ রোডম্যাপ লোড হচ্ছে...',
    dailyRealityTitle: 'প্রতিদিন আসলেই কী কাজ করতে হয় (বাস্তব চিত্র)',
    tryWeekTitle: 'এই সপ্তাহেই চেষ্টা করে দেখুন (ফ্রি চ্যালেঞ্জ)',
    mythsFactsTitle: 'ভুল ধারণা বনাম আসল সত্য',
    mythLabel: 'ভুল ধারণা:',
    factLabel: 'আসল সত্য:',
    roadmapTitle: 'বাস্তব রাস্তার মতো ধাপে ধাপে রোড ম্যাপ',
    roadmapSub: 'আজকের অবস্থান থেকে আপনার লক্ষ্যে পৌঁছানোর প্রতিটি ম্যাপ পয়েন্টার অনুসরণ করুন।',
    timeLabel: 'সময়:',
    yearsLabel: 'বছর',
    monthsLabel: 'মাস',
    costLabel: 'সম্ভাব্য খরচ:',
    syllabusLabel: 'মূল সিলেবাস ও পরীক্ষা:',
    freeStudyTitle: '১০০% ফ্রি সিলেবাস ও পড়াশোনার লিংক',
    scholarshipsModalTitle: 'উপযুক্ত স্কলারশিপ ও অনুদান',
    storiesModalTitle: 'শিক্ষার্থী ও মেন্টরদের বাস্তব গল্প',
    shareStoryHeading: 'আপনার ক্যারিয়ারের গল্প লিখুন (সাথে সাথেই লাইক বাটনসহ প্রকাশিত হবে!)',
    yourNamePh: 'আপনার নাম / সংক্ষিপ্ত নাম',
    yourCityPh: 'শহর / রাজ্য / দেশ',
    yourBgPh: 'আপনার পড়াশোনার পথ (যেমন: মাধ্যমিক -> সরকারি বিএসসি -> পিএইচডি)',
    yourStoryPh: 'আপনার অভিজ্ঞতা, চ্যালেঞ্জ এবং কোন ফ্রি রিসোর্স সাহায্য করেছে লিখুন...',
    yourAdvicePh: 'দশম শ্রেণির শিক্ষার্থীদের জন্য আপনার একটি পরামর্শ',
    submitStoryBtn: 'গল্প প্রকাশ করুন',
    submittingBtn: 'প্রকাশ হচ্ছে...',
    storySubmittedMsg: 'প্রকাশিত হয়েছে! আপনার গল্পটি এখন লাইক বাটনসহ লাইভ আছে।',
    startPoint: 'শুরু: আজকের অবস্থান',
    goalDestination: 'গন্তব্য: সফল ক্যারিয়ার!',
    stepLabel: 'ধাপ',
    schHubTitle: 'রাজ্য, জাতীয় ও বিশ্ব স্কলারশিপ হাব',
    schHubSub: 'শুধুমাত্র অফিশিয়াল .gov ও যাচাইকৃত পোর্টাল—কখনো কোনো এজেন্টকে টাকা দেবেন না।',
    schSearchPh: 'SVMCM, INSPIRE, ঐক্যশ্রী, প্রগতি খুঁজুন...',
    allLocations: 'সব এলাকা (পশ্চিমবঙ্গ + ভারত + বিশ্ব)',
    allStages: 'সব শিক্ষাগত ধাপ',
    eligibilityLabel: 'যোগ্যতা:',
    incomeLabel: 'আয়ের সীমা:',
    windowLabel: 'আবেদনের সময়:',
    visitPortal: 'অফিশিয়াল পোর্টাল দেখুন',
    storiesHubTitle: 'বাস্তব শিক্ষার্থী ও মেন্টরদের গল্প',
    storiesHubSub: 'যারা নিজেদের পছন্দের পথে সফল হয়েছেন তাদের গল্প পড়ুন, ❤️ লাইক দিন এবং নিজের গল্প শেয়ার করুন!',
    selectCareerLabel: 'আপনার গল্পটি কোন ক্যারিয়ার সম্পর্কে?',
    advice10Label: 'দশম শ্রেণির জন্য পরামর্শ:',
    aiDraftTitle: 'যেকোনো অজানা ক্যারিয়ার AI দিয়ে তৈরি করুন',
    aiDraftSub: 'বিশ্বের যেকোনো পেশার নাম লিখুন—AI তার ধাপ, খরচ ও ফ্রি পড়াশোনার লিংক বানিয়ে রিভিউ কিউতে পাঠাবে।',
    careerNameLabel: 'ক্যারিয়ারের নাম',
    careerNamePh: 'যেমন: কোয়ান্টাম কম্পিউটিং রিসার্চার, ওয়াইল্ডলাইফ ফটোগ্রাফার...',
    countryLabel: 'দেশ',
    stateLabel: 'রাজ্য / অঞ্চল',
    notesLabel: 'অতিরিক্ত তথ্য (ঐচ্ছিক)',
    notesPh: 'যেমন: দশম শ্রেণির পর কম খরচে বা ফ্রি কোর্সে...',
    genAiBtn: 'AI ক্যারিয়ার ড্রাফট তৈরি করুন',
    genAiBusy: 'রোডম্যাপ ও ফ্রি লিংক তৈরি হচ্ছে...',
    volTitle: 'স্বেচ্ছাসেবক অবদান (বিশ্বব্যাপী)',
    volSub: 'শিক্ষক, গবেষক ও সিনিয়ররা লগইন ছাড়াই নতুন স্কলারশিপ বা ক্যারিয়ার যোগ করতে পারেন।',
    addSchBtn: 'স্কলারশিপ যোগ করুন',
    addCareerBtn: 'নতুন ক্যারিয়ার যোগ করুন',
    submitContribBtn: 'জমা দিন',
    reviewTitle: 'কমিউনিটি ও AI মডারেশন কিউ (লোকাল টেস্ট)',
    reviewSub: 'ভুল তথ্য বা ভুয়া লিংক ঠেকাতে সব AI ড্রাফট ও অবদান প্রথমে এখানে আসে।',
    approvePublishBtn: 'অনুমোদন ও প্রকাশ করুন',
    rejectBtn: 'বাতিল করুন',
    refreshBtn: 'রিফ্রেশ',
    pendingOpt: 'অপেক্ষমাণ (Pending)',
    approvedOpt: 'অনুমোদিত (Approved)',
    rejectedOpt: 'বাতিল (Rejected)',
    allOpt: 'সব তালিকা',
    listenBtn: 'শুনুন (Read)',
    stopListenBtn: 'থামান',
    shareParentsBtn: 'মা-বাবাকে পাঠান',
    shareWhatsApp: 'হোয়াটসঅ্যাপ (মা-বাবা)',
    shareTelegram: 'টেলিগ্রাম',
    shareX: 'X-এ শেয়ার',
    nativeShareBtn: 'শেয়ার করুন',
    copyParentSummary: 'অভিভাবক সারাংশ কপি',
    parentSummaryCopied: 'কপি হয়েছে!',
    saveBtn: 'সেভ',
    savedBtn: 'সেভড',
    savedFilterBtn: 'আমার সেভড',
    compareBtn: 'তুলনা',
    comparingBadge: 'তুলনায়',
    compareNowBtn: '২টি তুলনা করুন',
    clearCompareBtn: 'মুছুন',
    compareTitle: 'পাশাপাশি ২টি ক্যারিয়ার তুলনা',
    scamAlertTitle: 'শিক্ষার্থী সুরক্ষা সতর্কতা (দালাল ও অতিরিক্ত খরচ এড়িয়ে চলুন)',
    scamAlertBody:
      'সরকারি স্কলারশিপের জন্য কখনো কাউকে টাকা দেবেন না (শুধু .gov.in পোর্টাল ব্যবহার করুন)। ভালো ক্যারিয়ার শুরু করতে লাখ টাকার কোচিং বাধ্যতামূলক নয়।',
    docsChecklistTitle: 'প্রয়োজনীয় কাগজপত্রের চেকলিস্ট (দশম শ্রেণির পর প্রস্তুত রাখুন)',
    docsChecklistSub: 'আপনার ফোনেই সেভ থাকবে—যেগুলো আছে টিক দিন যাতে স্কলারশিপের তারিখ মিস না হয়:',
    doc10Marksheet: 'দশম শ্রেণির মার্কশিট / অ্যাডমিট কার্ড',
    docAadhaar: 'আধার কার্ড (OTP-র জন্য মোবাইল নম্বর যুক্ত)',
    docIncome: 'পারিবারিক আয়ের শংসাপত্র (BDO/SDO/মিউনিসিপ্যালিটি)',
    docDomicile: 'স্থায়ী বাসিন্দা শংসাপত্র (রাজ্য স্কলারশিপের জন্য)',
    docCaste: 'জাতি / সংখ্যালঘু / প্রতিবন্ধী শংসাপত্র (প্রযোজ্য হলে)',
    docBank: 'শিক্ষার্থীর নিজস্ব ব্যাংক অ্যাকাউন্ট (আধার যুক্ত DBT)',
    supportTitle: 'বিনামূল্যে সরকারি হেল্পলাইন ও অ্যাপ্টিটিউড টেস্ট',
    supportSub: 'দশম শ্রেণির পর চাপে থাকলে বা বিভ্রান্ত লাগলে কথা বলুন—সরকারি এই সেবাগুলো ১০০% ফ্রি:',
    helplineStress: 'Tele-MANAS ২৪×৭ ফ্রি মানসিক সহায়তা হেল্পলাইন: কল করুন 14416',
    aptitudePortal: 'NCERT তামান্না ফ্রি অ্যাপ্টিটিউড টেস্ট',
    tabMore: 'আরও / AI',
    alwaysSearchPh: 'যেকোনো সময় ক্যারিয়ার খুঁজুন (যেমন: হ্যাকার, বোটানি, পাইলট, ড্রোন)...',
    searchBtnLabel: 'খুঁজুন',
    glanceTitle: 'এক নজরে CurioNest (কিউরিওনেস্ট)',
    glanceSub: 'লগইন নেই • ফ্রি পড়াশোনা • রাজ্য ও বিশ্ব',
    howToTitle: 'কীভাবে ব্যবহার করবেন (৩টি সহজ ধাপ)',
    howToSub: 'সার্চ, ২টি ক্যারিয়ারের তুলনা এবং মা-বাবাকে জানানোর সহজ নিয়ম দেখুন।',
    howStep1Title: '১. খুঁজুন বা পছন্দ বেছে নিন',
    howStep1Desc: 'উপরের সার্চ বক্সে লিখুন অথবা নিচের কার্ড থেকে ১-৩টি পছন্দ ট্যাপ করুন।',
    howStep2Title: '২. ২টি ক্যারিয়ার তুলনা করুন',
    howStep2Desc: 'যেকোনো ২টি কার্ডে Compare টিপে সময়, খরচ ও কাজ পাশাপাশি দেখুন।',
    howStep3Title: '৩. শুনুন ও মা-বাবাকে পাঠান',
    howStep3Desc: 'বাংলায় শুনুন, রোড ম্যাপ দেখুন এবং হোয়াটসঅ্যাপে মা-বাবাকে পাঠান!',
    simpleFinderTitle: 'সহজ ৩-ধাপের ক্যারিয়ার ফাইন্ডার',
    simpleFinderSub: 'সহজ ৩টি উত্তর দিন—কোনো লগইন বা ঝামেলা নেই।',
    showMoreTags: 'সব ১৬টি বিষয় দেখুন',
    showLessTags: 'কম দেখান',
  },
  hi: {
    brandName: 'CurioNest (क्यूरियोनेस्ट)',
    brandSub: 'जिज्ञासा और करियर का नीड़ • बिना लॉगिन',
    heroBadge: '100% मुफ्त • कम्युनिटी + AI क्यूरियोनेस्ट',
    heroTitle: 'सिर्फ डॉक्टर, इंजीनियर या सरकारी नौकरी ही नहीं—अपनी असली रुचि का करियर चुनें',
    heroDesc:
      'कोई लॉगिन या फोन नंबर नहीं। 5 आसान सवालों के जवाब दें और पाएं असली रोडमैप (व्हाइट-हैट हैकिंग और बॉटनी रिसर्च से लेकर एविएशन व स्किल ट्रेनिंग तक), खर्च, मुफ्त सिलेबस लिंक और राज्य व राष्ट्रीय स्कॉलरशिप।',
    statCareers: 'सत्यापित करियर',
    statNiche: 'लीक से हटकर',
    statResources: 'मुफ्त स्टडी और सिलेबस लिंक',
    statScholarships: 'राज्य, राष्ट्रीय व वैश्विक स्कॉलरशिप',
    statStories: 'असली कहानियां',
    statLocal: 'लोकल D1 मोड (अपलोड नहीं)',
    navFinder: 'करियर खोजें',
    navExplore: 'सभी करियर',
    navScholarships: 'स्कॉलरशिप',
    navStories: 'कहानियां',
    navContribute: 'AI और जोड़ें',
    navReview: 'रिव्यू क्यू',
    darkMode: 'डार्क',
    lightMode: 'लाइट',
    nicheBadge: 'लीक से हटकर',
    remoteBadge: 'ग्लोबल रिमोट',
    freeResources: 'मुफ्त स्टडी लिंक',
    viewRoadmap: 'रोड मैप खोलें',
    printPdf: 'प्रिंट / PDF सेव',
    shareLink: 'लिंक कॉपी करें',
    linkCopied: 'लिंक कॉपी हो गया!',
    likesLabel: 'पसंद',
    topLovedTitle: 'छात्रों द्वारा सबसे ज्यादा पसंद किए गए करियर',
    topLovedSub: 'अपनी पसंद के करियर पर ❤️ लाइक करें—सबसे लोकप्रिय रास्ते दूसरों को प्रेरणा देंगे!',
    shareStoryBtn: 'अपनी कहानी साझा करें',
    wizardTitle: '5-स्टेप बिना-लॉगिन करियर मैचर',
    wizardSub: 'अपनी जिज्ञासा चुनें—हमारा D1 इंजन पारंपरिक, रिसर्च और स्किल-आधारित रास्तों के साथ स्कॉलरशिप मिलाता है।',
    noLoginBadge: 'लॉगिन की जरूरत नहीं',
    q1Location: '1. आप कहाँ से हैं?',
    q2Stage: '2. आपकी वर्तमान कक्षा/स्थिति क्या है?',
    q3Interests: '3. अपनी पसंद के अधिकतम 5 विषय चुनें:',
    q4Style: '4. सीखने का पसंदीदा तरीका',
    q5Budget: '5. परिवार का बजट',
    locWB: 'भारत — पश्चिम बंगाल (SVMCM, ऐक्यश्री, ओएसिस, WBJEE/JEXPO)',
    locIN: 'भारत — अन्य राज्य / राष्ट्रीय (NSP, CUET, JEE, NEET, INSPIRE)',
    locGlobal: 'विश्व स्तर / भारत के बाहर (ओपन व अंतर्राष्ट्रीय रास्ते)',
    stage10: '10वीं कक्षा (माध्यमिक) पूरी या पढ़ रहे हैं',
    stage12: '12वीं कक्षा (हायर सेकेंडरी) पूरी या पढ़ रहे हैं',
    stageAny: 'कोई भी स्तर / करियर बदलाव / स्व-अध्ययन',
    styleAny: 'सभी रास्ते दिखाएं (डिग्री, रिसर्च, डिप्लोमा व स्किल)',
    styleSkill: 'स्किल-फर्स्ट / सेल्फ-लर्निंग / पोर्टफोलियो (सबसे तेज व मुफ्त)',
    styleResearch: 'शुद्ध विज्ञान और रिसर्च (IISER / CSIR / PhD)',
    styleDiploma: 'प्रैक्टिकल डिप्लोमा / पॉलिटेक्निक / ITI',
    styleDegree: 'पारंपरिक विश्वविद्यालय डिग्री',
    budgetFree: 'मुफ्त / शून्य फीस / ओपन रिसोर्स',
    budgetLow: 'सरकारी कॉलेज / स्कॉलरशिप आधारित',
    budgetMod: 'मध्यम कॉलेज फीस',
    budgetAny: 'कोई भी बजट',
    findMyPaths: 'मेरे करियर रास्ते दिखाएं',
    matchingBtn: 'D1 से मिलान हो रहा है...',
    selectedCount: 'चयनित रुचियां',
    topMatchesTitle: 'आपके लिए शीर्ष व्यक्तिगत करियर मैच',
    prioritizedFor: 'प्राथमिकता स्थान:',
    matchedScholarshipsTitle: 'आपके स्थान और स्तर की स्कॉलरशिप',
    officialPortal: 'आधिकारिक पोर्टल ↗',
    missingTitle: 'आपके मन का करियर यहाँ नहीं दिखा?',
    missingSub: 'हमारे CurioNest AI + कम्युनिटी से दुनिया के किसी भी करियर का रोडमैप और मुफ्त स्टडी लिंक बनवाएं।',
    missingPlaceholder: 'जैसे: क्वांटम कंप्यूटिंग, टी टेस्टर...',
    draftWithAiBtn: 'AI से ड्राफ्ट करें',
    searchPlaceholder: 'सभी 1,000+ करियर खोजें (जैसे: हैकर, बॉटनी, पायलट, ड्रोन, फॉरेंसिक...)',
    allCategories: 'सभी श्रेणियां',
    filtersLabel: 'फ़िल्टर:',
    filterNiche: 'पारंपरिक से अलग',
    filterFreeLow: 'मुफ्त / कम खर्च सरकारी',
    filterRemote: 'ग्लोबल रिमोट',
    sortLikes: 'सबसे ज्यादा पसंद',
    sortDefault: 'सामान्य क्रम',
    showingOf: 'दिखा रहे हैं',
    sampleCost: 'अनुमानित खर्च:',
    emptyAtlasTitle: 'अभी एटलस में नहीं है!',
    emptyAtlasSub: 'AI करियर ड्राफ्टर से इसका रोडमैप और मुफ्त स्टडी लिंक तुरंत बनाएं।',
    loadingRoadmap: 'D1 से पूरा रोडमैप लोड हो रहा है...',
    dailyRealityTitle: 'रोज़ असल में क्या काम होता है (रियलिटी चेक)',
    tryWeekTitle: 'इस हफ्ते आज़माएं (मुफ्त चैलेंज)',
    mythsFactsTitle: 'भ्रम बनाम सच',
    mythLabel: 'भ्रम:',
    factLabel: 'सच:',
    roadmapTitle: 'असली सड़क और मैप पिन वाला रोडमैप',
    roadmapSub: 'आज की स्थिति से अपने लक्ष्य तक हर मैप पिन का पालन करें।',
    timeLabel: 'समय:',
    yearsLabel: 'साल',
    monthsLabel: 'महीने',
    costLabel: 'अनुमानित खर्च:',
    syllabusLabel: 'मुख्य सिलेबस और परीक्षाएं:',
    freeStudyTitle: '100% मुफ्त सिलेबस और पढ़ाई के लिंक',
    scholarshipsModalTitle: 'उपयुक्त स्कॉलरशिप और अनुदान',
    storiesModalTitle: 'असली कम्युनिटी कहानियां',
    shareStoryHeading: 'अपनी करियर कहानी साझा करें (तुरंत लाइक बटन के साथ दिखेगी!)',
    yourNamePh: 'आपका नाम',
    yourCityPh: 'शहर / राज्य / देश',
    yourBgPh: 'आपकी शिक्षा (जैसे: 10वीं -> सरकारी B.Sc -> PhD)',
    yourStoryPh: 'अपना अनुभव, चुनौतियां और मुफ्त संसाधन लिखें जिन्होंने आपकी मदद की...',
    yourAdvicePh: '10वीं के छात्रों के लिए एक सलाह',
    submitStoryBtn: 'कहानी प्रकाशित करें',
    submittingBtn: 'प्रकाशित हो रहा है...',
    storySubmittedMsg: 'प्रकाशित! आपकी कहानी अब लाइक बटन के साथ लाइव है।',
    startPoint: 'शुरुआत: आप आज कहाँ हैं',
    goalDestination: 'लक्ष्य: करियर के लिए तैयार!',
    stepLabel: 'पड़ाव',
    schHubTitle: 'राज्य, राष्ट्रीय व वैश्विक स्कॉलरशिप हब',
    schHubSub: 'केवल आधिकारिक .gov और सत्यापित पोर्टल—किसी एजेंट को पैसे न दें।',
    schSearchPh: 'SVMCM, INSPIRE, प्रगती, ऐक्यश्री खोजें...',
    allLocations: 'सभी स्थान (बंगाल + भारत + विश्व)',
    allStages: 'सभी शिक्षा स्तर',
    eligibilityLabel: 'पात्रता:',
    incomeLabel: 'आय सीमा:',
    windowLabel: 'आवेदन समय:',
    visitPortal: 'आधिकारिक पोर्टल खोलें',
    storiesHubTitle: 'छात्रों और मेंटर्स की असली कहानियां',
    storiesHubSub: 'उन लोगों की कहानियां पढ़ें जिन्होंने अपनी पसंद का रास्ता चुना—❤️ लाइक करें और अपनी कहानी साझा करें!',
    selectCareerLabel: 'आपकी कहानी किस करियर के बारे में है?',
    advice10Label: '10वीं के छात्रों के लिए सलाह:',
    aiDraftTitle: 'AI से कोई भी नया करियर ड्राफ्ट करवाएं',
    aiDraftSub: 'किसी भी करियर का नाम लिखें—AI उसका रास्ता, खर्च और मुफ्त स्टडी लिंक तैयार कर रिव्यू क्यू में भेजेगा।',
    careerNameLabel: 'करियर का नाम',
    careerNamePh: 'जैसे: क्वांटम कंप्यूटिंग रिसर्चर, वाइल्डलाइफ फिल्ममेकर...',
    countryLabel: 'देश',
    stateLabel: 'राज्य / क्षेत्र',
    notesLabel: 'अतिरिक्त जानकारी (वैकल्पिक)',
    notesPh: 'जैसे: 10वीं के बाद कम बजट में या ओपन-सोर्स टूल्स के साथ...',
    genAiBtn: 'AI करियर ड्राफ्ट बनाएं',
    genAiBusy: 'रोडमैप और मुफ्त लिंक बन रहे हैं...',
    volTitle: 'स्वयंसेवक योगदान (विश्व भर से)',
    volSub: 'शिक्षक, शोधकर्ता और सीनियर्स बिना लॉगिन के नई स्कॉलरशिप या करियर जोड़ सकते हैं।',
    addSchBtn: 'स्कॉलरशिप जोड़ें',
    addCareerBtn: 'नया करियर जोड़ें',
    submitContribBtn: 'योगदान भेजें',
    reviewTitle: 'कम्युनिटी और AI मॉडरेशन क्यू (लोकल टेस्ट)',
    reviewSub: 'गलत जानकारी रोकने के लिए AI ड्राफ्ट और योगदान पहले यहाँ आते हैं।',
    approvePublishBtn: 'मंज़ूर करें और D1 में जोड़ें',
    rejectBtn: 'अस्वीकार करें',
    refreshBtn: 'रीफ्रेश',
    pendingOpt: 'समीक्षा बाकी (Pending)',
    approvedOpt: 'मंज़ूर (Approved)',
    rejectedOpt: 'अस्वीकृत (Rejected)',
    allOpt: 'सभी',
    listenBtn: 'सुनें (Read)',
    stopListenBtn: 'रोकें',
    shareParentsBtn: 'माता-पिता को भेजें',
    shareWhatsApp: 'WhatsApp (माता-पिता)',
    shareTelegram: 'टेलीग्राम',
    shareX: 'X पर शेयर करें',
    nativeShareBtn: 'शेयर करें',
    copyParentSummary: 'अभिभावक सारांश कॉपी',
    parentSummaryCopied: 'कॉपी हो गया!',
    saveBtn: 'सेव',
    savedBtn: 'सेव्ड',
    savedFilterBtn: 'मेरे सेव्ड',
    compareBtn: 'तुलना',
    comparingBadge: 'चयनित',
    compareNowBtn: '2 की तुलना करें',
    clearCompareBtn: 'साफ़ करें',
    compareTitle: 'आमने-सामने 2 करियर की तुलना',
    scamAlertTitle: 'छात्र सुरक्षा चेतावनी (दलालों और कर्ज से बचें)',
    scamAlertBody:
      'सरकारी स्कॉलरशिप के लिए कभी किसी एजेंट को पैसे न दें (केवल .gov.in पोर्टल उपयोग करें)। अच्छी शुरुआत के लिए महंगी कोचिंग जरूरी नहीं है।',
    docsChecklistTitle: 'जरूरी दस्तावेज़ चेकलिस्ट (10वीं के बाद तैयार रखें)',
    docsChecklistSub: 'सिर्फ आपके फोन पर सेव रहता है—जो दस्तावेज़ तैयार हैं उन पर टिक करें:',
    doc10Marksheet: '10वीं की मार्कशीट / एडमिट कार्ड',
    docAadhaar: 'आधार कार्ड (OTP के लिए मोबाइल लिंक)',
    docIncome: 'परिवार का आय प्रमाण पत्र (BDO/SDM/तहसीलदार)',
    docDomicile: 'निवास प्रमाण पत्र (राज्य स्कॉलरशिप के लिए)',
    docCaste: 'जाति / अल्पसंख्यक / दिव्यांग प्रमाण पत्र (यदि लागू हो)',
    docBank: 'छात्र का बैंक खाता (आधार सीडेड DBT)',
    supportTitle: 'मुफ्त सरकारी हेल्पलाइन और एप्टीट्यूड टेस्ट',
    supportSub: '10वीं के बाद तनाव या उलझन महसूस हो तो अकेले न रहें—ये सरकारी सेवाएं 100% मुफ्त हैं:',
    helplineStress: 'Tele-MANAS 24×7 मुफ्त तनाव एवं काउंसलिंग हेल्पलाइन: कॉल करें 14416',
    aptitudePortal: 'NCERT तमन्ना मुफ्त एप्टीट्यूड टेस्ट',
    tabMore: 'अधिक / AI',
    alwaysSearchPh: 'कभी भी कोई करियर खोजें (जैसे: हैकर, बॉटनी, पायलट, ड्रोन)...',
    searchBtnLabel: 'खोजें',
    glanceTitle: 'एक नज़र में CurioNest',
    glanceSub: 'कोई लॉगिन नहीं • मुफ्त स्टडी • भारत व विश्व',
    howToTitle: 'CurioNest कैसे इस्तेमाल करें (3 आसान कदम)',
    howToSub: 'सर्च करना, 2 रास्तों की तुलना करना और माता-पिता को भेजना सीखें।',
    howStep1Title: '1. खोजें या पसंद चुनें',
    howStep1Desc: 'ऊपर सर्च बॉक्स में लिखें या नीचे दिए कार्ड से 1–3 पसंद टैप करें।',
    howStep2Title: '2. 2 करियर की तुलना करें',
    howStep2Desc: 'किसी भी 2 कार्ड पर Compare दबाएं और समय, फीस व काम साथ देखें।',
    howStep3Title: '3. सुनें और माता-पिता को भेजें',
    howStep3Desc: 'अपनी भाषा में सुनें, रोड मैप देखें और WhatsApp पर माता-पिता को भेजें!',
    simpleFinderTitle: 'आसान 3-स्टेप करियर फाइंडर',
    simpleFinderSub: 'बस 3 सरल जवाब दें—कोई रजिस्ट्रेशन नहीं।',
    showMoreTags: 'सभी 16 रुचियाँ देखें',
    showLessTags: 'कम दिखाएं',
  },
};
