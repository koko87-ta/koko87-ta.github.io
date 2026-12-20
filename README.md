# koko87-ta.github.io

Astro で作った個人ブログ兼ポートフォリオ。公開URL: https://koko87-ta.github.io/

## よく使うコマンド

| コマンド | 意味 |
| --- | --- |
| `npm install` | 必要な部品（依存パッケージ）をインストール。最初の1回と、部品を追加したとき |
| `npm run dev` | ローカル確認用サーバーを起動 → http://localhost:4321 |
| `npm run build` | 本番用ファイルを `dist/` に作る（エラーがないかの最終確認にも） |
| `npm run preview` | `build` した本番用ファイルをローカルで表示 |

## 記事の追加

- ブログ: `src/content/blog/記事のURL名.md`
- 実績: `src/content/works/実績のURL名.md`
- 画像: 記事と同じフォルダか `src/assets/` に置き、frontmatter の `heroImage: './xxx.jpg'` で指定
- `draft: true` の記事はローカルでのみ表示され、本番には出ません

## 主なファイル

- `src/consts.ts` … サイト名・説明文・カテゴリー
- `src/styles/global.css` … 色・文字・余白
- `src/components/BaseHead.astro` … SEO・OGP・GA4
- `.github/workflows/deploy.yml` … 自動デプロイ
