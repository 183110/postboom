import { useState, useRef, useEffect } from "react";
import { ArrowLeft, Send } from "lucide-react";
import type { Match, Msg } from "@/types";
import { PURPLE, LAVENDER, LIGHT_LAV, BUBBLE_BG } from "@/types";
import { Avatar } from "@/components/Avatar";
import { Bubble } from "@/components/Bubble";

interface ChatDetailScreenProps {
  match: Match;
  onBack: () => void;
}

export function ChatDetailScreen({ match, onBack }: ChatDetailScreenProps) {
  const [messages, setMessages] = useState<Msg[]>(match.messages);
  const [input, setInput] = useState("");
  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const send = () => {
    if (!input.trim()) return;
    const now = new Date().toLocaleTimeString("nl-NL", { hour: "2-digit", minute: "2-digit" });
    setMessages((prev) => [...prev, { id: prev.length + 1, text: input.trim(), sender: "me", time: now }]);
    setInput("");
  };

  return (
    <div className="flex-1 flex flex-col overflow-hidden" style={{ fontFamily: "Inter, sans-serif" }}>
      <div
        className="flex items-center gap-3 px-4 py-3 border-b shrink-0"
        style={{ backgroundColor: LIGHT_LAV, borderColor: LAVENDER }}
      >
        <button onClick={onBack} style={{ color: PURPLE }}>
          <ArrowLeft size={22} strokeWidth={2.5} />
        </button>
        <Avatar name={match.name} size="sm" />
        <div>
          <p className="font-extrabold text-sm text-black">{match.name}</p>
          <span
            className="text-[10px] font-bold px-2 py-0.5 rounded-full"
            style={{ backgroundColor: LAVENDER, color: PURPLE }}
          >
            {match.theme}
          </span>
        </div>
      </div>
      <div className="flex-1 overflow-y-auto px-4 py-4">
        <div
          className="text-[10px] text-center font-bold mb-5 mx-auto px-4 py-1.5 rounded-full max-w-[82%]"
          style={{ backgroundColor: LAVENDER, color: PURPLE }}
        >
          Gematcht via de Postboom · {match.theme}
        </div>
        {messages.map((msg) => (
          <Bubble key={msg.id} msg={msg} />
        ))}
        <div ref={bottomRef} />
      </div>
      <div
        className="flex items-center gap-2 px-4 py-3 border-t shrink-0"
        style={{ backgroundColor: "#fff", borderColor: LAVENDER }}
      >
        <input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && send()}
          placeholder="Schrijf een bericht..."
          className="flex-1 rounded-full px-5 py-2.5 text-xs font-bold focus:outline-none focus:ring-2 focus:ring-[#eaddff]"
          style={{ backgroundColor: BUBBLE_BG }}
        />
        <button
          onClick={send}
          className="w-10 h-10 rounded-full flex items-center justify-center shrink-0 active:opacity-80 transition-opacity"
          style={{ backgroundColor: PURPLE }}
        >
          <Send size={15} className="text-white" />
        </button>
      </div>
    </div>
  );
}
