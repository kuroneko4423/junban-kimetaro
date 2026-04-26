import { NextResponse } from "next/server";
import { getSupabaseServerClient } from "@/lib/supabase/server";

export async function GET(
  _request: Request,
  { params }: { params: Promise<{ id: string }> },
) {
  const { id } = await params;
  const supabase = getSupabaseServerClient();

  const { data: room, error: roomError } = await supabase
    .from("rooms")
    .select("*")
    .eq("id", id)
    .maybeSingle();

  if (roomError) {
    return NextResponse.json({ error: roomError.message }, { status: 500 });
  }
  if (!room) {
    return NextResponse.json({ error: "部屋が見つかりません" }, { status: 404 });
  }

  const { data: participants, error: pError } = await supabase
    .from("participants")
    .select("*")
    .eq("room_id", id)
    .order("created_at", { ascending: true });

  if (pError) {
    return NextResponse.json({ error: pError.message }, { status: 500 });
  }

  return NextResponse.json({ room, participants: participants ?? [] });
}
