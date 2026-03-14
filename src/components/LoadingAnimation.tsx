"use client";

import { useEffect, useState } from "react";

interface LoadingAnimationProps {
  eraNameKo?: string;
}

const MESSAGES = [
  "시간의 문을 열고 있습니다...",
  "과거로 이동 중...",
  "{era} 시대에 도착 중...",
  "이미지를 생성하고 있습니다...",
  "세부 사항을 다듬고 있습니다...",
];

export default function LoadingAnimation({ eraNameKo }: LoadingAnimationProps) {
  const [messageIndex, setMessageIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setMessageIndex((prev) => (prev + 1) % MESSAGES.length);
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  const message = MESSAGES[messageIndex].replace("{era}", eraNameKo || "선택한");

  return (
    <div className="flex flex-col items-center justify-center py-16 animate-fade-in-up">
      {/* Portal animation */}
      <div className="relative w-32 h-32 mb-8">
        <div className="absolute inset-0 rounded-full border-2 border-purple-500/30 animate-spin-slow" />
        <div
          className="absolute inset-2 rounded-full border-2 border-amber-400/30 animate-spin-slow"
          style={{ animationDirection: "reverse", animationDuration: "6s" }}
        />
        <div
          className="absolute inset-4 rounded-full border-2 border-purple-400/40 animate-spin-slow"
          style={{ animationDuration: "4s" }}
        />
        <div className="absolute inset-0 flex items-center justify-center text-4xl animate-float">
          🔮
        </div>
      </div>

      {/* Message */}
      <p className="text-purple-300 text-lg font-light animate-pulse">
        {message}
      </p>
      <p className="text-gray-500 text-sm mt-2">
        약 10~30초 소요됩니다
      </p>
    </div>
  );
}
