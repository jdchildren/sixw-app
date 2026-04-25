import { Sparkles } from 'lucide-react';
import { adverbPairs } from '@/lib/sampleDataAdverb';

export interface AdverbCard {
  id: string;
  sentence: string;
  imageUrl?: string;
}

interface Props {
  onAddCard: (card: Omit<AdverbCard, 'id'>) => void;
}

const CATEGORY_COLORS: Record<string, string> = {
  '속도': 'hsl(210 80% 55%)',
  '양':   'hsl(150 60% 45%)',
  '크기': 'hsl(280 65% 55%)',
  '힘':   'hsl(0 70% 55%)',
  '함께': 'hsl(38 90% 50%)',
  '방향': 'hsl(195 75% 45%)',
  '거리': 'hsl(195 75% 45%)',
  '높이': 'hsl(195 75% 45%)',
  '상태': 'hsl(160 55% 45%)',
  '시간': 'hsl(240 65% 60%)',
  '온도': 'hsl(15 80% 55%)',
  '순서': 'hsl(55 80% 45%)',
  '태도': 'hsl(320 65% 55%)',
  '감정': 'hsl(340 75% 55%)',
  '소리': 'hsl(270 60% 55%)',
  '정성': 'hsl(100 55% 45%)',
};

export default function AdverbBuilder({ onAddCard }: Props) {
  return (
    <div className="rounded-2xl border-2 border-primary/15 bg-card p-6 card-shadow">
      <div className="mb-6">
        <h2 className="font-bold text-xl flex items-center gap-2">
          <Sparkles className="w-5 h-5 text-primary" />
          카드 고르기
        </h2>
        <p className="text-sm text-muted-foreground mt-1">원하는 카드를 눌러서 추가하세요</p>
      </div>

      <div className="space-y-2">
        {adverbPairs.map(pair => {
          const color = CATEGORY_COLORS[pair.category] ?? 'hsl(210 80% 55%)';
          return (
            <div key={pair.id} className="flex items-center gap-2">
              <span
                className="text-xs font-bold px-2.5 py-1 rounded-full text-white shrink-0 w-10 text-center"
                style={{ background: color }}
              >
                {pair.category}
              </span>
              <div className="flex-1 grid grid-cols-2 gap-2">
                <button
                  onClick={() => onAddCard({ sentence: `${pair.leftAdverb} ${pair.verb}`, imageUrl: pair.leftImageUrl })}
                  className="py-2.5 px-3 rounded-2xl border-2 border-primary/20 bg-card hover:border-primary/50 font-bold text-sm sm:text-base transition-all btn-puffy text-center"
                >
                  {pair.leftAdverb} {pair.verb}
                </button>
                <button
                  onClick={() => onAddCard({ sentence: `${pair.rightAdverb} ${pair.verb}`, imageUrl: pair.rightImageUrl })}
                  className="py-2.5 px-3 rounded-2xl border-2 border-primary/20 bg-card hover:border-primary/50 font-bold text-sm sm:text-base transition-all btn-puffy text-center"
                >
                  {pair.rightAdverb} {pair.verb}
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
