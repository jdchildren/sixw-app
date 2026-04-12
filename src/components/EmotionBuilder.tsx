import { useState } from 'react';
import { RotateCcw, Plus, Sparkles } from 'lucide-react';
import { EmotionWord } from '@/lib/sampleDataEmotion';

export interface EmotionCard {
  id: string;
  emotion: EmotionWord;
  sentence: string;
  imageUrl: string;
}

interface EmotionBuilderProps {
  words: EmotionWord[];
  onAddCard: (card: Omit<EmotionCard, 'id'>) => void;
}

export default function EmotionBuilder({ words, onAddCard }: EmotionBuilderProps) {
  const [emotionId, setEmotionId] = useState('');

  const emotion = words.find(w => w.id === emotionId);
  const sorted = [...words].sort((a, b) => a.text.localeCompare(b.text, 'ko'));

  const handleAdd = () => {
    if (!emotion) return;
    onAddCard({
      emotion,
      sentence: emotion.text,
      imageUrl: emotion.imageUrl,
    });
    setEmotionId('');
  };

  const selectClass = "w-full rounded-2xl border-2 bg-card px-4 py-3 text-base font-medium focus:outline-none focus:ring-3 focus:ring-primary/30 appearance-none cursor-pointer transition-all hover:border-primary/40";

  return (
    <div className="rounded-2xl border-2 border-primary/15 bg-card p-6 card-shadow">
      <div className="flex items-center justify-between mb-5">
        <h2 className="font-bold text-xl flex items-center gap-2">
          <Sparkles className="w-5 h-5 text-primary" />
          감정 카드 만들기
        </h2>
        {emotionId && (
          <button
            type="button"
            onClick={() => setEmotionId('')}
            className="flex items-center gap-1.5 px-4 py-2 rounded-full bg-[hsl(var(--kiddy-blue))]/15 text-[hsl(var(--kiddy-blue))] font-bold text-sm hover:bg-[hsl(var(--kiddy-blue))]/25 transition-colors btn-puffy"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            초기화
          </button>
        )}
      </div>

      <div className="mb-5">
        <label className="text-sm font-bold mb-2 block px-3 py-1 rounded-full inline-flex bg-primary/10 text-primary">
          감정 �heart
        </label>
        <select
          value={emotionId}
          onChange={e => setEmotionId(e.target.value)}
          className={`${selectClass} border-primary/30`}
        >
          <option value="">선택하세요</option>
          {sorted.map(w => (
            <option key={w.id} value={w.id}>{w.text}</option>
          ))}
        </select>
      </div>

      {/* 미리보기 */}
      {emotion && (
        <div className="mb-5 flex flex-col items-center gap-2 p-4 rounded-2xl bg-primary/5 border-2 border-primary/10">
          <img
            src={emotion.imageUrl}
            alt={emotion.text}
            className="w-40 h-40 object-contain rounded-xl"
          />
          <p className="text-xl font-bold text-foreground">{emotion.text}</p>
        </div>
      )}

      <button
        onClick={handleAdd}
        disabled={!emotion}
        className="w-full flex items-center justify-center gap-2 rounded-2xl bg-primary text-primary-foreground py-4 text-lg font-bold disabled:opacity-30 btn-puffy"
      >
        <Plus className="w-6 h-6" />
        카드 추가하기!
      </button>
    </div>
  );
}
