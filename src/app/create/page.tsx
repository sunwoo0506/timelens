"use client";

import { useState } from "react";
import Header from "@/components/Header";
import InputSection from "@/components/InputSection";
import EraSelector from "@/components/EraSelector";
import LoadingAnimation from "@/components/LoadingAnimation";
import ResultDisplay from "@/components/ResultDisplay";
import { useImageGeneration } from "@/hooks/useImageGeneration";
import { getEraById } from "@/lib/eras";

export default function CreatePage() {
  const [uploadedImage, setUploadedImage] = useState<string | null>(null);
  const [keyword, setKeyword] = useState("");
  const [selectedEra, setSelectedEra] = useState<string | null>(null);
  const [result, setResult] = useState<string | null>(null);
  const { generate, isLoading, error, clearError } = useImageGeneration();

  const era = selectedEra ? getEraById(selectedEra) : null;
  const canGenerate = (uploadedImage || keyword.trim()) && selectedEra && !isLoading;

  const handleGenerate = async () => {
    if (!canGenerate || !selectedEra) return;
    clearError();
    const image = await generate({
      image: uploadedImage || undefined,
      keyword: keyword.trim() || undefined,
      eraId: selectedEra,
    });
    if (image) setResult(image);
  };

  const handleTryAnotherEra = () => {
    setResult(null);
    setSelectedEra(null);
    clearError();
  };

  const handleStartOver = () => {
    setResult(null);
    setUploadedImage(null);
    setKeyword("");
    setSelectedEra(null);
    clearError();
  };

  return (
    <>
      <Header />
      <main className="min-h-screen pt-24 pb-16 px-4">
        {/* Show result */}
        {result && era ? (
          <ResultDisplay
            originalImage={uploadedImage}
            generatedImage={result}
            era={era}
            keyword={keyword || undefined}
            onTryAnotherEra={handleTryAnotherEra}
            onStartOver={handleStartOver}
          />
        ) : isLoading ? (
          <LoadingAnimation eraNameKo={era?.nameKo} />
        ) : (
          <div className="flex flex-col items-center gap-10">
            {/* Step 1: Input */}
            <InputSection
              onImageChange={setUploadedImage}
              onKeywordChange={setKeyword}
              uploadedImage={uploadedImage}
              keyword={keyword}
              disabled={isLoading}
            />

            {/* Step 2: Era selection */}
            <EraSelector
              selectedEra={selectedEra}
              onSelect={setSelectedEra}
              disabled={isLoading}
            />

            {/* Error message */}
            {error && (
              <div className="w-full max-w-2xl mx-auto p-4 rounded-xl bg-red-500/10 border border-red-500/20 text-red-400 text-sm text-center">
                {error}
              </div>
            )}

            {/* Generate button */}
            <button
              onClick={handleGenerate}
              disabled={!canGenerate}
              className="px-10 py-4 rounded-full text-lg font-medium transition-all active:scale-95 disabled:opacity-30 disabled:cursor-not-allowed bg-gradient-to-r from-purple-600 to-amber-500 text-white hover:from-purple-500 hover:to-amber-400 hover:shadow-lg hover:shadow-purple-500/25 hover:scale-105"
              style={
                era
                  ? {
                      boxShadow: `0 0 30px ${era.accentColor}30`,
                    }
                  : undefined
              }
            >
              🚀 시간여행 시작!
            </button>

            {/* Helper text */}
            {!canGenerate && !isLoading && (
              <p className="text-gray-500 text-sm">
                {!uploadedImage && !keyword.trim()
                  ? "사진을 업로드하거나 키워드를 입력해주세요"
                  : !selectedEra
                  ? "시대를 선택해주세요"
                  : ""}
              </p>
            )}
          </div>
        )}
      </main>
    </>
  );
}
