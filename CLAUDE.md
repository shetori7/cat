# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

```bash
npm install        # 依存パッケージのインストール
npm run dev        # 開発サーバー起動 (http://localhost:5173)
npm run build      # dist/ に本番ビルド生成
npm run preview    # ビルド結果のローカル確認
npm run deploy     # GitHub Pages へデプロイ (gh-pages パッケージ使用)
```

## GitHub Pages デプロイ設定

`vite.config.js` の `base` をリポジトリ名に合わせて変更する必要があります。

```js
base: '/リポジトリ名/',
```

デプロイ前に GitHub リポジトリの Settings > Pages > Source を `gh-pages` ブランチに設定してください。

## Architecture

- `src/App.jsx` — メインコンポーネント。Cat API の fetch ロジックと UI を持つ。
- `src/App.css` — グローバルスタイル。
- Cat API エンドポイント: `https://api.thecatapi.com/v1/images/search?limit=6`
  - API キー不要（レート制限あり）。高頻度利用時は `x-api-key` ヘッダーを追加する。
