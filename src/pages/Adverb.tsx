import { useState, useCallback, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Home, ChevronDown } from 'lucide-react';
import AdverbBuilder, { AdverbCard } from '@/components/AdverbBuilder';
import AdverbCardCollection from '@/components/AdverbCardCollection';

export default function Adverb() {
  const navigate = useNavigate();
  const [cards, setCards] = useState<AdverbCard[]>([]);
  const [showScrollHint, setShowScrollHint] = useState(false);

  useEffect(() => {
    const check = () => {
      const atBottom = window.innerHeight + window.scrollY >= document.body.scrollHeight - 40;
      const canScroll = document.body.scrollHeight > window.innerHeight + 80;
      setShowScrollHint(canScroll && !atBottom);
    };
    check();
    window.addEventListener('scroll', check, { passive: true });
    window.addEventListener('resize', check, { passive: true });
    return () => {
      window.removeEventListener('scroll', check);
      window.removeEventListener('resize', check);
    };
  }, [cards]);

  const addCard = useCallback((card: Omit<AdverbCard, 'id'>) => {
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
            <h1 className="font-bold text-xl leading-tight">동사를 꾸며주는 말 💨</h1>
          </div>
        </div>
      </header>

      <main className="max-w-5xl mx-auto px-4 py-6 space-y-6">
        <section>
          <AdverbBuilder onAddCard={addCard} />
        </section>

        {cards.length > 0 && (
          <section>
            <AdverbCardCollection cards={cards} onRemove={removeCard} />
          </section>
        )}
      </main>

      <footer className="max-w-5xl mx-auto px-4 py-4 text-center text-xs text-muted-foreground/60">
        * 본 페이지에 사용된 이미지는 AI를 활용하여 제작되었습니다.
      </footer>

      {/* 스크롤 힌트 */}
      {showScrollHint && (
        <button
          onClick={() => window.scrollBy({ top: 300, behavior: 'smooth' })}
          className="fixed bottom-6 right-6 w-10 h-10 rounded-full bg-primary text-primary-foreground shadow-lg flex items-center justify-center animate-bounce z-50 opacity-80 hover:opacity-100 transition-opacity"
          aria-label="아래로 스크롤"
        >
          <ChevronDown className="w-5 h-5" />
        </button>
      )}
    </div>
  );
}
