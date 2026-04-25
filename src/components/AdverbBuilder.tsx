import { useState, useRef } from 'react';
import { RotateCcw, Plus, Sparkles, ChevronDown } from 'lucide-react';
import { adverbGroups } from '@/lib/sampleDataAdverb';

export interface AdverbCard {
  id: string;
  sentence: string;
  imageUrl?: string;
}

interface Props {
  onAddCard: (card: Omit<AdverbCard, 'id'>) => void;
}

const groupedByCategory = adverbGroups.reduce<Record<string, typeof adverbGroups>>((acc, g) => {
  if (!acc[g.category]) acc[g.category] = [];
  acc[g.category].push(g);
  return acc;
}, {});

function parseValue(val: string) {
  const parts = val.split(':');
  return { type: parts[0] as 'group' | 'item' | 'groupcard', groupId: parts[1], itemIdx: Number(parts[2] ?? 0) };
}

export default function AdverbBuilder({ onAddCard }: Props) {
  const [selected, setSelected] = useState('');
  const [pairMode, setPairMode] = useState(false);
  const selectRef = useRef<HTMLSelectElement>(null);

  const selectedGroup = (() => {
    if (!selected) return null;
    const { groupId } = parseValue(selected);
    return adverbGroups.find(g => g.id === groupId) ?? null;
  })();

  const addCount = pairMode && selectedGroup
    ? selectedGroup.items.length + (selectedGroup.groupCard ? 1 : 0)
    : 1;

  const handleAdd = () => {
    if (!selected) return;
    const { type, groupId, itemIdx } = parseValue(selected);
    const group = adverbGroups.find(g => g.id === groupId);
    if (!group) return;

    if (type === 'groupcard') {
      if (!group.groupCard) return;
      onAddCard({ sentence: group.groupCard.label, imageUrl: group.groupCard.imageUrl });
    } else if (type === 'group' && pairMode) {
      group.items.forEach(item =>
        onAddCard({ sentence: `${item.adverb} ${item.verb}`, imageUrl: item.imageUrl })
      );
      if (group.groupCard) {
        onAddCard({ sentence: group.groupCard.label, imageUrl: group.groupCard.imageUrl });
      }
    } else {
      const item = group.items[itemIdx];
      if (!item) return;
      onAddCard({ sentence: `${item.adverb} ${item.verb}`, imageUrl: item.imageUrl });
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
            🔁 그룹 선택
          </button>
        </div>

        <div className="relative">
          <select
            ref={selectRef}
            value={selected}
            onChange={e => setSelected(e.target.value)}
            className="w-full rounded-2xl border-2 border-primary/30 bg-card px-4 py-3 text-base font-medium focus:outline-none focus:ring-3 focus:ring-primary/30 appearance-none cursor-pointer transition-all hover:border-primary/40"
          >
            <option value="">선택하세요</option>
            {Object.entries(groupedByCategory).map(([category, groups]) => [
              <option key={`sep-${category}`} disabled>── {category} ──</option>,
              ...(pairMode
                ? groups.map(g => (
                    <option key={`group:${g.id}`} value={`group:${g.id}`}>
                      {g.items.map(i => i.adverb).join(' / ')}
                    </option>
                  ))
                : groups.flatMap(g => [
                    ...g.items.map((item, idx) => (
                      <option key={`item:${g.id}:${idx}`} value={`item:${g.id}:${idx}`}>
                        {item.adverb} {item.verb}
                      </option>
                    )),
                    ...(g.groupCard ? [
                      <option key={`groupcard:${g.id}`} value={`groupcard:${g.id}`}>
                        {g.groupCard.label}
                      </option>
                    ] : []),
                  ])
              ),
            ])}
          </select>
          {/* 드롭다운 열기 화살표 */}
          <ChevronDown className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
        </div>


      </div>

      <button
        onClick={handleAdd}
        disabled={!selected}
        className="w-full flex items-center justify-center gap-2 rounded-2xl bg-primary text-primary-foreground py-4 text-lg font-bold disabled:opacity-30 btn-puffy"
      >
        <Plus className="w-6 h-6" />
        {pairMode && addCount > 1 ? `그룹으로 추가하기! (${addCount}장)` : '카드 추가하기!'}
      </button>
    </div>
  );
}
