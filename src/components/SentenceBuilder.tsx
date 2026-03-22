import { useState } from 'react';
import { Plus } from 'lucide-react';
import { WordItem, SentenceCard, SentenceLink } from '@/lib/cardStore';

interface SentenceBuilderProps {
  words: WordItem[];
  links: SentenceLink[];
  onAddCard: (card: Omit<SentenceCard, 'id'>) => void;
}

export default function SentenceBuilder({ words, links, onAddCard }: SentenceBuilderProps) {
  const [subjectId, setSubjectId] = useState('');
  const [objectId, setObjectId] = useState('');
  const [verbId, setVerbId] = useState('');

  const subjects = words.filter(w => w.category === 'subject').sort((a, b) => a.text.localeCompare(b.text, 'ko'));

  // 주어 선택 시 → 해당 주어에 연결된 목적어만 (가나다순)
  const availableObjectIds = subjectId
    ? [...new Set(links.filter(l => l.subjectId === subjectId).map(l => l.objectId))]
    : [];
  const objects = words.filter(w => w.category === 'object' && availableObjectIds.includes(w.id)).sort((a, b) => a.text.localeCompare(b.text, 'ko'));

  // 주어+목적어 선택 시 → 해당 조합에 연결된 동사만
  const availableVerbIds = subjectId && objectId
    ? [...new Set(links.filter(l => l.subjectId === subjectId && l.objectId === objectId).map(l => l.verbId))]
    : [];
  const verbs = words.filter(w => w.category === 'verb' && availableVerbIds.includes(w.id)).sort((a, b) => a.text.localeCompare(b.text, 'ko'));

  const subject = subjects.find(w => w.id === subjectId);
  const object = objects.find(w => w.id === objectId);
  const verb = verbs.find(w => w.id === verbId);

  const canAdd = subject && object && verb;

  const handleSubjectChange = (id: string) => {
    setSubjectId(id);
    setObjectId('');
    setVerbId('');
  };

  const handleObjectChange = (id: string) => {
    setObjectId(id);
    setVerbId('');
  };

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
          <select value={subjectId} onChange={e => handleSubjectChange(e.target.value)} className={selectClass}>
            <option value="">선택하세요</option>
            {subjects.map(w => <option key={w.id} value={w.id}>{w.text}</option>)}
          </select>
        </div>
        <div>
          <label className="text-xs font-semibold text-muted-foreground mb-1 block">목적어 (무엇을)</label>
          <select value={objectId} onChange={e => handleObjectChange(e.target.value)} className={selectClass} disabled={!subjectId}>
            <option value="">
              {subjectId ? (objects.length > 0 ? '선택하세요' : '연결된 목적어 없음') : '주어를 먼저 선택'}
            </option>
            {objects.map(w => <option key={w.id} value={w.id}>{w.text}</option>)}
          </select>
        </div>
        <div>
          <label className="text-xs font-semibold text-muted-foreground mb-1 block">동사 (어떻게)</label>
          <select value={verbId} onChange={e => setVerbId(e.target.value)} className={selectClass} disabled={!objectId}>
            <option value="">
              {objectId ? (verbs.length > 0 ? '선택하세요' : '연결된 동사 없음') : '목적어를 먼저 선택'}
            </option>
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
