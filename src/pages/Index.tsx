import { useNavigate } from 'react-router-dom';
import { ArrowRight, Sparkles } from 'lucide-react';

const cardTypes: Array<{
  path: string;
  title: string;
  description: string;
  example: string;
  color: string;
  emoji: string;
  premium?: boolean;
}> = [
  {
    path: '/three-word',
    title: '누가 무엇을 ~ 해요',
    description: '주어 + 목적어 + 동사로 문장을 만들어요',
    example: '🐰 토끼가 사과를 먹어요',
    color: 'bg-primary',
    emoji: '📝',
  },
  {
    path: '/three-word-person',
    title: '누가 누구에게/랑 ~ 해요',
    description: '주어 + 대상 + 동사로 문장을 만들어요',
    example: '🐰 토끼가 여우랑 놀아요',
    color: 'bg-primary',
    emoji: '🤝',
  },
  {
    path: '/cause-effect',
    title: '누가 ~해서 ~해요',
    description: '주어 + 원인 + 결과로 문장을 만들어요',
    example: '🐰 토끼가 넘어져서 울어요',
    color: 'bg-primary',
    emoji: '🔗',
  },
  {
    path: '/conditional',
    title: '~면 ~해요',
    description: '조건 + 행동으로 문장을 만들어요',
    example: '🌧️ 비가 오면 우산을 써요',
    color: 'bg-primary',
    emoji: '🔮',
  },
  {
    path: '/simultaneous',
    title: '~면서 ~해요',
    description: '동시에 하는 행동을 문장으로 만들어요',
    example: '🎵 노래하면서 춤춰요',
    color: 'bg-primary',
    emoji: '🎵',
  },
  {
    path: '/place',
    title: '누가/무엇을 ~에/에서 ~해요',
    description: '주어/목적어 + 장소 + 동사로 문장을 만들어요',
    example: '🌱 토끼가 풀밭에서 뛰어요',
    color: 'bg-primary',
    emoji: '📍',
    premium: true,
  },
  {
    path: '/emotion',
    title: '감정을 나타내는 말',
    description: '감정 단어를 선택하고 카드를 만들어요',
    example: '😊 기뻐요',
    color: 'bg-primary',
    emoji: '😊',
  },
  {
    path: '/personality',
    title: '성격을 나타내는 말',
    description: '성격 단어를 선택하고 카드를 만들어요',
    example: '🌟 친절해요',
    color: 'bg-primary',
    emoji: '🌟',
    premium: true,
  },
];

export default function Index() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-background">
      {/* Decorative dots */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden opacity-20">
        <div className="absolute top-12 left-8 w-8 h-8 rounded-full" style={{ background: 'hsl(var(--kiddy-blue))' }} />
        <div className="absolute top-32 right-16 w-6 h-6 rounded-full" style={{ background: 'hsl(var(--kiddy-orange))' }} />
        <div className="absolute top-64 left-24 w-5 h-5 rounded-full" style={{ background: 'hsl(var(--kiddy-green))' }} />
        <div className="absolute bottom-32 right-32 w-10 h-10 rounded-full" style={{ background: 'hsl(var(--kiddy-yellow))' }} />
        <div className="absolute bottom-48 left-16 w-7 h-7 rounded-full" style={{ background: 'hsl(var(--kiddy-purple))' }} />
      </div>

      <header className="relative border-b-4 border-primary/20 bg-card">
        <div className="max-w-3xl mx-auto px-4 py-8 text-center">
          <div className="text-5xl mb-3">📚</div>
          <h1 className="font-bold text-3xl leading-tight text-foreground">문장 만들기 카드_프리미엄</h1>
          <p className="text-base text-muted-foreground mt-2">그림과 함께 문장을 만들고 카드로 출력해요 ✨</p>
        </div>
      </header>

      <main className="relative max-w-3xl mx-auto px-4 py-8">
        <div className="grid gap-5">
          {cardTypes.map(type => (
            <button
              key={type.path}
              onClick={() => navigate(type.path)}
              className="w-full text-left rounded-2xl border-2 border-primary/20 bg-card p-6 btn-puffy group"
            >
              <div className="flex items-center gap-4">
                <div className="text-4xl">{type.emoji}</div>
                <div className="flex-1">
                  <h2 className="font-bold text-xl mb-1">{type.title}</h2>
                  <p className="text-sm text-muted-foreground">{type.description}</p>
                  <p className="text-sm text-muted-foreground/70 mt-1">{type.example}</p>
                </div>
                <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center group-hover:bg-primary/20 transition-colors">
                  <ArrowRight className="w-5 h-5 text-primary" />
                </div>
              </div>
            </button>
          ))}
        </div>
      </main>

      <footer className="relative max-w-3xl mx-auto px-4 pb-8 pt-2 text-center space-y-1">
        <p className="text-xs text-muted-foreground/60 leading-relaxed">
          ⚠️ 다운로드된 자료 하단에는 다운로드 정보(IP 주소 및 다운로드 일시)가 표시됩니다.<br />
          무단 배포·공유·도용에 유의해 주세요.
        </p>
        <p className="text-xs text-muted-foreground/60">
          계속해서 업데이트 됩니다.
        </p>
      </footer>
    </div>
  );
}
