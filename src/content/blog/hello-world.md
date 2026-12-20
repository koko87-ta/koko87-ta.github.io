---
title: 'ブログをはじめました'
description: 'このサイトを作った理由と、これから書いていきたいことについて。'
pubDate: 2026-12-20
category: 'career'
tags: ['はじめに']
draft: true
---

これはサンプル記事です。`draft: true` になっているので、**ローカル確認では見えますが、本番サイトには公開されません**。

## 記事の書き方

`src/content/blog/` に `.md` ファイルを1つ置くと、記事が1本増えます。ファイル名がそのままURLになります（例：`hello-world.md` → `/blog/hello-world/`）。

> 冒頭の `---` で囲まれた部分を「frontmatter」と呼び、タイトルやカテゴリーを書きます。

公開するときは `draft: false` に変えるか、その行を消してください。
