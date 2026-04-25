import { useState } from 'react';
import { RotateCcw, Plus, Sparkles } from 'lucide-react';
import { adverbPairs, adverbSingles } from '@/lib/sampleDataAdverb';

export interface AdverbCard {
  id: string;
  sentence: string;
  imageUrl?: string;
}

interface Props {
  onAddCard: (card: Omit<AdverbCard, 'id'>) => void;
}

// 카테고리별로 묶기
const groupedPairs = adverbPairs.reduce<Record<string, typeof adverbPairs>>((acc, pair) => {
  if (!acc[pair.category]) acc[pair.category] = [];
  acc[pair.category].push(pair);
  return acc;
}, {});

// 선택값 형식: "pair:pairId[:left|right]" 또는 "single:singleId"
function parseValue(val: string) {
  const parts = val.split(':');
  return { type: parts[0] as 'pair' | 'single', id: parts[1], side: (parts[2] ?? null) as 'left' | 'right' | null };
}

export default function AdverbBuilder({ onAddCard }: Props) {
  const [selected, setSelected] = useState('');
  const [pairMode, setPairMode] = useState(false);

  // 쌍 모드에서 선택된 pair의 총 추가 카드 수 계산
  const pairAddCount = (() => {
    if (!selected || !pairMode) return 2;
    const { type, id } = parseValue(selected);
    if (type === 'single') return 1;
    const pair = adverbPairs.find(p => p.id === id);
    if (!pair) return 2;
    return 2 + adverbSingles.filter(s => s.category === pair.category).length;
  })();

  const handleAdd = () => {
    if (!selected) return;
    const { type, id, side } = parseValue(selected);

    if (type === 'single') {
      const s = adverbSingles.find(s => s.id === id);
      if (!s) return;
      onAddCard({ sentence: `${s.adverb} ${s.verb}`, imageUrl: s.imageUrl });
    } else {
      const pair = adverbPairs.find(p => p.id === id);
      if (!pair) return;
      if (pairMode) {
        onAddCard({ sentence: `${pair.leftAdverb} ${pair.verb}`, imageUrl: pair.leftImageUrl });
        onAddCard({ sentence: `${pair.rightAdverb} ${pair.verb}`, imageUrl: pair.rightImageUrl });
        // 같은 카테고리의 단독 부사도 함께 추가
        adverbSingles
          .filter(s => s.category === pair.category)
          .forEach(s => onAddCard({ sentence: `${s.adverb} ${s.verb}`, imageUrl: s.imageUrl }));
      } else {
        const adverb = side === 'left' ? pair.leftAdverb : pair.rightAdverb;
        const imageUrl = side === 'left' ? pair.leftImageUrl : pair.rightImageUrl;
        onAddCard({ sentence: `${adverb} ${pair.verb}`, imageUrl });
      }
    }
    setSelected('');
  };

  return (
    <div className="rounded-2xl border-2 border-primary/15 bg-card p-6 card-shadow">
      <div className="flex items-center justify-between mb-5">
        <h2 className="font-bold text-xl flex items-center gap-2">
          <Sparkles className="w-5 h-5 text-primary" />
          부사 카드 만들기
        </h2>
        {selected && (
          <button
            type="button"
            onClick={() => setSelected('')}
            className="flex items-center gap-1.5 px-4 py-2 rounded-full bg-[hsl(var(--kiddy-blue))]/15 text-[hsl(var(--kiddy-blue))] font-bold text-sm hover:bg-[hsl(var(--kiddy-blue))]/25 transition-colors btn-puffy"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            초기화
          </button>
        )}
      </div>

      <div className="mb-5">
        <div className="flex items-center justify-between mb-2">
          <label className="text-sm font-bold px-3 py-1 rounded-full inline-flex bg-primary/10 text-primary">
            부사 💨
          </label>
          <button
            type="button"
            onClick={() => { setPairMode(v => !v); setSelected(''); }}
            className={`flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold transition-colors btn-puffy
              ${pairMode
                ? 'bg-primary text-primary-foreground'
                : 'bg-muted text-muted-foreground hover:bg-primary/10 hover:text-primary'
              }`}
          >
            🔁 쌍으로 추가
          </button>
        </div>
        <select
          value={selected}
          onChange={e => setSelected(e.target.value)}
          className="w-full rounded-2xl border-2 border-primary/30 bg-card px-4 py-3 text-base font-medium focus:outline-none focus:ring-3 focus:ring-primary/30 appearance-none cursor-pointer transition-all hover:border-primary/40"
        >
          <option value="">선택하세요</option>
          {Object.entries(groupedPairs).map(([category, pairs]) => (
            <optgroup key={category} label={`── ${category} ──`}>
              {pairMode
                ? pairs.map(pair => (
                    <option key={`pair:${pair.id}`} value={`pair:${pair.id}`}>
                      {pair.leftAdverb} ↔ {pair.rightAdverb} {pair.verb}
                    </option>
                  ))
                : pairs.map(pair => (
                    <>
                      <option key={`pair:${pair.id}:left`} value={`pair:${pair.id}:left`}>
                        {pair.leftAdverb} {pair.verb}
                      </option>
                      <option key={`pair:${pair.id}:right`} value={`pair:${pair.id}:right`}>
                        {pair.rightAdverb} {pair.verb}
                      </option>
                    </>
                  ))
              }
              {adverbSingles.filter(s => s.category === category).map(s => (
                <option key={`single:${s.id}`} value={`single:${s.id}`}>
                  {s.adverb} {s.verb}
                </option>
              ))}
            </optgroup>
          ))}
        </select>
      </div>

      <button
        onClick={handleAdd}
        disabled={!selected}
        className="w-full flex items-center justify-center gap-2 rounded-2xl bg-primary text-primary-foreground py-4 text-lg font-bold disabled:opacity-30 btn-puffy"
      >
        <Plus className="w-6 h-6" />
        {pairMode ? `쌍으로 추가하기! (${pairAddCount}장)` : '카드 추가하기!'}
      </button>
    </div>
  );
}
