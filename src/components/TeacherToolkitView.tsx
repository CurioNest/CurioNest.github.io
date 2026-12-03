import { useState } from 'react';
import { Printer, GraduationCap, Share2, BookOpen } from 'lucide-react';
import type { LanguageCode } from '../types';
import { ReadAloudButton } from './ReadAloudButton';
import { WiseOwl } from './Mascots';

interface Props {
  lang: LanguageCode;
}

const ORIENTATION_SCRIPT: Record<LanguageCode, { title: string; body: string }> = {
  en: {
    title: '10-Minute Classroom Orientation Script (For Class 9–10 Teachers)',
    body: 'Dear students, after Class 10 your life is not limited to only Doctor, Engineer, ITI, or Government exams. Today, you can become an Ethical Hacker, a Botany or Marine Researcher funded by DST-INSPIRE (₹80,000/year), a UI/UX Designer, a Drone Technician, or an Open-Source Developer—even starting with 100% free study resources like NCERT, DIKSHA, SWAYAM, NPTEL, and PortSwigger. Open CurioNest on your phone with zero login, test a 7-day challenge, compare two paths side by side, and share the fees & scholarship sheet with your parents.',
  },
  bn: {
    title: 'শিক্ষকদের জন্য ১০ মিনিটের শ্রেণিকক্ষ নির্দেশিকা (নবম–দশম শ্রেণি)',
    body: 'প্রিয় শিক্ষার্থীরা, দশম শ্রেণির পর জীবন শুধু ডাক্তার, ইঞ্জিনিয়ার, আইটিআই বা সরকারি চাকরিতে সীমদ্ধ নয়। আজ তোমরা এথিক্যাল হ্যাকার, DST-INSPIRE (বছরে ₹৮০,০০০) বৃত্তিসহ উদ্ভিদবিজ্ঞান বা মেরিন গবেষক, UI/UX ডিজাইনার, ড্রোন টেকনিশিয়ান বা ওপেন-সোর্স ডেভেলপার হতে পারো—তাও NCERT, DIKSHA, SWAYAM ও NPTEL-এর মতো ১০০% ফ্রি রিসোর্স দিয়ে। লগইন ছাড়াই CurioNest খুলে ২টি পথ তুলনা করো এবং মা-বাবার সাথে স্কলারশিপ তথ্য শেয়ার করো।',
  },
  hi: {
    title: 'शिक्षकों के लिए 10-मिनट कक्षा मार्गदर्शन स्क्रिप्ट (कक्षा 9–10)',
    body: 'प्यारे छात्रों, 10वीं के बाद आपका भविष्य केवल डॉक्टर, इंजीनियर, ITI या सरकारी नौकरी तक सीमित नहीं है। आज आप एथिकल हैकर, DST-INSPIRE (₹80,000/वर्ष) छात्रवृत्ति के साथ बॉटनी या मरीन रिसर्चर, UI/UX डिज़ाइनर, ड्रोन इंजीनियर या ओपन-सोर्स डेवलपर बन सकते हैं—वह भी NCERT, DIKSHA, SWAYAM और NPTEL जैसे 100% मुफ्त संसाधनों से। बिना लॉगिन के CurioNest खोलें, 2 रास्तों की तुलना करें और माता-पिता से साझा करें।',
  },
};

