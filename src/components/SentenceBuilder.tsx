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

  // 현재 선택 상태에 맞는 링크만 필터
  const filteredLinks = links.filter(l =>
    (!subjectId || l.subjectId === subjectId) &&
    (!objectId || l.objectId === objectId) &&
    (!verbId || l.verbId === verbId)
  );

  // 각 드롭다운: 다른 두 선택에 의해 필터된 링크에서 가능한 ID 추출
  const availableSubjectIds = new Set(filteredLinks.map(l => l.subjectId));
  const availableObjectIds = new Set(filteredLinks.map(l => l.objectId));
  const availableVerbIds = new Set(filteredLinks.map(l => l.verbId));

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

  // 선택 변경 시 다른 필드가 유효하지 않으면 자동 해제
  const handleChange = (field: 'subject' | 'object' | 'verb', id: string) => {
    const next = {
      subjectId: field === 'subject' ? id : subjectId,
      objectId: field === 'object' ? id : objectId,
      verbId: field === 'verb' ? id : verbId,
    };

    // 새 선택 조합으로 가능한 링크 확인
    const valid = links.filter(l =>
      (!next.subjectId || l.subjectId === next.subjectId) &&
      (!next.objectId || l.objectId === next.objectId) &&
      (!next.verbId || l.verbId === next.verbId)
    );

    const validSubjects = new Set(valid.map(l => l.subjectId));
    const validObjects = new Set(valid.map(l => l.objectId));
    const validVerbs = new Set(valid.map(l => l.verbId));

    // 다른 필드가 유효하지 않으면 초기화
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

  const selectClass = "w-full rounded-lg border bg-background px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-ring appearance-none cursor-pointer";

  return (
    <div className="rounded-xl border bg-card p-5 card-shadow">
      <h2 className="font-bold text-lg mb-4">문장 만들기</h2>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mb-4">
        <div>
          <label className="text-xs font-semibold text-muted-foreground mb-1 block">주어 (누가)</label>
          <select value={subjectId} onChange={e => handleChange('subject', e.target.value)} className={selectClass}>
            <option value="">선택하세요</option>
            {subjects.map(w => <option key={w.id} value={w.id}>{w.text}</option>)}
          </select>
        </div>
        <div>
          <label className="text-xs font-semibold text-muted-foreground mb-1 block">목적어 (무엇을)</label>
          <select value={objectId} onChange={e => handleChange('object', e.target.value)} className={selectClass}>
            <option value="">선택하세요</option>
            {objects.map(w => <option key={w.id} value={w.id}>{w.text}</option>)}
          </select>
        </div>
        <div>
          <label className="text-xs font-semibold text-muted-foreground mb-1 block">동사 (어떻게)</label>
          <select value={verbId} onChange={e => handleChange('verb', e.target.value)} className={selectClass}>
            <option value="">선택하세요</option>
            {verbs.map(w => <option key={w.id} value={w.id}>{w.text}</option>)}
          </select>
        </div>
      </div>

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
