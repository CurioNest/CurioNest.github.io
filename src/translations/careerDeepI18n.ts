import type { LanguageCode } from '../types';

export interface DeepCareerTranslation {
  daily_reality?: string;
  try_it_week?: string;
  taste_steps?: string[];
  myths_vs_facts?: Array<{ myth: string; fact: string }>;
}

const DEEP_TRANSLATIONS: Record<string, Partial<Record<LanguageCode, DeepCareerTranslation>>> = {
  'white-hat-hacker-bug-bounty': {
    en: {
      taste_steps: [
        'Day 1: Learn how HTTP requests & browser Developer Tools work (free MDN guide).',
        'Day 3: Create a free PortSwigger Web Security Academy account & solve 1 SQL/XSS lab.',
        'Day 5: Ask yourself: Do I enjoy patiently finding hidden logic flaws in systems?'
      ],
    },
    bn: {
      daily_reality: 'কাজের বেশিরভাগ সময় যায় কোড ও HTTP রিকোয়েস্ট পরীক্ষা করা, অথেনটিকেশন ত্রুটি খোঁজা, পরিষ্কার রিপোর্ট লেখা এবং নতুন নিরাপত্তা কৌশল শেখায়—সিনেমার মতো দ্রুত কোড স্ক্রলিং নয়।',
      try_it_week: 'এই সপ্তাহে PortSwigger Web Security Academy বা PicoCTF-এ ফ্রি অ্যাকাউন্ট খুলে প্রথম ৩টি বিগিনার ল্যাব সমাধান করুন।',
      taste_steps: [
        '১ম দিন: ব্রাউজার Developer Tools এবং HTTP কীভাবে কাজ করে তা ফ্রি MDN গাইড থেকে দেখুন।',
        '৩য় দিন: PortSwigger Web Security Academy-তে ফ্রি অ্যাকাউন্ট খুলে ১টি বিগিনার ল্যাব সমাধান করুন।',
        '৫ম দিন: নিজেকে প্রশ্ন করুন—সিস্টেমের ভেতরের লুকানো ভুল ধৈর্য ধরে খুঁজতে কি আমার ভালো লাগছে?'
      ],
      myths_vs_facts: [
        {
          myth: 'IIT B.Tech বা ১ লাখ টাকার কোচিং ছাড়া এথিক্যাল হ্যাকার হওয়া যায় না।',
          fact: 'বিশ্বের সেরা অনেক বাগ বাউন্টি হান্টার দশম/দ্বাদশ শ্রেণির পর সম্পূর্ণ ফ্রি PortSwigger ও PicoCTF ল্যাব থেকেই শুরু করেছেন।'
        },
        {
          myth: 'সব হ্যাকিংই বেআইনি।',
          fact: 'কোম্পানির অনুমতি নিয়ে HackerOne, Bugcrowd বা ভারতের NCIIPC-তে ত্রুটি জানানো ১০০% আইনি ও সম্মানজনক পেশা।'
        }
      ],
    },
    hi: {
      daily_reality: 'दिन का ज्यादातर समय कोड और HTTP रिक्वेस्ट जांचने, लॉगिन/API की कमजोरियां परखने, रिपोर्ट लिखने और नई तकनीक सीखने में जाता है—फिल्मों की तरह सिर्फ ग्रीन स्क्रीन पर टाइपिंग नहीं होती।',
      try_it_week: 'इस हफ्ते PortSwigger Web Security Academy या PicoCTF पर मुफ्त खाता बनाकर अपने पहले 3 शुरुआती लैब हल करें।',
      taste_steps: [
        'दिन 1: मुफ्त MDN गाइड से समझें कि HTTP रिक्वेस्ट और ब्राउज़र DevTools कैसे काम करते हैं।',
        'दिन 3: PortSwigger Web Security Academy पर मुफ्त अकाउंट बनाकर 1 शुरुआती लैब हल करें।',
        'दिन 5: खुद से पूछें—क्या मुझे धैर्य से सिस्टम की छिपी कमजोरियां ढूंढने में मज़ा आता है?'
      ],
      myths_vs_facts: [
        {
          myth: 'महंगे IIT B.Tech या ₹1 लाख की कोचिंग के बिना हैकर नहीं बन सकते।',
          fact: 'दुनिया के कई टॉप बग बाउंटी हंटर्स 10वीं/12वीं के बाद 100% मुफ्त PortSwigger और PicoCTF लैब्स से शुरू करते हैं।'
        },
        {
          myth: 'हर तरह की हैकिंग गैर-कानूनी होती है।',
          fact: 'अनुमति लेकर HackerOne, Bugcrowd या भारत के NCIIPC में बग रिपोर्ट करना 100% कानूनी और सम्मानित करियर है।'
        }
      ],
    },
  },
  'botany-plant-researcher': {
    en: {
      taste_steps: [
        'Day 1: Pick 5 plants near home, photograph leaves & flowers, and look up their plant family.',
        'Day 3: Read 1 chapter of Plant Physiology or Ecology on NCERT e-Pathshala (free PDF).',
        'Day 5: Visit Botanical Survey of India (bsi.gov.in) flora archive and note 1 medicinal plant.'
      ],
    },
    bn: {
      daily_reality: 'ফিল্ড ভিজিটে বন ও জলাভূমি থেকে নমুনা সংগ্রহ, মাইক্রোস্কোপি, ডিএনএ ও ল্যাব পরীক্ষা, ডেটা বিশ্লেষণ এবং গবেষণাপত্র লেখা এর মূল কাজ।',
      try_it_week: 'বাড়ির আশপাশের ৫টি গাছের পাতা ও ফুলের ছবি তুলুন এবং Botanical Survey of India পোর্টালে তাদের উদ্ভিদ পরিবার খুঁজুন।',
      taste_steps: [
        '১ম দিন: বাড়ির পাশের ৫টি গাছের পাতার ছবি তুলে তাদের বৈজ্ঞানিক পরিবার খুঁজে দেখুন।',
        '৩য় দিন: NCERT e-Pathshala থেকে বিনামূল্যে উদ্ভিদ বিজ্ঞান বা বাস্তুসংস্থানের ১টি অধ্যায় পড়ুন।',
        '৫ম দিন: Botanical Survey of India (bsi.gov.in) থেকে ১টি ভেষজ উদ্ভিদ সম্পর্কে নোট তৈরি করুন।'
      ],
      myths_vs_facts: [
        {
          myth: 'বোটানি পড়লে শুধু কম বেতনের স্কুল শিক্ষকতা ছাড়া কিছু হয় না।',
          fact: 'উদ্ভিদ বিজ্ঞানীরা কৃষি জিনতত্ত্ব, ওষুধ আবিষ্কার, BSI/CSIR ল্যাব ও বায়োটেক গবেষণায় কাজ করেন—এবং PhD-তে সরকারি ফেলোশিপ মেলে।'
        }
      ],
    },
    hi: {
      daily_reality: 'जंगलों व खेतों से पौधों के नमूने एकत्र करना, माइक्रोस्कोप और DNA लैब प्रयोग करना, डेटा विश्लेषण व शोध पत्र लिखना इसका मुख्य हिस्सा है।',
      try_it_week: 'अपने घर के आसपास के 5 पौधों की पत्तियों और फूलों की फोटो लें और Botanical Survey of India पर उनका परिवार खोजें।',
      taste_steps: [
        'दिन 1: घर के पास के 5 पौधों की पत्तियों की फोटो लेकर उनका वैज्ञानिक परिवार खोजें।',
        'दिन 3: NCERT e-Pathshala से मुफ्त में बॉटनी/इकोलॉजी का 1 अध्याय पढ़ें।',
        'दिन 5: Botanical Survey of India (bsi.gov.in) पर किसी 1 औषधीय पौधे की जानकारी पढ़ें।'
      ],
      myths_vs_facts: [
        {
          myth: 'बॉटनी से सिर्फ कम वेतन वाली स्कूल टीचिंग ही मिलती है।',
          fact: 'पादप वैज्ञानिक कृषि जीनोमिक्स, दवा खोज, BSI/CSIR लैब और बायोटेक R&D में काम करते हैं और PhD में सरकारी स्टाइपेंड मिलता है।'
        }
      ],
    },
  },
  'iti-technician-ev-solar': {
    en: {
      taste_steps: [
        'Day 1: Browse Skill India Digital Hub (SIDH) for 10th-pass Electrician/EV/Solar tracks near you.',
        'Day 3: Watch a free basic home circuit safety & Ohm’s Law video on DIKSHA/Khan Academy.',
        'Day 5: Check how NAPS paid Apprenticeship works so you can earn right after ITI.'
      ],
    },
    bn: {
      daily_reality: 'হাতে-কলমে ইলেকট্রিক্যাল সার্কিট পরীক্ষা, ইভি ব্যাটারি/সোলার ইনভার্টার মেরামত, নিরাপত্তা বিধি মেনে যন্ত্রপাতি সেটআপ করা।',
      try_it_week: 'Skill India Digital Hub (SIDH)-এ গিয়ে আপনার জেলার কাছের ফ্রি ১০ম শ্রেণি উত্তীর্ণ টেকনিক্যাল কোর্সগুলো দেখুন।',
      taste_steps: [
        '১ম দিন: Skill India Digital Hub-এ আপনার জেলার ফ্রি ইলেকট্রিশিয়ান/ইভি/সোলার কোর্স দেখুন।',
        '৩য় দিন: DIKSHA বা Khan Academy থেকে বিদ্যুৎ ও সার্কিট নিরাপত্তার বেসিক ভিডিও দেখুন।',
        '৫ম দিন: ITI-এর পর কীভাবে NAPS পেইড অ্যাপ্রেন্টিসশিপ ও VOCLET ডিপ্লোমা করা যায় জানুন।'
      ],
    },
    hi: {
      daily_reality: 'व्यावहारिक वायरिंग, ईवी बैटरी और सोलर इन्वर्टर डायग्नोस्टिक्स, सुरक्षा मानकों का पालन और इंडस्ट्रियल मशीनों की मरम्मत।',
      try_it_week: 'Skill India Digital Hub (SIDH) पर अपने जिले के नजदीकी 10वीं पास मुफ्त टेक्निकल कोर्स देखें।',
      taste_steps: [
        'दिन 1: Skill India Digital Hub पर अपने जिले के 10वीं पास इलेक्ट्रीशियन/EV/सोलर कोर्स देखें।',
        'दिन 3: DIKSHA या Khan Academy पर बेसिक इलेक्ट्रिकल सुरक्षा वीडियो देखें।',
        'दिन 5: जानें कि ITI के बाद NAPS पेड अप्रेंटिसशिप और पॉलिटेक्निक लेटरल एंट्री कैसे मिलती है।'
      ],
    },
  },
};