export function TeacherToolkitView({ lang }: Props) {
  const [copiedUrl, setCopiedUrl] = useState(false);
  const script = ORIENTATION_SCRIPT[lang];

  function copyClassroomUrl() {
    navigator.clipboard?.writeText(window.location.origin);
    setCopiedUrl(true);
    setTimeout(() => setCopiedUrl(false), 2000);
  }

  return (
    <div className="fade-in-up" style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
      <div className="card">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 12 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
            <WiseOwl size={56} className="desktop-only" />
            <div>
              <h2 className="section-title" style={{ marginBottom: 4 }}>
                <GraduationCap size={21} color="#0d9488" />{' '}
                {lang === 'bn'
                  ? 'শিক্ষক ও স্কুল ক্লাসরুম টুলকিট (বিনামূল্যে প্রিন্ট ও ব্যবহার)'
                  : lang === 'hi'
                    ? 'शिक्षक एवं स्कूल क्लासरूम टूलकिट (मुफ्त प्रिंट व उपयोग)'
                    : 'Teacher & School Classroom Toolkit (Free Print & Orientation)'}
              </h2>
              <p className="muted" style={{ margin: 0, fontSize: '0.88rem' }}>
                {lang === 'bn'
                  ? 'স্কুলের নোটিশবোর্ডের জন্য প্রিন্টযোগ্য পোস্টার ও ক্লাসরুম অডিও স্ক্রিপ্ট।'
                  : lang === 'hi'
                    ? 'स्कूल नोटिसबोर्ड के लिए प्रिंट करने योग्य पोस्टर और कक्षा ऑडियो स्क्रिप्ट।'
                    : 'Built for government & rural school teachers guiding 50+ Class 10 students at once.'}
              </p>
            </div>
          </div>

          <div className="no-print" style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
            <button type="button" className="btn btn-primary btn-sm" onClick={() => window.print()}>
              <Printer size={14} />{' '}
              {lang === 'bn' ? 'নোটিশবোর্ড পোস্টার প্রিন্ট (PDF)' : lang === 'hi' ? 'नोटिसबोर्ड पोस्टर प्रिंट (PDF)' : 'Print Noticeboard Poster (PDF)'}
            </button>
            <button type="button" className="btn btn-sm" onClick={copyClassroomUrl}>
              <Share2 size={14} /> {copiedUrl ? 'Copied!' : 'Copy School Share Link'}
            </button>
          </div>
        </div>
      </div>

      {/* Classroom Audio / Read-Aloud Script */}
      <div className="card" style={{ background: 'var(--primary-soft)', borderColor: 'var(--primary)' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 10, marginBottom: 8 }}>
          <strong style={{ fontSize: '1rem', color: 'var(--primary-dark)' }}>{script.title}</strong>
          <ReadAloudButton text={`${script.title}. ${script.body}`} lang={lang} />
        </div>
        <p style={{ margin: 0, fontSize: '0.92rem' }}>{script.body}</p>
      </div>

      {/* Printable Noticeboard Wall Poster */}
      <div className="card" style={{ border: '2px solid var(--ink)' }}>
        <div style={{ textAlign: 'center', borderBottom: '2px solid var(--border)', paddingBottom: 12, marginBottom: 16 }}>
          <h2 style={{ margin: '0 0 4px', fontSize: '1.35rem' }}>
            {lang === 'bn'
              ? 'দশম শ্রেণির পর ১,০০০+ ক্যারিয়ার পথ ও সরকারি বৃত্তি — স্কুল নোটিশবোর্ড গাইড'
              : lang === 'hi'
                ? '10वीं के बाद 1,000+ करियर रास्ते और सरकारी छात्रवृत्ति — स्कूल नोटिसबोर्ड गाइड'
                : 'After Class 10: 1,000+ Career Paths, Free Study Portals & Scholarships'}
          </h2>
          <div className="muted" style={{ fontSize: '0.84rem' }}>
            CurioNest • 100% Free • Zero Login • {typeof window !== 'undefined' ? window.location.origin : ''}
          </div>
        </div>

        <div className="grid-2">
          <div style={{ border: '1px solid var(--border)', borderRadius: 14, padding: 14 }}>
            <strong style={{ display: 'flex', alignItems: 'center', gap: 6, marginBottom: 6 }}>
              🛡️ Cyber, Tech & Digital Skills
            </strong>
            <ul style={{ margin: 0, paddingLeft: 18, fontSize: '0.86rem' }}>
              <li>White-Hat Hacker / Bug Bounty (PortSwigger, PicoCTF — Free!)</li>
              <li>Software & Full-Stack Dev (Polytechnic JEXPO / BCA / B.Tech)</li>
              <li>AI/ML, Data Science, Cloud DevOps, UI/UX & Game Dev (Godot)</li>
            </ul>
          </div>

          <div style={{ border: '1px solid var(--border)', borderRadius: 14, padding: 14 }}>
            <strong style={{ display: 'flex', alignItems: 'center', gap: 6, marginBottom: 6 }}>
              🔬 Funded Science & Research Tracks
            </strong>
            <ul style={{ margin: 0, paddingLeft: 18, fontSize: '0.86rem' }}>
              <li>Botany & Plant Science, Marine Biology, Biotechnology, Forensics</li>
              <li>Astrophysics & Space (IISER IAT, NEST, IIST, ISRO)</li>
              <li>DST INSPIRE-SHE pays ₹80,000/yr for Basic Science degrees!</li>
            </ul>
          </div>

          <div style={{ border: '1px solid var(--border)', borderRadius: 14, padding: 14 }}>
            <strong style={{ display: 'flex', alignItems: 'center', gap: 6, marginBottom: 6 }}>
              ⚙️ Fast Jobs & Earn-While-Learning
            </strong>
            <ul style={{ margin: 0, paddingLeft: 18, fontSize: '0.86rem' }}>
              <li>Govt ITI (1–2 yrs) + Paid NAPS Apprenticeship + VOCLET Diploma</li>
              <li>EV & Solar Technician (Skill India Digital Hub — Free!)</li>
              <li>NIOS Open School + NSOU/IGNOU flexible degrees</li>
            </ul>
          </div>

          <div style={{ border: '1px solid var(--border)', borderRadius: 14, padding: 14 }}>
            <strong style={{ display: 'flex', alignItems: 'center', gap: 6, marginBottom: 6 }}>
              <BookOpen size={16} /> 100% Free Govt Study & Scholarship Portals
            </strong>
            <ul style={{ margin: 0, paddingLeft: 18, fontSize: '0.86rem' }}>
              <li>Study: ncert.nic.in • diksha.gov.in • swayam.gov.in • nptel.ac.in</li>
              <li>Aptitude: tamanna.ncert.gov.in • ncs.gov.in</li>
              <li>Scholarships: scholarships.gov.in • svmcm.wbhed.gov.in • wbmdfc.org • oasis.gov.in</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
