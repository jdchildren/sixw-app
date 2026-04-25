import { useState } from 'react';
import { X, FileImage, FileText, Loader2 } from 'lucide-react';
import html2canvas from 'html2canvas';
import { jsPDF } from 'jspdf';
import LoadingImage from '@/components/LoadingImage';
import { PurposeCard } from './PurposeBuilder';

interface Props {
  cards: PurposeCard[];
  onRemove: (id: string) => void;
}

function toDataURL(src: string): Promise<string> {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = () => {
      const canvas = document.createElement('canvas');
      canvas.width = img.naturalWidth;
      canvas.height = img.naturalHeight;
      canvas.getContext('2d')!.drawImage(img, 0, 0);
      resolve(canvas.toDataURL('image/png'));
    };
    img.onerror = reject;
    img.src = src;
  });
}

function chunkArray<T>(arr: T[], size: number): T[][] {
  const chunks: T[][] = [];
  for (let i = 0; i < arr.length; i += size) {
    chunks.push(arr.slice(i, i + size));
  }
  return chunks;
}

type GridLayout = { cols: number; rows: number; perPage: number; fontSize: number; label: string; landscape: boolean };

const LAYOUTS: GridLayout[] = [
  { cols: 2, rows: 2, perPage: 4, fontSize: 22, label: '2×2 (4장)', landscape: false },
  { cols: 3, rows: 3, perPage: 9, fontSize: 18, label: '3×3 (9장)', landscape: false },
  { cols: 4, rows: 2, perPage: 8, fontSize: 13, label: '4×2 (8장)', landscape: true },
];

async function renderPageToCanvas(pageCards: PurposeCard[], layout: GridLayout): Promise<HTMLCanvasElement> {
  const { cols, rows, fontSize, landscape } = layout;
  const gap = cols === 2 ? 16 : cols === 3 ? 12 : 8;
  const pad = cols === 2 ? 32 : cols === 3 ? 24 : 16;
  const containerWidth = landscape ? 1123 : 794;
  const containerHeight = landscape ? 794 : 1123;
  const contentWidth = containerWidth - pad * 2;
  const contentHeight = containerHeight - pad * 2;
  const totalGapX = gap * (cols - 1);
  const totalGapY = gap * (rows - 1);
  const cellWidth = Math.floor((contentWidth - totalGapX) / cols);
  const cellHeight = Math.floor((contentHeight - totalGapY) / rows);

  const container = document.createElement('div');
  container.style.cssText = `
    position: absolute; left: -100000px; top: 0;
    width: ${containerWidth}px; height: ${containerHeight}px;
    padding: ${pad}px; background: #ffffff;
    display: grid;
    grid-template-columns: repeat(${cols}, ${cellWidth}px);
    grid-template-rows: repeat(${rows}, ${cellHeight}px);
    gap: ${gap}px;
  `;

  const dataUrls = await Promise.all(
    pageCards.map(card => card.imageUrl ? toDataURL(card.imageUrl).catch(() => null) : Promise.resolve(null))
  );

  // 가장 긴 문장이 1줄에 들어오도록 페이지 단위 폰트 크기 자동 조정
  const textAreaW = cellWidth - 32;
  const mCvs = document.createElement('canvas');
  const mCtx = mCvs.getContext('2d')!;
  mCtx.font = `700 ${fontSize}px Jua, "Noto Sans KR", sans-serif`;
  const maxTextW = Math.max(...pageCards.map(c => mCtx.measureText(c.sentence).width));
  let pageFontSize = fontSize;
  if (maxTextW > textAreaW) {
    pageFontSize = Math.max(11, Math.floor(fontSize * textAreaW / maxTextW));
    mCtx.font = `700 ${pageFontSize}px Jua, "Noto Sans KR", sans-serif`;
    while (pageFontSize > 11 && pageCards.some(c => mCtx.measureText(c.sentence).width > textAreaW)) {
      pageFontSize--;
      mCtx.font = `700 ${pageFontSize}px Jua, "Noto Sans KR", sans-serif`;
    }
  }
  const mediaHeight = Math.max(cellHeight - 16 - Math.ceil(pageFontSize * 1.2) * 2 - 26, 60);

  pageCards.forEach((card, i) => {
    const cell = document.createElement('div');
    cell.style.cssText = `
      width: ${cellWidth}px; height: ${cellHeight}px;
      border: 2px solid hsl(340, 75%, 85%);
      border-radius: 16px; padding: 8px; background: #fff;
      display: flex; flex-direction: column; align-items: center;
      justify-content: flex-start; box-sizing: border-box; overflow: hidden;
    `;

    const media = document.createElement('div');
    media.style.cssText = `
      width: 100%; height: ${mediaHeight}px;
      flex-shrink: 0; display: flex; align-items: center; justify-content: center;
      overflow: hidden;
    `;

    if (dataUrls[i]) {
      const img = document.createElement('img');
      img.src = dataUrls[i]!;
      const imgSize = Math.min(cellWidth - 16, mediaHeight);
      img.style.cssText = `width:${imgSize}px;height:${imgSize}px;border-radius:12px;display:block;`;
      media.appendChild(img);
    } else {
      const empty = document.createElement('div');
      empty.style.cssText = `
        width: 100%; height: 100%;
        border: 1px dashed hsl(220, 15%, 82%);
        border-radius: 12px;
        background: hsl(210, 20%, 97%);
      `;
      media.appendChild(empty);
    }

    const p = document.createElement('p');
    p.textContent = card.sentence;
    p.style.cssText = `
      width: 100%; margin: 8px 0 0; padding: 0 8px;
      text-align: center; font-weight: 700;
      font-size: ${pageFontSize}px; font-family: Jua, Noto Sans KR, sans-serif;
      line-height: 1.3; white-space: nowrap; word-break: keep-all;
      box-sizing: border-box;
    `;

    cell.appendChild(media);
    cell.appendChild(p);
    container.appendChild(cell);
  });

  document.body.appendChild(container);

  try {
    const imgs = container.querySelectorAll('img');
    await Promise.all(
      Array.from(imgs).map(img =>
        img.complete
          ? Promise.resolve()
          : new Promise<void>(resolve => {
              const done = () => resolve();
              img.onload = done;
              img.onerror = done;
            })
      )
    );

    await document.fonts.ready;
    return await html2canvas(container, {
      scale: 2,
      backgroundColor: '#ffffff',
      useCORS: true,
      allowTaint: true,
      logging: false,
    });
  } finally {
    container.remove();
  }
}

