import { useNavigate } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import {
  NotePencil,
  UsersThree,
  LinkSimple,
  MagicWand,
  MusicNotes,
  Smiley,
  BookOpenText,
} from '@phosphor-icons/react';
import type { Icon as PhosphorIcon } from '@phosphor-icons/react';

interface CardType {
  path: string;
  title: string;
  description: string;
  example: string;
  icon: PhosphorIcon;
  iconColor: string;
  iconBg: string;
}

const cardTypes: CardType[] = [
  {
    path: '/three-word',
    title: '누가 무엇을 ~ 해요',
    description: '주어 + 목적어 + 동사로 문장을 만들어요',
    example: '🐰 토끼가 사과를 먹어요',
    icon: NotePencil,
    iconColor: 'hsl(var(--kiddy-blue))',
    iconBg: 'hsl(var(--kiddy-blue) / 0.15)',
  },
  {
    path: '/three-word-person',
    title: '누가 누구에게/랑 ~ 해요',
    description: '주어 + 대상 + 동사로 문장을 만들어요',
    example: '🐰 토끼가 여우랑 놀아요',
    icon: UsersThree,
    iconColor: 'hsl(var(--kiddy-orange))',
    iconBg: 'hsl(var(--kiddy-orange) / 0.15)',
  },
  {
    path: '/cause-effect',
    title: '누가 ~해서 ~해요',
    description: '주어 + 원인 + 결과로 문장을 만들어요',
    example: '🐰 토끼가 넘어져서 울어요',
    icon: LinkSimple,
    iconColor: 'hsl(var(--kiddy-green))',
    iconBg: 'hsl(var(--kiddy-green) / 0.15)',
  },
  {
    path: '/conditional',
    title: '~면 ~해요',
    description: '조건 + 행동으로 문장을 만들어요',
    example: '🌧️ 비가 오면 우산을 써요',
    icon: MagicWand,
    iconColor: 'hsl(var(--kiddy-purple))',
    iconBg: 'hsl(var(--kiddy-purple) / 0.15)',
  },
  {
    path: '/simultaneous',
    title: '~면서 ~해요',
    description: '동시에 하는 행동을 문장으로 만들어요',
    example: '🎵 노래하면서 춤춰요',
    icon: MusicNotes,
    iconColor: 'hsl(var(--kiddy-pink, 340 80% 65%))',
    iconBg: 'hsl(var(--kiddy-pink, 340 80% 65%) / 0.15)',
  },
  {
    path: '/emotion',
    title: '감정을 나타내는 말',
    description: '감정 단어를 선택하고 카드를 만들어요',
    example: '😊 기뻐요',
    icon: Smiley,
    iconColor: 'hsl(var(--kiddy-yellow))',
    iconBg: 'hsl(var(--kiddy-yellow) / 0.25)',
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
          <div className="text-5xl mb-3"><BookOpenText weight="duotone" className="w-12 h-12 mx-auto text-primary" /></div>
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
                <div
                  className="w-14 h-14 rounded-2xl flex items-center justify-center shrink-0"
                  style={{ background: type.iconBg }}
                >
                  <type.icon weight="duotone" size={32} color={type.iconColor} />
                </div>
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
