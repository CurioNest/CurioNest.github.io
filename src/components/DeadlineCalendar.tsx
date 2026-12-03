import { useState } from 'react';
import { Calendar, Download } from 'lucide-react';
import type { LanguageCode } from '../types';

interface Props {
  lang: LanguageCode;
}

interface CalendarItem {
  id: string;
  monthIndex: number; // 1..12
  monthLabel: Record<LanguageCode, string>;
  title: Record<LanguageCode, string>;
  stage: 'after_10th' | 'after_12th' | 'research';
  url: string;
  note: Record<LanguageCode, string>;
}

const DEADLINE_ITEMS: CalendarItem[] = [
  {
    id: 'jexpo-wbjee',
    monthIndex: 2,
    monthLabel: { en: 'Feb – Apr', bn: 'ফেব্রু – এপ্রিল', hi: 'फरवरी – अप्रैल' },
    title: {
      en: 'JEXPO (WB Polytechnic after 10th) & WBJEE / JEE Main',
      bn: 'JEXPO (দশম শ্রেণির পর পলিটেকনিক) ও WBJEE / JEE',
      hi: 'JEXPO (10वीं के बाद पॉलिटेक्निक) व WBJEE / JEE',
    },
    stage: 'after_10th',
    url: 'https://jeemain.nta.nic.in',
    note: {
      en: 'Check official state technical board / NTA windows.',
      bn: 'রাজ্য কারিগরি বোর্ড ও NTA অফিশিয়াল তারিখ দেখুন।',
      hi: 'राज्य तकनीकी बोर्ड और NTA की आधिकारिक तारीखें देखें।',
    },
  },
  {
    id: 'gsoc-outreachy',
    monthIndex: 3,
    monthLabel: { en: 'Feb – Apr', bn: 'ফেব্রু – এপ্রিল', hi: 'फरवरी – अप्रैल' },
    title: {
      en: 'Google Summer of Code (GSoC) & Open-Source Stipends',
      bn: 'গুগল সামার অফ কোড (GSoC) ও ওপেন-সোর্স স্টাইপেন্ড',
      hi: 'गूगल समर ऑफ कोड (GSoC) व ओपन-सोर्स स्टाइपेंड',
    },
    stage: 'research',
    url: 'https://www.freecodecamp.org',
    note: {
      en: 'Start contributing to GitHub open-source orgs 2 months early.',
      bn: '২ মাস আগে থেকেই GitHub ওপেন-সোর্সে অবদান শুরু করুন।',
      hi: '2 महीने पहले से GitHub ओपन-सोर्स में योगदान शुरू करें।',
    },
  },
  {
    id: 'iiser-nest-cuet',
    monthIndex: 4,
    monthLabel: { en: 'Mar – May', bn: 'মার্চ – মে', hi: 'मार्च – मई' },
    title: {
      en: 'IISER Aptitude Test (IAT), NEST & CUET-UG',
      bn: 'IISER IAT, NEST (বিজ্ঞান গবেষণা) ও CUET-UG',
      hi: 'IISER IAT, NEST (रिसर्च) और CUET-UG',
    },
    stage: 'after_12th',
    url: 'https://www.iiseradmission.in',
    note: {
      en: 'Gateway to funded BS-MS & Botany/Physics/Bio research.',
      bn: 'বোটানি, ফিজিক্স ও জীববিজ্ঞান গবেষণার অন্যতম সেরা প্রবেশিকা।',
      hi: 'बॉटनी, फिजिक्स व विज्ञान शोध के लिए प्रमुख प्रवेश परीक्षा।',
    },
  },
  {
    id: 'wb-iti-admissions',
    monthIndex: 6,
    monthLabel: { en: 'May – Jul', bn: 'মে – জুলাই', hi: 'मई – जुलाई' },
    title: {
      en: 'State Govt ITI & SIDH Skill Admissions (After 10th)',
      bn: 'সরকারি ITI ও Skill India (SIDH) ভর্তি (দশম শ্রেণির পর)',
      hi: 'सरकारी ITI व Skill India (SIDH) प्रवेश (10वीं के बाद)',
    },
    stage: 'after_10th',
    url: 'https://www.skillindiadigital.gov.in',
    note: {
      en: 'Keep Class 10 marksheet & Aadhaar ready right after board results.',
      bn: 'মাধ্যমিকের রেজাল্ট বেরোলেই মার্কশিট ও আধার তৈরি রাখুন।',
      hi: '10वीं रिजल्ट के तुरंत बाद मार्कशीट व आधार तैयार रखें।',
    },
  },
  {
    id: 'nsp-state-scholarships',
    monthIndex: 8,
    monthLabel: { en: 'Jul – Nov', bn: 'জুলাই – নভে', hi: 'जुलाई – नवंबर' },
    title: {
      en: 'NSP, SVMCM, Aikyashree, Oasis, MahaDBT, UP & SSP Portals',
      bn: 'NSP, SVMCM, ঐক্যশ্রী, ওয়েসিস, MahaDBT ও রাজ্য স্কলারশিপ',
      hi: 'NSP, SVMCM, ऐक्यश्री, ओएसिस, MahaDBT व राज्य स्कॉलरशिप',
    },
    stage: 'after_10th',
    url: 'https://scholarships.gov.in',
    note: {
      en: 'Peak scholarship window! Complete OTR & Aadhaar-seeded bank account.',
      bn: 'প্রধান স্কলারশিপ সিজন! আধার যুক্ত ব্যাংক অ্যাকাউন্ট তৈরি রাখুন।',
      hi: 'मुख्य स्कॉलरशिप समय! आधार सीडेड बैंक खाता तैयार रखें।',
    },
  },
  {
    id: 'dst-inspire-erasmus',
    monthIndex: 10,
    monthLabel: { en: 'Oct – Dec', bn: 'অক্টো – ডিসে', hi: 'अक्टूबर – दिसंबर' },
    title: {
      en: 'DST INSPIRE-SHE (₹80k/yr) & Erasmus / DAAD Global Grants',
      bn: 'DST INSPIRE-SHE (₹৮০,০০০/বছর) ও Erasmus / DAAD',
      hi: 'DST INSPIRE-SHE (₹80k/वर्ष) व Erasmus / DAAD',
    },
    stage: 'research',
    url: 'https://online-inspire.gov.in',
    note: {
      en: 'For natural science B.Sc./BS-MS students & global researchers.',
      bn: 'বিজ্ঞান ও গবেষণার শিক্ষার্থীদের জন্য বার্ষিক অনুদান।',
      hi: 'विज्ञान और शोध छात्रों के लिए वार्षिक अनुदान।',
    },
  },
];

