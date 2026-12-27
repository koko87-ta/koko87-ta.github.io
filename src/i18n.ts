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
    // 検索結果に出るタイトルと説明文（画面の見出しとは別に決められる）
    homeTitle: 'Que Sera Notes｜元・先生kokoの海外生活と学び、働き方のブログ',
    homeDescription: '元・小学校の先生kokoのブログ。東南アジアで4年暮らした経験をもとにした旅の持ち物や滞在記、教育と学び、これからの働き方、AI・Webマーケティングについて書いています。',
    aboutTitle: 'kokoのプロフィール｜元・小学校の先生',
    blogSeoTitle: 'ブログ記事一覧｜海外生活・教育・働き方・AI',
    worksTitle: '制作実績',
    categoryTitle: (label: string) => `${label}の記事一覧`,
    home: 'ホーム',
    readBlog: 'ブログを読む',
    seeProfile: 'プロフィールを見る',
    contents: '書いていること',
    latest: '新着記事',
    seeAll: 'すべて見る →',
    noPosts: '最初の記事を準備中です。もうしばらくお待ちください。',
    works: '制作実績',
    worksLead: '担当範囲・使った手法・成果をセットで紹介します。',
    noWorks: '実績を準備中です。',
    mediumHeading: '',
    mediumLead: '',
    mediumButton: '',
    blogTitle: '記事一覧',
    blogDescription: '東南アジアでの暮らしや旅の持ち物、バリのヨガ、旅先で見つけた授業のネタなど、元・小学校の先生kokoが書いた記事の一覧です。',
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
    homeTitle: 'Que Sera Notes | Life Abroad, Learning & Work by a Former Teacher',
    homeDescription:
      'A personal journal and portfolio by a former teacher — on life abroad, education, careers, and AI & web marketing.',
    aboutTitle: 'About koko, a Former Teacher from Japan',
    blogSeoTitle: 'Blog: Life Abroad, Travel & Learning',
    worksTitle: 'Works & Portfolio',
    categoryTitle: (label: string) => `${label}: All Posts`,
    home: 'Home',
    readBlog: 'Read the blog',
    seeProfile: 'About me',
    contents: 'Topics',
    latest: 'Latest posts',
    seeAll: 'See all →',
    noPosts: 'The first posts are on their way.',
    works: 'Works',
    worksLead: 'What I was responsible for, how I approached it, and what came of it.',
    noWorks: 'Works are coming soon.',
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
