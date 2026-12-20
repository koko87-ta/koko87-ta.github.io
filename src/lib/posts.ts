import { getCollection } from 'astro:content';
import type { Lang } from '../i18n';

// 下書き（draft: true）はローカル確認（npm run dev）では表示し、本番では除外する
const visible = ({ data }: { data: { draft: boolean } }) => import.meta.env.DEV || !data.draft;

// 日本語の記事は src/content/blog/、英語の記事は src/content/blog-en/ に置く。
// 同じファイル名にすると「同じ記事の日本語版・英語版」として相互にリンクされる。
export async function getPosts(lang: Lang = 'ja') {
  const posts = await getCollection(lang === 'en' ? 'blogEn' : 'blog', visible);
  return posts.sort((a, b) => b.data.pubDate.valueOf() - a.data.pubDate.valueOf());
}

export async function getWorks() {
  const works = await getCollection('works', visible);
  return works.sort((a, b) => a.data.order - b.data.order || b.data.date.valueOf() - a.data.date.valueOf());
}
