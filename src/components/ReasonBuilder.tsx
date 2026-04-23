import { useMemo, useState } from 'react';
import { ReasonWord, ReasonLink } from '@/lib/sampleDataReason';

export interface ReasonTextCard {
  id: string;
  subject: ReasonWord;
  reason: ReasonWord;
  result: ReasonWord;
  sentence: string;
}

interface ReasonBuilderProps {
  words: ReasonWord[];
  links: ReasonLink[];
  onAddCard: (card: Omit<ReasonTextCard, 'id'>) => void;
}

const labelColors = {
  subject: 'bg-[hsl(var(--kiddy-blue))]',
  reason: 'bg-[hsl(var(--kiddy-orange))]',
  result: 'bg-[hsl(var(--kiddy-green))]',
};

export default function ReasonBuilder({ words, links, onAddCard }: ReasonBuilderProps) {
  const [subjectId, setSubjectId] = useState('');
  const [reasonId, setReasonId] = useState('');
  const [resultId, setResultId] = useState('');

  const subjects = useMemo(() => words.filter(w => w.category === 'subject'), [words]);
  const reasons = useMemo(() => words.filter(w => w.category === 'reason'), [words]);
  const results = useMemo(() => words.filter(w => w.category === 'result'), [words]);

  const availableSubjectIds = useMemo(() => {
    return new Set(
      links
        .filter(l => (!reasonId || l.reasonId === reasonId) && (!resultId || l.resultId === resultId))
        .map(l => l.subjectId),
    );
  }, [links, reasonId, resultId]);

  const availableReasonIds = useMemo(() => {
    return new Set(
      links
        .filter(l => (!subjectId || l.subjectId === subjectId) && (!resultId || l.resultId === resultId))
        .map(l => l.reasonId),
    );
  }, [links, subjectId, resultId]);

  const availableResultIds = useMemo(() => {
    return new Set(
      links
        .filter(l => (!subjectId || l.subjectId === subjectId) && (!reasonId || l.reasonId === reasonId))
        .map(l => l.resultId),
    );
  }, [links, subjectId, reasonId]);

  const countForWord = (wordId: string, category: 'subject' | 'reason' | 'result') => {
    return links.filter(l => {
      if (category === 'subject') return l.subjectId === wordId;
      if (category === 'reason') return l.reasonId === wordId;
      return l.resultId === wordId;
    }).length;
  };

  const handleSubjectChange = (id: string) => {
    setSubjectId(id);
    if (reasonId && !links.some(l => l.subjectId === id && l.reasonId === reasonId)) setReasonId('');
    if (resultId && !links.some(l => l.subjectId === id && l.resultId === resultId)) setResultId('');
  };
  const handleReasonChange = (id: string) => {
    setReasonId(id);
    if (subjectId && !links.some(l => l.subjectId === subjectId && l.reasonId === id)) setSubjectId('');
    if (resultId && !links.some(l => l.reasonId === id && l.resultId === resultId)) setResultId('');
  };
  const handleResultChange = (id: string) => {
    setResultId(id);
    if (subjectId && !links.some(l => l.subjectId === subjectId && l.resultId === id)) setSubjectId('');
    if (reasonId && !links.some(l => l.reasonId === reasonId && l.resultId === id)) setReasonId('');
  };

  const valid = subjectId && reasonId && resultId &&
    links.some(l => l.subjectId === subjectId && l.reasonId === reasonId && l.resultId === resultId);

  const handleAdd = () => {
    if (!valid) return;
    const subject = subjects.find(w => w.id === subjectId)!;
    const reason = reasons.find(w => w.id === reasonId)!;
    const result = results.find(w => w.id === resultId)!;
    const sentence = `${subject.text} ${reason.text} ${result.text}`;
    onAddCard({ subject, reason, result, sentence });
  };

  const handleClear = () => {
    setSubjectId(''); setReasonId(''); setResultId('');
  };

  return (
    <div className="rounded-2xl border-2 border-primary/20 bg-card p-4 sm:p-6 card-shadow">
      <div className="grid gap-4 sm:grid-cols-3">
        {/* 주어 */}
        <div>
          <label className={`inline-block px-3 py-1 rounded-full text-white text-xs font-bold mb-2 ${labelColors.subject}`}>누가 👤</label>
          <select
            value={subjectId}
            onChange={e => handleSubjectChange(e.target.value)}
            className="w-full rounded-2xl border-2 bg-card px-3 py-3 text-base font-medium focus:outline-none focus:ring-2 focus:ring-primary/30"
          >
            <option value="">선택하세요</option>
            {subjects.map(w => {
              const disabled = (reasonId || resultId) && !availableSubjectIds.has(w.id);
              return (
                <option key={w.id} value={w.id} disabled={!!disabled}>
                  {w.text} ({countForWord(w.id, 'subject')})
                </option>
              );
            })}
          </select>
        </div>

        {/* ~느라 */}
        <div>
          <label className={`inline-block px-3 py-1 rounded-full text-white text-xs font-bold mb-2 ${labelColors.reason}`}>~느라 💭</label>
          <select
            value={reasonId}
            onChange={e => handleReasonChange(e.target.value)}
            className="w-full rounded-2xl border-2 bg-card px-3 py-3 text-base font-medium focus:outline-none focus:ring-2 focus:ring-primary/30"
          >
            <option value="">선택하세요</option>
            {reasons.map(w => {
              const disabled = (subjectId || resultId) && !availableReasonIds.has(w.id);
              return (
                <option key={w.id} value={w.id} disabled={!!disabled}>
                  {w.text} ({countForWord(w.id, 'reason')})
                </option>
              );
            })}
          </select>
        </div>

        {/* ~해요 */}
        <div>
          <label className={`inline-block px-3 py-1 rounded-full text-white text-xs font-bold mb-2 ${labelColors.result}`}>~해요 ✨</label>
          <select
            value={resultId}
            onChange={e => handleResultChange(e.target.value)}
            className="w-full rounded-2xl border-2 bg-card px-3 py-3 text-base font-medium focus:outline-none focus:ring-2 focus:ring-primary/30"
          >
            <option value="">선택하세요</option>
            {results.map(w => {
              const disabled = (subjectId || reasonId) && !availableResultIds.has(w.id);
              return (
                <option key={w.id} value={w.id} disabled={!!disabled}>
                  {w.text} ({countForWord(w.id, 'result')})
                </option>
              );
            })}
          </select>
        </div>
      </div>

      <div className="flex gap-3 mt-5 flex-wrap">
        <button
          onClick={handleAdd}
          disabled={!valid}
          className="flex-1 min-w-[140px] px-5 py-3 rounded-2xl bg-primary text-primary-foreground font-bold disabled:opacity-40 btn-puffy"
        >
          + 카드 추가
        </button>
        <button
          onClick={handleClear}
          className="px-5 py-3 rounded-2xl border-2 border-primary/20 bg-card font-bold btn-puffy"
        >
          전체 초기화
        </button>
      </div>
    </div>
  );
}
