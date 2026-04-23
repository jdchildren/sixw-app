import { useState } from 'react';
import { X, FileImage, FileText, Loader2 } from 'lucide-react';
import html2canvas from 'html2canvas';
import { jsPDF } from 'jspdf';
import { ReasonTextCard } from './ReasonBuilder';

interface Props {
  cards: ReasonTextCard[];
  onRemove: (id: string) => void;
}

function chunkArray<T>(arr: T[], size: number): T[][] {
  const chunks: T[][] = [];
  for (let i = 0; i < arr.length; i += size) chunks.push(arr.slice(i, i + size));
  return chunks;
}

type GridLayout = { cols: number; rows: number; perPage: number; fontSize: number; label: string; landscape: boolean };

const LAYOUTS: GridLayout[] = [
  { cols: 2, rows: 2, perPage: 4, fontSize: 44, label: '2×2 (4장)', landscape: false },
  { cols: 3, rows: 3, perPage: 9, fontSize: 32, label: '3×3 (9장)', landscape: false },
  { cols: 4, rows: 2, perPage: 8, fontSize: 26, label: '4×2 (8장)', landscape: true },
];

async function renderPageToCanvas(pageCards: ReasonTextCard[], layout: GridLayout): Promise<HTMLCanvasElement> {
  const { cols, rows, fontSize, landscape } = layout;
  const gap = cols === 2 ? 16 : cols === 3 ? 12 : 8;
  const pad = cols === 2 ? 32 : cols === 3 ? 24 : 16;
  const containerWidth = landscape ? 1123 : 794;
  const containerHeight = landscape ? 794 : 1123;
  const contentWidth = containerWidth - pad * 2;
  const contentHeight = containerHeight - pad * 2;
  const cellWidth = Math.floor((contentWidth - gap * (cols - 1)) / cols);
  const cellHeight = Math.floor((contentHeight - gap * (rows - 1)) / rows);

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

  pageCards.forEach(card => {
    const cell = document.createElement('div');
    cell.style.cssText = `
      width: ${cellWidth}px; height: ${cellHeight}px;
      border: 2px solid hsl(340, 75%, 85%);
      border-radius: 16px; padding: 16px; background: #fff;
      display: flex; flex-direction: column; align-items: center;
      justify-content: center; box-sizing: border-box; gap: 12px;
    `;

    const subj = document.createElement('p');
    subj.textContent = card.subject.text;
    subj.style.cssText = `text-align:center; font-weight:700; font-size:${fontSize}px; font-family: Jua, Noto Sans KR, sans-serif; color: hsl(210, 80%, 45%); line-height:1.2;`;

    const reason = document.createElement('p');
    reason.textContent = card.reason.text;
    reason.style.cssText = `text-align:center; font-weight:700; font-size:${fontSize}px; font-family: Jua, Noto Sans KR, sans-serif; color: hsl(25, 90%, 50%); line-height:1.2;`;

    const result = document.createElement('p');
    result.textContent = card.result.text;
    result.style.cssText = `text-align:center; font-weight:700; font-size:${fontSize}px; font-family: Jua, Noto Sans KR, sans-serif; color: hsl(140, 60%, 40%); line-height:1.2;`;

    cell.appendChild(subj);
    cell.appendChild(reason);
    cell.appendChild(result);
    container.appendChild(cell);
  });

  document.body.appendChild(container);
  try {
    return await html2canvas(container, { scale: 2, backgroundColor: '#ffffff', logging: false });
  } finally {
    container.remove();
  }
}

export default function ReasonCardCollection({ cards, onRemove }: Props) {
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
      try { const res = await fetch('https://api.ipify.org?format=text'); ip = await res.text(); } catch { ip = 'unknown'; }
      const footerText = `${timestamp}  |  ${ip}`;

      const pages = chunkArray(cards, perPage);

      if (format === 'png') {
        if (pages.length > 1) {
          alert(`카드가 ${cards.length}장이라 ${pages.length}개의 PNG 파일로 나눠서 다운로드됩니다.`);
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
          link.download = pages.length === 1 ? '문장카드_느라.png' : `문장카드_느라_${i + 1}.png`;
          link.href = canvas.toDataURL('image/png');
          link.click();
          if (i < pages.length - 1) await new Promise(r => setTimeout(r, 500));
        }
      } else {
        const isLandscape = layout.landscape;
        const orientation = isLandscape ? 'landscape' : 'portrait';
        const pdf = new jsPDF({ orientation, unit: 'mm', format: 'a4', compress: true });

        const addCanvasToPdf = (canvas: HTMLCanvasElement, isFirstPage: boolean) => {
          const pageW = isLandscape ? 297 : 210;
          const pageH = isLandscape ? 210 : 297;
          const footerMargin = 8;
          if (!isFirstPage) pdf.addPage('a4', orientation);
          const usableH = pageH - footerMargin;
          const imageRatio = canvas.width / canvas.height;
          let renderW = pageW;
          let renderH = renderW / imageRatio;
          if (renderH > usableH) { renderH = usableH; renderW = renderH * imageRatio; }
          const offsetX = (pageW - renderW) / 2;
          const offsetY = (usableH - renderH) / 2;
          pdf.addImage(canvas.toDataURL('image/jpeg', 0.95), 'JPEG', offsetX, offsetY, renderW, renderH);
          pdf.setFontSize(7);
          pdf.setTextColor(170, 170, 170);
          pdf.text(footerText, pageW / 2, pageH - 3, { align: 'center' });
        };

        for (let i = 0; i < pages.length; i++) {
          const canvas = await renderPageToCanvas(pages[i], layout);
          addCanvasToPdf(canvas, i === 0);
        }
        pdf.save('문장카드_느라.pdf');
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
              {LAYOUTS.map((l, i) => <option key={i} value={i}>{l.label}</option>)}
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
            <div key={card.id} className="relative group rounded-2xl border-2 border-primary/10 bg-white p-4 card-shadow hover:card-shadow-hover transition-all flex flex-col items-center justify-center aspect-[3/4] gap-2">
              <button
                onClick={() => onRemove(card.id)}
                className="absolute -top-2 -right-2 w-7 h-7 rounded-full bg-destructive text-destructive-foreground flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity shadow-lg z-10"
              >
                <X className="w-4 h-4" />
              </button>
              <p className="text-center font-bold text-lg sm:text-xl md:text-2xl text-[hsl(var(--kiddy-blue))]">{card.subject.text}</p>
              <p className="text-center font-bold text-lg sm:text-xl md:text-2xl text-[hsl(var(--kiddy-orange))]">{card.reason.text}</p>
              <p className="text-center font-bold text-lg sm:text-xl md:text-2xl text-[hsl(var(--kiddy-green))]">{card.result.text}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