export function getDeepCareerText(
  slug: string,
  lang: LanguageCode,
  original: {
    daily_reality: string;
    try_it_week: string;
    myths_vs_facts: Array<{ myth: string; fact: string }>;
  }
) {
  const custom = DEEP_TRANSLATIONS[slug]?.[lang];
  const defaultTasteSteps =
    lang === 'bn'
      ? [
          '১ম দিন: নিচের ফ্রি স্টাডি লিংক থেকে ১টি পরিচিতিমূলক পাঠ বা ভিডিও দেখুন।',
          '৩য় দিন: "এই সপ্তাহেই চেষ্টা করুন" চ্যালেঞ্জটি কোনো খরচ ছাড়াই হাতে-কলমে করুন।',
          '৫ম দিন: নিজের অনুভূতি লিখুন—এই ধরনের কাজ কি আমাকে উৎসাহিত করে?',
        ]
      : lang === 'hi'
        ? [
            'दिन 1: नीचे दिए मुफ्त स्टडी लिंक से 1 शुरुआती वीडियो या पाठ देखें।',
            'दिन 3: "इस हफ्ते आज़माएं" चैलेंज को बिना किसी खर्च के खुद करके देखें।',
            'दिन 5: खुद से पूछें—क्या मुझे इस तरह के काम करने में सच में मज़ा आया?',
          ]
        : [
            'Day 1: Open 1 free Foundations link below and spend 30 minutes exploring.',
            'Day 3: Complete the "Try It This Week" micro-challenge at zero cost.',
            'Day 5: Reflect honestly—did solving this type of problem excite you?',
          ];

  return {
    daily_reality: custom?.daily_reality || original.daily_reality,
    try_it_week: custom?.try_it_week || original.try_it_week,
    myths_vs_facts: custom?.myths_vs_facts || original.myths_vs_facts,
    taste_steps: custom?.taste_steps || DEEP_TRANSLATIONS[slug]?.en?.taste_steps || defaultTasteSteps,
  };
}
