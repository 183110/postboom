// ─── Palette ───────────────────────────────────────────────────────────────
export const PURPLE = "#4F378A";
export const GOLD = "#ead596";
export const LAVENDER = "#eaddff";
export const LIGHT_LAV = "#f3edf7";
export const RUST = "#a34616";
export const BUBBLE_BG = "#e8e8e8";

// ─── Types ─────────────────────────────────────────────────────────────────
export type Screen = "login" | "register" | "chats" | "chat-detail" | "profile" | "menu";

export interface Msg {
  id: number;
  text: string;
  sender: "me" | "other";
  time: string;
}

export interface Match {
  id: string;
  name: string;
  theme: string;
  lastMessage: string;
  lastTime: string;
  unread: number;
  messages: Msg[];
}

export interface UserProfile {
  name: string;
  email: string;
  age: string;
  city: string;
  bio: string;
  theme: string;
}
