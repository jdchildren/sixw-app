import { useState, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import { Home } from 'lucide-react';
import { conditionalWords, conditionalLinks } from '@/lib/sampleDataConditional';
import ConditionalBuilder, { ConditionalCard } from '@/components/ConditionalBuilder';
import CardCollection from '@/components/CardCollection';

export default function Conditional() {
  const navigate = useNavigate();
  const [cards, setCards] = useState<ConditionalCard[]>([]);

  const addCard = useCallback((card: Omit<ConditionalCard, 'id'>) => {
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
            <h1 className="font-bold text-xl leading-tight">~면 + ~해요 🔮</h1>
          </div>
        </div>
      </header>

      <main className="max-w-5xl mx-auto px-4 py-6 space-y-6">
        <section>
          <ConditionalBuilder
            words={conditionalWords}
            links={conditionalLinks}
            onAddCard={addCard}
          />
        </section>

        {cards.length > 0 && (
          <section>
            <CardCollection cards={cards as any} onRemove={removeCard} />
          </section>
        )}
      </main>
      <footer className="max-w-5xl mx-auto px-4 py-4 text-center text-xs text-muted-foreground/60">
        * 본 페이지에 사용된 이미지는 AI를 활용하여 제작되었습니다.
      </footer>
    </div>
  );
}
