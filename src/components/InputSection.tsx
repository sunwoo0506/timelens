"use client";

import { useCallback, useRef, useState } from "react";
import { cn } from "@/utils/cn";
import { validateFile, fileToBase64 } from "@/utils/image";

interface InputSectionProps {
  onImageChange: (base64: string | null) => void;
  onKeywordChange: (keyword: string) => void;
  uploadedImage: string | null;
  keyword: string;
  disabled?: boolean;
}

export default function InputSection({
  onImageChange,
  onKeywordChange,
  uploadedImage,
  keyword,
  disabled,
}: InputSectionProps) {
  const [mode, setMode] = useState<"upload" | "keyword">("upload");
  const [isDragging, setIsDragging] = useState(false);
  const [uploadError, setUploadError] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFile = useCallback(
    async (file: File) => {
      setUploadError(null);
      const error = validateFile(file);
      if (error) {
        setUploadError(error);
        return;
      }
      const base64 = await fileToBase64(file);
      onImageChange(base64);
      onKeywordChange("");
    },
    [onImageChange, onKeywordChange]
  );

  const handleDrop = useCallback(
    (e: React.DragEvent) => {
      e.preventDefault();
      setIsDragging(false);
      const file = e.dataTransfer.files[0];
      if (file) handleFile(file);
    },
    [handleFile]
  );

  const handleRemoveImage = () => {
    onImageChange(null);
    setUploadError(null);
    if (fileInputRef.current) fileInputRef.current.value = "";
  };

  return (
    <div className="w-full max-w-2xl mx-auto">
      <h2 className="text-lg font-medium text-gray-200 mb-4 text-center">
        사진 또는 키워드를 입력하세요
      </h2>

      {/* Tab toggle */}
      <div className="flex rounded-xl overflow-hidden glass mb-4">
        <button
          onClick={() => {
            setMode("upload");
            onKeywordChange("");
          }}
          className={cn(
            "flex-1 py-3 text-sm font-medium transition-all",
            mode === "upload"
              ? "bg-purple-600/30 text-purple-300"
              : "text-gray-400 hover:text-gray-300"
          )}
          disabled={disabled}
        >
          📷 사진 업로드
        </button>
        <button
          onClick={() => {
            setMode("keyword");
            onImageChange(null);
          }}
          className={cn(
            "flex-1 py-3 text-sm font-medium transition-all",
            mode === "keyword"
              ? "bg-purple-600/30 text-purple-300"
              : "text-gray-400 hover:text-gray-300"
          )}
          disabled={disabled}
        >
          ✏️ 키워드 입력
        </button>
      </div>

      {/* Upload area */}
      {mode === "upload" && (
        <div className="glass rounded-2xl p-6">
          {uploadedImage ? (
            <div className="relative">
              <img
                src={`data:image/png;base64,${uploadedImage}`}
                alt="업로드된 이미지"
                className="w-full max-h-64 object-contain rounded-xl"
              />
              <button
                onClick={handleRemoveImage}
                className="absolute top-2 right-2 w-8 h-8 rounded-full bg-red-500/80 text-white text-sm flex items-center justify-center hover:bg-red-500 transition-colors"
                disabled={disabled}
              >
                ✕
              </button>
            </div>
          ) : (
            <div
              onDragOver={(e) => {
                e.preventDefault();
                setIsDragging(true);
              }}
              onDragLeave={() => setIsDragging(false)}
              onDrop={handleDrop}
              onClick={() => fileInputRef.current?.click()}
              className={cn(
                "border-2 border-dashed rounded-xl p-12 text-center cursor-pointer transition-all",
                isDragging
                  ? "border-purple-400 bg-purple-400/10"
                  : "border-gray-600 hover:border-purple-500/50 hover:bg-purple-500/5"
              )}
            >
              <div className="text-4xl mb-3">📸</div>
              <p className="text-gray-300 mb-1">
                사진을 드래그하거나 클릭하여 업로드
              </p>
              <p className="text-gray-500 text-sm">
                PNG, JPEG, WEBP (최대 4MB)
              </p>
            </div>
          )}
          {uploadError && (
            <p className="text-red-400 text-sm mt-2 text-center">{uploadError}</p>
          )}
          <input
            ref={fileInputRef}
            type="file"
            accept="image/png,image/jpeg,image/webp"
            className="hidden"
            onChange={(e) => {
              const file = e.target.files?.[0];
              if (file) handleFile(file);
            }}
            disabled={disabled}
          />
        </div>
      )}

      {/* Keyword input */}
      {mode === "keyword" && (
        <div className="glass rounded-2xl p-6">
          <input
            type="text"
            value={keyword}
            onChange={(e) => onKeywordChange(e.target.value.slice(0, 100))}
            placeholder="예: 경복궁, 에펠탑, 고양이..."
            className="w-full bg-transparent border border-gray-600 rounded-xl px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-purple-500 transition-colors"
            maxLength={100}
            disabled={disabled}
          />
          <p className="text-gray-500 text-xs mt-2 text-right">
            {keyword.length}/100
          </p>
        </div>
      )}
    </div>
  );
}
