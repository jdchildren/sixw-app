import { useMemo, useState } from 'react';
import { RotateCcw, Plus, Sparkles } from 'lucide-react';
import { PurposeWord, PurposeLink } from '@/lib/sampleDataPurpose';

export interface PurposeCard {
  id: string;
  subject: PurposeWord;
  purpose: PurposeWord;
  action: PurposeWord;
  sentence: string;
  imageUrl?: string;
}

interface PurposeBuilderProps {
  words: PurposeWord[];
  links: PurposeLink[];
  onAddCard: (card: Omit<PurposeCard, 'id'>) => void;
}

const labelColors = [
  { bg: 'bg-primary/10', text: 'text-primary', border: 'border-primary/30' },
  { bg: 'bg-accent/10', text: 'text-accent', border: 'border-accent/30' },
  { bg: 'bg-secondary', text: 'text-secondary-foreground', border: 'border-secondary-foreground/20' },
];

export default function PurposeBuilder({ words, links, onAddCard }: PurposeBuilderProps) {
  const [subjectId, setSubjectId] = useState('');
  const [purposeId, setPurposeId] = useState('');
  const [actionId, setActionId] = useState('');

  const availableSubjectIds = useMemo(() => new Set(
    links.filter(l => (!purposeId || l.purposeId === purposeId) && (!actionId || l.actionId === actionId)).map(l => l.subjectId)
  ), [links, purposeId, actionId]);

  const availablePurposeIds = useMemo(() => new Set(
    links.filter(l => (!subjectId || l.subjectId === subjectId) && (!actionId || l.actionId === actionId)).map(l => l.purposeId)
  ), [links, subjectId, actionId]);

  const availableActionIds = useMemo(() => new Set(
    links.filter(l => (!subjectId || l.subjectId === subjectId) && (!purposeId || l.purposeId === purposeId)).map(l => l.actionId)
  ), [links, subjectId, purposeId]);

  const countForWord = (wordId: string, category: 'subject' | 'purpose' | 'action') => {
    return links.filter(l => {
      if (category === 'subject') return l.subjectId === wordId && (!purposeId || l.purposeId === purposeId) && (!actionId || l.actionId === actionId);
      if (category === 'purpose') return l.purposeId === wordId && (!subjectId || l.subjectId === subjectId) && (!actionId || l.actionId === actionId);
      return l.actionId === wordId && (!subjectId || l.subjectId === subjectId) && (!purposeId || l.purposeId === purposeId);
    }).length;
  };

  const subjects = words.filter(w => w.category === 'subject' && availableSubjectIds.has(w.id)).sort((a, b) => a.text.localeCompare(b.text, 'ko'));
  const purposes = words.filter(w => w.category === 'purpose' && availablePurposeIds.has(w.id)).sort((a, b) => a.text.localeCompare(b.text, 'ko'));
  const actions = words.filter(w => w.category === 'action' && availableActionIds.has(w.id)).sort((a, b) => a.text.localeCompare(b.text, 'ko'));

  const subject = words.find(w => w.id === subjectId);
  const purpose = words.find(w => w.id === purposeId);
  const action = words.find(w => w.id === actionId);

  const matchedLink = subjectId && purposeId && actionId
    ? links.find(l => l.subjectId === subjectId && l.purposeId === purposeId && l.actionId === actionId)
    : undefined;

  const canAdd = !!(subject && purpose && action && matchedLink);

  const handleChange = (field: 'subject' | 'purpose' | 'action', id: string) => {
    const next = {
      subjectId: field === 'subject' ? id : subjectId,
      purposeId: field === 'purpose' ? id : purposeId,
      actionId: field === 'action' ? id : actionId,
    };

    const valid = links.filter(l =>
      (!next.subjectId || l.subjectId === next.subjectId) &&
      (!next.purposeId || l.purposeId === next.purposeId) &&
      (!next.actionId || l.actionId === next.actionId)
    );

    const validSubjects = new Set(valid.map(l => l.subjectId));
    const validPurposes = new Set(valid.map(l => l.purposeId));
    const validActions = new Set(valid.map(l => l.actionId));

    if (next.subjectId && !validSubjects.has(next.subjectId) && field !== 'subject') next.subjectId = '';
    if (next.purposeId && !validPurposes.has(next.purposeId) && field !== 'purpose') next.purposeId = '';
    if (next.actionId && !validActions.has(next.actionId) && field !== 'action') next.actionId = '';

    setSubjectId(next.subjectId);
    setPurposeId(next.purposeId);
    setActionId(next.actionId);
  };

  const handleAdd = () => {
    if (!subject || !purpose || !action || !matchedLink) return;

    onAddCard({
      subject,
      purpose,
      action,
      sentence: `${subject.text} ${purpose.text}\n${action.text}`,
      imageUrl: matchedLink.imageUrl,
    });

    setActionId('');
  };

  const selectClass = 'w-full rounded-2xl border-2 bg-card px-4 py-3 text-base font-medium focus:outline-none focus:ring-3 focus:ring-primary/30 appearance-none cursor-pointer transition-all hover:border-primary/40';

  return (
    <div className="rounded-2xl border-2 border-primary/15 bg-card p-6 card-shadow">
      <div className="flex items-center justify-between mb-5">
        <h2 className="font-bold text-xl flex items-center gap-2">
          <Sparkles className="w-5 h-5 text-primary" />
          문장 만들기
        </h2>
        {(subjectId || purposeId || actionId) && (
          <button
            type="button"
            onClick={() => { setSubjectId(''); setPurposeId(''); setActionId(''); }}
            className="flex items-center gap-1.5 px-4 py-2 rounded-full bg-[hsl(var(--kiddy-blue))]/15 text-[hsl(var(--kiddy-blue))] font-bold text-sm hover:bg-[hsl(var(--kiddy-blue))]/25 transition-colors btn-puffy"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            전체 초기화
          </button>
        )}
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-5">
        {[
          { label: '누가 👤', value: subjectId, options: subjects, field: 'subject' as const, color: labelColors[0] },
          { label: '~하려고 🎯', value: purposeId, options: purposes, field: 'purpose' as const, color: labelColors[1] },
          { label: '~해요 ✨', value: actionId, options: actions, field: 'action' as const, color: labelColors[2] },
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
                return (
                  <option key={w.id} value={w.id}>
                    {field === 'action' ? w.text : `${w.text} (${count})`}
                  </option>
                );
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
