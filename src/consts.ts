// サイト全体の設定。サイト名が決まったらここを変えるだけで全ページに反映されます。
// 言語ごとの文言（キャッチコピーやボタンの文字）は src/i18n.ts にあります。
import type { Lang } from './i18n';

export const SITE_TITLE = 'Que Sera Notes';
export const SITE_TAGLINE = '暮らしと学びと、はたらくこと。';
export const SITE_DESCRIPTION =
  '海外生活・教育・キャリア・AI/Webマーケティングについて書く個人ブログ兼ポートフォリオ。';
export const SITE_LANG = 'ja';
export const AUTHOR_NAME = 'koko'; // 公開してよい表示名だけを書く

// GA4 / Search Console のIDは GitHub の Variables から渡します（コードに直書きしない）
export const GA_ID = import.meta.env.PUBLIC_GA_ID ?? '';
export const GSC_VERIFICATION = import.meta.env.PUBLIC_GSC_VERIFICATION ?? '';

// ブログカテゴリー。slug は URL（/blog/category/<slug>/）に使われます。
export const CATEGORIES = [
  { slug: 'overseas-life', label: '海外生活・旅行', description: '海外での暮らしや旅の記録。',
    seo: '東南アジアで4年暮らした元・小学校の先生が、旅の持ち物や1ヶ月滞在の荷物、バリのヨガスタジオなどを実体験で紹介する記事の一覧です。',
    labelEn: 'Life Abroad & Travel', descriptionEn: 'Living and traveling overseas.' },
  { slug: 'learning', label: '教育・学び', description: '教育や学び続けることについて。',
    seo: '元・小学校の先生が、旅先で見つけた算数の授業ネタなど、教育と学びについて書いた記事の一覧です。',
    labelEn: 'Education & Learning', descriptionEn: 'Teaching, and learning for life.' },
  { slug: 'career', label: 'キャリア・働き方', description: '転職・業務委託・これからの働き方。',
    labelEn: 'Career & Work', descriptionEn: 'Career changes, freelancing, and new ways of working.' },
  { slug: 'ai-marketing', label: 'AI・Webマーケティング', description: 'AI活用とSEO・Webマーケティングの実践。',
    labelEn: 'AI & Web Marketing', descriptionEn: 'Putting AI, SEO, and web marketing into practice.' },
] as const;

export type CategorySlug = (typeof CATEGORIES)[number]['slug'];
export const categoryLabel = (slug: string, lang: Lang = 'ja') => {
  const c = CATEGORIES.find((c) => c.slug === slug);
  return c ? (lang === 'en' ? c.labelEn : c.label) : slug;
};
export const categoryDescription = (slug: string, lang: Lang = 'ja') => {
  const c = CATEGORIES.find((c) => c.slug === slug);
  return c ? (lang === 'en' ? c.descriptionEn : c.description) : '';
};

// メニュー。href は日本語版のURL（英語版では自動で /en/ が付く）。only を付けるとその言語だけに出す
export const NAV: { href: string; label: string; only?: 'ja' | 'en' }[] = [
  { href: '/', label: 'Home' },
  { href: '/about/', label: 'About' },
  { href: '/blog/', label: 'Blog' },
  { href: '/works/', label: 'Works' },
  { href: '/services/', label: 'Services', only: 'ja' },
  { href: '/translation/', label: 'Translation', only: 'en' },
];

// 外部サイト。note は「有料の授業セット・季節の持ち物記事・新しい読者の入口」、
// じっくり書く記事はこのサイトが本拠地、という役割分担。
export const NOTE_URL = 'https://note.com/lo_trip_ve';
export const NOTE_NAME = '教室の外の授業ノート';
// Medium は英語で、海外から日本を旅する人向けの記事。
export const MEDIUM_URL = 'https://medium.com/@koko87-ta';
export const MEDIUM_NAME = 'Koko’s Japan';

// お仕事紹介（日本語のみ）。トップの箱と /services/ の両方で使う
// phrases：タイトルを改行してよい所で区切ったもの（つなげると title と同じになる）
export const SERVICES = [
  { id: 'translation', title: '日本語への翻訳', phrases: ['日本語への', '翻訳'], text: '英語の文章やAIの訳を、読む人に合った自然な日本語にします。' },
  { id: 'structure', title: '文章の構成・書き直し', phrases: ['文章の構成・', '書き直し'], text: '伝えたいことを整理して、読みやすい順番と言葉に組み立てます。' },
  { id: 'seo', title: 'SEOを意識した記事づくり', phrases: ['SEOを意識した', '記事づくり'], text: '検索する人の「知りたい」から考えて、見つけてもらいやすい記事にします。' },
  { id: 'teaching', title: '子どもの日本語・国語', phrases: ['子どもの', '日本語・国語'], text: '小学校で国語を教えてきた経験をもとに、オンラインの1対1で、その子に合わせて教えます。' },
] as const;

// 無料の翻訳チェック（英語→日本語、AI訳を自然な日本語に）。/en/translation/
// TRANSLATION_FORM_ID は Formspree のフォームID（https://formspree.io/f/xxxx の xxxx）。
// 空のあいだはフォームを出さず「Requests open soon.」と表示する。
// 締め切るときは TRANSLATION_OPEN を false にする。
export const TRANSLATION_FORM_ID = 'xbgyzkyk';
export const TRANSLATION_OPEN = true;
export const TRANSLATION_SLOTS = 5;
