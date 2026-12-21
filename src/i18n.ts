// 日本語 / 英語の切り替えに使う、言語ごとの文言とURLのルール。
// 英語ページは /en/ 以下に置き、日本語はこれまでどおりのURLのまま。
export type Lang = 'ja' | 'en';

export const getLang = (pathname: string): Lang =>
  pathname === '/en' || pathname.startsWith('/en/') ? 'en' : 'ja';

/** '/blog/' → 英語なら '/en/blog/' */
export const withLang = (lang: Lang, path: string) => (lang === 'en' ? `/en${path}` : path);

/** 今のページの「もう一方の言語」のURL（同じ構成のページがある前提） */
export const switchLang = (pathname: string): string =>
  getLang(pathname) === 'en' ? pathname.replace(/^\/en(?=\/|$)/, '') || '/' : `/en${pathname}`;

export const UI = {
  ja: {
    htmlLang: 'ja',
    ogLocale: 'ja_JP',
    dateLocale: 'ja-JP',
    tagline: '暮らしと学びと、はたらくこと。',
    description: '海外生活・教育・キャリア・AI/Webマーケティングについて書く個人ブログ兼ポートフォリオ。',
    skip: '本文へスキップ',
    menu: 'メインメニュー',
    switchLabel: 'English',
    readBlog: 'ブログを読む',
    seeWorks: '実績を見る',
    contents: '書いていること',
    latest: '新着記事',
    seeAll: 'すべて見る →',
    noPosts: '最初の記事を準備中です。もうしばらくお待ちください。',
    works: '制作実績',
    worksLead: '担当範囲・使った手法・成果をセットで紹介します。',
    noWorks: '実績を準備中です。',
    noteEyebrow: 'Also on note',
    noteHeading: 'noteでも書いています',
    noteLead: (name: string) =>
      `授業でそのまま使えるワークシート（有料）や、季節の旅の持ち物リストなど、気軽に読める記事は note「${name}」で公開しています。`,
    noteButton: 'noteを見る ↗',
    mediumHeading: '',
    mediumLead: '',
    mediumButton: '',
    blogTitle: '記事一覧',
    blogDescription: '海外生活・教育・キャリア・AI/Webマーケティングについての記事一覧。',
    allCategories: 'すべて',
    categoriesLabel: 'カテゴリー',
    categoryEmpty: 'このカテゴリーの記事は準備中です。',
    categoryDescription: (label: string, desc: string) => `「${label}」の記事一覧。${desc}`,
    backToBlog: '← 記事一覧へ',
    updated: '更新',
    worksDescription: '制作実績・ポートフォリオ。SEO、コンテンツ制作、Webマーケティングの取り組み。',
  },
  en: {
    htmlLang: 'en',
    ogLocale: 'en_US',
    dateLocale: 'en-US',
    tagline: 'Notes on living, learning, and work.',
    description:
      'A personal journal and portfolio by a former teacher — on life abroad, education, careers, and AI & web marketing.',
    skip: 'Skip to content',
    menu: 'Main menu',
    switchLabel: '日本語',
    readBlog: 'Read the blog',
    seeWorks: 'See works',
    contents: 'Topics',
    latest: 'Latest posts',
    seeAll: 'See all →',
    noPosts: 'The first posts are on their way.',
    works: 'Works',
    worksLead: 'What I was responsible for, how I approached it, and what came of it.',
    noWorks: 'Works are coming soon.',
    noteEyebrow: 'Elsewhere',
    noteHeading: 'More writing in Japanese',
    noteLead: (name: string) =>
      `Classroom worksheets and seasonal travel packing lists live on my Japanese blog on note, “${name}”.`,
    noteButton: 'Visit note ↗',
    mediumHeading: 'Travel Japan, with a local',
    mediumLead: 'My travel and culture stories for visitors to Japan, published on Medium as “Koko’s Japan”.',
    mediumButton: 'Read on Medium ↗',
    blogTitle: 'Blog',
    blogDescription: 'Posts on life abroad, education, careers, and AI & web marketing.',
    allCategories: 'All',
    categoriesLabel: 'Categories',
    categoryEmpty: 'No English posts in this category yet.',
    categoryDescription: (label: string, desc: string) => `Posts about ${label}. ${desc}`,
    backToBlog: '← Back to all posts',
    updated: 'updated',
    worksDescription: 'Works and portfolio: SEO, content, and web marketing projects.',
  },
} as const;
