import { useState, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import { Home } from 'lucide-react';
import { SentenceCard } from '@/lib/cardStore';
import { sampleWords, sampleLinks } from '@/lib/sampleData';
import SentenceBuilder from '@/components/SentenceBuilder';
import CardCollection from '@/components/CardCollection';

export default function ThreeWord() {
  const navigate = useNavigate();
  const [cards, setCards] = useState<SentenceCard[]>([]);

  const addCard = useCallback((card: Omit<SentenceCard, 'id'>) => {
    setCards(prev => [...prev, { ...card, id: crypto.randomUUID() }]);
  }, []);

  const removeCard = useCallback((id: string) => {
    setCards(prev => prev.filter(c => c.id !== id));
  }, []);

  return (
    <div className="min-h-screen bg-background">
      <header className="border-b-4 border-primary/20 bg-card">
        <div className="max-w-5xl mx-auto px-4 py-4 flex items-center gap-3">
          <button
            onClick={() => navigate('/')}
            className="w-11 h-11 rounded-2xl border-2 border-primary/20 bg-primary/5 flex items-center justify-center hover:bg-primary/10 transition-colors btn-puffy"
          >
            <Home className="w-5 h-5 text-primary" />
          </button>
          <div>
            <h1 className="font-bold text-xl leading-tight">3어절 문장 카드 📝</h1>
            <p className="text-sm text-muted-foreground">누가 + 무엇을 + 해요</p>
          </div>
        </div>
      </header>

      <main className="max-w-5xl mx-auto px-4 py-6 space-y-6">
        <section>
          <SentenceBuilder words={sampleWords} links={sampleLinks} onAddCard={addCard} />
        </section>

        {cards.length > 0 && (
          <section>
            <CardCollection cards={cards} onRemove={removeCard} />
          </section>
        )}
      </main>
    </div>
  );
}
