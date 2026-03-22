import { useState } from 'react';
import { Plus } from 'lucide-react';
import { WordItem, SentenceCard } from '@/lib/cardStore';

interface SentenceBuilderProps {
  words: WordItem[];
  onAddCard: (card: Omit<SentenceCard, 'id'>) => void;
}

export default function SentenceBuilder({ words, onAddCard }: SentenceBuilderProps) {
  const [subjectId, setSubjectId] = useState('');
  const [objectId, setObjectId] = useState('');
  const [verbId, setVerbId] = useState('');

  const subjects = words.filter(w => w.category === 'subject');
  const objects = words.filter(w => w.category === 'object');
  const allVerbs = words.filter(w => w.category === 'verb');

  // 목적어가 선택되면 해당 목적어에 연결된 동사만 표시
  const verbs = objectId
    ? allVerbs.filter(v => (v.linkedObjectIds || []).includes(objectId))
    : allVerbs;

  const subject = subjects.find(w => w.id === subjectId);
  const object = objects.find(w => w.id === objectId);
  const verb = verbs.find(w => w.id === verbId);

  const canAdd = subject && object && verb;

  const handleAdd = () => {
    if (!subject || !object || !verb) return;
    const sentence = `${subject.text} ${object.text} ${verb.text}`;
    onAddCard({ subject, object, verb, sentence });
  };

  const selectClass = "w-full rounded-lg border bg-background px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-ring appearance-none cursor-pointer";

  return (
    <div className="rounded-xl border bg-card p-5 card-shadow">
      <h2 className="font-bold text-lg mb-4">문장 만들기</h2>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mb-4">
        <div>
          <label className="text-xs font-semibold text-muted-foreground mb-1 block">주어 (누가)</label>
          <select value={subjectId} onChange={e => setSubjectId(e.target.value)} className={selectClass}>
            <option value="">선택하세요</option>
            {subjects.map(w => <option key={w.id} value={w.id}>{w.text}</option>)}
          </select>
        </div>
        <div>
          <label className="text-xs font-semibold text-muted-foreground mb-1 block">목적어 (무엇을)</label>
          <select value={objectId} onChange={e => { setObjectId(e.target.value); setVerbId(''); }} className={selectClass}>
            <option value="">선택하세요</option>
            {objects.map(w => <option key={w.id} value={w.id}>{w.text}</option>)}
          </select>
        </div>
        <div>
          <label className="text-xs font-semibold text-muted-foreground mb-1 block">동사 (어떻게)</label>
          <select value={verbId} onChange={e => setVerbId(e.target.value)} className={selectClass}>
            <option value="">선택하세요</option>
            {verbs.map(w => <option key={w.id} value={w.id}>{w.text}</option>)}
          </select>
        </div>
      </div>

      {/* Preview */}
      {canAdd && (
        <div className="mb-4 p-4 rounded-xl bg-muted flex flex-col items-center gap-3">
          <div className="flex gap-3 items-end">
            {[subject, object, verb].map((w, i) => (
              <div key={i} className="flex flex-col items-center gap-1">
                <img src={w.imageUrl} alt={w.text} className="w-20 h-20 object-cover rounded-lg card-shadow" />
                <span className="text-sm font-semibold">{w.text}</span>
              </div>
            ))}
          </div>
          <p className="text-base font-bold mt-1">{subject.text} {object.text} {verb.text}</p>
        </div>
      )}

      <button
        onClick={handleAdd}
        disabled={!canAdd}
        className="w-full flex items-center justify-center gap-2 rounded-xl bg-primary text-primary-foreground py-3 font-semibold disabled:opacity-40 hover:opacity-90 transition-opacity active:scale-[0.98]"
      >
        <Plus className="w-5 h-5" />
        카드 추가
      </button>
    </div>
  );
}
