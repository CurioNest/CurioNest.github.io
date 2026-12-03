import { Sparkles, ExternalLink } from 'lucide-react';
import type { LanguageCode } from '../types';
import { ReadAloudButton } from './ReadAloudButton';

interface Props {
  lang: LanguageCode;
  onFilterEarnWhileLearn: () => void;
}

export function SecondChanceGuide({ lang, onFilterEarnWhileLearn }: Props) {
  const title =
    lang === 'bn'
      ? 'নম্বর কম (৪৫%–৬০%) বা এখনই রোজগার দরকার? আশা হারাবেন না!'
      : lang === 'hi'
        ? 'कम अंक (45%–60%) या तुरंत कमाई की जरूरत? निराश न हों!'
        : 'Scored 45%–60% or Need to Earn While Studying?';

  const body =
    lang === 'bn'
      ? 'বোর্ডের নম্বর আপনার পুরো জীবন ঠিক করে না। দশম শ্রেণির পর সরকারি ITI + পেইড অ্যাপ্রেন্টিসশিপ (NAPS), NIOS অন-ডিমান্ড, অথবা কাজ করতে করতে NSOU/IGNOU ডিগ্রি ও ফ্রি স্কিল-ফার্স্ট পোর্টফোলিও (হ্যাকিং, UI/UX, কোডিং) দিয়েও দারুণ ক্যারিয়ার গড়া যায়।'
      : lang === 'hi'
        ? '10वीं या 12वीं के अंक आपका पूरा भविष्य तय नहीं करते। सरकारी ITI + पेड अप्रेंटिसशिप (NAPS), NIOS, या काम करते हुए IGNOU/ओपन डिग्री और मुफ्त स्किल-फर्स्ट पोर्टफोलियो से भी बेहतरीन करियर बनता है।'
        : 'Board marks do not decide your entire life. After Class 10, you can take Govt ITI + Paid NAPS Apprenticeship, NIOS flexibility, Open University (IGNOU/NSOU) while working, or free skill-first paths.';

  const btnText =
    lang === 'bn'
      ? 'পড়াশোনার সাথে আয়-যোগ্য ক্যারিয়ার দেখুন'
      : lang === 'hi'
        ? 'पढ़ाई के साथ कमाई वाले करियर देखें'
        : 'See Earn-While-You-Learn Careers';

  return (
    <div
      className="card"
      style={{
        background: 'linear-gradient(135deg, var(--indigo-soft) 0%, var(--primary-soft) 100%)',
        borderColor: 'var(--indigo)',
      }}
    >
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: 10 }}>
        <div style={{ maxWidth: 780 }}>
          <h3 className="section-title" style={{ marginBottom: 6 }}>
            <Sparkles size={19} color="#4f46e5" /> {title}
          </h3>
          <p style={{ margin: '0 0 12px', fontSize: '0.9rem' }}>{body}</p>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
            <button type="button" className="btn btn-indigo btn-sm" onClick={onFilterEarnWhileLearn}>
              {btnText}
            </button>
            <a href="https://www.skillindiadigital.gov.in" target="_blank" rel="noreferrer" className="btn btn-sm" style={{ textDecoration: 'none' }}>
              Skill India (SIDH) <ExternalLink size={13} />
            </a>
            <a href="https://www.nios.ac.in" target="_blank" rel="noreferrer" className="btn btn-sm" style={{ textDecoration: 'none' }}>
              NIOS Open School <ExternalLink size={13} />
            </a>
          </div>
        </div>
        <ReadAloudButton text={`${title}. ${body}`} lang={lang} />
      </div>
    </div>
  );
}
