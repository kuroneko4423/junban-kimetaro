# 順番きめ太郎

発表順・当番・係決めを楽しく公平に決める Web サービス。
本リポジトリは MVP(Minimum Viable Product)実装。

## MVP の機能

- 部屋作成(タイトル + 主催者が参加者を一括入力)
- ランダム順序決定(Fisher-Yates シャッフル)
- ドラムロール演出(Framer Motion)
- 結果表示と共有(クリップボードコピー)
- やり直し(同じメンバーで何度でも)

## 技術スタック

- Next.js (App Router) / TypeScript
- Tailwind CSS v4
- Framer Motion
- Supabase (PostgreSQL)
- vitest (アルゴリズム単体テスト)

## セットアップ

### 1. 依存インストール

```bash
npm install
```

### 2. Supabase プロジェクトを準備

1. <https://supabase.com/> でプロジェクトを作成
2. SQL Editor で以下のマイグレーションを順に実行
   - `supabase/migrations/0001_create_rooms.sql`
   - `supabase/migrations/0002_create_participants.sql`
   - `supabase/migrations/0003_create_results.sql`
3. プロジェクト設定 → API から URL と anon キーを取得
4. リポジトリ直下に `.env.local` を作成

```env
NEXT_PUBLIC_SUPABASE_URL=https://xxxxx.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=eyJ...
```

### 3. 開発サーバー起動

```bash
npm run dev
```

<http://localhost:3000> にアクセス。

### 4. テスト

```bash
npm test
```

## ディレクトリ構成(主要部分)

```text
src/
├── app/                  # ページとAPI Route Handler
│   ├── page.tsx          # トップ
│   ├── new/              # 部屋作成
│   ├── rooms/[id]/       # 部屋詳細・結果
│   └── api/rooms/        # rooms / participants / results API
├── components/
│   ├── animations/       # ドラムロール演出
│   ├── RoomForm.tsx
│   ├── ParticipantList.tsx
│   ├── ResultDisplay.tsx
│   └── ShareButton.tsx
├── features/
│   ├── algorithms/       # Fisher-Yates
│   └── rooms/            # 型・APIクライアント
├── lib/
│   ├── supabase/         # Supabaseクライアント
│   └── id-generator.ts
└── types/database.ts
supabase/migrations/      # スキーマSQL
tests/unit/algorithms/    # アルゴリズム単体テスト
```
