import { useState, useRef, useEffect } from 'react';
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

interface DropdownOption {
  value: string;
  label: string;
  isHeader?: boolean;
}

export default function AdverbBuilder({ onAddCard }: Props) {
  const [selected, setSelected] = useState('');
  const [pairMode, setPairMode] = useState(false);
  const [open, setOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  // 바깥 클릭 시 닫기
  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    document.addEventListener('mousedown', handler);
    return () => document.removeEventListener('mousedown', handler);
  }, []);

  const options: DropdownOption[] = [];
  Object.entries(groupedByCategory).forEach(([category, groups]) => {
    options.push({ value: `__sep__${category}`, label: `── ${category} ──`, isHeader: true });
    if (pairMode) {
      groups.forEach(g => {
        options.push({ value: `group:${g.id}`, label: g.items.map(i => i.adverb).join(' / ') });
      });
    } else {
      groups.forEach(g => {
        g.items.forEach((item, idx) => {
          options.push({ value: `item:${g.id}:${idx}`, label: `${item.adverb} ${item.verb}` });
        });
        if (g.groupCard) {
          options.push({ value: `groupcard:${g.id}`, label: g.groupCard.label });
        }
      });
    }
  });

  const selectedLabel = options.find(o => o.value === selected)?.label ?? '선택하세요';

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
            onClick={() => { setPairMode(v => !v); setSelected(''); setOpen(false); }}
            className={`flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold transition-colors btn-puffy
              ${pairMode
                ? 'bg-primary text-primary-foreground'
                : 'bg-muted text-muted-foreground hover:bg-primary/10 hover:text-primary'
              }`}
          >
            🔁 그룹 선택
          </button>
        </div>

        {/* 커스텀 드롭다운 */}
        <div ref={dropdownRef} className="relative">
          <button
            type="button"
            onClick={() => setOpen(v => !v)}
            className="w-full rounded-2xl border-2 border-primary/30 bg-card px-4 py-3 text-base font-medium text-left flex items-center justify-between hover:border-primary/50 transition-colors"
          >
            <span className={selected ? 'text-foreground' : 'text-muted-foreground'}>
              {selectedLabel}
            </span>
            <ChevronDown className={`w-4 h-4 text-muted-foreground transition-transform ${open ? 'rotate-180' : ''}`} />
          </button>

          {open && (
            <div className="absolute z-50 w-full mt-1 rounded-2xl border-2 border-primary/20 bg-card shadow-lg overflow-hidden">
              <div
                className="overflow-y-scroll max-h-60 py-1"
                style={{
                  scrollbarWidth: 'thin',
                  scrollbarColor: 'hsl(var(--primary) / 0.4) transparent',
                }}
              >
                {options.map(opt =>
                  opt.isHeader ? (
                    <div
                      key={opt.value}
                      className="px-4 py-1.5 text-xs font-bold text-muted-foreground/70 select-none"
                    >
                      {opt.label}
                    </div>
                  ) : (
                    <button
                      key={opt.value}
                      type="button"
                      onClick={() => { setSelected(opt.value); setOpen(false); }}
                      className={`w-full text-left px-5 py-2.5 text-sm font-medium hover:bg-primary/8 transition-colors
                        ${selected === opt.value ? 'bg-primary/10 text-primary font-bold' : 'text-foreground'}
                      `}
                    >
                      {opt.label}
                    </button>
                  )
                )}
              </div>
            </div>
          )}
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
