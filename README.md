# 朝ごはん何にする？

こどもが朝ごはんをしっかり食べられるように手助けする PWA です。

- 起動すると朝ごはんの候補が並びます。食べないものをタップすると消えます
- 最後の 1 つになると「きょうの あさごはんは ○○！」と表示されます
- 「もどす」で 1 つ前の状態へ、「リセット」で最初の状態へ戻せます
- 「せってい」からメニュー（名前・並び順）を編集できます。設定はブラウザの localStorage に保存されます
- PWA としてホーム画面やデスクトップにインストールでき、オフラインでも動きます

## 技術スタック

Vite+ (`vp`) / pnpm / React / Tailwind CSS v4 / vite-plugin-pwa

Node.js と pnpm のバージョンは `package.json` の `devEngines` で固定しており、Vite+ が自動で解決します（`vp env pin` で変更できます）。

## 開発

```sh
vp install          # 依存関係をインストール
vp dev              # 開発サーバー
vp check            # フォーマット・lint・型チェック
vp run build        # 本番ビルド（dist/）
vp preview          # ビルド結果の確認
```

アイコンを変えたいときは `public/favicon.svg` を編集し、PNG アイコンを作り直します。

```sh
vp run generate-pwa-assets
```

## デプロイ（GitHub Pages）

`main` ブランチに push すると `.github/workflows/deploy.yml` がビルドして GitHub Pages に公開します。

初回だけ、リポジトリの **Settings → Pages → Build and deployment → Source** を **GitHub Actions** にしてください。

ビルドは相対パス（`base: "./"`）で出力するので、リポジトリ名を変えても設定変更は要りません。
