import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import AdverbBuilder, { AdverbCard } from '@/components/AdverbBuilder';
import AdverbCardCollection from '@/components/AdverbCardCollection';

export default function Adverb() {
  const navigate = useNavigate();
  const [cards, setCards] = useState<AdverbCard[]>([]);

  const handleAddCard = (card: Omit<AdverbCard, 'id'>) => {
    setCards(prev => [...prev, { ...card, id: crypto.randomUUID() }]);
  };

  const handleRemove = (id: string) => {
    setCards(prev => prev.filter(c => c.id !== id));
  };

  return (
    <div className="min-h-screen bg-background">
      <header className="border-b-4 border-primary/20 bg-card">
        <div className="max-w-3xl mx-auto px-4 py-5 flex items-center gap-4">
          <button onClick={() => navigate('/')}
            className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center hover:bg-primary/20 transition-colors">
            <ArrowLeft className="w-5 h-5" />
          </button>
          <div>
            <h1 className="font-bold text-xl leading-tight">동사를 꾸며주는 말</h1>
            <p className="text-sm text-muted-foreground">부사 카드를 골라 출력해요 ✨</p>
          </div>
        </div>
      </header>

      <main className="max-w-3xl mx-auto px-4 py-6 space-y-6">
        <AdverbBuilder onAddCard={handleAddCard} />
        {cards.length > 0 && (
          <AdverbCardCollection cards={cards} onRemove={handleRemove} />
        )}
      </main>
    </div>
  );
}
