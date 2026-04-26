import Link from "next/link";
import { notFound } from "next/navigation";
import { getSupabaseServerClient } from "@/lib/supabase/server";
import { ResultDisplay } from "@/components/ResultDisplay";
import { ShareButton } from "@/components/ShareButton";
import type { ResultData } from "@/types/database";

interface PageProps {
  params: Promise<{ id: string }>;
}

export default async function ResultPage({ params }: PageProps) {
  const { id } = await params;
  const supabase = getSupabaseServerClient();

  const { data: room } = await supabase
    .from("rooms")
    .select("*")
    .eq("id", id)
    .maybeSingle();

  if (!room) {
    notFound();
  }

  const { data: result } = await supabase
    .from("results")
    .select("*")
    .eq("room_id", id)
    .order("created_at", { ascending: false })
    .limit(1)
    .maybeSingle();

  if (!result) {
    return (
      <div className="mx-auto max-w-2xl px-4 py-12">
        <div className="rounded-2xl bg-white p-6 shadow-sm sm:p-8">
          <h1 className="text-2xl font-bold text-gray-900">{room.title}</h1>
          <p className="mt-4 text-gray-600">まだ結果がありません。</p>
          <div className="mt-6">
            <Link
              href={`/rooms/${id}`}
              className="text-indigo-600 hover:underline"
            >
              ← 部屋に戻る
            </Link>
          </div>
        </div>
      </div>
    );
  }

  const data = result.result_data as ResultData;
  const order = data.type === "order" ? data.order : [];
  const shareText = formatShareText(room.title, order);

  return (
    <div className="mx-auto max-w-2xl px-4 py-12">
      <div className="rounded-2xl bg-white p-6 shadow-sm sm:p-8">
        <h1 className="text-2xl font-bold text-gray-900">
          🎉 順番が決まりました!
        </h1>
        <p className="mt-1 text-sm text-gray-500">{room.title}</p>

        <div className="mt-6">
          <ResultDisplay order={order} />
        </div>

        <div className="mt-6 flex flex-wrap gap-3">
          <ShareButton text={shareText} />
          <Link
            href={`/rooms/${id}`}
            className="rounded-md bg-indigo-600 px-4 py-2 text-sm font-medium text-white shadow hover:bg-indigo-700"
          >
            もう一度決め直す
          </Link>
        </div>
      </div>
    </div>
  );
}

function formatShareText(title: string, order: string[]): string {
  const lines = order.map((name, i) => `${i + 1}. ${name}`);
  return [`【${title}】の順番`, ...lines].join("\n");
}
