import { useState } from 'react';
import { RotateCcw, Plus, Sparkles } from 'lucide-react';
import { ConditionalWord, ConditionalLink } from '@/lib/sampleDataConditional';

export interface ConditionalCard {
  id: string;
  condition: ConditionalWord;
  action: ConditionalWord;
  sentence: string;
  imageUrl: string;
}

interface ConditionalBuilderProps {
  words: ConditionalWord[];
  links: ConditionalLink[];
  onAddCard: (card: Omit<ConditionalCard, 'id'>) => void;
}

const labelColors = [
  { bg: 'bg-primary/10', text: 'text-primary', border: 'border-primary/30' },
  { bg: 'bg-accent/10', text: 'text-accent', border: 'border-accent/30' },
];

export default function ConditionalBuilder({ words, links, onAddCard }: ConditionalBuilderProps) {
  const [conditionId, setConditionId] = useState('');
  const [actionId, setActionId] = useState('');

  const availableConditionIds = new Set(
    links.filter(l => !actionId || l.actionId === actionId).map(l => l.conditionId)
  );
  const availableActionIds = new Set(
    links.filter(l => !conditionId || l.conditionId === conditionId).map(l => l.actionId)
  );

  const countForWord = (wordId: string, category: 'condition' | 'action') => {
    return links.filter(l => {
      if (category === 'condition') return l.conditionId === wordId && (!actionId || l.actionId === actionId);
      return l.actionId === wordId && (!conditionId || l.conditionId === conditionId);
    }).length;
  };

  const conditions = words.filter(w => w.category === 'condition' && availableConditionIds.has(w.id)).sort((a, b) => a.text.localeCompare(b.text, 'ko'));
  const actions = words.filter(w => w.category === 'action' && availableActionIds.has(w.id)).sort((a, b) => a.text.localeCompare(b.text, 'ko'));

  const condition = words.find(w => w.id === conditionId);
  const action = words.find(w => w.id === actionId);

  const matchedLink = conditionId && actionId
    ? links.find(l => l.conditionId === conditionId && l.actionId === actionId)
    : undefined;

  const canAdd = condition && action && matchedLink;

  const handleChange = (field: 'condition' | 'action', id: string) => {
    if (field === 'condition') {
      setConditionId(id);
      if (actionId) {
        const valid = links.some(l => l.conditionId === id && l.actionId === actionId);
        if (!valid) setActionId('');
      }
    } else {
      setActionId(id);
      if (conditionId) {
        const valid = links.some(l => l.conditionId === conditionId && l.actionId === id);
        if (!valid) setConditionId('');
      }
    }
  };

  const handleAdd = () => {
    if (!condition || !action || !matchedLink) return;
    const sentence = `${condition.text} ${action.text}`;
    onAddCard({ condition, action, sentence, imageUrl: matchedLink.imageUrl });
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
        {(conditionId || actionId) && (
          <button
            type="button"
            onClick={() => { setConditionId(''); setActionId(''); }}
            className="flex items-center gap-1.5 px-4 py-2 rounded-full bg-[hsl(var(--kiddy-blue))]/15 text-[hsl(var(--kiddy-blue))] font-bold text-sm hover:bg-[hsl(var(--kiddy-blue))]/25 transition-colors btn-puffy"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            전체 초기화
          </button>
        )}
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-5">
        {[
          { label: '~면 🔮', value: conditionId, options: conditions, field: 'condition' as const, color: labelColors[0] },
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
