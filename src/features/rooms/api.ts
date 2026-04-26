import type {
  CreateRoomInput,
  CreateRoomResponse,
  RoomWithParticipants,
} from "./types";
import type { OrderResultData, ResultRow } from "@/types/database";

export async function createRoom(
  input: CreateRoomInput,
): Promise<CreateRoomResponse> {
  const res = await fetch("/api/rooms", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(input),
  });
  if (!res.ok) {
    const text = await res.text();
    throw new Error(`部屋の作成に失敗しました: ${text}`);
  }
  return (await res.json()) as CreateRoomResponse;
}

export async function getRoom(id: string): Promise<RoomWithParticipants> {
  const res = await fetch(`/api/rooms/${id}`, { cache: "no-store" });
  if (!res.ok) {
    throw new Error("部屋の取得に失敗しました");
  }
  return (await res.json()) as RoomWithParticipants;
}

export async function postResult(
  roomId: string,
  data: OrderResultData,
): Promise<ResultRow> {
  const res = await fetch(`/api/rooms/${roomId}/results`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ result_data: data }),
  });
  if (!res.ok) {
    throw new Error("結果の保存に失敗しました");
  }
  return (await res.json()) as ResultRow;
}

export async function getLatestResult(roomId: string): Promise<ResultRow | null> {
  const res = await fetch(`/api/rooms/${roomId}/results`, { cache: "no-store" });
  if (res.status === 404) return null;
  if (!res.ok) {
    throw new Error("結果の取得に失敗しました");
  }
  return (await res.json()) as ResultRow;
}
