import type { LanguageCode } from '../types';

export const CATEGORY_I18N: Record<string, Record<LanguageCode, string>> = {
  'Cyber & Tech': { en: 'Cyber & Tech', bn: 'সাইবার ও প্রযুক্তি', hi: 'साइबर और टेक' },
  'Pure Science & Research': { en: 'Pure Science & Research', bn: 'বিশুদ্ধ বিজ্ঞান ও গবেষণা', hi: 'शुद्ध विज्ञान और शोध' },
  'Healthcare & Life Sciences': { en: 'Healthcare & Life Sciences', bn: 'স্বাস্থ্য ও জীববিজ্ঞান', hi: 'स्वास्थ्य और जीवन विज्ञान' },
  'Creative & Design': { en: 'Creative & Design', bn: 'সৃজনশীল ও ডিজাইন', hi: 'क्रिएटिव और डिज़ाइन' },
  'Engineering & Trades': { en: 'Engineering & Trades', bn: 'ইঞ্জিনিয়ারিং ও কারিগরি', hi: 'इंजीनियरिंग और ट्रेड' },
  'Law, Policy & Society': { en: 'Law, Policy & Society', bn: 'আইন, নীতি ও সমাজ', hi: 'कानून, नीति और समाज' },
  'Business & Finance': { en: 'Business & Finance', bn: 'ব্যবসা ও অর্থনীতি', hi: 'व्यापार और वित्त' },
  'Aviation & Future Mobility': { en: 'Aviation & Future Mobility', bn: 'এভিয়েশন ও ভবিষ্যৎ গতিশীলতা', hi: 'एविएशन और भविष्य परिवहन' },
};

export const INTEREST_I18N: Record<string, Record<LanguageCode, string>> = {
  'security-puzzles': {
    en: 'Breaking puzzles, cybersecurity & ethical hacking',
    bn: 'পাজল ভাঙা, সাইবার নিরাপত্তা ও এথিক্যাল হ্যাকিং',
    hi: 'पहेलियाँ सुलझाना, साइबर सुरक्षा और एथिकल हैकिंग',
  },
  'nature-plants': {
    en: 'Plants, wildlife, ecosystems & agriculture',
    bn: 'গাছপালা, বন্যপ্রাণী, পরিবেশ ও কৃষিবিজ্ঞান',
    hi: 'पौधे, वन्यजीव, पारिस्थितिकी और कृषि',
  },
  'lab-research': {
    en: 'Science experiments, DNA & deep research',
    bn: 'বিজ্ঞানের পরীক্ষা-নিরীক্ষা, ডিএনএ ও গবেষণা',
    hi: 'विज्ञान प्रयोग, डीएनए और गहन शोध',
  },
  'coding-building': {
    en: 'Coding software, apps, websites & games',
    bn: 'সফটওয়্যার, অ্যাপ, ওয়েবসাইট ও গেম কোডিং',
    hi: 'सॉफ़्टवेयर, ऐप, वेबसाइट और गेम कोडिंग',
  },
  'machines-hardware': {
    en: 'Machines, electronics, drones & robotics',
    bn: 'যন্ত্রপাতি, ইলেকট্রনিক্স, ড্রোন ও রোবোটিক্স',
    hi: 'मशीनें, इलेक्ट्रॉनिक्स, ड्रोन और रोबोटिक्स',
  },
  'art-design': {
    en: 'Drawing, UI/UX, 3D animation & product design',
    bn: 'আঁকা, UI/UX, 3D অ্যানিমেশন ও প্রোডাক্ট ডিজাইন',
    hi: 'ड्राइंग, UI/UX, 3D एनिमेशन और प्रोडक्ट डिज़ाइन',
  },
  'helping-health': {
    en: 'Healthcare, mental health, therapy & nutrition',
    bn: 'স্বাস্থ্যসেবা, মানসিক স্বাস্থ্য, থেরাপি ও পুষ্টি',
    hi: 'स्वास्थ्य सेवा, मानसिक स्वास्थ्य, थेरेपी और पोषण',
  },
  'law-society': {
    en: 'Law, justice, history & public policy',
    bn: 'আইন, ন্যায়বিচার, ইতিহাস ও জননীতি',
    hi: 'कानून, न्याय, इतिहास और लोक नीति',
  },
  'business-numbers': {
    en: 'Finance, accounting, data & entrepreneurship',
    bn: 'অর্থনীতি, অ্যাকাউন্টিং, ডেটা ও ব্যবসা',
    hi: 'वित्त, अकाउंटिंग, डेटा और उद्यमिता',
  },
  'math-logic': {
    en: 'Mathematics, cryptography & theoretical logic',
    bn: 'গণিত, ক্রিপ্টোগ্রাফি ও যুক্তিবিদ্যা',
    hi: 'गणित, क्रिप्टोग्राफी और तार्किक सिद्धांत',
  },
  'storytelling-media': {
    en: 'Writing, science communication, sound & film',
    bn: 'লেখালিখি, বিজ্ঞান প্রচার, সাউন্ড ও চলচ্চিত্র',
    hi: 'लेखन, विज्ञान संचार, साउंड और फिल्म',
  },
  environment: {
    en: 'Climate science, clean energy & sustainability',
    bn: 'জলবায়ু বিজ্ঞান, সৌরশক্তি ও পরিবেশ সুরক্ষা',
    hi: 'जलवायु विज्ञान, स्वच्छ ऊर्जा और स्थिरता',
  },
  'self-taught-friendly': {
    en: 'Self-taught / portfolio-first skills',
    bn: 'নিজে নিজে শেখা ও পোর্টফোলিও-ভিত্তিক দক্ষতা',
    hi: 'स्व-अध्ययन / पोर्टफोलियो आधारित कौशल',
  },
  'science-discovery': {
    en: 'Pure science discovery & space/oceans',
    bn: 'বিশুদ্ধ বিজ্ঞান আবিষ্কার ও মহাকাশ/সমুদ্র',
    hi: 'शुद्ध विज्ञान खोज और अंतरिक्ष/महासागर',
  },
  'sports-movement': {
    en: 'Sports rehab, movement & human performance',
    bn: 'স্পোর্টস রিহ্যাব, ফিটনেস ও মানবদেহ পরিচালনা',
    hi: 'स्पोर्ट्स रिहैब और मानव शारीरिक प्रदर्शन',
  },
  'problem-solving': {
    en: 'Logical troubleshooting & systems thinking',
    bn: 'সমস্যা সমাধান ও সিস্টেম বিশ্লেষণ',
    hi: 'तार्किक समस्या समाधान और सिस्टम सोच',
  },
};

