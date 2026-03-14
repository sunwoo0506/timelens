"use client";

import { useState } from "react";
import type { Era } from "@/types";
import { createShareCard, shareOrDownload } from "@/utils/share";

interface ResultDisplayProps {
  originalImage: string | null;
  generatedImage: string;
  era: Era;
  keyword?: string;
  onTryAnotherEra: () => void;
  onStartOver: () => void;
}

export default function ResultDisplay({
  originalImage,
  generatedImage,
  era,
  keyword,
  onTryAnotherEra,
  onStartOver,
}: ResultDisplayProps) {
  const [isSharing, setIsSharing] = useState(false);

  const handleDownload = () => {
    const link = document.createElement("a");
    link.href = `data:image/png;base64,${generatedImage}`;
    link.download = `timelens-${era.id}-${Date.now()}.png`;
    link.click();
  };

  const handleShareCard = async () => {
    setIsSharing(true);
    try {
      const blob = await createShareCard(originalImage, generatedImage, era.nameKo, keyword);
      await shareOrDownload(blob, era.id);
    } catch {
      // Fallback to direct download
      handleDownload();
    } finally {
      setIsSharing(false);
    }
  };

  return (
    <div className="w-full max-w-4xl mx-auto animate-fade-in-up">
      {/* Era badge */}
      <div className="text-center mb-6">
        <span
          className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium"
          style={{
            backgroundColor: `${era.accentColor}20`,
            color: era.accentColor,
            border: `1px solid ${era.accentColor}40`,
          }}
        >
          {era.emoji} {era.nameKo}
        </span>
      </div>

      {/* Before/After comparison */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
        {originalImage && (
          <div className="glass rounded-2xl p-4">
            <p className="text-gray-400 text-sm mb-2 text-center">BEFORE</p>
            <img
              src={`data:image/png;base64,${originalImage}`}
              alt="원본 이미지"
              className="w-full rounded-xl object-contain max-h-96"
            />
          </div>
        )}
        {keyword && !originalImage && (
          <div className="glass rounded-2xl p-4 flex flex-col items-center justify-center">
            <p className="text-gray-400 text-sm mb-2">입력 키워드</p>
            <p className="text-2xl text-white font-medium">&ldquo;{keyword}&rdquo;</p>
          </div>
        )}
        <div className={`glass rounded-2xl p-4 ${!originalImage && !keyword ? "col-span-full" : ""}`}>
          <p className="text-sm mb-2 text-center" style={{ color: era.accentColor }}>
            AFTER - {era.nameKo}
          </p>
          <img
            src={`data:image/png;base64,${generatedImage}`}
            alt={`${era.nameKo} 스타일 변환 결과`}
            className="w-full rounded-xl object-contain max-h-96"
          />
        </div>
      </div>

      {/* Action buttons */}
      <div className="flex flex-wrap justify-center gap-3">
        <button
          onClick={handleDownload}
          className="flex items-center gap-2 px-6 py-3 rounded-full bg-purple-600 text-white font-medium hover:bg-purple-500 transition-colors active:scale-95"
        >
          📥 이미지 다운로드
        </button>
        <button
          onClick={handleShareCard}
          disabled={isSharing}
          className="flex items-center gap-2 px-6 py-3 rounded-full bg-amber-600 text-white font-medium hover:bg-amber-500 transition-colors active:scale-95 disabled:opacity-50"
        >
          {isSharing ? "⏳ 생성 중..." : "📤 공유 카드 만들기"}
        </button>
        <button
          onClick={onTryAnotherEra}
          className="flex items-center gap-2 px-6 py-3 rounded-full glass text-gray-300 font-medium hover:bg-white/10 transition-colors active:scale-95"
        >
          🔄 다른 시대로
        </button>
        <button
          onClick={onStartOver}
          className="flex items-center gap-2 px-6 py-3 rounded-full glass text-gray-400 font-medium hover:bg-white/10 transition-colors active:scale-95"
        >
          ↩️ 처음부터
        </button>
      </div>
    </div>
  );
}
