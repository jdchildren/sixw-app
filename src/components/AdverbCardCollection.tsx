import { useState } from 'react';
import { X, FileImage, FileText, Loader2 } from 'lucide-react';
import html2canvas from 'html2canvas';
import { jsPDF } from 'jspdf';
import LoadingImage from '@/components/LoadingImage';
import { AdverbCard } from './AdverbBuilder';

interface Props {
  cards: AdverbCard[];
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
  for (let i = 0; i < arr.length; i += size) chunks.push(arr.slice(i, i + size));
  return chunks;
}

type GridLayout = { cols: number; rows: number; perPage: number; fontSize: number; label: string; landscape: boolean };

const LAYOUTS: GridLayout[] = [
  { cols: 2, rows: 2, perPage: 4,  fontSize: 22, label: '2×2 (4장)',  landscape: false },
  { cols: 3, rows: 3, perPage: 9,  fontSize: 18, label: '3×3 (9장)',  landscape: false },
  { cols: 4, rows: 2, perPage: 8,  fontSize: 13, label: '4×2 (8장)',  landscape: true  },
];

async function renderPageToCanvas(pageCards: AdverbCard[], layout: GridLayout): Promise<HTMLCanvasElement> {
  const { cols, rows, fontSize, landscape } = layout;
  const gap = cols === 2 ? 16 : cols === 3 ? 12 : 8;
  const pad = cols === 2 ? 32 : cols === 3 ? 24 : 16;
  const containerWidth  = landscape ? 1123 : 794;
  const containerHeight = landscape ? 794  : 1123;
  const cellWidth  = Math.floor((containerWidth  - pad * 2 - gap * (cols - 1)) / cols);
  const cellHeight = Math.floor((containerHeight - pad * 2 - gap * (rows - 1)) / rows);

  const container = document.createElement('div');
  container.style.cssText = `position:absolute;left:-100000px;top:0;width:${containerWidth}px;height:${containerHeight}px;padding:${pad}px;background:#fff;display:grid;grid-template-columns:repeat(${cols},${cellWidth}px);grid-template-rows:repeat(${rows},${cellHeight}px);gap:${gap}px;`;

  const dataUrls = await Promise.all(
    pageCards.map(c => c.imageUrl ? toDataURL(c.imageUrl).catch(() => null) : Promise.resolve(null))
  );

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
  const mediaH = Math.max(cellHeight - 16 - Math.ceil(pageFontSize * 1.2) * 2 - 26, 60);

  pageCards.forEach((card, i) => {
    const cell = document.createElement('div');
    cell.style.cssText = `width:${cellWidth}px;height:${cellHeight}px;border:2px solid hsl(210,75%,85%);border-radius:16px;padding:8px;background:#fff;display:flex;flex-direction:column;align-items:center;justify-content:flex-start;box-sizing:border-box;overflow:hidden;`;

    const media = document.createElement('div');
    media.style.cssText = `width:100%;height:${mediaH}px;flex-shrink:0;display:flex;align-items:center;justify-content:center;overflow:hidden;`;

    if (dataUrls[i]) {
      const img = document.createElement('img');
      img.src = dataUrls[i]!;
      const imgSize = Math.min(cellWidth - 16, mediaH);
      img.style.cssText = `width:${imgSize}px;height:${imgSize}px;border-radius:12px;display:block;`;
      media.appendChild(img);
    } else {
      const empty = document.createElement('div');
      empty.style.cssText = `width:100%;height:100%;border:1px dashed hsl(220,15%,82%);border-radius:12px;background:hsl(210,20%,97%);`;
      media.appendChild(empty);
    }

    const p = document.createElement('p');
    p.textContent = card.sentence;
    p.style.cssText = `width:100%;margin:8px 0 0;padding:0 8px;text-align:center;font-weight:700;font-size:${pageFontSize}px;font-family:Jua,Noto Sans KR,sans-serif;line-height:1.3;white-space:nowrap;word-break:keep-all;box-sizing:border-box;`;

    cell.appendChild(media);
    cell.appendChild(p);
    container.appendChild(cell);
  });

  document.body.appendChild(container);
  try {
    await Promise.all([
      document.fonts.ready,
      ...Array.from(container.querySelectorAll('img')).map(img =>
        img.complete ? Promise.resolve() : new Promise<void>(r => { img.onload = r; img.onerror = r; })
      ),
    ]);
    return await html2canvas(container, { scale: 2, backgroundColor: '#fff', useCORS: true, allowTaint: true, logging: false });
  } finally {
    container.remove();
  }
}