export const ROUTE_TYPE_I18N: Record<string, Record<LanguageCode, string>> = {
  degree: { en: 'Degree Track', bn: 'ডিগ্রি পথ', hi: 'डिग्री मार्ग' },
  diploma_vocational: { en: 'Diploma / ITI', bn: 'ডিপ্লোমা / আইটিআই', hi: 'डिप्लोमा / ITI' },
  skill_first: { en: 'Skill-First', bn: 'স্কিল-ফার্স্ট', hi: 'स्किल-फर्स्ट' },
  research: { en: 'Research Track', bn: 'গবেষণা পথ', hi: 'रिसर्च मार्ग' },
};

export const CAREER_I18N: Record<string, { bn: { title: string; summary: string }; hi: { title: string; summary: string } }> = {
  'white-hat-hacker-bug-bounty': {
    bn: { title: 'হোয়াইট-হ্যাট হ্যাকার ও বাগ বাউন্টি হান্টার', summary: 'আইনিভাবে ওয়েবসাইট ও অ্যাপের নিরাপত্তা ত্রুটি খুঁজে পুরস্কার ও সাইবার সিকিউরিটি ক্যারিয়ার গড়া।' },
    hi: { title: 'व्हाइट-हैट हैकर और बग बाउंटी हंटर', summary: 'कानूनी तरीके से वेबसाइट और ऐप्स की सुरक्षा कमजोरियां खोजकर इनाम और साइबर सुरक्षा करियर बनाना।' },
  },
  'botany-plant-researcher': {
    bn: { title: 'বোটানি ও উদ্ভিদ বিজ্ঞান গবেষক', summary: 'উদ্ভিদের জিনতত্ত্ব, ভেষজ উদ্ভিদ, জলবায়ু-সহনশীল ফসল ও পরিবেশ নিয়ে বৈজ্ঞানিক গবেষণা।' },
    hi: { title: 'बॉटनी और पादप विज्ञान शोधकर्ता', summary: 'पौधों के जीन, औषधीय वनस्पतियों, जलवायु-सहनशील फसलों और पारिस्थितिकी पर शोध।' },
  },
  'software-engineer': {
    bn: { title: 'সফটওয়্যার ও ফুল-স্ট্যাক ইঞ্জিনিয়ার', summary: 'ওয়েব, মোবাইল অ্যাপ এবং ক্লাউড সফটওয়্যার ডিজাইন ও তৈরি করা।' },
    hi: { title: 'सॉफ़्टवेयर और फुल-स्टैक इंजीनियर', summary: 'वेब, मोबाइल ऐप और क्लाउड सॉफ़्टवेयर डिज़ाइन और विकसित करना।' },
  },
  'ai-ml-researcher': {
    bn: { title: 'এআই ও মেশিন লার্নিং গবেষক', summary: 'নিউরাল নেটওয়ার্ক, কম্পিউটার ভিশন ও বৈজ্ঞানিক এআই সিস্টেম নিয়ে গবেষণা।' },
    hi: { title: 'एआई और मशीन लर्निंग शोधकर्ता', summary: 'न्यूरल नेटवर्क, कंप्यूटर विज़न और वैज्ञानिक एआई सिस्टम पर शोध।' },
  },
  'data-scientist-analyst': {
    bn: { title: 'ডেটা সায়েন্টিস্ট ও বিজনেস অ্যানালিস্ট', summary: 'স্বাস্থ্য, অর্থনীতি বা খেলাধুলার ডেটা বিশ্লেষণ করে ড্যাশবোর্ড ও সিদ্ধান্ত তৈরি করা।' },
    hi: { title: 'डेटा साइंटिस्ट और बिज़नेस एनालिस्ट', summary: 'स्वास्थ्य, वित्त या खेल के डेटा का विश्लेषण कर डैशबोर्ड और सटीक निर्णय तैयार करना।' },
  },
  'cloud-devops-engineer': {
    bn: { title: 'ক্লাউড ও ডেভঅপ্স ইঞ্জিনিয়ার', summary: 'লিনাক্স, কন্টেইনার ও ক্লাউড সার্ভার স্বয়ংক্রিয়ভাবে নিরাপদ ও চালু রাখা।' },
    hi: { title: 'क्लाउड और डेवऑप्स इंजीनियर', summary: 'लिनक्स, कंटेनर और क्लाउड सर्वर को सुरक्षित और स्वचालित रूप से संचालित करना।' },
  },
  'game-developer': {
    bn: { title: 'গেম ডেভেলপার ও সিমুলেশন ইঞ্জিনিয়ার', summary: 'প্রোগ্রামিং, গণিত ও শিল্পের সমন্বয়ে ভিডিও গেম ও থ্রিডি সিমুলেশন তৈরি করা।' },
    hi: { title: 'गेम डेवलपर और सिमुलेशन इंजीनियर', summary: 'प्रोग्रामिंग, गणित और कला से वीडियो गेम व 3D सिमुलेशन बनाना।' },
  },
  'robotics-drone-engineer': {
    bn: { title: 'রোবোটিক্স ও ড্রোন ইঞ্জিনিয়ার', summary: 'স্বয়ংক্রিয় রোবট, কৃষি ড্রোন ও আধুনিক শিল্প যন্ত্রপাতি তৈরি করা।' },
    hi: { title: 'रोबोटिक्स और ड्रोन इंजीनियर', summary: 'स्वायत्त रोबोट, कृषि ड्रोन और आधुनिक औद्योगिक स्वचालन बनाना।' },
  },
  'marine-biologist': {
    bn: { title: 'মেরিন বায়োলজিস্ট ও সমুদ্র গবেষক', summary: 'সমুদ্রের জীববৈচিত্র্য, প্রবাল প্রাচীর, সুন্দরবন ম্যানগ্রোভ ও মৎস্য সংরক্ষণ নিয়ে গবেষণা।' },
    hi: { title: 'मरीन बायोलॉजिस्ट और महासागर शोधकर्ता', summary: 'समुद्री पारिस्थितिकी, प्रवाल भित्तियों, मैंग्रोव और समुद्री जैव विविधता पर शोध।' },
  },
  'astrophysicist-space-scientist': {
    bn: { title: 'জ্যোতির্পদার্থবিদ ও মহাকাশ বিজ্ঞানী', summary: 'নক্ষত্র, গ্রহ, কৃষ্ণগহ্বর ও স্যাটেলাইট মিশন (ISRO/IUCAA) নিয়ে গবেষণা।' },
    hi: { title: 'खगोल भौतिक विज्ञानी और अंतरिक्ष वैज्ञानिक', summary: 'तारे, एक्सोप्लैनेट, ब्लैक होल और उपग्रह मिशन (ISRO/IUCAA) पर शोध।' },
  },
  'forensic-scientist': {
    bn: { title: 'ফরেনসিক বিজ্ঞানী ও ক্রাইম ল্যাব বিশ্লেষক', summary: 'ডিএনএ, টক্সিকোলজি ও ডিজিটাল প্রমাণ বৈজ্ঞানিকভাবে পরীক্ষা করে ন্যায়বিচারে সহায়তা।' },
    hi: { title: 'फॉरेंसिक वैज्ञानिक और क्राइम लैब विश्लेषक', summary: 'डीएनए, टॉक्सिकोलॉजी और डिजिटल सबूतों की वैज्ञानिक जांच कर न्याय में मदद करना।' },
  },
  'biotechnologist-geneticist': {
    bn: { title: 'বায়োটেকনোলজিস্ট ও জিন গবেষক', summary: 'CRISPR, ভ্যাকসিন, বায়োইনফরমেটিক্স ও জিন প্রকৌশল নিয়ে কাজ।' },
    hi: { title: 'बायोटेक्नोलॉजिस्ट और जेनेटिक शोधकर्ता', summary: 'CRISPR, वैक्सीन, बायोइन्फॉर्मेटिक्स और आनुवंशिक इंजीनियरिंग पर कार्य।' },
  },
  'environmental-climate-scientist': {
    bn: { title: 'পরিবেশ ও জলবায়ু বিজ্ঞানী', summary: 'দূষণ পরিমাপ, জলবায়ু ঝুঁকি মডেলিং ও টেকসই সবুজ পরিকল্পনা।' },
    hi: { title: 'पर्यावरण और जलवायु वैज्ञानिक', summary: 'प्रदूषण मापन, जलवायु जोखिम मॉडलिंग और सतत विकास योजना।' },
  },
  'mathematician-cryptographer': {
    bn: { title: 'গণিতবিদ ও ক্রিপ্টোগ্রাফার', summary: 'সংখ্যাতত্ত্ব ও অ্যালজেব্রা ব্যবহার করে ব্যাংকিং ও ইন্টারনেট নিরাপত্তা এনক্রিপশন তৈরি।' },
    hi: { title: 'गणितज्ञ और क्रिप्टोग्राफर', summary: 'संख्या सिद्धांत और बीजगणित से बैंकिंग व इंटरनेट एन्क्रिप्शन सुरक्षित बनाना।' },
  },
  'agritech-soil-scientist': {
    bn: { title: 'কৃষি ও অ্যাগ্রিটেক বিজ্ঞানী', summary: 'মাটি পরীক্ষা, স্মার্ট সেচ, ড্রোন ও উন্নত বীজ গবেষণায় আধুনিক কৃষি।' },
    hi: { title: 'कृषि और एग्रीटेक वैज्ञानिक', summary: 'मिट्टी विज्ञान, स्मार्ट सिंचाई, ड्रोन और फसल सुधार से आधुनिक खेती।' },
  },
  'archaeologist-heritage-researcher': {
    bn: { title: 'প্রত্নতত্ত্ববিদ ও ঐতিহ্য গবেষক', summary: 'প্রাচীন সভ্যতা খনন, শিলালিপি পাঠ ও বিজ্ঞানসম্মত ঐতিহ্য সংরক্ষণ।' },
    hi: { title: 'पुरातत्वविद् और विरासत शोधकर्ता', summary: 'प्राचीन सभ्यताओं की खुदाई, अभिलेख अध्ययन और वैज्ञानिक संरक्षण।' },
  },
  'embedded-iot-engineer': {
    bn: { title: 'এমবেডেড সিস্টেম ও আইওটি হার্ডওয়্যার ইঞ্জিনিয়ার', summary: 'ইভি ব্যাটারি, স্মার্ট সেন্সর ও মেডিকেল ডিভাইসের সার্কিট ও ফার্মওয়্যার তৈরি।' },
    hi: { title: 'एम्बेडेड सिस्टम और IoT हार्डवेयर इंजीनियर', summary: 'ईवी बैटरी, स्मार्ट सेंसर और मेडिकल उपकरणों के सर्किट व फर्मवेयर बनाना।' },
  },
  'open-source-maintainer-devrel': {
    bn: { title: 'ওপেন-সোর্স ডেভেলপার ও টেক অ্যাডভোকেট', summary: 'পাবলিক ওপেন-সোর্স সফটওয়্যার তৈরি, ডকুমেন্টেশন লেখা ও কমিউনিটি পরিচালনা।' },
    hi: { title: 'ओपन-सोर्स डेवलपर और टेक एडवोकेट', summary: 'ओपन-सोर्स टूल्स बनाना, तकनीकी डॉक्यूमेंटेशन लिखना और डेवलपर समुदाय जोड़ना।' },
  },
  'doctor-mbbs-physician': {
    bn: { title: 'চিকিৎসক (এমবিবিএস ডাক্তার)', summary: 'হাসপাতাল ও ক্লিনিকে রোগ নির্ণয়, চিকিৎসা ও জনস্বাস্থ্য সেবা।' },
    hi: { title: 'चिकित्सक (एमबीबीएस डॉक्टर)', summary: 'अस्पताल और क्लिनिक में रोग निदान, इलाज और जन-स्वास्थ्य सेवा।' },
  },
  'clinical-psychologist': {
    bn: { title: 'ক্লিনিক্যাল ও কাউন্সেলিং সাইকোলজিস্ট', summary: 'থেরাপি, মানসিক স্বাস্থ্য মূল্যায়ন ও শিক্ষার্থীদের কাউন্সেলিং সহায়তা।' },
    hi: { title: 'क्लिनिकल और काउंसलिंग साइकोलॉजिस्ट', summary: 'थेरेपी, मानसिक स्वास्थ्य मूल्यांकन और छात्रों व मरीजों की काउंसलिंग।' },
  },
  'pharmacist-drug-researcher': {
    bn: { title: 'ফার্মাসিস্ট ও ওষুধ গবেষণা বিজ্ঞানী', summary: 'নতুন ওষুধ আবিষ্কার, ক্লিনিক্যাল ট্রায়াল ও নিরাপদ ওষুধ প্রস্তুত।' },
    hi: { title: 'फार्मासिस्ट और दवा खोज शोधकर्ता', summary: 'नई दवाओं की खोज, क्लिनिकल ट्रायल और सुरक्षित दवा निर्माण।' },
  },
  'physiotherapist-sports-rehab': {
    bn: { title: 'ফিজিওথেরাপিস্ট ও স্পোর্টস রিহ্যাব বিশেষজ্ঞ', summary: 'অস্ত্রোপচার ছাড়াই ব্যায়াম ও থেরাপির মাধ্যমে ক্রীড়াবিদ ও রোগীদের সুস্থ করা।' },
    hi: { title: 'फिजियोथेरेपिस्ट और स्पोर्ट्स रिहैब विशेषज्ञ', summary: 'बिना सर्जरी के थेरेपी और व्यायाम से खिलाड़ियों व मरीजों को ठीक करना।' },
  },
  'nutritionist-sports-scientist': {
    bn: { title: 'ক্লিনিক্যাল পুষ্টিবিদ ও স্পোর্টস সায়েন্টিস্ট', summary: 'বিজ্ঞানসম্মত খাদ্যতালিকা ও বিপাকীয় গবেষণায় সুস্থতা ও ক্রীড়া দক্ষতা বৃদ্ধি।' },
    hi: { title: 'क्लिनिकल न्यूट्रिशनिस्ट और स्पोर्ट्स साइंटिस्ट', summary: 'वैज्ञानिक आहार और चयापचय विज्ञान से स्वास्थ्य व खेल प्रदर्शन बढ़ाना।' },
  },
  'ui-ux-product-designer': {
    bn: { title: 'UI/UX ও ডিজিটাল প্রোডাক্ট ডিজাইনার', summary: 'মানুষের ব্যবহারের জন্য সহজ ও সুন্দর মোবাইল অ্যাপ এবং ওয়েবসাইট ডিজাইন।' },
    hi: { title: 'UI/UX और डिजिटल प्रोडक्ट डिज़ाइनर', summary: 'उपयोगकर्ताओं के लिए सरल और सुंदर मोबाइल ऐप व वेबसाइट डिज़ाइन करना।' },
  },
  'industrial-product-designer': {
    bn: { title: 'ইন্ডাস্ট্রিয়াল ও হার্ডওয়্যার প্রোডাক্ট ডিজাইনার', summary: 'দৈনন্দিন পণ্যের, ইভি স্কুটার বা মেডিকেল যন্ত্রের বাহ্যিক ও ব্যবহারিক নকশা তৈরি।' },
    hi: { title: 'इंडस्ट्रियल और हार्डवेयर प्रोडक्ट डिज़ाइनर', summary: 'रोबोट, ईवी स्कूटर, मेडिकल डिवाइस और दैनिक उत्पादों का व्यावहारिक डिज़ाइन।' },
  },
  'animator-vfx-filmmaker': {
    bn: { title: '3D অ্যানিমেটর, VFX ও ইন্ডি ফিল্মমেকার', summary: 'বিনামূল্যের ব্লেন্ডার ও ডিজিটাল টুল দিয়ে 3D অ্যানিমেশন ও ভিজ্যুয়াল গল্প তৈরি।' },
    hi: { title: '3D एनिमेटर, VFX और इंडी फिल्ममेकर', summary: 'मुफ्त ब्लेंडर और डिजिटल टूल्स से 3D एनिमेशन व विजुअल कहानियाँ बनाना।' },
  },
  'technical-writer-science-communicator': {
    bn: { title: 'টেকনিক্যাল রাইটার ও বিজ্ঞান লেখক', summary: 'জটিল বিজ্ঞান ও সফটওয়্যারকে সহজ গাইড, ডকুমেন্টেশন ও নিবন্ধে রূপ দেওয়া।' },
    hi: { title: 'टेक्निकल राइटर और विज्ञान संचारक', summary: 'जटिल विज्ञान व सॉफ़्टवेयर को सरल गाइड और डॉक्यूमेंटेशन में बदलना।' },
  },
  'sound-designer-audio-engineer': {
    bn: { title: 'সাউন্ড ডিজাইনার ও অডিও ইঞ্জিনিয়ার', summary: 'চলচ্চিত্র, গেম, পডকাস্ট ও মিউজিকের সাউন্ড এফেক্ট ও অডিও মিক্সিং।' },
    hi: { title: 'साउंड डिज़ाइनर और ऑडियो इंजीनियर', summary: 'फिल्मों, गेम्स, पॉडकास्ट और संगीत के लिए साउंड डिज़ाइन व मिक्सिंग।' },
  },
  'mechanical-civil-engineer': {
    bn: { title: 'মেকানিক্যাল / সিভিল কোর ইঞ্জিনিয়ার', summary: 'সেতু, মেট্রো রেল, ইভি ও আধুনিক কলকারখানা ও অবকাঠামো নির্মাণ।' },
    hi: { title: 'मैकेनिकल / सिविल कोर इंजीनियर', summary: 'पुल, मेट्रो रेल, ईवी और आधुनिक मशीनरी व बुनियादी ढांचे का निर्माण।' },
  },
  'iti-technician-ev-solar': {
    bn: { title: 'দক্ষ টেকনিশিয়ান (ITI / EV / সোলার)', summary: 'দশম শ্রেণির পর মাত্র ১-২ বছরে হাতে-কলমে কারিগরি প্রশিক্ষণ ও দ্রুত চাকরি।' },
    hi: { title: 'कुशल तकनीशियन (ITI / EV / सोलर)', summary: '10वीं के बाद मात्र 1-2 साल में व्यावहारिक तकनीकी प्रशिक्षण और त्वरित रोजगार।' },
  },
  'renewable-energy-engineer': {
    bn: { title: 'নবায়নযোগ্য শক্তি ও সোলার গ্রিড বিশেষজ্ঞ', summary: 'সোলার মাইক্রোগ্রিড, উইন্ড পাওয়ার ও ব্যাটারি স্টোরেজ সিস্টেম ডিজাইন।' },
    hi: { title: 'नवीकरणीय ऊर्जा और सोलर ग्रिड विशेषज्ञ', summary: 'सोलर माइक्रोग्रिड, पवन ऊर्जा और बैटरी स्टोरेज सिस्टम डिज़ाइन करना।' },
  },
  'lawyer-cyber-ipr': {
    bn: { title: 'আইনজীবী (কর্পোরেট, সাইবার ও পেটেন্ট আইন)', summary: 'ডিজিটাল অধিকার, সফটওয়্যার পেটেন্ট ও সাংবিধানিক ন্যায়বিচার রক্ষা।' },
    hi: { title: 'वकील (कॉर्पोरेट, साइबर और आईपी कानून)', summary: 'डिजिटल अधिकार, सॉफ्टवेयर पेटेंट और संवैधानिक न्याय की रक्षा करना।' },
  },
  'civil-services-public-policy': {
    bn: { title: 'সিভিল সার্ভিস ও পাবলিক পলিসি বিশেষজ্ঞ', summary: 'প্রশাসনিক সেবা (IAS/WBCS) এবং শিক্ষা-স্বাস্থ্য-অর্থনীতির জননীতি তৈরি।' },
    hi: { title: 'सिविल सेवा और लोक नीति विश्लेषक', summary: 'प्रशासनिक सेवा (UPSC/राज्य PCS) और शिक्षा-स्वास्थ्य की जन-नीति निर्माण।' },
  },
  'chartered-accountant-fintech': {
    bn: { title: 'চার্টার্ড অ্যাকাউন্ট্যান্ট ও ফিনটেক অ্যানালিস্ট', summary: 'কর্পোরেট অডিট, ট্যাক্স, স্টার্টআপ মূল্যায়ন ও আধুনিক ডিজিটাল ফিন্যান্স।' },
    hi: { title: 'चार्टर्ड अकाउंटेंट और फिनटेक एनालिस्ट', summary: 'कॉर्पोरेट ऑडिट, टैक्स, स्टार्टअप मूल्यांकन और आधुनिक डिजिटल फाइनेंस।' },
  },
  'commercial-pilot-aviation': {
    bn: { title: 'কমার্শিয়াল পাইলট ও এভিয়েশন বিশেষজ্ঞ', summary: 'বিমান চালনা, এয়ার ট্রাফিক কন্ট্রোল (ATC) ও এভিয়েশন সেফটি পরিচালনা।' },
    hi: { title: 'कमर्शियल पायलट और एविएशन विशेषज्ञ', summary: 'विमान उड़ाना, एयर ट्रैफिक कंट्रोल (ATC) और विमानन सुरक्षा संचालन।' },
  },
};

