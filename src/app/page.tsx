import Link from "next/link";

export default function Home() {
  return (
    <div className="mx-auto max-w-2xl px-4 py-12">
      <section className="rounded-2xl bg-white p-8 shadow-sm sm:p-12">
        <h1 className="text-3xl font-bold text-gray-900 sm:text-4xl">
          順番きめ太郎
        </h1>
        <p className="mt-2 text-gray-600">
          〜 順番・チーム分け、楽しく公平に 〜
        </p>

        <div className="mt-8">
          <Link
            href="/new"
            className="inline-flex items-center justify-center rounded-md bg-indigo-600 px-6 py-3 text-base font-semibold text-white shadow hover:bg-indigo-700"
          >
            ＋ 新しい部屋を作る
          </Link>
        </div>

        <div className="mt-10 grid gap-4 sm:grid-cols-2">
          <FeatureCard emoji="🎲" title="順番を決める">
            発表順・当番など、ランダムに公平に。
          </FeatureCard>
          <FeatureCard emoji="🥁" title="ドラムロール演出">
            1人ずつ順に発表で盛り上がる。
          </FeatureCard>
        </div>

        <div className="mt-10">
          <h2 className="text-sm font-semibold text-gray-500">こんな時に</h2>
          <ul className="mt-2 list-disc space-y-1 pl-5 text-sm text-gray-700">
            <li>授業や会議の発表順</li>
            <li>部活の当番決め</li>
            <li>パーティーゲームの順番</li>
          </ul>
        </div>
      </section>
    </div>
  );
}

function FeatureCard({
  emoji,
  title,
  children,
}: {
  emoji: string;
  title: string;
  children: React.ReactNode;
}) {
  return (
    <div className="rounded-lg border border-gray-200 bg-gray-50 p-4">
      <div className="text-2xl">{emoji}</div>
      <h3 className="mt-1 font-semibold">{title}</h3>
      <p className="mt-1 text-sm text-gray-600">{children}</p>
    </div>
  );
}
