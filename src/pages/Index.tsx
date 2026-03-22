import { useState, useCallback } from 'react';
import { BookOpen } from 'lucide-react';
import { SentenceCard, loadWords, loadLinks, SentenceLink, WordItem } from '@/lib/cardStore';
import SentenceBuilder from '@/components/SentenceBuilder';
import CardCollection from '@/components/CardCollection';

export default function Index() {
  const [words] = useState<WordItem[]>(loadWords);
  const [links] = useState<SentenceLink[]>(loadLinks);
  const [cards, setCards] = useState<SentenceCard[]>([]);

  const addCard = useCallback((card: Omit<SentenceCard, 'id'>) => {
    setCards(prev => [...prev, { ...card, id: crypto.randomUUID() }]);
  }, []);

  const removeCard = useCallback((id: string) => {
    setCards(prev => prev.filter(c => c.id !== id));
  }, []);

  return (
    <div className="min-h-screen bg-background">
      <header className="border-b bg-card">
        <div className="max-w-5xl mx-auto px-4 py-4 flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-primary flex items-center justify-center">
            <BookOpen className="w-5 h-5 text-primary-foreground" />
          </div>
          <div>
            <h1 className="font-bold text-lg leading-tight">그림 문장 카드</h1>
            <p className="text-xs text-muted-foreground">3어절 문장 만들기</p>
          </div>
        </div>
      </header>

      <main className="max-w-5xl mx-auto px-4 py-6 space-y-6">
        {/* Sentence builder */}
        <section>
          <SentenceBuilder words={words} links={links} onAddCard={addCard} />
        </section>

        {/* Card collection */}
        {cards.length > 0 && (
          <section>
            <CardCollection cards={cards} onRemove={removeCard} />
          </section>
        )}
      </main>
    </div>
  );
}
