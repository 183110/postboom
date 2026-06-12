import { useState } from "react";
import type { Screen, UserProfile } from "@/types";
import { MOCK_MATCHES, DEFAULT_USER } from "@/data/mockData";
import { TopBar } from "@/components/TopBar";
import { BottomNav } from "@/components/BottomNav";
import { LoginScreen } from "@/screens/LoginScreen";
import { RegisterScreen } from "@/screens/RegisterScreen";
import { ChatsScreen } from "@/screens/ChatsScreen";
import { ChatDetailScreen } from "@/screens/ChatDetailScreen";
import { ProfileScreen } from "@/screens/ProfileScreen";
import { MenuScreen } from "@/screens/MenuScreen";

export default function App() {
  const [screen, setScreen] = useState<Screen>("login");
  const [user, setUser] = useState<UserProfile>(DEFAULT_USER);
  const [matches] = useState(MOCK_MATCHES);
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const selectedMatch = matches.find((m) => m.id === selectedId) ?? null;
  const goTo = (s: Screen) => setScreen(s);

  const handleSelectChat = (id: string) => { setSelectedId(id); setScreen("chat-detail"); };
  const handleBackFromChat = () => { setScreen("chats"); setSelectedId(null); };

  if (screen === "login" || screen === "register") {
    return (
      <div className="w-full h-full flex items-center justify-center bg-gray-200">
        <div className="w-full max-w-[430px] h-full max-h-[932px] bg-white overflow-hidden shadow-2xl rounded-[2rem] flex flex-col">
          {screen === "login" ? (
            <LoginScreen onLogin={() => goTo("chats")} onRegister={() => goTo("register")} />
          ) : (
            <RegisterScreen onRegister={() => goTo("chats")} onBack={() => goTo("login")} />
          )}
        </div>
      </div>
    );
  }

  return (
    <div className="w-full h-full flex items-center justify-center bg-gray-200">
      <div className="w-full max-w-[430px] h-full max-h-[932px] bg-white overflow-hidden shadow-2xl rounded-[2rem] flex flex-col">
        {screen !== "chat-detail" && <TopBar />}
        <div className="flex-1 overflow-hidden flex flex-col">
          {screen === "chats" && <ChatsScreen matches={matches} onSelect={handleSelectChat} />}
          {screen === "chat-detail" && selectedMatch && (
            <ChatDetailScreen match={selectedMatch} onBack={handleBackFromChat} />
          )}
          {screen === "profile" && <ProfileScreen user={user} onSave={setUser} />}
          {screen === "menu" && <MenuScreen onLogout={() => goTo("login")} />}
        </div>
        {screen !== "chat-detail" && <BottomNav current={screen} onNavigate={goTo} />}
      </div>
    </div>
  );
}