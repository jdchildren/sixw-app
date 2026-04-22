import { useState } from 'react';
import { RotateCcw, Plus, Sparkles } from 'lucide-react';
import { PersonalityWord } from '@/lib/sampleDataPersonality';

export interface PersonalityCard {
  id: string;
  personality: PersonalityWord;
  sentence: string;
  imageUrl: string;
}

interface PersonalityBuilderProps {
  words: PersonalityWord[];
  onAddCard: (card: Omit<PersonalityCard, 'id'>) => void;
}

export default function PersonalityBuilder({ words, onAddCard }: PersonalityBuilderProps) {
  const [personalityId, setPersonalityId] = useState('');

  const personality = words.find(w => w.id === personalityId);
  const sorted = [...words].sort((a, b) => a.text.localeCompare(b.text, 'ko'));

  const handleAdd = () => {
    if (!personality) return;
    onAddCard({
      personality,
      sentence: personality.text,
      imageUrl: personality.imageUrl,
    });
    setPersonalityId('');
  };

  const selectClass = "w-full rounded-2xl border-2 bg-card px-4 py-3 text-base font-medium focus:outline-none focus:ring-3 focus:ring-primary/30 appearance-none cursor-pointer transition-all hover:border-primary/40";

  return (
    <div className="rounded-2xl border-2 border-primary/15 bg-card p-6 card-shadow">
      <div className="flex items-center justify-between mb-5">
        <h2 className="font-bold text-xl flex items-center gap-2">
          <Sparkles className="w-5 h-5 text-primary" />
          성격 카드 만들기
        </h2>
        {personalityId && (
          <button
            type="button"
            onClick={() => setPersonalityId('')}
            className="flex items-center gap-1.5 px-4 py-2 rounded-full bg-[hsl(var(--kiddy-blue))]/15 text-[hsl(var(--kiddy-blue))] font-bold text-sm hover:bg-[hsl(var(--kiddy-blue))]/25 transition-colors btn-puffy"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            초기화
          </button>
        )}
      </div>

      <div className="mb-5">
        <label className="text-sm font-bold mb-2 block px-3 py-1 rounded-full inline-flex bg-primary/10 text-primary">
          성격 🌟
        </label>
        <select
          value={personalityId}
          onChange={e => setPersonalityId(e.target.value)}
          className={`${selectClass} border-primary/30`}
        >
          <option value="">선택하세요</option>
          {sorted.map(w => (
            <option key={w.id} value={w.id}>{w.text}</option>
          ))}
        </select>
      </div>

      <button
        onClick={handleAdd}
        disabled={!personality}
        className="w-full flex items-center justify-center gap-2 rounded-2xl bg-primary text-primary-foreground py-4 text-lg font-bold disabled:opacity-30 btn-puffy"
      >
        <Plus className="w-6 h-6" />
        카드 추가하기!
      </button>
    </div>
  );
}