export default function AdverbCardCollection({ cards, onRemove }: Props) {
  const [layoutIdx, setLayoutIdx] = useState(1);
  const [downloading, setDownloading] = useState(false);
  const layout = LAYOUTS[layoutIdx];
  const pages = chunkArray(cards, layout.perPage);

  const downloadAs = async (format: 'png' | 'pdf') => {
    if (!cards.length) return;
    setDownloading(true);
    try {
      const now = new Date();
      const timestamp = `${now.getFullYear()}-${String(now.getMonth()+1).padStart(2,'0')}-${String(now.getDate()).padStart(2,'0')} ${String(now.getHours()).padStart(2,'0')}:${String(now.getMinutes()).padStart(2,'0')}`;
      let ip = '';
      try { ip = await (await fetch('https://api.ipify.org?format=text')).text(); } catch { ip = 'unknown'; }
      const footerText = `${timestamp}  |  ${ip}`;

      if (format === 'png') {
        if (pages.length > 1) alert(`카드가 ${cards.length}장이라 ${pages.length}개 PNG로 나눠서 다운로드됩니다.`);
        for (let i = 0; i < pages.length; i++) {
          const src = await renderPageToCanvas(pages[i], layout);
          const canvas = document.createElement('canvas');
          canvas.width = src.width; canvas.height = src.height + 32;
          const ctx = canvas.getContext('2d')!;
          ctx.fillStyle = '#fff'; ctx.fillRect(0, 0, canvas.width, canvas.height);
          ctx.drawImage(src, 0, 0);
          ctx.font = '20px sans-serif'; ctx.fillStyle = '#aaa'; ctx.textAlign = 'center';
          ctx.fillText(footerText, canvas.width / 2, src.height + 24);
          const a = document.createElement('a');
          a.download = pages.length === 1 ? '문장카드_부사.png' : `문장카드_부사_${i+1}.png`;
          a.href = canvas.toDataURL('image/png'); a.click();
          if (i < pages.length - 1) await new Promise(r => setTimeout(r, 500));
        }
      } else {
        const isLandscape = layout.landscape;
        const pdf = new jsPDF({ orientation: isLandscape ? 'landscape' : 'portrait', unit: 'mm', format: 'a4', compress: true });
        for (let i = 0; i < pages.length; i++) {
          if (i > 0) pdf.addPage('a4', isLandscape ? 'landscape' : 'portrait');
          const canvas = await renderPageToCanvas(pages[i], layout);
          const pageW = isLandscape ? 297 : 210, pageH = isLandscape ? 210 : 297;
          const ratio = canvas.width / canvas.height;
          let w = pageW, h = w / ratio;
          if (h > pageH - 8) { h = pageH - 8; w = h * ratio; }
          pdf.addImage(canvas.toDataURL('image/jpeg', 0.95), 'JPEG', (pageW-w)/2, (pageH-8-h)/2, w, h);
          pdf.setFontSize(7); pdf.setTextColor(170,170,170);
          pdf.text(footerText, pageW/2, pageH-3, { align: 'center' });
        }
        pdf.save('문장카드_부사.pdf');
      }
    } finally { setDownloading(false); }
  };

  // 미리보기용 열 수 (레이아웃에 맞춤)
  const previewCols = layout.cols === 4 ? 'grid-cols-4' : layout.cols === 3 ? 'grid-cols-3' : 'grid-cols-2';

  return (
    <div className="rounded-2xl border-2 border-accent/20 bg-card p-4 sm:p-6 card-shadow">
      <div className="flex items-center justify-between mb-5 flex-wrap gap-3">
        <h2 className="font-bold text-lg sm:text-xl">
          선택한 카드 🃏 <span className="text-muted-foreground font-normal text-sm">({cards.length}장)</span>
        </h2>
        <div className="flex items-center gap-2 sm:gap-3 flex-wrap w-full sm:w-auto justify-end">
          <div className="flex items-center gap-2">
            <label className="text-xs sm:text-sm font-bold text-muted-foreground">배열</label>
            <select value={layoutIdx} onChange={e => setLayoutIdx(Number(e.target.value))}
              className="rounded-2xl border-2 bg-card px-2 sm:px-3 py-2 text-xs sm:text-sm font-medium focus:outline-none">
              {LAYOUTS.map((l,i) => <option key={i} value={i}>{l.label}</option>)}
            </select>
          </div>
          {downloading ? (
            <div className="flex items-center gap-2 px-4 py-2.5 rounded-2xl bg-muted text-muted-foreground text-sm font-bold animate-pulse">
              <Loader2 className="w-4 h-4 animate-spin" /> 다운로드 중...
            </div>
          ) : (
            <>
              <button onClick={() => downloadAs('png')} disabled={!cards.length}
                className="flex items-center gap-1.5 px-3 sm:px-4 py-2.5 rounded-2xl bg-[hsl(var(--kiddy-blue))] text-white text-xs sm:text-sm font-bold disabled:opacity-40 btn-puffy">
                <FileImage className="w-4 h-4" /> PNG
              </button>
              <button onClick={() => downloadAs('pdf')} disabled={!cards.length}
                className="flex items-center gap-1.5 px-3 sm:px-4 py-2.5 rounded-2xl bg-[hsl(var(--kiddy-orange))] text-white text-xs sm:text-sm font-bold disabled:opacity-40 btn-puffy">
                <FileText className="w-4 h-4" /> PDF
              </button>
            </>
          )}
        </div>
      </div>

      {/* 페이지별 미리보기 */}
      <div className="space-y-4">
        {pages.map((pageCards, pageIdx) => (
          <div key={pageIdx}>
            {pages.length > 1 && (
              <div className="flex items-center gap-2 mb-2">
                <span className="text-xs font-bold text-muted-foreground bg-muted/50 px-2 py-0.5 rounded-full">
                  {pageIdx + 1}페이지
                </span>
                <div className="flex-1 border-t border-dashed border-muted-foreground/20" />
              </div>
            )}
            <div className={`grid gap-2 sm:gap-3 ${previewCols}`}>
              {pageCards.map(card => (
                <div key={card.id} className="relative group rounded-2xl border-2 border-primary/10 bg-white p-2 card-shadow hover:card-shadow-hover transition-all flex flex-col items-center justify-center aspect-[3/4]">
                  <button onClick={() => onRemove(card.id)}
                    className="absolute -top-2 -right-2 w-7 h-7 rounded-full bg-destructive text-destructive-foreground flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity shadow-lg z-10">
                    <X className="w-4 h-4" />
                  </button>
                  {card.imageUrl ? (
                    <LoadingImage src={card.imageUrl} alt={card.sentence}
                      containerClassName="w-full flex-1 min-h-0"
                      className="w-full h-full object-contain rounded-xl mb-1" />
                  ) : (
                    <div className="w-full flex-1 min-h-0 rounded-xl border border-dashed border-border/50 bg-muted/20 mb-1" />
                  )}
                  <p className="text-center font-bold leading-tight pb-1 text-sm sm:text-base md:text-lg break-keep">{card.sentence}</p>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
