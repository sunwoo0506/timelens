import { NextRequest, NextResponse } from "next/server";
import { ai } from "@/lib/gemini";
import { getEraById } from "@/lib/eras";
import { buildPrompt } from "@/lib/prompts";
import type { GenerateRequest, GenerateResponse } from "@/types";
import type { Content, Part } from "@google/genai";

export const maxDuration = 60;

export async function POST(request: NextRequest) {
  try {
    const body: GenerateRequest = await request.json();
    const { image, keyword, eraId } = body;

    if (!image && !keyword) {
      return NextResponse.json<GenerateResponse>(
        { success: false, error: "이미지 또는 키워드를 입력해주세요." },
        { status: 400 }
      );
    }

    const era = getEraById(eraId);
    if (!era) {
      return NextResponse.json<GenerateResponse>(
        { success: false, error: "유효하지 않은 시대입니다." },
        { status: 400 }
      );
    }

    const prompt = buildPrompt(era, keyword);

    const parts: Part[] = [{ text: prompt }];

    if (image) {
      parts.push({
        inlineData: {
          mimeType: "image/png",
          data: image,
        },
      });
    }

    const contents: Content[] = [{ role: "user", parts }];

    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash-image",
      contents,
      config: {
        responseModalities: ["TEXT", "IMAGE"],
      },
    });

    const candidates = response.candidates;
    if (!candidates || candidates.length === 0) {
      return NextResponse.json<GenerateResponse>(
        { success: false, error: "이미지를 생성할 수 없습니다. 다시 시도해주세요." },
        { status: 500 }
      );
    }

    const responseParts = candidates[0].content?.parts;
    if (!responseParts) {
      return NextResponse.json<GenerateResponse>(
        { success: false, error: "응답에서 이미지를 찾을 수 없습니다." },
        { status: 500 }
      );
    }

    const imagePart = responseParts.find((part) => part.inlineData);
    if (!imagePart?.inlineData) {
      return NextResponse.json<GenerateResponse>(
        { success: false, error: "이미지 생성에 실패했습니다. 다른 키워드나 사진을 시도해주세요." },
        { status: 500 }
      );
    }

    return NextResponse.json<GenerateResponse>({
      success: true,
      image: imagePart.inlineData.data,
    });
  } catch (error: unknown) {
    console.error("Generate error:", error);

    const message = error instanceof Error ? error.message : "";

    if (message.includes("SAFETY") || message.includes("content_policy")) {
      return NextResponse.json<GenerateResponse>(
        { success: false, error: "안전 정책에 의해 이미지를 생성할 수 없습니다. 다른 입력을 시도해주세요." },
        { status: 400 }
      );
    }

    if (message.includes("429") || message.includes("rate")) {
      return NextResponse.json<GenerateResponse>(
        { success: false, error: "요청이 너무 많습니다. 잠시 후 다시 시도해주세요." },
        { status: 429 }
      );
    }

    return NextResponse.json<GenerateResponse>(
      { success: false, error: "이미지 생성 중 오류가 발생했습니다. 다시 시도해주세요." },
      { status: 500 }
    );
  }
}
