import type { CareerDetailResponse, CareerSummary, LanguageCode } from '../types';
import { translateCareerSummary, translateCareerTitle } from '../translations/contentI18n';

export function buildParentShareMessage(
  detail: CareerDetailResponse,
  lang: LanguageCode
): string {
  const title = translateCareerTitle(detail.career.slug, detail.career.title, lang, detail.career.translations);
  const summary = translateCareerSummary(detail.career.slug, detail.career.summary, lang, detail.career.translations);
  const bestPath = detail.paths[0];
  const topScholarship = detail.scholarships[0];
  const url = `${window.location.origin}/?career=${detail.career.slug}`;

  if (lang === 'bn') {
    return [
      `📌 *CurioNest (কিউরিওনেস্ট) — অভিভাবকদের জন্য তথ্য*`,
      ``,
      `🎯 *পেশা:* ${title}`,
      `📖 *সংক্ষেপে:* ${summary}`,
      bestPath
        ? `🛣️ *পথ:* ${bestPath.route_title}\n⏱️ *সময়:* ~${Math.round((bestPath.duration_months / 12) * 10) / 10} বছর\n💰 *সম্ভাব্য খরচ:* ${bestPath.fee_estimate_local}`
        : '',
      topScholarship ? `🎓 *স্কলারশিপ:* ${topScholarship.name} (${topScholarship.official_url})` : '',
      ``,
      `✅ সম্পূর্ণ ফ্রি সিলেবাস, ধাপে ধাপে রোডম্যাপ ও সরকারি স্কলারশিপ দেখুন:`,
      url,
    ]
      .filter(Boolean)
      .join('\n');
  }

  if (lang === 'hi') {
    return [
      `📌 *CurioNest (क्यूरियोनेस्ट) — माता-पिता के लिए जानकारी*`,
      ``,
      `🎯 *करियर:* ${title}`,
      `📖 *संक्षेप में:* ${summary}`,
      bestPath
        ? `🛣️ *रास्ता:* ${bestPath.route_title}\n⏱️ *समय:* ~${Math.round((bestPath.duration_months / 12) * 10) / 10} साल\n💰 *अनुमानित खर्च:* ${bestPath.fee_estimate_local}`
        : '',
      topScholarship ? `🎓 *स्कॉलरशिप:* ${topScholarship.name} (${topScholarship.official_url})` : '',
      ``,
      `✅ पूरा मुफ्त सिलेबस, रोडमैप और सरकारी स्कॉलरशिप देखें:`,
      url,
    ]
      .filter(Boolean)
      .join('\n');
  }

  return [
    `📌 *CurioNest — Guide for Parents & Family*`,
    ``,
    `🎯 *Career:* ${title}`,
    `📖 *What it is:* ${summary}`,
    bestPath
      ? `🛣️ *Route:* ${bestPath.route_title}\n⏱️ *Time:* ~${Math.round((bestPath.duration_months / 12) * 10) / 10} years\n💰 *Expected Cost:* ${bestPath.fee_estimate_local}`
      : '',
    topScholarship ? `🎓 *Scholarship Option:* ${topScholarship.name} (${topScholarship.official_url})` : '',
    ``,
    `✅ View free syllabus links & full step-by-step roadmap:`,
    url,
  ]
    .filter(Boolean)
    .join('\n');
}

export function buildCardShareMessage(career: CareerSummary, lang: LanguageCode): string {
  const title = translateCareerTitle(career.slug, career.title, lang, career.translations);
  const summary = translateCareerSummary(career.slug, career.summary, lang, career.translations);
  const url = `${window.location.origin}/?career=${career.slug}`;
  return `${title} — ${summary}\n${url}`;
}

export function openWhatsAppShare(text: string): void {
  const encoded = encodeURIComponent(text);
  window.open(`https://wa.me/?text=${encoded}`, '_blank', 'noopener,noreferrer');
}

export function openTelegramShare(url: string, text: string): void {
  window.open(
    `https://t.me/share/url?url=${encodeURIComponent(url)}&text=${encodeURIComponent(text)}`,
    '_blank',
    'noopener,noreferrer'
  );
}

export function openXShare(text: string): void {
  window.open(
    `https://twitter.com/intent/tweet?text=${encodeURIComponent(text)}`,
    '_blank',
    'noopener,noreferrer'
  );
}

export async function triggerNativeShare(title: string, text: string, url: string): Promise<boolean> {
  if (typeof navigator !== 'undefined' && 'share' in navigator) {
    try {
      await navigator.share({ title, text, url });
      return true;
    } catch {
      return false;
    }
  }
  return false;
}
