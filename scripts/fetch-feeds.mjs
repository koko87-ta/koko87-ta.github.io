// note と Medium の RSS を読み込んで、src/data/feeds.json に保存するスクリプトです。
// GitHub Actions が毎日18時（日本時間）とpushのたびに、ビルドの前にこれを動かします。
// 読み込みに失敗したときは、前回保存した内容をそのまま残します（サイトのビルドは止めない）。
import { readFile, writeFile } from 'node:fs/promises';

const OUT = new URL('../src/data/feeds.json', import.meta.url);
const LIMIT = 6;
const FEEDS = {
  note: 'https://note.com/lo_trip_ve/rss',
  medium: 'https://medium.com/feed/@koko87-ta',
};

const decode = (s = '') =>
  s
    .replace(/^<!\[CDATA\[([\s\S]*)\]\]>$/, '$1')
    .replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"').replace(/&#39;/g, "'")
    .replace(/&#(\d+);/g, (_, n) => String.fromCodePoint(Number(n)))
    .replace(/&amp;/g, '&')
    .trim();
const tag = (xml, name) => {
  const m = xml.match(new RegExp(`<${name}[^>]*>([\\s\\S]*?)</${name}>`));
  return m ? decode(m[1].trim()) : '';
};
const text = (html) => decode(html.replace(/<[^>]+>/g, ' ')).replace(/\s+/g, ' ').trim();
const excerpt = (html, max) => {
  // 写真の下の注釈（figcaption）は、説明文に混ぜない
  const t = text(html.replace(/<figcaption[\s\S]*?<\/figcaption>/g, ' ')).replace(/^こんにちは、教室の外の授業ノートです。\s*/, '');
  return t.length > max ? t.slice(0, max).replace(/\s+[A-Za-z’'-]*$/, '').trimEnd() + '…' : t;
};

function parse(source, xml) {
  return xml.split('<item>').slice(1).map((it) => {
    const body = source === 'medium' ? tag(it, 'content:encoded') : tag(it, 'description').replace(/<a [^>]*>続きをみる<\/a>/, '');
    const image = source === 'note' ? tag(it, 'media:thumbnail') : (body.match(/<img[^>]+src="([^"]+)"/) || [])[1] || '';
    return {
      title: tag(it, 'title'),
      link: tag(it, 'link').replace(/\?source=.*$/, ''),
      date: new Date(tag(it, 'pubDate')).toISOString(),
      image,
      excerpt: excerpt(body, source === 'note' ? 70 : 140),
    };
  }).filter((p) => p.title && p.link).slice(0, LIMIT);
}

let saved = { note: [], medium: [] };
try { saved = JSON.parse(await readFile(OUT, 'utf8')); } catch {}

const result = { ...saved };
for (const [source, url] of Object.entries(FEEDS)) {
  try {
    const res = await fetch(url, { headers: { 'User-Agent': 'Mozilla/5.0 (feed reader for koko87-ta.github.io)' } });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const items = parse(source, await res.text());
    if (!items.length) throw new Error('記事が0件');
    result[source] = items;
    console.log(`${source}: ${items.length}件`);
  } catch (e) {
    console.warn(`${source}: 読み込めませんでした（${e.message}）。前回の内容を使います。`);
  }
}
await writeFile(OUT, JSON.stringify(result, null, 2) + '\n');
