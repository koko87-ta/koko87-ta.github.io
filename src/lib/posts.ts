import { getCollection } from 'astro:content';

// 下書き（draft: true）はローカル確認（npm run dev）では表示し、本番では除外する
const visible = ({ data }: { data: { draft: boolean } }) => import.meta.env.DEV || !data.draft;

export async function getPosts() {
  const posts = await getCollection('blog', visible);
  return posts.sort((a, b) => b.data.pubDate.valueOf() - a.data.pubDate.valueOf());
}

export async function getWorks() {
  const works = await getCollection('works', visible);
  return works.sort((a, b) => a.data.order - b.data.order || b.data.date.valueOf() - a.data.date.valueOf());
}