export const SCHOLARSHIP_I18N: Record<string, { bn: { name: string; benefit: string }; hi: { name: string; benefit: string } }> = {
  'Swami Vivekananda Merit-cum-Means Scholarship (SVMCM)': {
    bn: { name: 'স্বামী বিবেকানন্দ মেরিট-কাম-মিনস স্কলারশিপ (SVMCM)', benefit: 'মাসে ₹১,০০০ (উচ্চমাধ্যমিক/ডিপ্লোমা) থেকে ₹৫,০০০–₹৮,০০০/মাস (ইঞ্জিনিয়ারিং/মেডিক্যাল/গবেষণা)।' },
    hi: { name: 'स्वामी विवेकानंद मेरिट-कम-मीन्स स्कॉलरशिप (SVMCM)', benefit: '₹1,000/माह (11वीं-12वीं/पॉलिटेक्निक) से ₹5,000–₹8,000/माह (इंजीनियरिंग/मेडिकल/शोध)।' },
  },
  'Aikyashree Scholarship (WBMDFC)': {
    bn: { name: 'ঐক্যশ্রী স্কলারশিপ (পশ্চিমবঙ্গ সংখ্যালঘু বিভাগ)', benefit: 'ক্লাস ১১–১২, আইটিআই, ডিপ্লোমা ও ডিগ্রিতে টিউশন ফি ও ভাতা সহায়তা।' },
    hi: { name: 'ऐक्यश्री स्कॉलरशिप (WBMDFC पश्चिम बंगाल)', benefit: 'कक्षा 11–12, ITI, डिप्लोमा व कॉलेज के लिए ट्यूशन फीस और भत्ता सहायता।' },
  },
  'Oasis Scholarship (WB SC/ST/OBC)': {
    bn: { name: 'ওয়েসিস স্কলারশিপ (পশ্চিমবঙ্গ SC/ST/OBC)', benefit: 'দশম শ্রেণির পর উচ্চমাধ্যমিক, আইটিআই, ডিপ্লোমা ও কলেজে সরাসরি ব্যাংক ভাতা।' },
    hi: { name: 'ओएसिस स्कॉलरशिप (प. बंगाल SC/ST/OBC)', benefit: '10वीं के बाद उच्च शिक्षा, ITI, पॉलिटेक्निक और कॉलेज के लिए सीधी छात्रवृत्ति।' },
  },
  'DST INSPIRE-SHE (Scholarship for Higher Education)': {
    bn: { name: 'DST INSPIRE-SHE বিজ্ঞান গবেষণা বৃত্তি', benefit: 'মৌলিক বিজ্ঞান (বোটানি, পদার্থবিদ্যা, গণিত, জীববিজ্ঞান) পড়লে বছরে ₹৮০,০০০ অনুদান (৫ বছর পর্যন্ত)।' },
    hi: { name: 'DST INSPIRE-SHE उच्च विज्ञान छात्रवृत्ति', benefit: 'बॉटनी, भौतिकी, गणित या जीव विज्ञान पढ़ने पर 5 वर्षों तक ₹80,000 प्रति वर्ष।' },
  },
  'National Scholarship Portal (NSP) — Post-Matric & Central Schemes': {
    bn: { name: 'ন্যাশনাল স্কলারশিপ পোর্টাল (NSP) কেন্দ্রীয় বৃত্তি', benefit: 'ভারতের সব রাজ্যের SC/ST/OBC/সংখ্যালঘু ও বিশেষ চাহিদাসম্পন্ন শিক্ষার্থীদের জন্য।' },
    hi: { name: 'नेशनल स्कॉलरशिप पोर्टल (NSP) केंद्रीय योजनाएं', benefit: 'भारत के सभी राज्यों के छात्रों के लिए पोस्ट-मैट्रिक व केंद्रीय छात्रवृत्ति।' },
  },
  'AICTE Pragati (For Girls) & Saksham (For Differently-Abled)': {
    bn: { name: 'AICTE প্রগতি (ছাত্রীদের) ও সক্ষম বৃত্তি', benefit: 'ডিপ্লোমা বা বি.টেক পড়লে বছরে ₹৫০,০০০ বই, ল্যাপটপ ও টিউশনের জন্য।' },
    hi: { name: 'AICTE प्रगति (छात्राओं) और सक्षम छात्रवृत्ति', benefit: 'पॉलिटेक्निक डिप्लोमा या B.Tech करने पर प्रति वर्ष ₹50,000 की सहायता।' },
  },
  'PM-YASASVI Post-Matric Scholarship (OBC / EBC / DNT)': {
    bn: { name: 'PM-YASASVI পোস্ট-ম্যাট্রিক স্কলারশিপ', benefit: 'OBC/EBC/DNT শিক্ষার্থীদের ক্লাস ১১–১২ ও উচ্চশিক্ষায় টিউশন ও হোস্টেল সহায়তা।' },
    hi: { name: 'PM-YASASVI पोस्ट-मैट्रिक स्कॉलरशिप', benefit: 'OBC/EBC/DNT छात्रों को कक्षा 11–12 और कॉलेज में ट्यूशन व हॉस्टल सहायता।' },
  },
  'Google Summer of Code (GSoC) & Outreachy Stipends': {
    bn: { name: 'গুগল সামার অফ কোড (GSoC) ও আউটরিচি স্টাইপেন্ড', benefit: 'বিশ্বব্যাপী ওপেন-সোর্স কোড বা ডকুমেন্টেশন অবদানের জন্য রিমোট সামার স্টাইপেন্ড।' },
    hi: { name: 'गूगल समर ऑफ कोड (GSoC) और आउटरिची स्टाइपेंड', benefit: 'ओपन-सोर्स कोडिंग या डॉक्यूमेंटेशन में योगदान पर अंतर्राष्ट्रीय रिमोट स्टाइपेंड।' },
  },
  'Erasmus Mundus & DAAD International Research Scholarships': {
    bn: { name: 'ইরাসমাস মুন্ডাস ও DAAD আন্তর্জাতিক গবেষণা বৃত্তি', benefit: 'ইউরোপ/জার্মানিতে মাস্টার্স ও পিএইচডির জন্য সম্পূর্ণ টিউশন ও মাসিক ভাতা।' },
    hi: { name: 'इरास्मस मुंडस और DAAD अंतर्राष्ट्रीय रिसर्च स्कॉलरशिप', benefit: 'यूरोप/जर्मनी में मास्टर्स व PhD के लिए पूरी ट्यूशन फीस व मासिक भत्ता।' },
  },
  'Buddy4Study Aggregated CSR & State Scholarship Finder': {
    bn: { name: 'Buddy4Study কর্পোরেট (CSR) ও রাজ্য স্কলারশিপ', benefit: 'HDFC, সিতারাম জিন্দাল ও LIC-এর মতো বছরে ₹১০,০০০–₹৭৫,০০০ অনুদান।' },
    hi: { name: 'Buddy4Study CSR और राज्य स्कॉलरशिप खोजक', benefit: 'HDFC, सीताराम जिंदल और LIC जैसी ₹10,000–₹75,000 की छात्रवृत्तियाँ।' },
  },
  'MahaDBT Post-Matric Scholarship (Maharashtra)': {
    bn: { name: 'MahaDBT পোস্ট-ম্যাট্রিক স্কলারশিপ (মহারাষ্ট্র)', benefit: 'মহারাষ্ট্রের শিক্ষার্থীদের জন্য টিউশন ও পরীক্ষার ফি এবং ভাতা সরাসরি ব্যাংকে।' },
    hi: { name: 'MahaDBT पोस्ट-मैट्रिक स्कॉलरशिप (महाराष्ट्र)', benefit: 'महाराष्ट्र के छात्रों के लिए ट्यूशन, परीक्षा शुल्क और भत्ता सीधे बैंक खाते में।' },
  },
  'UP Scholarship Portal (Post-Matric Uttar Pradesh)': {
    bn: { name: 'উত্তরপ্রদেশ পোস্ট-ম্যাট্রিক স্কলারশিপ', benefit: 'ক্লাস ১১–১২, ডিপ্লোমা, আইটিআই ও ডিগ্রিতে ফি প্রতিদান ও মাসিক বৃত্তি।' },
    hi: { name: 'यूपी स्कॉलरशिप पोर्टल (उत्तर प्रदेश)', benefit: 'कक्षा 11–12, डिप्लोमा, ITI व कॉलेज में फीस प्रतिपूर्ति और मासिक छात्रवृत्ति।' },
  },
  'Karnataka State Scholarship Portal (SSP)': {
    bn: { name: 'কর্ণাটক রাজ্য স্কলারশিপ পোর্টাল (SSP)', benefit: 'কর্ণাটকের SC/ST/OBC/সংখ্যালঘু শিক্ষার্থীদের টিউশন ও হোস্টেল সহায়তা।' },
    hi: { name: 'कर्नाटक राज्य स्कॉलरशिप पोर्टल (SSP)', benefit: 'कर्नाटक के छात्रों के लिए एकीकृत ट्यूशन और हॉस्टल शुल्क सहायता।' },
  },
  'Odisha State Scholarship Portal (Post-Matric)': {
    bn: { name: 'ওড়িশা রাজ্য স্কলারশিপ পোর্টাল', benefit: 'ওড়িশার শিক্ষার্থীদের ক্লাস ১১–১২, ডিপ্লোমা ও উচ্চশিক্ষায় বৃত্তি।' },
    hi: { name: 'ओडिशा राज्य स्कॉलरशिप पोर्टल', benefit: 'ओडिशा के छात्रों के लिए कक्षा 11–12, डिप्लोमा और उच्च शिक्षा सहायता।' },
  },
  'Bihar Post-Matric Scholarship (PMS Online)': {
    bn: { name: 'বিহার পোস্ট-ম্যাট্রিক স্কলারশিপ (PMS)', benefit: 'বিহারের SC/ST/BC/EBC শিক্ষার্থীদের টিউশন ও ভাতা সহায়তা।' },
    hi: { name: 'बिहार पोस्ट-मैट्रिक स्कॉलरशिप (PMS Online)', benefit: 'बिहार के SC/ST/BC/EBC छात्रों को ट्यूशन फीस व भत्ता अनुदान।' },
  },
};

