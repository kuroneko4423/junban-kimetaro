interface ResultDisplayProps {
  order: string[];
}

const RANK_DECORATION: Record<number, { emoji: string; bg: string }> = {
  0: { emoji: "🥇", bg: "bg-yellow-50 border-yellow-200" },
  1: { emoji: "🥈", bg: "bg-gray-50 border-gray-300" },
  2: { emoji: "🥉", bg: "bg-orange-50 border-orange-200" },
};

export function ResultDisplay({ order }: ResultDisplayProps) {
  return (
    <ol className="space-y-2">
      {order.map((name, i) => {
        const deco = RANK_DECORATION[i];
        return (
          <li
            key={`${i}-${name}`}
            className={`flex items-center gap-4 rounded-md border px-4 py-3 ${
              deco ? deco.bg : "border-gray-200 bg-white"
            }`}
          >
            <span className="w-12 shrink-0 text-sm font-medium text-gray-500">
              {i + 1}番目
            </span>
            {deco && <span className="text-2xl">{deco.emoji}</span>}
            <span className="text-lg font-semibold">{name}</span>
          </li>
        );
      })}
    </ol>
  );
}
