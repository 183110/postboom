import { Menu, MessageCircle, User } from "lucide-react";
import type { Screen } from "@/types";
import { LAVENDER, PURPLE } from "@/types";

interface BottomNavProps {
  current: Screen;
  onNavigate: (s: Screen) => void;
}

export function BottomNav({ current, onNavigate }: BottomNavProps) {
  const items: { s: Screen; Icon: typeof Menu; label: string }[] = [
    { s: "menu", Icon: Menu, label: "Menu" },
    { s: "chats", Icon: MessageCircle, label: "Chats" },
    { s: "profile", Icon: User, label: "Profiel" },
  ];
  return (
    <div
      className="flex items-center justify-around px-2 py-2 border-t shrink-0"
      style={{ backgroundColor: "#fff", borderColor: LAVENDER }}
    >
      {items.map(({ s, Icon, label }) => {
        const active = current === s || (s === "chats" && current === "chat-detail");
        return (
          <button
            key={s}
            onClick={() => onNavigate(s)}
            className="flex flex-col items-center gap-0.5 py-1.5 px-6 rounded-2xl transition-colors"
            style={{ color: active ? PURPLE : "#71718280" }}
          >
            <Icon size={24} strokeWidth={active ? 2.5 : 1.8} />
            <span className="text-[10px] font-bold" style={{ fontFamily: "Inter, sans-serif" }}>
              {label}
            </span>
          </button>
        );
      })}
    </div>
  );
}
