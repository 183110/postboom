import type { Match, UserProfile } from "@/types";

export const MOCK_MATCHES: Match[] = [
  {
    id: "sara",
    name: "Sara",
    theme: "positiviteit",
    lastMessage: "Helemaal goed!",
    lastTime: "14:33",
    unread: 1,
    messages: [
      { id: 1, text: "Hi, we zijn gematcht ?", sender: "me", time: "14:20" },
      { id: 2, text: "Ja, schijnbaar...", sender: "other", time: "14:21" },
      { id: 3, text: "Jij had ook moeite met positiviteit?", sender: "me", time: "14:25" },
      { id: 4, text: "Ja heel erg, zit er dagelijks mee..., maar het positieve kaartje heeft geholpen!", sender: "other", time: "14:28" },
      { id: 5, text: "Ja mij ook heel erg! Zullen we een keer afspreken en erover praten?", sender: "me", time: "14:32" },
      { id: 6, text: "Helemaal goed!", sender: "other", time: "14:33" },
    ],
  },
  {
    id: "thomas",
    name: "Thomas",
    theme: "werkstress",
    lastMessage: "Ik snap je helemaal, dat gevoel ken ik...",
    lastTime: "gisteren",
    unread: 0,
    messages: [
      { id: 1, text: "Hey! We zijn gematcht via de Postboom", sender: "me", time: "gisteren" },
      { id: 2, text: "Oh interessant! Ik heb ook veel last van werkstress", sender: "other", time: "gisteren" },
      { id: 3, text: "Ik snap je helemaal, dat gevoel ken ik...", sender: "other", time: "gisteren" },
    ],
  },
  {
    id: "emma",
    name: "Emma",
    theme: "eenzaamheid",
    lastMessage: "Fijn om te weten dat ik niet alleen ben",
    lastTime: "ma",
    unread: 0,
    messages: [
      { id: 1, text: "Hi Emma! We zijn gematcht via de Postboom", sender: "me", time: "ma" },
      { id: 2, text: "Fijn om te weten dat ik niet alleen ben", sender: "other", time: "ma" },
    ],
  },
];

export const DEFAULT_USER: UserProfile = {
  name: "Lena",
  email: "lena@example.com",
  age: "23",
  city: "Amsterdam",
  bio: "Ik probeer elke dag het beste van te maken, maar soms is dat moeilijker dan het klinkt.",
  theme: "positiviteit",
};

export const THEMES = [
  "positiviteit",
  "werkstress",
  "eenzaamheid",
  "relatieproblemen",
  "angst",
  "verdriet",
  "anders",
];
