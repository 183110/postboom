import { LAVENDER, PURPLE } from "@/types";

export function Avatar({ name, size = "md" }: { name: string; size?: "sm" | "md" | "lg" }) {
  const sz = { sm: "w-9 h-9 text-sm", md: "w-12 h-12 text-base", lg: "w-24 h-24 text-4xl" };
  return (
    <div
      className={`${sz[size]} rounded-full flex items-center justify-center shrink-0 font-extrabold`}
      style={{ backgroundColor: LAVENDER, color: PURPLE, fontFamily: "Inter, sans-serif" }}
    >
      {name.charAt(0).toUpperCase()}
    </div>
  );
}