export function translateCategory(cat: string, lang: LanguageCode): string {
  return CATEGORY_I18N[cat]?.[lang] || cat;
}

export function translateInterest(id: string, fallback: string, lang: LanguageCode): string {
  return INTEREST_I18N[id]?.[lang] || fallback;
}

export function translateRouteType(rt: string, lang: LanguageCode): string {
  return ROUTE_TYPE_I18N[rt]?.[lang] || rt.replace('_', ' ');
}

export function translateCareerTitle(slug: string, original: string, lang: LanguageCode, dbTrans?: Record<string, any>): string {
  if (lang === 'en') return original;
  return dbTrans?.[lang]?.title || CAREER_I18N[slug]?.[lang]?.title || original;
}

export function translateCareerSummary(slug: string, original: string, lang: LanguageCode, dbTrans?: Record<string, any>): string {
  if (lang === 'en') return original;
  return dbTrans?.[lang]?.summary || CAREER_I18N[slug]?.[lang]?.summary || original;
}

export function translateScholarshipName(name: string, lang: LanguageCode): string {
  if (lang === 'en') return name;
  return SCHOLARSHIP_I18N[name]?.[lang]?.name || name;
}

export function translateScholarshipBenefit(name: string, benefit: string, lang: LanguageCode): string {
  if (lang === 'en') return benefit;
  return SCHOLARSHIP_I18N[name]?.[lang]?.benefit || benefit;
}
