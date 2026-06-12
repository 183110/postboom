import type { Match } from "@/types";
import { PURPLE, LAVENDER } from "@/types";
import { Avatar } from "@/components/Avatar";
import { PostboomLogo } from "@/components/PostboomLogo";

interface ChatsScreenProps {
  matches: Match[];
  onSelect: (id: string) => void;
}

export function ChatsScreen({ matches, onSelect }: ChatsScreenProps) {
  return (
    <div className="flex-1 overflow-y-auto" style={{ fontFamily: "Inter, sans-serif" }}>
      <div className="px-4 pt-4 pb-2">
        <h2 className="font-extrabold text-base" style={{ color: PURPLE }}>Gesprekken</h2>
        <p className="text-xs text-gray-400">Je matches via de Postboom</p>
      </div>
      {matches.map((m) => (
        <button
          key={m.id}
          onClick={() => onSelect(m.id)}
          className="w-full flex items-center gap-3 px-4 py-3.5 border-b text-left active:opacity-70 transition-opacity"
          style={{ borderColor: LAVENDER }}
        >
          <Avatar name={m.name} size="md" />
          <div className="flex-1 min-w-0">
            <div className="flex justify-between items-center mb-0.5">
              <span className="font-extrabold text-sm text-black">{m.name}</span>
              <span className="text-[10px] text-gray-400 ml-2 shrink-0">{m.lastTime}</span>
            </div>
            <span
              className="inline-block text-[10px] px-2 py-0.5 rounded-full font-bold mb-1"
              style={{ backgroundColor: LAVENDER, color: PURPLE }}
            >
              {m.theme}
            </span>
            <p className="text-[11px] text-gray-500 truncate">{m.lastMessage}</p>
          </div>
          {m.unread > 0 && (
            <div className="w-5 h-5 rounded-full flex items-center justify-center shrink-0" style={{ backgroundColor: PURPLE }}>
              <span className="text-white text-[9px] font-bold">{m.unread}</span>
            </div>
          )}
        </button>
      ))}
      {matches.length === 0 && (
        <div className="flex flex-col items-center justify-center py-16 px-8">
          <PostboomLogo className="w-24 h-24 opacity-40 mb-4" />
          <p className="text-sm font-bold text-gray-400 text-center">
            Nog geen matches. Bezoek de Postboom en laat een briefje achter!
          </p>
        </div>
      )}
    </div>
  );
}
