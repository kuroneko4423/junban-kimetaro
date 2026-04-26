"use client";

import { useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import { createRoom } from "@/features/rooms/api";

export function RoomForm() {
  const router = useRouter();
  const [title, setTitle] = useState("");
  const [participantsText, setParticipantsText] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError(null);
    const participants = participantsText
      .split("\n")
      .map((s) => s.trim())
      .filter((s) => s.length > 0);
    if (!title.trim()) {
      setError("タイトルを入力してください");
      return;
    }
    if (participants.length < 2) {
      setError("参加者は2名以上必要です(1行に1名ずつ入力)");
      return;
    }

    setSubmitting(true);
    try {
      const { id } = await createRoom({
        title: title.trim(),
        mode: "order",
        participants,
      });
      router.push(`/rooms/${id}`);
    } catch (err) {
      setError(err instanceof Error ? err.message : "エラーが発生しました");
      setSubmitting(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div className="space-y-2">
        <label htmlFor="title" className="block text-sm font-medium">
          タイトル
        </label>
        <input
          id="title"
          type="text"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="例: 3年2組 発表順"
          className="w-full rounded-md border border-gray-300 px-3 py-2 text-base focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-200"
          disabled={submitting}
        />
      </div>

      <div className="space-y-2">
        <label htmlFor="participants" className="block text-sm font-medium">
          参加者(1行に1名ずつ)
        </label>
        <textarea
          id="participants"
          value={participantsText}
          onChange={(e) => setParticipantsText(e.target.value)}
          placeholder={"田中さん\n佐藤さん\n鈴木さん"}
          rows={8}
          className="w-full rounded-md border border-gray-300 px-3 py-2 text-base focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-200"
          disabled={submitting}
        />
      </div>

      {error && (
        <p className="rounded-md bg-red-50 px-3 py-2 text-sm text-red-700">
          {error}
        </p>
      )}

      <button
        type="submit"
        disabled={submitting}
        className="w-full rounded-md bg-indigo-600 px-4 py-3 text-base font-semibold text-white shadow hover:bg-indigo-700 disabled:cursor-not-allowed disabled:opacity-50"
      >
        {submitting ? "作成中..." : "部屋を作成"}
      </button>
    </form>
  );
}
