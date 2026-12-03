import { useState } from 'react';
import { Calculator } from 'lucide-react';
import type { LanguageCode } from '../types';

interface Props {
  lang: LanguageCode;
}

export function CostRoiCalculator({ lang }: Props) {
  const [years, setYears] = useState(4);
  const [govtYearlyFee, setGovtYearlyFee] = useState(12000);
  const [privateYearlyFee, setPrivateYearlyFee] = useState(140000);
  const [scholarshipYearly, setScholarshipYearly] = useState(24000);

  const govtTotal = Math.max(0, (govtYearlyFee - scholarshipYearly) * years);
  const privateTotal = privateYearlyFee * years;
  const saved = Math.max(0, privateTotal - govtTotal);

  const title =
    lang === 'bn'
      ? 'খরচ ও ঋণ-সুরক্ষা ক্যালকুলেটর (সরকারি/ফ্রি বনাম বেসরকারি)'
      : lang === 'hi'
        ? 'खर्च और लोन-बचाव कैलकुलेटर (सरकारी/मुफ्त बनाम प्राइवेट)'
        : 'Cost & Debt-Trap Reality Calculator (Govt/Free vs. Private)';

  const sub =
    lang === 'bn'
      ? 'ভর্তি বা লোন নেওয়ার আগে পরিবারকে দেখান সরকারি কলেজ, স্কলারশিপ ও ফ্রি স্কিল-পথ কত টাকা বাঁচায়।'
      : lang === 'hi'
        ? 'एडमिशन या लोन से पहले परिवार को दिखाएं कि सरकारी कॉलेज और स्कॉलरशिप कितने पैसे बचाते हैं।'
        : 'Compare total out-of-pocket cost before taking an education loan or paying for costly coaching.';

  return (
    <div className="card">
      <h3 className="section-title" style={{ marginBottom: 4 }}>
        <Calculator size={19} color="#0d9488" /> {title}
      </h3>
      <p className="muted" style={{ marginTop: 0, fontSize: '0.86rem' }}>{sub}</p>

      <div className="grid-2" style={{ marginBottom: 14 }}>
        <div>
          <label style={{ display: 'block', fontSize: '0.82rem', fontWeight: 700, marginBottom: 4 }}>
            {lang === 'bn' ? 'পড়াশোনার সময় (বছর)' : lang === 'hi' ? 'पढ़ाई की अवधि (साल)' : 'Duration (Years)'}: {years}
          </label>
          <input type="range" min={1} max={6} value={years} onChange={(e) => setYears(Number(e.target.value))} style={{ width: '100%' }} />
        </div>

        <div>
          <label style={{ display: 'block', fontSize: '0.82rem', fontWeight: 700, marginBottom: 4 }}>
            {lang === 'bn' ? 'বার্ষিক স্কলারশিপ (₹)' : lang === 'hi' ? 'वार्षिक स्कॉलरशिप (₹)' : 'Yearly Scholarship (₹)'}: ₹{scholarshipYearly.toLocaleString('en-IN')}
          </label>
          <input
            type="range"
            min={0}
            max={80000}
            step={4000}
            value={scholarshipYearly}
            onChange={(e) => setScholarshipYearly(Number(e.target.value))}
            style={{ width: '100%' }}
          />
        </div>

        <div>
          <label style={{ display: 'block', fontSize: '0.82rem', fontWeight: 700, marginBottom: 4 }}>
            {lang === 'bn' ? 'সরকারি / স্কিল পথের বার্ষিক ফি (₹)' : lang === 'hi' ? 'सरकारी कॉलेज वार्षिक फीस (₹)' : 'Govt / Open Path Yearly Fee (₹)'}
          </label>
          <input
            type="number"
            className="input"
            min={0}
            step={1000}
            value={govtYearlyFee}
            onChange={(e) => setGovtYearlyFee(Math.max(0, Number(e.target.value)))}
          />
        </div>

        <div>
          <label style={{ display: 'block', fontSize: '0.82rem', fontWeight: 700, marginBottom: 4 }}>
            {lang === 'bn' ? 'বেসরকারি / কোচিং বার্ষিক ফি (₹)' : lang === 'hi' ? 'प्राइवेट कॉलेज / कोचिंग वार्षिक फीस (₹)' : 'Private College Yearly Fee (₹)'}
          </label>
          <input
            type="number"
            className="input"
            min={0}
            step={5000}
            value={privateYearlyFee}
            onChange={(e) => setPrivateYearlyFee(Math.max(0, Number(e.target.value)))}
          />
        </div>
      </div>

      <div className="grid-3">
        <div style={{ background: 'var(--primary-soft)', borderRadius: 16, padding: 14 }}>
          <div style={{ fontSize: '0.8rem', fontWeight: 700, color: 'var(--primary-dark)' }}>
            {lang === 'bn' ? 'সরকারি + স্কলারশিপ খরচ' : lang === 'hi' ? 'सरकारी + स्कॉलरशिप खर्च' : 'Govt / Free + Scholarship Net Cost'}
          </div>
          <div style={{ fontSize: '1.45rem', fontWeight: 900, color: 'var(--primary-dark)' }}>
            ₹{govtTotal.toLocaleString('en-IN')}
          </div>
        </div>

        <div style={{ background: 'var(--rose-soft)', borderRadius: 16, padding: 14 }}>
          <div style={{ fontSize: '0.8rem', fontWeight: 700, color: 'var(--rose)' }}>
            {lang === 'bn' ? 'বেসরকারি মোট খরচ' : lang === 'hi' ? 'प्राइवेट कुल खर्च' : 'Private Track Total Cost'}
          </div>
          <div style={{ fontSize: '1.45rem', fontWeight: 900, color: 'var(--rose)' }}>
            ₹{privateTotal.toLocaleString('en-IN')}
          </div>
        </div>

        <div style={{ background: 'var(--accent-soft)', borderRadius: 16, padding: 14 }}>
          <div style={{ fontSize: '0.8rem', fontWeight: 700, color: '#b45309' }}>
            {lang === 'bn' ? 'পরিবারের সাশ্রয়' : lang === 'hi' ? 'परिवार की कुल बचत' : 'Family Money / Debt Saved'}
          </div>
          <div style={{ fontSize: '1.45rem', fontWeight: 900, color: '#b45309' }}>
            ₹{saved.toLocaleString('en-IN')}
          </div>
        </div>
      </div>
    </div>
  );
}
