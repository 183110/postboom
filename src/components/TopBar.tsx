import { ArrowLeft } from "lucide-react";
import { LIGHT_LAV, LAVENDER, PURPLE, GOLD } from "@/types";
import { PostboomLogo } from "./PostboomLogo";

interface TopBarProps {
  onBack?: () => void;
  title?: string;
}

export function TopBar({ onBack, title }: TopBarProps) {
  return (
    <div
      className="flex items-center gap-3 px-4 py-3 border-b shrink-0"
      style={{ backgroundColor: LIGHT_LAV, borderColor: LAVENDER }}
    >
      {onBack ? (
        <button onClick={onBack} className="p-1 rounded-full" style={{ color: PURPLE }}>
          <ArrowLeft size={22} strokeWidth={2.5} />
        </button>
      ) : (
        <div className="w-9 h-9 rounded-full overflow-hidden shrink-0">
          <PostboomLogo className="w-full h-full" />
        </div>
      )}
      <span
        className="font-extrabold text-lg"
        style={{ color: onBack ? "#1D1B20" : GOLD, fontFamily: "Inter, sans-serif" }}
      >
        {title ?? "Postboom"}
      </span>
    </div>
  );
}
