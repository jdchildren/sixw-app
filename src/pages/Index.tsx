import { useState, useCallback } from 'react';
import { BookOpen } from 'lucide-react';
import { WordItem, SentenceCard, loadWords, saveWords } from '@/lib/cardStore';
import WordManager from '@/components/WordManager';
import SentenceBuilder from '@/components/SentenceBuilder';
import CardCollection from '@/components/CardCollection';

export default function Index() {
  const [words, setWords] = useState<WordItem[]>(loadWords);
  const [cards, setCards] = useState<SentenceCard[]>([]);

  const updateWords = useCallback((newWords: WordItem[]) => {
    setWords(newWords);
    saveWords(newWords);
  }, []);

  const addWord = useCallback((word: Omit<WordItem, 'id'>) => {
    const newWord: WordItem = { ...word, id: crypto.randomUUID() };
    updateWords([...words, newWord]);
  }, [words, updateWords]);

  const removeWord = useCallback((id: string) => {
    updateWords(words.filter(w => w.id !== id));
  }, [words, updateWords]);

  const updateWord = useCallback((id: string, updates: Partial<WordItem>) => {
    updateWords(words.map(w => w.id === id ? { ...w, ...updates } : w));
  }, [words, updateWords]);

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
        {/* Word management */}
        <section>
          <h2 className="font-bold text-base mb-3 text-muted-foreground">1. 단어 등록</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {(['subject', 'object', 'verb'] as const).map(cat => (
              <WordManager key={cat} category={cat} words={words} onAdd={addWord} onRemove={removeWord} onUpdate={updateWord} />
            ))}
          </div>
        </section>

        {/* Sentence builder */}
        <section>
          <h2 className="font-bold text-base mb-3 text-muted-foreground">2. 문장 만들기</h2>
          <SentenceBuilder words={words} onAddCard={addCard} />
        </section>

        {/* Card collection */}
        <section>
          <h2 className="font-bold text-base mb-3 text-muted-foreground">3. 카드 모음 & 다운로드</h2>
          <CardCollection cards={cards} onRemove={removeCard} />
        </section>
      </main>
    </div>
  );
}
