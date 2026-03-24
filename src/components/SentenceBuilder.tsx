import { useState } from 'react';
import { RotateCcw } from 'lucide-react';
import { Plus, Sparkles } from 'lucide-react';
import { WordItem, SentenceCard, SentenceLink } from '@/lib/cardStore';

interface SentenceBuilderProps {
  words: WordItem[];
  links: SentenceLink[];
  onAddCard: (card: Omit<SentenceCard, 'id'>) => void;
  categoryLabels?: { subject?: string; object?: string; verb?: string };
}

const labelColors = [
  { bg: 'bg-primary/10', text: 'text-primary', border: 'border-primary/30' },
  { bg: 'bg-accent/10', text: 'text-accent', border: 'border-accent/30' },
  { bg: 'bg-secondary', text: 'text-secondary-foreground', border: 'border-secondary-foreground/20' },
];

export default function SentenceBuilder({ words, links, onAddCard, categoryLabels }: SentenceBuilderProps) {
  const [subjectId, setSubjectId] = useState('');
  const [objectId, setObjectId] = useState('');
  const [verbId, setVerbId] = useState('');

  // 각 드롭다운의 선택지는 "다른 두 필드"의 선택값만으로 필터링
  const availableSubjectIds = new Set(
    links.filter(l => (!objectId || l.objectId === objectId) && (!verbId || l.verbId === verbId)).map(l => l.subjectId)
  );
  const availableObjectIds = new Set(
    links.filter(l => (!subjectId || l.subjectId === subjectId) && (!verbId || l.verbId === verbId)).map(l => l.objectId)
  );
  const availableVerbIds = new Set(
    links.filter(l => (!subjectId || l.subjectId === subjectId) && (!objectId || l.objectId === objectId)).map(l => l.verbId)
  );

  // Count available combinations for each word
  const countForWord = (wordId: string, category: 'subject' | 'object' | 'verb') => {
    return links.filter(l => {
      if (category === 'subject') return l.subjectId === wordId && (!objectId || l.objectId === objectId) && (!verbId || l.verbId === verbId);
      if (category === 'object') return l.objectId === wordId && (!subjectId || l.subjectId === subjectId) && (!verbId || l.verbId === verbId);
      return l.verbId === wordId && (!subjectId || l.subjectId === subjectId) && (!objectId || l.objectId === objectId);
    }).length;
  };

  const subjects = words.filter(w => w.category === 'subject' && availableSubjectIds.has(w.id)).sort((a, b) => a.text.localeCompare(b.text, 'ko'));
  const objects = words.filter(w => w.category === 'object' && availableObjectIds.has(w.id)).sort((a, b) => a.text.localeCompare(b.text, 'ko'));
  const verbs = words.filter(w => w.category === 'verb' && availableVerbIds.has(w.id)).sort((a, b) => a.text.localeCompare(b.text, 'ko'));

  const subject = words.find(w => w.id === subjectId);
  const object = words.find(w => w.id === objectId);
  const verb = words.find(w => w.id === verbId);

  const matchedLink = subjectId && objectId && verbId
    ? links.find(l => l.subjectId === subjectId && l.objectId === objectId && l.verbId === verbId)
    : undefined;

  const canAdd = subject && object && verb && matchedLink;

  const handleChange = (field: 'subject' | 'object' | 'verb', id: string) => {
    const next = {
      subjectId: field === 'subject' ? id : subjectId,
      objectId: field === 'object' ? id : objectId,
      verbId: field === 'verb' ? id : verbId,
    };

    const valid = links.filter(l =>
      (!next.subjectId || l.subjectId === next.subjectId) &&
      (!next.objectId || l.objectId === next.objectId) &&
      (!next.verbId || l.verbId === next.verbId)
    );

    const validSubjects = new Set(valid.map(l => l.subjectId));
    const validObjects = new Set(valid.map(l => l.objectId));
    const validVerbs = new Set(valid.map(l => l.verbId));

    if (next.subjectId && !validSubjects.has(next.subjectId) && field !== 'subject') next.subjectId = '';
    if (next.objectId && !validObjects.has(next.objectId) && field !== 'object') next.objectId = '';
    if (next.verbId && !validVerbs.has(next.verbId) && field !== 'verb') next.verbId = '';

    setSubjectId(next.subjectId);
    setObjectId(next.objectId);
    setVerbId(next.verbId);
  };

  const handleAdd = () => {
    if (!subject || !object || !verb || !matchedLink) return;
    const sentence = `${subject.text} ${object.text} ${verb.text}`;
    onAddCard({ subject, object, verb, sentence, imageUrl: matchedLink.imageUrl });
    setVerbId('');
  };

  const selectClass = "w-full rounded-2xl border-2 bg-card px-4 py-3 text-base font-medium focus:outline-none focus:ring-3 focus:ring-primary/30 appearance-none cursor-pointer transition-all hover:border-primary/40";

  const labels = [
    { label: '누가 👤', emoji: '👤' },
    { label: '무엇을 🍎', emoji: '🍎' },
    { label: '어떻게 ✋', emoji: '✋' },
  ];

  return (
    <div className="rounded-2xl border-2 border-primary/15 bg-card p-6 card-shadow">
      <div className="flex items-center justify-between mb-5">
        <h2 className="font-bold text-xl flex items-center gap-2">
          <Sparkles className="w-5 h-5 text-primary" />
          문장 만들기
        </h2>
        {(subjectId || objectId || verbId) && (
          <button
            type="button"
            onClick={() => { setSubjectId(''); setObjectId(''); setVerbId(''); }}
            className="flex items-center gap-1.5 px-4 py-2 rounded-full bg-[hsl(var(--kiddy-blue))]/15 text-[hsl(var(--kiddy-blue))] font-bold text-sm hover:bg-[hsl(var(--kiddy-blue))]/25 transition-colors btn-puffy"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            전체 초기화
          </button>
        )}
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-5">
        {[
          { label: categoryLabels?.subject || '누가 👤', value: subjectId, options: subjects, field: 'subject' as const, color: labelColors[0] },
          { label: categoryLabels?.object || '무엇을 🍎', value: objectId, options: objects, field: 'object' as const, color: labelColors[1] },
          { label: categoryLabels?.verb || '어떻게 ✋', value: verbId, options: verbs, field: 'verb' as const, color: labelColors[2] },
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
                return <option key={w.id} value={w.id}>{w.text}{field !== 'verb' ? ` (${count})` : ''}</option>;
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
