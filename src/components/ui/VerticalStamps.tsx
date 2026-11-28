"use client";

import { usePathname } from "next/navigation";
import { Coffee, Code, Sparkles, Feather, Hash, Zap } from "lucide-react";

const stamps = [
  { id: 1, icon: Coffee, rot: -6 },
  { id: 2, icon: Code, rot: 5 },
  { id: 3, icon: Sparkles, rot: -4 },
  { id: 4, icon: Feather, rot: 7 },
  { id: 5, icon: Hash, rot: -5 },
  { id: 6, icon: Zap, rot: 4 },
];

export default function VerticalStamps({ position = "left" }: { position?: "left" | "right" }) {
  const pathname = usePathname();
  if (pathname?.startsWith("/admin")) return null;

  const displayStamps = [...stamps, ...stamps, ...stamps];

  return (
    <div
      aria-hidden
      className={`fixed ${position === "left" ? "left-2" : "right-2"} top-24 bottom-8 w-10 md:w-12 hidden md:flex flex-col items-center justify-between py-4 overflow-hidden z-[30] pointer-events-none select-none`}
    >
      <div className="flex flex-col items-center gap-10 opacity-20">
        {displayStamps.map((stamp, i) => {
          const Icon = stamp.icon;
          return (
            <div
              key={i}
              className="relative w-9 h-9 flex items-center justify-center p-1.5"
              style={{
                color: "var(--accent)",
                transform: `rotate(${stamp.rot}deg)`,
              }}
            >
              <svg className="absolute inset-0 w-full h-full" viewBox="0 0 100 100" preserveAspectRatio="none">
                <path
                  d="M 5,5 Q 50,0 95,5 Q 100,50 95,95 Q 50,100 5,95 Q 0,50 5,5 Z"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.5"
                  strokeDasharray="6 6"
                />
              </svg>
              <Icon size={16} strokeWidth={1.8} className="relative z-10" />
            </div>
          );
        })}
      </div>
    </div>
  );
}
