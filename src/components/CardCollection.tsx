import { useRef, useState } from 'react';
import { X, Download, FileImage, FileText } from 'lucide-react';
import html2canvas from 'html2canvas';
import { jsPDF } from 'jspdf';
import { SentenceCard } from '@/lib/cardStore';

interface CardCollectionProps {
  cards: SentenceCard[];
  onRemove: (id: string) => void;
}

export default function CardCollection({ cards, onRemove }: CardCollectionProps) {
  const [columns, setColumns] = useState(3);
  const [downloading, setDownloading] = useState(false);
  const printRef = useRef<HTMLDivElement>(null);

  const downloadAs = async (format: 'png' | 'pdf') => {
    if (!printRef.current || cards.length === 0) return;
    setDownloading(true);
    try {
      const canvas = await html2canvas(printRef.current, {
        scale: 2,
        backgroundColor: '#ffffff',
        useCORS: true,
      });
      if (format === 'png') {
        const link = document.createElement('a');
        link.download = '문장카드.png';
        link.href = canvas.toDataURL('image/png');
        link.click();
      } else {
        const imgData = canvas.toDataURL('image/jpeg', 0.95);
        const imgW = canvas.width;
        const imgH = canvas.height;
        const pdfW = 210; // A4 mm
        const pdfH = (imgH * pdfW) / imgW;
        const pdf = new jsPDF({ orientation: pdfH > 297 ? 'portrait' : 'portrait', unit: 'mm', format: [pdfW, Math.max(pdfH, 297)] });
        pdf.addImage(imgData, 'JPEG', 0, 0, pdfW, pdfH);
        pdf.save('문장카드.pdf');
      }
    } finally {
      setDownloading(false);
    }
  };

  return (
    <div className="rounded-xl border bg-card p-5 card-shadow">
      <div className="flex items-center justify-between mb-4 flex-wrap gap-3">
        <h2 className="font-bold text-lg">
          선택한 카드 <span className="text-muted-foreground font-normal text-sm">({cards.length}장)</span>
        </h2>
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-2">
            <label className="text-xs font-semibold text-muted-foreground whitespace-nowrap">가로 배열</label>
            <select
              value={columns}
              onChange={e => setColumns(Number(e.target.value))}
              className="rounded-lg border bg-background px-2 py-1.5 text-sm focus:outline-none focus:ring-2 focus:ring-ring"
            >
              {[1, 2, 3, 4, 5].map(n => (
                <option key={n} value={n}>{n}개</option>
              ))}
            </select>
          </div>
          <button
            onClick={() => downloadAs('png')}
            disabled={cards.length === 0 || downloading}
            className="flex items-center gap-1.5 px-3 py-2 rounded-lg bg-primary text-primary-foreground text-sm font-medium disabled:opacity-40 hover:opacity-90 transition-opacity active:scale-[0.97]"
          >
            <FileImage className="w-4 h-4" /> PNG
          </button>
          <button
            onClick={() => downloadAs('pdf')}
            disabled={cards.length === 0 || downloading}
            className="flex items-center gap-1.5 px-3 py-2 rounded-lg bg-accent text-accent-foreground text-sm font-medium disabled:opacity-40 hover:opacity-90 transition-opacity active:scale-[0.97]"
          >
            <FileText className="w-4 h-4" /> PDF
          </button>
        </div>
      </div>

      {cards.length === 0 ? (
        <div className="py-12 text-center text-muted-foreground text-sm">
          위에서 문장을 만들고 카드를 추가해 보세요
        </div>
      ) : (
        <>
          {/* Visible cards with remove */}
          <div
            className="grid gap-4 mb-4"
            style={{ gridTemplateColumns: `repeat(${columns}, 1fr)` }}
          >
            {cards.map(card => (
              <div key={card.id} className="relative group rounded-xl border bg-background p-3 card-shadow hover:card-shadow-hover transition-shadow">
                <button
                  onClick={() => onRemove(card.id)}
                  className="absolute -top-2 -right-2 w-6 h-6 rounded-full bg-destructive text-destructive-foreground flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity shadow"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
                <div className="flex gap-2 justify-center mb-2">
                  {[card.subject, card.object, card.verb].map((w, i) => (
                    <img key={i} src={w.imageUrl} alt={w.text} className="w-16 h-16 object-cover rounded-lg" />
                  ))}
                </div>
                <p className="text-center font-bold text-sm">{card.sentence}</p>
              </div>
            ))}
          </div>

          {/* Hidden print area */}
          <div className="overflow-hidden" style={{ height: 0 }}>
            <div
              ref={printRef}
              style={{
                display: 'grid',
                gridTemplateColumns: `repeat(${columns}, 1fr)`,
                gap: '16px',
                padding: '24px',
                backgroundColor: '#ffffff',
                width: '800px',
              }}
            >
              {cards.map(card => (
                <div key={card.id} style={{ border: '1px solid #e5e7eb', borderRadius: '12px', padding: '12px', background: '#fff' }}>
                  <div style={{ display: 'flex', gap: '8px', justifyContent: 'center', marginBottom: '8px' }}>
                    {[card.subject, card.object, card.verb].map((w, i) => (
                      <img key={i} src={w.imageUrl} alt={w.text} style={{ width: '80px', height: '80px', objectFit: 'cover', borderRadius: '8px' }} />
                    ))}
                  </div>
                  <p style={{ textAlign: 'center', fontWeight: 700, fontSize: '16px', fontFamily: 'Noto Sans KR, sans-serif' }}>{card.sentence}</p>
                </div>
              ))}
            </div>
          </div>
        </>
      )}
    </div>
  );
}
