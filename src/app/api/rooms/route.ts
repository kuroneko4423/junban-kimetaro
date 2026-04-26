import { NextResponse } from "next/server";
import { getSupabaseServerClient } from "@/lib/supabase/server";
import { generateRoomId } from "@/lib/id-generator";
import type { RoomMode } from "@/types/database";

interface CreateRoomBody {
  title?: string;
  mode?: RoomMode;
  participants?: string[];
}

export async function POST(request: Request) {
  let body: CreateRoomBody;
  try {
    body = (await request.json()) as CreateRoomBody;
  } catch {
    return NextResponse.json({ error: "JSON が不正です" }, { status: 400 });
  }

  const title = body.title?.trim();
  const mode: RoomMode = body.mode ?? "order";
  const participants = (body.participants ?? [])
    .map((p) => p.trim())
    .filter((p) => p.length > 0);

  if (!title) {
    return NextResponse.json(
      { error: "タイトルを入力してください" },
      { status: 400 },
    );
  }
  if (participants.length < 2) {
    return NextResponse.json(
      { error: "参加者は2名以上必要です" },
      { status: 400 },
    );
  }

  const supabase = getSupabaseServerClient();
  const id = generateRoomId();

  const { error: roomError } = await supabase
    .from("rooms")
    .insert({ id, title, mode });
  if (roomError) {
    return NextResponse.json({ error: roomError.message }, { status: 500 });
  }

  const { error: participantsError } = await supabase
    .from("participants")
    .insert(participants.map((name) => ({ room_id: id, name })));
  if (participantsError) {
    return NextResponse.json(
      { error: participantsError.message },
      { status: 500 },
    );
  }

  return NextResponse.json({ id }, { status: 201 });
}
