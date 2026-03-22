import { useRef, useState } from 'react';
import { X, FileImage, FileText } from 'lucide-react';
import html2canvas from 'html2canvas';
import { jsPDF } from 'jspdf';
import { SentenceCard } from '@/lib/cardStore';

interface CardCollectionProps {
  cards: SentenceCard[];
  onRemove: (id: string) => void;
}

/** 이미지 URL을 base64 data URL로 변환 */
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

export default function CardCollection({ cards, onRemove }: CardCollectionProps) {
  const [columns, setColumns] = useState(3);
  const [downloading, setDownloading] = useState(false);
  const gridRef = useRef<HTMLDivElement>(null);

  const downloadAs = async (format: 'png' | 'pdf') => {
    if (!gridRef.current || cards.length === 0) return;
    setDownloading(true);
    try {
      // 이미지를 모두 base64로 변환
      const imgs = gridRef.current.querySelectorAll('img');
      const originals: string[] = [];
      await Promise.all(
        Array.from(imgs).map(async (img) => {
          originals.push(img.src);
          try {
            img.src = await toDataURL(img.src);
          } catch {
            // 변환 실패 시 원본 유지
          }
        })
      );

      // 삭제 버튼 숨기기
      const removeButtons = gridRef.current.querySelectorAll('[data-remove-btn]');
      removeButtons.forEach(btn => (btn as HTMLElement).style.display = 'none');

      await new Promise(r => setTimeout(r, 100));

      const canvas = await html2canvas(gridRef.current, {
        scale: 2,
        backgroundColor: '#ffffff',
        useCORS: true,
        allowTaint: true,
      });

      // 원본 복원
      Array.from(imgs).forEach((img, i) => { img.src = originals[i]; });
      removeButtons.forEach(btn => (btn as HTMLElement).style.display = '');

      if (format === 'png') {
        const link = document.createElement('a');
        link.download = '문장카드.png';
        link.href = canvas.toDataURL('image/png');
        link.click();
      } else {
        const imgData = canvas.toDataURL('image/jpeg', 0.95);
        const pdf = new jsPDF({
          orientation: canvas.width > canvas.height ? 'landscape' : 'portrait',
          unit: 'px',
          format: [canvas.width, canvas.height],
        });
        pdf.addImage(imgData, 'JPEG', 0, 0, canvas.width, canvas.height);
        pdf.save('문장카드.pdf');
      }
    } finally {
      setDownloading(false);
    }
  };

  return (
    <div className="rounded-2xl border-2 border-accent/20 bg-card p-6 card-shadow">
      <div className="flex items-center justify-between mb-5 flex-wrap gap-3">
        <h2 className="font-bold text-xl">
          선택한 카드 🃏 <span className="text-muted-foreground font-normal text-base">({cards.length}장)</span>
        </h2>
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-2">
            <label className="text-sm font-bold text-muted-foreground whitespace-nowrap">가로 배열</label>
            <select
              value={columns}
              onChange={e => setColumns(Number(e.target.value))}
              className="rounded-2xl border-2 bg-card px-3 py-2 text-sm font-medium focus:outline-none focus:ring-2 focus:ring-primary/30"
            >
              {[2, 3, 4].map(n => (
                <option key={n} value={n}>{n}개</option>
              ))}
            </select>
          </div>
          <button
            onClick={() => downloadAs('png')}
            disabled={cards.length === 0 || downloading}
            className="flex items-center gap-1.5 px-4 py-2.5 rounded-2xl bg-[hsl(var(--kiddy-blue))] text-white text-sm font-bold disabled:opacity-40 btn-puffy"
          >
            <FileImage className="w-4 h-4" /> PNG
          </button>
          <button
            onClick={() => downloadAs('pdf')}
            disabled={cards.length === 0 || downloading}
            className="flex items-center gap-1.5 px-4 py-2.5 rounded-2xl bg-[hsl(var(--kiddy-orange))] text-white text-sm font-bold disabled:opacity-40 btn-puffy"
          >
            <FileText className="w-4 h-4" /> PDF
          </button>
        </div>
      </div>

      {cards.length === 0 ? (
        <div className="py-12 text-center text-muted-foreground text-base">
          위에서 문장을 만들고 카드를 추가해 보세요 ✨
        </div>
      ) : (
        <div
          ref={gridRef}
          className="grid gap-4"
          style={{
            gridTemplateColumns: `repeat(${columns}, 1fr)`,
            backgroundColor: '#ffffff',
            padding: '8px',
            borderRadius: '12px',
          }}
        >
          {cards.map(card => (
            <div key={card.id} className="relative group rounded-2xl border-2 border-primary/10 bg-white p-2 card-shadow hover:card-shadow-hover transition-all flex flex-col items-center justify-center aspect-[3/4]">
              <button
                data-remove-btn
                onClick={() => onRemove(card.id)}
                className="absolute -top-2 -right-2 w-7 h-7 rounded-full bg-destructive text-destructive-foreground flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity shadow-lg z-10"
              >
                <X className="w-4 h-4" />
              </button>
              <img src={card.imageUrl} alt={card.sentence} className="w-full flex-1 object-contain rounded-xl mb-1" />
              <p className="text-center font-bold text-xl leading-tight">{card.sentence}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
