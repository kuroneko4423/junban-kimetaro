import { notFound } from "next/navigation";
import Link from "next/link";
import { getSupabaseServerClient } from "@/lib/supabase/server";
import { RoomDecideClient } from "./RoomDecideClient";

interface PageProps {
  params: Promise<{ id: string }>;
}

export default async function RoomPage({ params }: PageProps) {
  const { id } = await params;
  const supabase = getSupabaseServerClient();

  const { data: room, error: roomError } = await supabase
    .from("rooms")
    .select("*")
    .eq("id", id)
    .maybeSingle();

  if (roomError) {
    return (
      <div className="mx-auto max-w-2xl px-4 py-12">
        <p className="rounded-md bg-red-50 px-4 py-3 text-sm text-red-700">
          部屋の取得に失敗しました: {roomError.message}
        </p>
      </div>
    );
  }
  if (!room) {
    notFound();
  }

  const { data: participants } = await supabase
    .from("participants")
    .select("*")
    .eq("room_id", id)
    .order("created_at", { ascending: true });

  const list = participants ?? [];

  return (
    <div className="mx-auto max-w-2xl px-4 py-12">
      <div className="rounded-2xl bg-white p-6 shadow-sm sm:p-8">
        <h1 className="text-2xl font-bold text-gray-900">{room.title}</h1>
        <p className="mt-1 text-sm text-gray-500">参加者 {list.length} 名</p>

        <div className="mt-6">
          <RoomDecideClient
            roomId={id}
            participants={list.map((p) => ({ id: p.id, name: p.name }))}
          />
        </div>

        <div className="mt-8 text-sm">
          <Link href="/" className="text-indigo-600 hover:underline">
            ← トップに戻る
          </Link>
        </div>
      </div>
    </div>
  );
}
