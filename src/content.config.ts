// 記事（Markdown）の「型」を決めるファイル。
// frontmatter（記事冒頭の --- で囲んだ部分）に書き漏れや誤りがあるとビルド時に教えてくれます。
import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';
import { CATEGORIES } from './consts';

const categorySlugs = CATEGORIES.map((c) => c.slug) as [string, ...string[]];

const blog = defineCollection({
  loader: glob({ base: './src/content/blog', pattern: '**/*.{md,mdx}' }),
  schema: ({ image }) =>
    z.object({
      title: z.string(), // 画面に出る短いタイトル
      seoTitle: z.string().optional(), // 検索結果に出したい詳しいタイトル（なければ title を使う）
      description: z.string().max(160), // 検索結果に出る説明文。120字前後が目安
      pubDate: z.coerce.date(),
      updatedDate: z.coerce.date().optional(),
      category: z.enum(categorySlugs),
      tags: z.array(z.string()).default([]),
      heroImage: image().optional(),
      heroAlt: z.string().optional(),
      heroCaption: z.string().optional(), // 写真の下に小さく出す一言（AI画像のときは必ず書く）
      draft: z.boolean().default(false), // true の記事は本番に出ません
    }),
});

const blogEn = defineCollection({
  loader: glob({ base: './src/content/blog-en', pattern: '**/*.{md,mdx}' }),
  schema: blog.schema,
});

const works = defineCollection({
  loader: glob({ base: './src/content/works', pattern: '**/*.{md,mdx}' }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      description: z.string().max(160),
      date: z.coerce.date(),
      role: z.string().optional(), // 担当範囲（例: 企画・ライティング・SEO）
      tools: z.array(z.string()).default([]),
      url: z.string().url().optional(),
      cover: image().optional(),
      coverAlt: z.string().optional(),
      order: z.number().default(0),
      draft: z.boolean().default(false),
    }),
});

export const collections = { blog, blogEn, works };
