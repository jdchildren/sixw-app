import { useState, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import { Home } from 'lucide-react';
import { reasonWords, reasonLinks } from '@/lib/sampleDataReason';
import ReasonBuilder, { ReasonTextCard } from '@/components/ReasonBuilder';
import ReasonCardCollection from '@/components/ReasonCardCollection';

export default function Reason() {
  const navigate = useNavigate();
  const [cards, setCards] = useState<ReasonTextCard[]>([]);

  const addCard = useCallback((card: Omit<ReasonTextCard, 'id'>) => {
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
            <h1 className="font-bold text-xl leading-tight">누가 + ~느라 + ~해요 💭</h1>
          </div>
        </div>
      </header>

      <main className="max-w-5xl mx-auto px-4 py-6 space-y-6">
        <section>
          <ReasonBuilder words={reasonWords} links={reasonLinks} onAddCard={addCard} />
        </section>

        {cards.length > 0 && (
          <section>
            <ReasonCardCollection cards={cards} onRemove={removeCard} />
          </section>
        )}
      </main>
      <footer className="max-w-5xl mx-auto px-4 py-4 text-center text-xs text-muted-foreground/60">
        * 텍스트 카드 (이미지 없음)
      </footer>
    </div>
  );
}
