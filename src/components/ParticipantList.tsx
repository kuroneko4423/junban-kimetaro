interface ParticipantListProps {
  participants: { id: string; name: string }[];
}

export function ParticipantList({ participants }: ParticipantListProps) {
  if (participants.length === 0) {
    return (
      <p className="text-sm text-gray-500">参加者が登録されていません。</p>
    );
  }

  return (
    <ul className="divide-y divide-gray-200 rounded-md border border-gray-200 bg-white">
      {participants.map((p, i) => (
        <li key={p.id} className="flex items-center gap-3 px-4 py-2">
          <span className="text-xs text-gray-400">{i + 1}</span>
          <span className="text-base">{p.name}</span>
        </li>
      ))}
    </ul>
  );
}
