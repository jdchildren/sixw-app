import { useState, useCallback, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Home } from 'lucide-react';
import AdverbBuilder, { AdverbCard } from '@/components/AdverbBuilder';
import AdverbCardCollection from '@/components/AdverbCardCollection';

export default function Adverb() {
  const navigate = useNavigate();
  const [cards, setCards] = useState<AdverbCard[]>([]);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [canScroll, setCanScroll] = useState(false);

  useEffect(() => {
    const update = () => {
      const scrollable = document.body.scrollHeight - window.innerHeight;
      setCanScroll(scrollable > 80);
      setScrollProgress(scrollable > 0 ? Math.min(window.scrollY / scrollable, 1) : 0);
    };
    update();
    window.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update, { passive: true });
    return () => {
      window.removeEventListener('scroll', update);
      window.removeEventListener('resize', update);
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

      {/* 스크롤 프로그레스 바 */}
      {canScroll && (
        <div className="fixed right-2 top-1/2 -translate-y-1/2 h-40 w-1.5 rounded-full bg-muted/40 z-50">
          <div
            className="w-full rounded-full bg-primary/50 transition-all duration-75"
            style={{ height: `${scrollProgress * 100}%` }}
          />
        </div>
      )}
    </div>
  );
}
