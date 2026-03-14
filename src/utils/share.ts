export async function createShareCard(
  originalImage: string | null,
  generatedImage: string,
  eraNameKo: string,
  keyword?: string
): Promise<Blob> {
  const canvas = document.createElement("canvas");
  const ctx = canvas.getContext("2d")!;

  const cardWidth = 1200;
  const cardHeight = 630;
  canvas.width = cardWidth;
  canvas.height = cardHeight;

  // Background
  const gradient = ctx.createLinearGradient(0, 0, cardWidth, cardHeight);
  gradient.addColorStop(0, "#0a0a0f");
  gradient.addColorStop(1, "#1a1030");
  ctx.fillStyle = gradient;
  ctx.fillRect(0, 0, cardWidth, cardHeight);

  // Title
  ctx.fillStyle = "#f59e0b";
  ctx.font = "bold 32px sans-serif";
  ctx.textAlign = "center";
  ctx.fillText("TimeLens", cardWidth / 2, 50);

  // Era label
  ctx.fillStyle = "#a78bfa";
  ctx.font = "24px sans-serif";
  ctx.fillText(eraNameKo, cardWidth / 2, 85);

  const imgY = 110;
  const imgHeight = 440;
  const imgPadding = 30;

  if (originalImage) {
    // Before/After side by side
    const imgWidth = (cardWidth - imgPadding * 3) / 2;

    // Before label
    ctx.fillStyle = "#9ca3af";
    ctx.font = "16px sans-serif";
    ctx.textAlign = "center";
    ctx.fillText("BEFORE", imgPadding + imgWidth / 2, imgY + imgHeight + 25);

    // After label
    ctx.fillText("AFTER", imgPadding * 2 + imgWidth + imgWidth / 2, imgY + imgHeight + 25);

    const beforeImg = await loadImage(`data:image/png;base64,${originalImage}`);
    const afterImg = await loadImage(`data:image/png;base64,${generatedImage}`);

    drawImageCover(ctx, beforeImg, imgPadding, imgY, imgWidth, imgHeight, 12);
    drawImageCover(ctx, afterImg, imgPadding * 2 + imgWidth, imgY, imgWidth, imgHeight, 12);
  } else {
    // Keyword mode: only generated image centered
    const imgWidth = 400;
    const x = (cardWidth - imgWidth) / 2;
    const afterImg = await loadImage(`data:image/png;base64,${generatedImage}`);
    drawImageCover(ctx, afterImg, x, imgY, imgWidth, imgHeight, 12);

    if (keyword) {
      ctx.fillStyle = "#9ca3af";
      ctx.font = "18px sans-serif";
      ctx.textAlign = "center";
      ctx.fillText(`"${keyword}"`, cardWidth / 2, imgY + imgHeight + 25);
    }
  }

  // Watermark
  ctx.fillStyle = "rgba(255,255,255,0.3)";
  ctx.font = "14px sans-serif";
  ctx.textAlign = "right";
  ctx.fillText("timelens.app", cardWidth - 20, cardHeight - 15);

  return new Promise((resolve) => {
    canvas.toBlob((blob) => resolve(blob!), "image/png");
  });
}

function loadImage(src: string): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.onload = () => resolve(img);
    img.onerror = reject;
    img.src = src;
  });
}

function drawImageCover(
  ctx: CanvasRenderingContext2D,
  img: HTMLImageElement,
  x: number,
  y: number,
  w: number,
  h: number,
  radius: number
) {
  ctx.save();
  ctx.beginPath();
  ctx.roundRect(x, y, w, h, radius);
  ctx.clip();

  const scale = Math.max(w / img.width, h / img.height);
  const sw = img.width * scale;
  const sh = img.height * scale;
  const sx = x + (w - sw) / 2;
  const sy = y + (h - sh) / 2;
  ctx.drawImage(img, sx, sy, sw, sh);
  ctx.restore();
}

export async function shareOrDownload(blob: Blob, eraId: string) {
  const file = new File([blob], `timelens-${eraId}-${Date.now()}.png`, {
    type: "image/png",
  });

  if (navigator.share && navigator.canShare?.({ files: [file] })) {
    await navigator.share({
      title: "TimeLens - AI 시간여행 포토",
      text: "AI로 시간여행한 사진을 확인하세요!",
      files: [file],
    });
  } else {
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = file.name;
    a.click();
    URL.revokeObjectURL(url);
  }
}
