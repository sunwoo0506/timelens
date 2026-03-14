"use client";

import { cn } from "@/utils/cn";
import type { Era } from "@/types";

interface EraCardProps {
  era: Era;
  selected: boolean;
  onSelect: (id: string) => void;
  disabled?: boolean;
}

export default function EraCard({ era, selected, onSelect, disabled }: EraCardProps) {
  return (
    <button
      onClick={() => onSelect(era.id)}
      disabled={disabled}
      className={cn(
        "relative glass rounded-2xl p-4 text-left transition-all duration-300 hover:scale-105 group",
        selected
          ? "ring-2 animate-pulse-glow"
          : "hover:bg-white/10",
        disabled && "opacity-50 cursor-not-allowed"
      )}
      style={
        selected
          ? {
              borderColor: era.accentColor,
              boxShadow: `0 0 20px ${era.accentColor}40, inset 0 0 0 2px ${era.accentColor}`,
            }
          : undefined
      }
    >
      {selected && (
        <div
          className="absolute top-2 right-2 w-6 h-6 rounded-full flex items-center justify-center text-white text-xs"
          style={{ backgroundColor: era.accentColor }}
        >
          ✓
        </div>
      )}
      <div className="text-3xl mb-2">{era.emoji}</div>
      <h3 className="font-medium text-white text-sm mb-0.5">{era.nameKo}</h3>
      <p className="text-gray-500 text-xs">{era.period}</p>
      <p className="text-gray-400 text-xs mt-1 opacity-0 group-hover:opacity-100 transition-opacity">
        {era.description}
      </p>
    </button>
  );
}
