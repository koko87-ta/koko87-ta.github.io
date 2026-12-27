// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import { readFileSync } from 'node:fs';

// 中身がまだ無いページ（noindex）は、検索エンジンに渡す一覧（サイトマップ）にも載せない。
// 記事や実績を公開すると noindex が外れ、自動で載るようになる。
const isIndexable = (/** @type {string} */ page) =>
  !readFileSync(`./dist${new URL(page).pathname}index.html`, 'utf8').includes('name="robots" content="noindex"');

// site: 公開URL。canonical・OGP・サイトマップの絶対URLに使われます。
// ユーザーサイト（<ユーザー名>.github.io）なので base の設定は不要です。
export default defineConfig({
  site: 'https://koko87-ta.github.io',
  integrations: [sitemap({ filter: isIndexable })],
});