export default function PurposeCardCollection({ cards, onRemove }: Props) {
  const [layoutIdx, setLayoutIdx] = useState(1);
  const [downloading, setDownloading] = useState(false);

  const layout = LAYOUTS[layoutIdx];
  const { perPage } = layout;

  const downloadAs = async (format: 'png' | 'pdf') => {
    if (cards.length === 0) return;
    setDownloading(true);

    try {
      const now = new Date();
      const timestamp = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(now.getDate()).padStart(2, '0')} ${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}`;
      let ip = '';
      try {
        const res = await fetch('https://api.ipify.org?format=text');
        ip = await res.text();
      } catch {
        ip = 'unknown';
      }
      const footerText = `${timestamp}  |  ${ip}`;

      const pages = chunkArray(cards, perPage);

      if (format === 'png') {
        if (pages.length > 1) {
          alert(`카드가 ${cards.length}장이라 ${pages.length}개의 PNG 파일로 나눠서 다운로드됩니다.\n브라우저에서 여러 파일 다운로드를 허용해 주세요.`);
        }

        for (let i = 0; i < pages.length; i++) {
          const srcCanvas = await renderPageToCanvas(pages[i], layout);
          const footerH = 32;
          const canvas = document.createElement('canvas');
          canvas.width = srcCanvas.width;
          canvas.height = srcCanvas.height + footerH;
          const ctx = canvas.getContext('2d')!;
          ctx.fillStyle = '#ffffff';
          ctx.fillRect(0, 0, canvas.width, canvas.height);
          ctx.drawImage(srcCanvas, 0, 0);
          ctx.font = '20px sans-serif';
          ctx.fillStyle = '#aaaaaa';
          ctx.textAlign = 'center';
          ctx.fillText(footerText, canvas.width / 2, srcCanvas.height + footerH - 8);

          const link = document.createElement('a');
          link.download = pages.length === 1 ? '문장카드_하려고.png' : `문장카드_하려고_${i + 1}.png`;
          link.href = canvas.toDataURL('image/png');
          link.click();
          if (i < pages.length - 1) await new Promise(resolve => setTimeout(resolve, 500));
        }
      } else {
        const isLandscape = layout.landscape;
        const orientation = isLandscape ? 'landscape' : 'portrait';
        const pdf = new jsPDF({ orientation, unit: 'mm', format: 'a4', compress: true });

        const addCanvasToPdf = (canvas: HTMLCanvasElement, isFirstPage: boolean) => {
          const pageW = isLandscape ? 297 : 210;
          const pageH = isLandscape ? 210 : 297;
          const footerMargin = 8;

          if (!isFirstPage) {
            pdf.addPage('a4', orientation);
          }

          const usableH = pageH - footerMargin;
          const imageRatio = canvas.width / canvas.height;
          let renderW = pageW;
          let renderH = renderW / imageRatio;

          if (renderH > usableH) {
            renderH = usableH;
            renderW = renderH * imageRatio;
          }

          const offsetX = (pageW - renderW) / 2;
          const offsetY = (usableH - renderH) / 2;

          pdf.addImage(canvas.toDataURL('image/jpeg', 0.95), 'JPEG', offsetX, offsetY, renderW, renderH);
          pdf.setFontSize(7);
          pdf.setTextColor(170, 170, 170);
          pdf.text(footerText, pageW / 2, pageH - 3, { align: 'center' });
        };

        const firstCanvas = await renderPageToCanvas(pages[0], layout);
        addCanvasToPdf(firstCanvas, true);

        for (let i = 1; i < pages.length; i++) {
          const canvas = await renderPageToCanvas(pages[i], layout);
          addCanvasToPdf(canvas, false);
        }

        pdf.save('문장카드_하려고.pdf');
      }
    } finally {
      setDownloading(false);
    }
  };

  const totalPages = Math.ceil(cards.length / perPage);

  return (
    <div className="rounded-2xl border-2 border-accent/20 bg-card p-4 sm:p-6 card-shadow">
      <div className="flex items-center justify-between mb-5 flex-wrap gap-3">
        <h2 className="font-bold text-lg sm:text-xl">
          선택한 카드 🃏 <span className="text-muted-foreground font-normal text-sm sm:text-base">({cards.length}장{totalPages > 1 ? ` · ${totalPages}페이지` : ''})</span>
        </h2>
        <div className="flex items-center gap-2 sm:gap-3 flex-wrap w-full sm:w-auto justify-end">
          <div className="flex items-center gap-2">
            <label className="text-xs sm:text-sm font-bold text-muted-foreground whitespace-nowrap">배열</label>
            <select
              value={layoutIdx}
              onChange={e => setLayoutIdx(Number(e.target.value))}
              className="rounded-2xl border-2 bg-card px-2 sm:px-3 py-2 text-xs sm:text-sm font-medium focus:outline-none focus:ring-2 focus:ring-primary/30"
            >
              {LAYOUTS.map((l, i) => (
                <option key={i} value={i}>{l.label}</option>
              ))}
            </select>
          </div>
          {downloading ? (
            <div className="flex items-center gap-2 px-3 sm:px-4 py-2.5 rounded-2xl bg-muted text-muted-foreground text-xs sm:text-sm font-bold animate-pulse">
              <Loader2 className="w-4 h-4 animate-spin" /> 다운로드 중...
            </div>
          ) : (
            <>
              <button
                onClick={() => downloadAs('png')}
                disabled={cards.length === 0}
                className="flex items-center gap-1.5 px-3 sm:px-4 py-2.5 rounded-2xl bg-[hsl(var(--kiddy-blue))] text-white text-xs sm:text-sm font-bold disabled:opacity-40 btn-puffy"
              >
                <FileImage className="w-4 h-4" /> PNG
              </button>
              <button
                onClick={() => downloadAs('pdf')}
                disabled={cards.length === 0}
                className="flex items-center gap-1.5 px-3 sm:px-4 py-2.5 rounded-2xl bg-[hsl(var(--kiddy-orange))] text-white text-xs sm:text-sm font-bold disabled:opacity-40 btn-puffy"
              >
                <FileText className="w-4 h-4" /> PDF
              </button>
            </>
          )}
        </div>
      </div>

      {cards.length === 0 ? (
        <div className="py-12 text-center text-muted-foreground text-base">
          위에서 문장을 만들고 카드를 추가해 보세요 ✨
        </div>
      ) : (
        <div className="grid gap-3 sm:gap-4 grid-cols-2 sm:grid-cols-3">
          {cards.map(card => (
            <div key={card.id} className="relative group rounded-2xl border-2 border-primary/10 bg-white p-2 card-shadow hover:card-shadow-hover transition-all flex flex-col items-center justify-center aspect-[3/4]">
              <button
                onClick={() => onRemove(card.id)}
                className="absolute -top-2 -right-2 w-7 h-7 rounded-full bg-destructive text-destructive-foreground flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity shadow-lg z-10"
              >
                <X className="w-4 h-4" />
              </button>
              {card.imageUrl ? (
                <LoadingImage
                  src={card.imageUrl}
                  alt={card.sentence}
                  containerClassName="w-full flex-1 min-h-0"
                  className="w-full h-full object-contain rounded-xl mb-1"
                />
              ) : (
                <div className="w-full flex-1 min-h-0 rounded-xl border border-dashed border-border/50 bg-muted/20 mb-1" aria-hidden="true" />
              )}
              <p className="text-center font-bold leading-tight pb-1 text-sm sm:text-base md:text-lg break-keep">{card.sentence}</p>
            </div>
          ))}
        </div>
      )}

      {cards.length > 0 && (
        <p className="sm:hidden mt-3 text-xs text-muted-foreground text-center leading-relaxed">
          ※ 모바일 화면에서는 2열로 표시되지만,<br />다운로드 시에는 위에서 선택한 배열이 그대로 적용됩니다.
        </p>
      )}
    </div>
  );
}
