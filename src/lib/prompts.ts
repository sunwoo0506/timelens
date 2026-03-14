import type { Era } from "@/types";

export function buildPrompt(era: Era, keyword?: string): string {
  const subject = keyword
    ? `Create an image of '${keyword}' in`
    : "Transform this uploaded image into";

  return `${subject} the style of ${era.nameEn} (${era.period}).

IMPORTANT: Generate a REALISTIC PHOTOGRAPH, not a painting or illustration. It should look like an actual vintage photograph taken during this era with period-appropriate camera technology and film quality.

${era.promptTemplate}

Maintain the core identity and recognizable features of the original subject while fully immersing it in this historical period. The result must look like a real photograph from that era, NOT a drawing, painting, or digital illustration. Make it photorealistic and detailed.`;
}
