// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// site: 公開URL。canonical・OGP・サイトマップの絶対URLに使われます。
// ユーザーサイト（<ユーザー名>.github.io）なので base の設定は不要です。
export default defineConfig({
  site: 'https://koko87-ta.github.io',
  integrations: [sitemap()],
});
