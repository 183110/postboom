import { useState } from "react";
import { ArrowLeft, ChevronRight } from "lucide-react";
import { PURPLE, GOLD, LAVENDER, LIGHT_LAV, BUBBLE_BG, RUST } from "@/types";
import { THEMES } from "@/data/mockData";
import { PostboomLogo } from "@/components/PostboomLogo";

interface RegisterScreenProps {
  onRegister: () => void;
  onBack: () => void;
}

export function RegisterScreen({ onRegister, onBack }: RegisterScreenProps) {
  const [form, setForm] = useState({ name: "", email: "", password: "", confirm: "", theme: "" });
  const set =
    (k: keyof typeof form) =>
    (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) =>
      setForm((f) => ({ ...f, [k]: e.target.value }));
  const inputCls =
    "w-full rounded-full px-6 py-3.5 text-xs font-extrabold placeholder:text-gray-500 focus:outline-none focus:ring-2 focus:ring-[#eaddff]";
  return (
    <div className="h-full flex flex-col bg-white" style={{ fontFamily: "Inter, sans-serif" }}>
      <div
        className="flex items-center gap-2 px-4 pt-12 pb-4 shrink-0 border-b"
        style={{ backgroundColor: LIGHT_LAV, borderColor: LAVENDER }}
      >
        <button onClick={onBack} style={{ color: PURPLE }}>
          <ArrowLeft size={22} strokeWidth={2.5} />
        </button>
        <span className="font-extrabold text-lg" style={{ color: GOLD }}>
          Registreren
        </span>
      </div>
      <div className="flex-1 overflow-y-auto px-8 py-6">
        <div className="flex justify-center mb-6">
          <PostboomLogo className="w-24 h-24" />
        </div>
        <div className="space-y-3">
          {(
            [
              { key: "name", placeholder: "Naam.....", type: "text" },
              { key: "email", placeholder: "Email.....", type: "email" },
              { key: "password", placeholder: "Wachtwoord.....", type: "password" },
              { key: "confirm", placeholder: "Bevestig wachtwoord.....", type: "password" },
            ] as const
          ).map(({ key, placeholder, type }) => (
            <input
              key={key}
              type={type}
              value={form[key]}
              onChange={set(key)}
              placeholder={placeholder}
              className={inputCls}
              style={{ backgroundColor: BUBBLE_BG }}
            />
          ))}
          <div className="relative">
            <select
              value={form.theme}
              onChange={set("theme")}
              className="w-full rounded-full px-6 py-3.5 text-xs font-extrabold appearance-none focus:outline-none focus:ring-2 focus:ring-[#eaddff]"
              style={{ backgroundColor: BUBBLE_BG, color: form.theme ? "#000" : "#6b7280" }}
            >
              <option value="" disabled>
                Mijn thema (wat ik wil delen)...
              </option>
              {THEMES.map((t) => (
                <option key={t} value={t}>{t}</option>
              ))}
            </select>
            <ChevronRight size={13} className="absolute right-5 top-1/2 -translate-y-1/2 rotate-90 text-gray-400 pointer-events-none" />
          </div>
        </div>
        <button
          onClick={onRegister}
          className="w-full rounded-full py-3.5 font-extrabold text-sm text-white mt-6 mb-4 active:opacity-80 transition-opacity"
          style={{ backgroundColor: PURPLE }}
        >
          Account aanmaken
        </button>
        <p className="text-center text-[11px] font-extrabold text-black">
          al een account?{" "}
          <button onClick={onBack} className="font-extrabold underline" style={{ color: RUST }}>
            inloggen
          </button>
        </p>
      </div>
    </div>
  );
}
