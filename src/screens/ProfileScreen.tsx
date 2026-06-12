import { useState } from "react";
import { ChevronRight, Pencil, X } from "lucide-react";
import type { UserProfile } from "@/types";
import { PURPLE, LAVENDER, LIGHT_LAV } from "@/types";
import { THEMES } from "@/data/mockData";
import { Avatar } from "@/components/Avatar";

interface ProfileScreenProps {
  user: UserProfile;
  onSave: (u: UserProfile) => void;
}

export function ProfileScreen({ user, onSave }: ProfileScreenProps) {
  const [editing, setEditing] = useState(false);
  const [form, setForm] = useState<UserProfile>(user);
  const set =
    (k: keyof UserProfile) =>
    (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) =>
      setForm((f) => ({ ...f, [k]: e.target.value }));
  const fieldCls = "w-full text-sm font-bold bg-transparent border-b border-[#eaddff] focus:outline-none pb-0.5";
  const save = () => { onSave(form); setEditing(false); };
  const cancel = () => { setForm(user); setEditing(false); };

  return (
    <div className="flex-1 overflow-y-auto" style={{ fontFamily: "Inter, sans-serif" }}>
      <div className="px-4 pt-4 pb-8">
        <div className="flex justify-between items-start mb-6">
          <div>
            <h2 className="font-extrabold text-base" style={{ color: PURPLE }}>Mijn Profiel</h2>
            <p className="text-xs text-gray-400">Persoonlijke informatie</p>
          </div>
          {editing ? (
            <div className="flex gap-2">
              <button onClick={cancel} className="p-2 rounded-full" style={{ backgroundColor: "#f3f3f5", color: "#999" }}>
                <X size={16} />
              </button>
              <button
                onClick={save}
                className="px-4 py-1.5 rounded-full text-white text-xs font-bold"
                style={{ backgroundColor: PURPLE }}
              >
                Opslaan
              </button>
            </div>
          ) : (
            <button onClick={() => setEditing(true)} className="p-2 rounded-full" style={{ backgroundColor: LAVENDER, color: PURPLE }}>
              <Pencil size={16} />
            </button>
          )}
        </div>
        <div className="flex flex-col items-center mb-8">
          <Avatar name={editing ? form.name || "?" : user.name} size="lg" />
          <div className="mt-3 text-center">
            {editing ? (
              <input
                value={form.name}
                onChange={set("name")}
                className="text-lg font-extrabold text-center border-b-2 border-[#eaddff] focus:outline-none bg-transparent w-44"
              />
            ) : (
              <p className="text-lg font-extrabold text-black">{user.name}</p>
            )}
            <p className="text-xs text-gray-400 mt-0.5">{user.email}</p>
          </div>
        </div>
        <div className="space-y-3">
          {([{ label: "Leeftijd", key: "age" as const }, { label: "Woonplaats", key: "city" as const }]).map(({ label, key }) => (
            <div key={key} className="rounded-2xl p-4" style={{ backgroundColor: LIGHT_LAV }}>
              <p className="text-[10px] font-bold text-gray-400 mb-1">{label}</p>
              {editing ? (
                <input value={form[key]} onChange={set(key)} className={fieldCls} />
              ) : (
                <p className="text-sm font-bold text-black">{user[key] || "—"}</p>
              )}
            </div>
          ))}
          <div className="rounded-2xl p-4" style={{ backgroundColor: LIGHT_LAV }}>
            <p className="text-[10px] font-bold text-gray-400 mb-1">Mijn verhaal</p>
            {editing ? (
              <textarea
                value={form.bio}
                onChange={set("bio")}
                rows={3}
                className="w-full text-sm font-bold bg-transparent border-b border-[#eaddff] focus:outline-none resize-none"
                style={{ fontFamily: "inherit" }}
              />
            ) : (
              <p className="text-sm font-bold text-black leading-snug">{user.bio || "—"}</p>
            )}
          </div>
          <div className="rounded-2xl p-4" style={{ backgroundColor: LIGHT_LAV }}>
            <p className="text-[10px] font-bold text-gray-400 mb-1">Mijn thema</p>
            <p className="text-[10px] text-gray-400 mb-2">Dit wordt gebruikt om jou te koppelen met anderen</p>
            {editing ? (
              <div className="relative">
                <select
                  value={form.theme}
                  onChange={set("theme")}
                  className="w-full text-sm font-bold bg-transparent appearance-none focus:outline-none pr-5"
                  style={{ fontFamily: "inherit" }}
                >
                  {THEMES.map((t) => <option key={t} value={t}>{t}</option>)}
                </select>
                <ChevronRight size={13} className="absolute right-0 top-1/2 -translate-y-1/2 rotate-90 text-gray-400 pointer-events-none" />
              </div>
            ) : (
              <span className="inline-block px-3 py-1 rounded-full text-xs font-bold" style={{ backgroundColor: LAVENDER, color: PURPLE }}>
                {user.theme}
              </span>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
