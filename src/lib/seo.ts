// 検索エンジン向けの情報（構造化データとSNS用画像）をまとめた部品。画面には出ません。
// ⚠ 名前は公開用の表示名（AUTHOR_NAME）だけを使う。
import { getImage } from 'astro:assets';
import type { ImageMetadata } from 'astro';
import { SITE_TITLE, AUTHOR_NAME, NOTE_URL, MEDIUM_URL } from '../consts';
import { withLang, UI, type Lang } from '../i18n';

const ORIGIN = import.meta.env.SITE;
const abs = (path: string) => new URL(path, ORIGIN).href;

/** 運営者（誰のサイトか） */
export const person = {
  '@type': 'Person',
  '@id': abs('/#person'),
  name: AUTHOR_NAME,
  url: abs('/about/'),
  sameAs: [NOTE_URL, MEDIUM_URL],
};

/** サイト（何のサイトか） */
export const website = (lang: Lang) => ({
  '@type': 'WebSite',
  '@id': abs('/#website'),
  name: SITE_TITLE,
  url: abs('/'),
  description: UI[lang].homeDescription,
  inLanguage: ['ja', 'en'],
  publisher: { '@id': person['@id'] },
});

/** パンくず（ホーム > カテゴリー > 記事） */
export const breadcrumb = (lang: Lang, items: { name: string; path: string }[]) => ({
  '@type': 'BreadcrumbList',
  itemListElement: [{ name: UI[lang].home, path: withLang(lang, '/') }, ...items].map((x, i) => ({
    '@type': 'ListItem', position: i + 1, name: x.name, item: abs(x.path),
  })),
});

/** <script type="application/ld+json"> に入れる文字列にする */
export const toJsonLd = (...graph: object[]) =>
  JSON.stringify({ '@context': 'https://schema.org', '@graph': graph }).replace(/</g, '\\u003c');

/** SNSで共有されたときの画像。元の写真は重いので、横1200pxのJPEGに軽くする（切り取らない） */
export const shareImage = async (src?: ImageMetadata) =>
  src && (await getImage({ src, width: Math.min(1200, src.width), format: 'jpeg', quality: 75 })).src;
