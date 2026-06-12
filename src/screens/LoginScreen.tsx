import { useState } from "react";
import { PURPLE, GOLD, BUBBLE_BG, RUST } from "@/types";
import { PostboomLogo } from "@/components/PostboomLogo";

interface LoginScreenProps {
  onLogin: () => void;
  onRegister: () => void;
}

export function LoginScreen({ onLogin, onRegister }: LoginScreenProps) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const inputCls =
    "w-full rounded-full px-6 py-3.5 text-xs font-extrabold placeholder:text-gray-500 focus:outline-none focus:ring-2 focus:ring-[#eaddff]";
  return (
    <div className="h-full flex flex-col bg-white" style={{ fontFamily: "Inter, sans-serif" }}>
      <div className="flex-1 flex flex-col items-center justify-center px-8 pb-6">
        <div className="mb-2 -mt-6">
          <PostboomLogo className="w-52 h-52" />
        </div>
        <h1 className="text-5xl font-extrabold mb-1 tracking-tight" style={{ color: GOLD }}>
          Postboom
        </h1>
        <p className="text-xs text-gray-400 mb-8 font-medium text-center">
          Deel je gevoel. Vind verbinding.
        </p>
        <div className="w-full space-y-3 mb-4">
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Email....."
            className={inputCls}
            style={{ backgroundColor: BUBBLE_BG }}
          />
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Wachtwoord......."
            className={inputCls}
            style={{ backgroundColor: BUBBLE_BG }}
          />
        </div>
        <button
          onClick={onLogin}
          className="w-full rounded-full py-3.5 font-extrabold text-sm text-white mb-4 active:opacity-80 transition-opacity"
          style={{ backgroundColor: PURPLE }}
        >
          Inloggen
        </button>
        <p className="text-[11px] font-extrabold text-black text-center">
          nog geen account? registreer{" "}
          <button onClick={onRegister} className="font-extrabold underline" style={{ color: RUST }}>
            hier
          </button>
        </p>
      </div>
    </div>
  );
}
