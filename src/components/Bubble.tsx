import type { Msg } from "@/types";
import { LAVENDER, BUBBLE_BG } from "@/types";

export function Bubble({ msg }: { msg: Msg }) {
  const isMe = msg.sender === "me";
  return (
    <div className={`flex ${isMe ? "justify-end" : "justify-start"} mb-3`}>
      <div
        className="rounded-[100px] px-5 py-3 max-w-[76%]"
        style={{ backgroundColor: isMe ? LAVENDER : BUBBLE_BG }}
      >
        <p className="text-xs font-bold text-black leading-snug" style={{ fontFamily: "Inter, sans-serif" }}>
          {msg.text}
        </p>
        <p className="text-[9px] text-gray-400 mt-0.5 text-right">{msg.time}</p>
      </div>
    </div>
  );
}
