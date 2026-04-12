import { useState } from 'react';
import { RotateCcw, Plus, Sparkles } from 'lucide-react';
import { SimultaneousWord, SimultaneousLink } from '@/lib/sampleDataSimultaneous';

export interface SimultaneousCard {
  id: string;
  whileWord: SimultaneousWord;
  action: SimultaneousWord;
  sentence: string;
  imageUrl: string;
}

interface SimultaneousBuilderProps {
  words: SimultaneousWord[];
  links: SimultaneousLink[];
  onAddCard: (card: Omit<SimultaneousCard, 'id'>) => void;
}

const labelColors = [
  { bg: 'bg-primary/10', text: 'text-primary', border: 'border-primary/30' },
  { bg: 'bg-accent/10', text: 'text-accent', border: 'border-accent/30' },
];

export default function SimultaneousBuilder({ words, links, onAddCard }: SimultaneousBuilderProps) {
  const [whileId, setWhileId] = useState('');
  const [actionId, setActionId] = useState('');

  const availableWhileIds = new Set(
    links.filter(l => !actionId || l.actionId === actionId).map(l => l.whileId)
  );
  const availableActionIds = new Set(
    links.filter(l => !whileId || l.whileId === whileId).map(l => l.actionId)
  );

  const countForWord = (wordId: string, category: 'while' | 'action') => {
    return links.filter(l => {
      if (category === 'while') return l.whileId === wordId && (!actionId || l.actionId === actionId);
      return l.actionId === wordId && (!whileId || l.whileId === whileId);
    }).length;
  };

  const whiles = words.filter(w => w.category === 'while' && availableWhileIds.has(w.id)).sort((a, b) => a.text.localeCompare(b.text, 'ko'));
  const actions = words.filter(w => w.category === 'action' && availableActionIds.has(w.id)).sort((a, b) => a.text.localeCompare(b.text, 'ko'));

  const whileWord = words.find(w => w.id === whileId);
  const action = words.find(w => w.id === actionId);

  const matchedLink = whileId && actionId
    ? links.find(l => l.whileId === whileId && l.actionId === actionId)
    : undefined;

  const canAdd = whileWord && action && matchedLink;

  const handleChange = (field: 'while' | 'action', id: string) => {
    if (field === 'while') {
      setWhileId(id);
      if (actionId) {
        const valid = links.some(l => l.whileId === id && l.actionId === actionId);
        if (!valid) setActionId('');
      }
    } else {
      setActionId(id);
      if (whileId) {
        const valid = links.some(l => l.whileId === whileId && l.actionId === id);
        if (!valid) setWhileId('');
      }
    }
  };

  const handleAdd = () => {
    if (!whileWord || !action || !matchedLink) return;
    const sentence = `${whileWord.text} ${action.text}`;
    onAddCard({ whileWord, action, sentence, imageUrl: matchedLink.imageUrl });
    setActionId('');
  };

  const selectClass = "w-full rounded-2xl border-2 bg-card px-4 py-3 text-base font-medium focus:outline-none focus:ring-3 focus:ring-primary/30 appearance-none cursor-pointer transition-all hover:border-primary/40";

  return (
    <div className="rounded-2xl border-2 border-primary/15 bg-card p-6 card-shadow">
      <div className="flex items-center justify-between mb-5">
        <h2 className="font-bold text-xl flex items-center gap-2">
          <Sparkles className="w-5 h-5 text-primary" />
          문장 만들기
        </h2>
        {(whileId || actionId) && (
          <button
            type="button"
            onClick={() => { setWhileId(''); setActionId(''); }}
            className="flex items-center gap-1.5 px-4 py-2 rounded-full bg-[hsl(var(--kiddy-blue))]/15 text-[hsl(var(--kiddy-blue))] font-bold text-sm hover:bg-[hsl(var(--kiddy-blue))]/25 transition-colors btn-puffy"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            전체 초기화
          </button>
        )}
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-5">
        {[
          { label: '~면서 🎵', value: whileId, options: whiles, field: 'while' as const, color: labelColors[0] },
          { label: '~해요 ✨', value: actionId, options: actions, field: 'action' as const, color: labelColors[1] },
        ].map(({ label, value, options, field, color }) => (
          <div key={field}>
            <label className={`text-sm font-bold mb-2 block px-3 py-1 rounded-full inline-flex ${color.bg} ${color.text}`}>
              {label}
            </label>
            <select
              value={value}
              onChange={e => handleChange(field, e.target.value)}
              className={`${selectClass} ${color.border}`}
            >
              <option value="">선택하세요</option>
              {options.map(w => {
                const count = countForWord(w.id, field);
                return <option key={w.id} value={w.id}>{w.text} ({count})</option>;
              })}
            </select>
          </div>
        ))}
      </div>

      <button
        onClick={handleAdd}
        disabled={!canAdd}
        className="w-full flex items-center justify-center gap-2 rounded-2xl bg-primary text-primary-foreground py-4 text-lg font-bold disabled:opacity-30 btn-puffy"
      >
        <Plus className="w-6 h-6" />
        카드 추가하기!
      </button>
    </div>
  );
}
