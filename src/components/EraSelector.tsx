"use client";

import { ERAS } from "@/lib/eras";
import EraCard from "./EraCard";

interface EraSelectorProps {
  selectedEra: string | null;
  onSelect: (id: string) => void;
  disabled?: boolean;
}

export default function EraSelector({ selectedEra, onSelect, disabled }: EraSelectorProps) {
  return (
    <div className="w-full max-w-4xl mx-auto">
      <h2 className="text-lg font-medium text-gray-200 mb-4 text-center">
        시대를 선택하세요
      </h2>
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3">
        {ERAS.map((era) => (
          <EraCard
            key={era.id}
            era={era}
            selected={selectedEra === era.id}
            onSelect={onSelect}
            disabled={disabled}
          />
        ))}
      </div>
    </div>
  );
}