function downloadIcsReminder(item: CalendarItem, lang: LanguageCode) {
  const year = new Date().getFullYear() + (new Date().getMonth() + 1 > item.monthIndex ? 1 : 0);
  const mm = String(item.monthIndex).padStart(2, '0');
  const dtStart = `${year}${mm}01`;
  const dtEnd = `${year}${mm}02`;
  const summary = item.title[lang].replace(/\n/g, ' ');
  const desc = `${item.note[lang]} Official link: ${item.url}`;

  const ics = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//CurioNest//Student Reminder//EN',
    'BEGIN:VEVENT',
    `UID:${item.id}-${year}@curionest`,
    `DTSTART;VALUE=DATE:${dtStart}`,
    `DTEND;VALUE=DATE:${dtEnd}`,
    `SUMMARY:${summary}`,
    `DESCRIPTION:${desc}`,
    `URL:${item.url}`,
    'END:VEVENT',
    'END:VCALENDAR',
  ].join('\r\n');

  const blob = new Blob([ics], { type: 'text/calendar;charset=utf-8' });
  const link = document.createElement('a');
  link.href = URL.createObjectURL(blob);
  link.download = `${item.id}-reminder.ics`;
  link.click();
  URL.revokeObjectURL(link.href);
}

export function DeadlineCalendar({ lang }: Props) {
  const [stageFilter, setStageFilter] = useState<'all' | 'after_10th' | 'after_12th' | 'research'>('all');

  const heading =
    lang === 'bn'
      ? 'পরীক্ষা ও স্কলারশিপ সময়সূচী ক্যালেন্ডার (.ics রিমাইন্ডার)'
      : lang === 'hi'
        ? 'परीक्षा और स्कॉलरशिप समय-सारणी कैलेंडर (.ics रिमाइंडर)'
        : 'Exam & Scholarship Deadline Calendar (.ics Phone Reminder)';

  const sub =
    lang === 'bn'
      ? 'তারিখ মিস করবেন না—ফোনের ক্যালেন্ডারে রিমাইন্ডার সেভ করে রাখুন (লগইন ছাড়াই)!'
      : lang === 'hi'
        ? 'तारीखें न भूलें—अपने फोन कैलेंडर में मुफ्त रिमाइंडर सेव करें!'
        : 'Never miss a form window—save a reminder straight to your phone calendar (no login needed).';

  const saveCalLabel =
    lang === 'bn' ? 'ক্যালেন্ডারে সেভ' : lang === 'hi' ? 'कैलेंडर में सेव' : 'Save (.ics)';

  const filtered = DEADLINE_ITEMS.filter((i) => stageFilter === 'all' || i.stage === stageFilter);

  return (
    <div className="card">
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 10, marginBottom: 12 }}>
        <div>
          <h3 className="section-title" style={{ marginBottom: 4 }}>
            <Calendar size={19} color="#4f46e5" /> {heading}
          </h3>
          <p className="muted" style={{ margin: 0, fontSize: '0.86rem' }}>{sub}</p>
        </div>

        <select
          className="select"
          style={{ width: 'auto', minWidth: 170 }}
          value={stageFilter}
          onChange={(e) => setStageFilter(e.target.value as any)}
        >
          <option value="all">{lang === 'bn' ? 'সব ধাপ' : lang === 'hi' ? 'सभी स्तर' : 'All Stages'}</option>
          <option value="after_10th">{lang === 'bn' ? '১০ম শ্রেণির পর' : lang === 'hi' ? '10वीं के बाद' : 'After Class 10'}</option>
          <option value="after_12th">{lang === 'bn' ? '১২শ শ্রেণির পর' : lang === 'hi' ? '12वीं के बाद' : 'After Class 12'}</option>
          <option value="research">{lang === 'bn' ? 'গবেষণা / গ্লোবাল' : lang === 'hi' ? 'रिसर्च / ग्लोबल' : 'Research & Global'}</option>
        </select>
      </div>

      <div className="grid-2">
        {filtered.map((item) => (
          <div
            key={item.id}
            style={{
              border: '1.5px solid var(--border)',
              borderRadius: 16,
              padding: 14,
              background: 'var(--surface-alt)',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between',
              gap: 8,
            }}
          >
            <div>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 8, marginBottom: 6 }}>
                <span className="pill pill-niche">{item.monthLabel[lang]}</span>
                <button
                  type="button"
                  className="btn btn-sm"
                  onClick={() => downloadIcsReminder(item, lang)}
                >
                  <Download size={13} /> {saveCalLabel}
                </button>
              </div>
              <strong style={{ fontSize: '0.94rem', display: 'block', marginBottom: 4 }}>{item.title[lang]}</strong>
              <div className="muted" style={{ fontSize: '0.82rem' }}>{item.note[lang]}</div>
            </div>
            <a href={item.url} target="_blank" rel="noreferrer" style={{ fontSize: '0.8rem', fontWeight: 700 }}>
              {item.url} ↗
            </a>
          </div>
        ))}
      </div>
    </div>
  );
}
