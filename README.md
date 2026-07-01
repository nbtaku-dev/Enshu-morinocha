# 遠州森乃茶 — Enshu Morinocha

**「淹れる時間も、味わいのひとつ。」**

森町（静岡県周智郡森町）の茶葉を軸にした、ブランドサイト兼ECサイトのフロントエンド実装です。
Next.js（App Router）/ TypeScript / TailwindCSS / Framer Motion で構築しています。

---

## セットアップ

```bash
npm install
npm run dev
```

ブラウザで `http://localhost:3000` を開いてください。

本番ビルドを確認する場合：

```bash
npm run build
npm run start
```

---

## 技術スタック

| 項目 | 内容 |
|---|---|
| フレームワーク | Next.js 14 (App Router) |
| 言語 | TypeScript |
| スタイリング | TailwindCSS（独自デザイントークン） |
| アニメーション | Framer Motion |
| アイコン | lucide-react |
| フォント | Shippori Mincho / Cormorant Garamond / Zen Kaku Gothic New（Google Fonts） |

---

## ディレクトリ構成

```
app/
  layout.tsx        # ルートレイアウト・フォント読み込み・メタデータ
  page.tsx           # 全セクションを組み立てるトップページ
  globals.css         # デザイントークン（色・グラス風・ノイズ等）のグローバルCSS
components/
  LoadingScreen.tsx   # 湯気アニメーションのローディング画面
  Header.tsx           # ヘッダー・ナビゲーション・カートアイコン
  Hero.tsx              # ファーストビュー（パララックス）
  BrandStory.tsx         # 森町 / ブランド / 理念の3ブロックストーリー
  StatsCounter.tsx        # スクロール連動のカウントアップ統計
  TasteSimulator.tsx       # 本サイト最大の特徴：味シミュレーター（レーダーチャート）
  RadarChart.tsx             # SVGレーダーチャート（甘味・旨味・香り・渋味・コク）
  KitCards.tsx                # Kitカード一覧
  KitComparisonTable.tsx       # Kit比較表
  ProductDetail.tsx             # Starter Kit 商品詳細
  TeaLeafCards.tsx                # 茶葉カード（本命セクション）
  Reviews.tsx                      # レビュー
  TasteQuiz.tsx                     # 味診断（5問→おすすめ表示）
  FAQ.tsx                            # アコーディオンFAQ
  Cart.tsx                            # カートドロワー（UIのみ、決済なし）
  Footer.tsx                           # フッター
  SectionHeading.tsx                    # 共通見出しコンポーネント
  Providers.tsx                          # カートContextのプロバイダー
lib/
  data.ts             # 茶葉・Kit・レビュー・FAQ・診断ロジック用データ
  cart-context.tsx     # カート状態管理（React Context）
public/images/          # プレースホルダー画像（SVG、ブランドカラーで生成）
```

---

## 実装した主要機能

- **味シミュレーター**：湯温（60〜95℃）・抽出時間（20〜180秒）・急須（陶器／磁器／鉄瓶）をスライダー／ボタンで変更すると、SVGレーダーチャートと説明文がリアルタイムに変化します。
- **味診断**：5つの質問に答えると、おすすめのKit・茶葉・湯温を提案します。
- **Kit比較表**：Starter〜Masterの内容を一覧比較できます。
- **スクロール連動の数字カウントアップ**：創業年・茶葉種類・満足度などを表示。
- **ローディング画面**：急須から湯気が立ちのぼるアニメーション。
- **カートUI**：Add to Cart → ドロワー表示・数量変更まで実装。実際の決済・通信は行いません（デモ表示）。
- **スクロールフェード / カード浮き上がり / ホバー / パララックス**などの高級感あるモーション演出。

---

## 画像について

すべての画像はプレースホルダー（ブランドカラーで生成したSVG）です。
実運用時は `public/images/` 内の各ファイルを、実際の商品・ブランド写真に差し替えてください（同じファイル名・拡張子を保つとコード変更不要です）。

---

## 注意事項

- 本サイトはデモ・発表用として制作されたものであり、実際の決済機能は実装されていません。
- レーダーチャートや診断ロジックの数値は、演出用のダミーロジックです。
