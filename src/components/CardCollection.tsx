import { useRef, useState } from 'react';
import { X, FileImage, FileText } from 'lucide-react';
import html2canvas from 'html2canvas';
import { jsPDF } from 'jspdf';
import { SentenceCard } from '@/lib/cardStore';

interface CardCollectionProps {
  cards: SentenceCard[];
  onRemove: (id: string) => void;
}

const A4_WIDTH_PX = 794;
const A4_HEIGHT_PX = 1123;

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
  const printRef = useRef<HTMLDivElement>(null);

  const downloadAs = async (format: 'png' | 'pdf') => {
    if (!printRef.current || cards.length === 0) return;
    setDownloading(true);
    try {
      // 이미지를 모두 base64로 변환
      const imgs = printRef.current.querySelectorAll('img');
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

      // 잠시 대기하여 브라우저가 src 변경을 반영하도록
      await new Promise(r => setTimeout(r, 100));

      const canvas = await html2canvas(printRef.current, {
        scale: 2,
        backgroundColor: '#ffffff',
        useCORS: true,
        allowTaint: true,
      });

      // 원본 src 복원
      Array.from(imgs).forEach((img, i) => {
        img.src = originals[i];
      });

      if (format === 'png') {
        const link = document.createElement('a');
        link.download = '문장카드.png';
        link.href = canvas.toDataURL('image/png');
        link.click();
      } else {
        const imgData = canvas.toDataURL('image/jpeg', 0.95);
        const pdf = new jsPDF({ orientation: 'portrait', unit: 'mm', format: 'a4' });
        pdf.addImage(imgData, 'JPEG', 0, 0, 210, 297);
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
        <>
          <div
            className="grid gap-4 mb-4"
            style={{ gridTemplateColumns: `repeat(${columns}, 1fr)` }}
          >
            {cards.map(card => (
              <div key={card.id} className="relative group rounded-2xl border-2 border-primary/10 bg-white p-2 card-shadow hover:card-shadow-hover transition-all flex flex-col items-center justify-center aspect-[3/4]">
                <button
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

          {/* Hidden A4 print area */}
          <div className="overflow-hidden" style={{ height: 0 }}>
            <div
              ref={printRef}
              style={{
                width: `${A4_WIDTH_PX}px`,
                height: `${A4_HEIGHT_PX}px`,
                backgroundColor: '#ffffff',
                padding: '32px',
                display: 'grid',
                gridTemplateColumns: `repeat(${columns}, 1fr)`,
                gridTemplateRows: `repeat(${columns}, 1fr)`,
                gap: columns === 2 ? '20px' : columns === 3 ? '16px' : '12px',
              }}
            >
              {cards.slice(0, columns * columns).map(card => (
                <div key={card.id} style={{
                  border: '2px solid hsl(340, 75%, 85%)',
                  borderRadius: '16px',
                  padding: '8px',
                  background: '#fff',
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  justifyContent: 'center',
                  overflow: 'hidden',
                }}>
                  <img src={card.imageUrl} alt={card.sentence} style={{
                    width: '95%',
                    flex: 1,
                    objectFit: 'contain',
                    borderRadius: '12px',
                    marginBottom: '4px',
                    minHeight: 0,
                  }} />
                  <p style={{
                    textAlign: 'center',
                    fontWeight: 700,
                    fontSize: columns === 2 ? '34px' : columns === 3 ? '26px' : '20px',
                    fontFamily: 'Jua, Noto Sans KR, sans-serif',
                    lineHeight: 1.2,
                    whiteSpace: 'nowrap',
                  }}>{card.sentence}</p>
                </div>
              ))}
            </div>
          </div>
        </>
      )}
    </div>
  );
}
