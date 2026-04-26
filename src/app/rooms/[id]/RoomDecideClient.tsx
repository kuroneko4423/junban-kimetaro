"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { ParticipantList } from "@/components/ParticipantList";
import { DrumrollAnimation } from "@/components/animations/DrumrollAnimation";
import { shuffle } from "@/features/algorithms/shuffle";
import { postResult } from "@/features/rooms/api";

interface Props {
  roomId: string;
  participants: { id: string; name: string }[];
}

type Phase = "idle" | "rolling" | "saving";

export function RoomDecideClient({ roomId, participants }: Props) {
  const router = useRouter();
  const [phase, setPhase] = useState<Phase>("idle");
  const [order, setOrder] = useState<string[]>([]);
  const [error, setError] = useState<string | null>(null);

  function handleStart() {
    if (participants.length < 2) {
      setError("参加者は2名以上必要です");
      return;
    }
    setError(null);
    const shuffled = shuffle(participants.map((p) => p.name));
    setOrder(shuffled);
    setPhase("rolling");
  }

  async function handleAnimationComplete() {
    setPhase("saving");
    try {
      await postResult(roomId, { type: "order", order });
      router.push(`/rooms/${roomId}/result`);
    } catch (err) {
      setError(err instanceof Error ? err.message : "保存に失敗しました");
      setPhase("idle");
    }
  }

  if (phase === "rolling") {
    return (
      <DrumrollAnimation order={order} onComplete={handleAnimationComplete} />
    );
  }

  if (phase === "saving") {
    return (
      <p className="py-12 text-center text-gray-600">結果を保存しています…</p>
    );
  }

  return (
    <div className="space-y-6">
      <ParticipantList participants={participants} />

      {error && (
        <p className="rounded-md bg-red-50 px-3 py-2 text-sm text-red-700">
          {error}
        </p>
      )}

      <button
        type="button"
        onClick={handleStart}
        className="w-full rounded-md bg-indigo-600 px-4 py-3 text-base font-semibold text-white shadow hover:bg-indigo-700"
      >
        🎲 順番を決める!
      </button>
    </div>
  );
}
