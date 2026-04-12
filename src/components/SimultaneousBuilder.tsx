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

function findLink(links: SimultaneousLink[], id1: string, id2: string) {
  return links.find(l =>
    (l.word1Id === id1 && l.word2Id === id2) ||
    (l.word1Id === id2 && l.word2Id === id1)
  );
}

function getPartners(links: SimultaneousLink[], wordId: string): Set<string> {
  const set = new Set<string>();
  for (const l of links) {
    if (l.word1Id === wordId) set.add(l.word2Id);
    if (l.word2Id === wordId) set.add(l.word1Id);
  }
  return set;
}

export default function SimultaneousBuilder({ words, links, onAddCard }: SimultaneousBuilderProps) {
  const [whileId, setWhileId] = useState('');
  const [actionId, setActionId] = useState('');

  // All word IDs that appear in any link
  const allLinkedIds = new Set<string>();
  for (const l of links) {
    allLinkedIds.add(l.word1Id);
    allLinkedIds.add(l.word2Id);
  }

  // Available options: if one is selected, filter the other to valid partners
  const availableWhileIds = actionId ? getPartners(links, actionId) : allLinkedIds;
  const availableActionIds = whileId ? getPartners(links, whileId) : allLinkedIds;

  const countForWord = (wordId: string, otherSelected: string) => {
    if (otherSelected) return findLink(links, wordId, otherSelected) ? 1 : 0;
    return getPartners(links, wordId).size;
  };

  // Exclude the other selected word from each list
  const whiles = words
    .filter(w => availableWhileIds.has(w.id) && w.id !== actionId)
    .sort((a, b) => a.text.localeCompare(b.text, 'ko'));
  const actions = words
    .filter(w => availableActionIds.has(w.id) && w.id !== whileId)
    .sort((a, b) => a.text.localeCompare(b.text, 'ko'));

  const whileWord = words.find(w => w.id === whileId);
  const actionWord = words.find(w => w.id === actionId);

  const matchedLink = whileId && actionId ? findLink(links, whileId, actionId) : undefined;
  const canAdd = whileWord && actionWord && matchedLink;

  const handleChange = (field: 'while' | 'action', id: string) => {
    if (field === 'while') {
      setWhileId(id);
      if (actionId && id) {
        if (!findLink(links, id, actionId)) setActionId('');
      }
    } else {
      setActionId(id);
      if (whileId && id) {
        if (!findLink(links, whileId, id)) setWhileId('');
      }
    }
  };

  const handleAdd = () => {
    if (!whileWord || !actionWord || !matchedLink) return;
    const sentence = `${whileWord.text} ${actionWord.text}`;
    onAddCard({ whileWord, action: actionWord, sentence, imageUrl: matchedLink.imageUrl });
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
          { label: '~하면서 🎵', value: whileId, options: whiles, field: 'while' as const, color: labelColors[0], otherId: actionId },
          { label: '~해요 ✨', value: actionId, options: actions, field: 'action' as const, color: labelColors[1], otherId: whileId },
        ].map(({ label, value, options, field, color, otherId }) => (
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
                const count = countForWord(w.id, otherId);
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
