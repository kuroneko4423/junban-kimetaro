import { RoomForm } from "@/components/RoomForm";

export default function NewRoomPage() {
  return (
    <div className="mx-auto max-w-2xl px-4 py-12">
      <div className="rounded-2xl bg-white p-6 shadow-sm sm:p-8">
        <h1 className="text-2xl font-bold text-gray-900">部屋を作成</h1>
        <p className="mt-1 text-sm text-gray-600">
          タイトルと参加者を入力して部屋を作成します。
        </p>
        <div className="mt-6">
          <RoomForm />
        </div>
      </div>
    </div>
  );
}
