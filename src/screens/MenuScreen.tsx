import { Info, LogOut } from "lucide-react";
import { PURPLE, GOLD, LIGHT_LAV, RUST } from "@/types";
import { PostboomLogo } from "@/components/PostboomLogo";

interface MenuScreenProps {
  onLogout: () => void;
}

export function MenuScreen({ onLogout }: MenuScreenProps) {
  const steps = [
    "Schrijf je gedachte of gevoel op een briefje",
    "Stop het in de postbus bij de Postboom",
    "De app scant en koppelt je met iemand met hetzelfde thema",
    "Ontvang een persoonlijk positief kaartje dat wordt geprint",
    "Chat met je match en voel je verbonden",
  ];
  return (
    <div className="flex-1 overflow-y-auto" style={{ fontFamily: "Inter, sans-serif" }}>
      <div className="px-4 pt-4 pb-8">
        <h2 className="font-extrabold text-base" style={{ color: PURPLE }}>Over Postboom</h2>
        <p className="text-xs text-gray-400 mb-5">Informatie & uitleg</p>
        <div className="rounded-3xl p-6 mb-5 flex flex-col items-center text-center" style={{ backgroundColor: LIGHT_LAV }}>
          <PostboomLogo className="w-28 h-28 mb-3" />
          <h3 className="font-extrabold text-xl mb-2" style={{ color: GOLD }}>Postboom</h3>
          <p className="text-xs font-bold text-gray-500 leading-relaxed">
            Een plek om je gevoelens te delen, steun te vinden en je minder alleen te voelen.
          </p>
        </div>
        <div className="mb-5">
          <h3 className="font-extrabold text-sm mb-3" style={{ color: PURPLE }}>Hoe het werkt</h3>
          <div className="space-y-3">
            {steps.map((text, i) => (
              <div key={i} className="flex items-start gap-3">
                <div className="w-6 h-6 rounded-full flex items-center justify-center shrink-0 mt-0.5" style={{ backgroundColor: PURPLE }}>
                  <span className="text-white text-[10px] font-extrabold">{i + 1}</span>
                </div>
                <p className="text-xs font-bold text-gray-600 leading-relaxed">{text}</p>
              </div>
            ))}
          </div>
        </div>
        <div className="rounded-3xl p-5 mb-5" style={{ backgroundColor: "#fff8ec" }}>
          <h3 className="font-extrabold text-sm mb-2" style={{ color: RUST }}>Onze missie</h3>
          <p className="text-xs font-bold text-gray-600 leading-relaxed">
            Door fysieke interactie — de boom en de postbussen — te combineren met digitale technologie
            helpen wij mensen hun gevoelens te uiten, steun te ervaren en zich minder alleen te voelen.
          </p>
        </div>
        <div className="rounded-3xl p-5 mb-8" style={{ backgroundColor: LIGHT_LAV }}>
          <div className="flex items-center gap-2 mb-2">
            <Info size={14} style={{ color: PURPLE }} />
            <h3 className="font-extrabold text-sm" style={{ color: PURPLE }}>Anonimiteit & privacy</h3>
          </div>
          <p className="text-xs font-bold text-gray-500 leading-relaxed">
            Jouw naam wordt nooit automatisch gedeeld met je match. Je kiest zelf hoeveel je deelt.
          </p>
        </div>
        <button
          onClick={onLogout}
          className="w-full flex items-center justify-center gap-2 rounded-full py-3.5 font-extrabold text-sm border-2 active:opacity-70 transition-opacity"
          style={{ borderColor: RUST, color: RUST }}
        >
          <LogOut size={16} />
          Uitloggen
        </button>
      </div>
    </div>
  );
}
