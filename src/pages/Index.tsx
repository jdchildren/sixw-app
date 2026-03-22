import { useNavigate } from 'react-router-dom';
import { BookOpen, ArrowRight } from 'lucide-react';

const cardTypes = [
  {
    path: '/three-word',
    title: '3어절: 누가 무엇을 해요',
    description: '주어 + 목적어 + 동사로 문장을 만들어요',
    example: '토끼가 사과를 먹어요',
  },
];

export default function Index() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-background">
      <header className="border-b bg-card">
        <div className="max-w-3xl mx-auto px-4 py-6 text-center">
          <div className="w-14 h-14 rounded-2xl bg-primary flex items-center justify-center mx-auto mb-3">
            <BookOpen className="w-7 h-7 text-primary-foreground" />
          </div>
          <h1 className="font-bold text-2xl leading-tight">문장 만들기 카드</h1>
          <p className="text-sm text-muted-foreground mt-1">그림과 함께 문장을 만들고 카드로 출력해요</p>
        </div>
      </header>

      <main className="max-w-3xl mx-auto px-4 py-8">
        <div className="grid gap-4">
          {cardTypes.map(type => (
            <button
              key={type.path}
              onClick={() => navigate(type.path)}
              className="w-full text-left rounded-xl border bg-card p-6 card-shadow hover:card-shadow-hover transition-all active:scale-[0.98] group"
            >
              <div className="flex items-center justify-between">
                <div>
                  <h2 className="font-bold text-lg mb-1">{type.title}</h2>
                  <p className="text-sm text-muted-foreground">{type.description}</p>
                  <p className="text-xs text-muted-foreground/70 mt-1">예: {type.example}</p>
                </div>
                <ArrowRight className="w-5 h-5 text-muted-foreground group-hover:text-foreground transition-colors" />
              </div>
            </button>
          ))}
        </div>
      </main>
    </div>
  );
}
