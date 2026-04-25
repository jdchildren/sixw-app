import { useMemo, useState } from 'react';
import { RotateCcw, Plus, Sparkles } from 'lucide-react';
import { ReasonWord, ReasonLink } from '@/lib/sampleDataReason';

export interface ReasonCard {
  id: string;
  subject: ReasonWord;
  reason: ReasonWord;
  result: ReasonWord;
  sentence: string;
  imageUrl?: string;
}

interface ReasonBuilderProps {
  words: ReasonWord[];
  links: ReasonLink[];
  onAddCard: (card: Omit<ReasonCard, 'id'>) => void;
}

const labelColors = [
  { bg: 'bg-primary/10', text: 'text-primary', border: 'border-primary/30' },
  { bg: 'bg-accent/10', text: 'text-accent', border: 'border-accent/30' },
  { bg: 'bg-secondary', text: 'text-secondary-foreground', border: 'border-secondary-foreground/20' },
];

export default function ReasonBuilder({ words, links, onAddCard }: ReasonBuilderProps) {
  const [subjectId, setSubjectId] = useState('');
  const [reasonId, setReasonId] = useState('');
  const [resultId, setResultId] = useState('');

  const availableSubjectIds = useMemo(() => new Set(
    links.filter(l => (!reasonId || l.reasonId === reasonId) && (!resultId || l.resultId === resultId)).map(l => l.subjectId)
  ), [links, reasonId, resultId]);

  const availableReasonIds = useMemo(() => new Set(
    links.filter(l => (!subjectId || l.subjectId === subjectId) && (!resultId || l.resultId === resultId)).map(l => l.reasonId)
  ), [links, subjectId, resultId]);

  const availableResultIds = useMemo(() => new Set(
    links.filter(l => (!subjectId || l.subjectId === subjectId) && (!reasonId || l.reasonId === reasonId)).map(l => l.resultId)
  ), [links, subjectId, reasonId]);

  const countForWord = (wordId: string, category: 'subject' | 'reason' | 'result') => {
    return links.filter(l => {
      if (category === 'subject') return l.subjectId === wordId && (!reasonId || l.reasonId === reasonId) && (!resultId || l.resultId === resultId);
      if (category === 'reason') return l.reasonId === wordId && (!subjectId || l.subjectId === subjectId) && (!resultId || l.resultId === resultId);
      return l.resultId === wordId && (!subjectId || l.subjectId === subjectId) && (!reasonId || l.reasonId === reasonId);
    }).length;
  };

  const subjects = words.filter(w => w.category === 'subject' && availableSubjectIds.has(w.id)).sort((a, b) => a.text.localeCompare(b.text, 'ko'));
  const reasons = words.filter(w => w.category === 'reason' && availableReasonIds.has(w.id)).sort((a, b) => a.text.localeCompare(b.text, 'ko'));
  const results = words.filter(w => w.category === 'result' && availableResultIds.has(w.id)).sort((a, b) => a.text.localeCompare(b.text, 'ko'));

  const subject = words.find(w => w.id === subjectId);
  const reason = words.find(w => w.id === reasonId);
  const result = words.find(w => w.id === resultId);

  const matchedLink = subjectId && reasonId && resultId
    ? links.find(l => l.subjectId === subjectId && l.reasonId === reasonId && l.resultId === resultId)
    : undefined;

  const canAdd = !!(subject && reason && result && matchedLink);

  const handleChange = (field: 'subject' | 'reason' | 'result', id: string) => {
    const next = {
      subjectId: field === 'subject' ? id : subjectId,
      reasonId: field === 'reason' ? id : reasonId,
      resultId: field === 'result' ? id : resultId,
    };

    const valid = links.filter(l =>
      (!next.subjectId || l.subjectId === next.subjectId) &&
      (!next.reasonId || l.reasonId === next.reasonId) &&
      (!next.resultId || l.resultId === next.resultId)
    );

    const validSubjects = new Set(valid.map(l => l.subjectId));
    const validReasons = new Set(valid.map(l => l.reasonId));
    const validResults = new Set(valid.map(l => l.resultId));

    if (next.subjectId && !validSubjects.has(next.subjectId) && field !== 'subject') next.subjectId = '';
    if (next.reasonId && !validReasons.has(next.reasonId) && field !== 'reason') next.reasonId = '';
    if (next.resultId && !validResults.has(next.resultId) && field !== 'result') next.resultId = '';

    setSubjectId(next.subjectId);
    setReasonId(next.reasonId);
    setResultId(next.resultId);
  };

  const handleAdd = () => {
    if (!subject || !reason || !result || !matchedLink) return;

    onAddCard({
      subject,
      reason,
      result,
      sentence: `${subject.text} ${reason.text}\n${result.text}`,
      imageUrl: matchedLink.imageUrl,
    });

    setResultId('');
  };

  const selectClass = 'w-full rounded-2xl border-2 bg-card px-4 py-3 text-base font-medium focus:outline-none focus:ring-3 focus:ring-primary/30 appearance-none cursor-pointer transition-all hover:border-primary/40';

  return (
    <div className="rounded-2xl border-2 border-primary/15 bg-card p-6 card-shadow">
      <div className="flex items-center justify-between mb-5">
        <h2 className="font-bold text-xl flex items-center gap-2">
          <Sparkles className="w-5 h-5 text-primary" />
          문장 만들기
        </h2>
        {(subjectId || reasonId || resultId) && (
          <button
            type="button"
            onClick={() => { setSubjectId(''); setReasonId(''); setResultId(''); }}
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
          { label: '~느라 💭', value: reasonId, options: reasons, field: 'reason' as const, color: labelColors[1] },
          { label: '~해요 ✨', value: resultId, options: results, field: 'result' as const, color: labelColors[2] },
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
                    {field === 'result' ? w.text : `${w.text} (${count})`}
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
