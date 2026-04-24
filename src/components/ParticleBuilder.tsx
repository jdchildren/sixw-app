import { useState } from 'react';
import { RotateCcw, Plus, Sparkles } from 'lucide-react';
import {
  particleSubjects,
  particleLabels,
  particleActions,
  particleLinks,
  getSubjectWithParticle,
  ParticleSubject,
  ParticleAction,
} from '@/lib/sampleDataParticle';

export interface ParticleCard {
  id: string;
  subjectWithParticle: string;
  action: string;
  sentence: string;
  imageUrl?: string;
}

interface Props {
  onAddCard: (card: Omit<ParticleCard, 'id'>) => void;
}

type ParticleId = 'i-ga' | 'eun-neun' | 'do' | 'man';

export default function ParticleBuilder({ onAddCard }: Props) {
  const [subjectId, setSubjectId] = useState('');
  const [particleId, setParticleId] = useState<ParticleId | ''>('');
  const [actionId, setActionId] = useState('');

  const subject = particleSubjects.find(s => s.id === subjectId);
  const action = particleActions.find(a => a.id === actionId);

  // 현재 선택 기준으로 유효한 링크 필터
  const validLinks = particleLinks.filter(l =>
    (!subjectId || l.subjectId === subjectId) &&
    (!particleId || l.particleId === particleId) &&
    (!actionId || l.actionId === actionId)
  );

  const availableSubjectIds = new Set(validLinks.map(l => l.subjectId));
  const availableParticleIds = new Set(validLinks.map(l => l.particleId));
  const availableActionIds = new Set(validLinks.map(l => l.actionId));

  const matchedLink = subjectId && particleId && actionId
    ? particleLinks.find(l => l.subjectId === subjectId && l.particleId === particleId && l.actionId === actionId)
    : undefined;

  const canAdd = !!(subject && particleId && action && matchedLink !== undefined);

  const subjectWithParticle = subject && particleId
    ? getSubjectWithParticle(subject, particleId)
    : '';

  const sentence = subjectWithParticle && action
    ? `${subjectWithParticle} ${action.text}`
    : '';

  const reset = () => { setSubjectId(''); setParticleId(''); setActionId(''); };

  const handleAdd = () => {
    if (!subject || !particleId || !action) return;
    onAddCard({
      subjectWithParticle,
      action: action.text,
      sentence,
      imageUrl: matchedLink?.imageUrl,
    });
    setActionId('');
  };

  return (
    <div className="rounded-2xl border-2 border-primary/15 bg-card p-6 card-shadow">
      <div className="flex items-center justify-between mb-6">
        <h2 className="font-bold text-xl flex items-center gap-2">
          <Sparkles className="w-5 h-5 text-primary" />
          문장 만들기
        </h2>
        {(subjectId || particleId || actionId) && (
          <button
            onClick={reset}
            className="flex items-center gap-1.5 px-4 py-2 rounded-full bg-[hsl(var(--kiddy-blue))]/15 text-[hsl(var(--kiddy-blue))] font-bold text-sm hover:bg-[hsl(var(--kiddy-blue))]/25 transition-colors btn-puffy"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            초기화
          </button>
        )}
      </div>

      {/* 주어 선택 */}
      <div className="mb-5">
        <p className="text-sm font-bold mb-2 px-3 py-1 rounded-full inline-flex bg-primary/10 text-primary">누가 👤</p>
        <div className="grid grid-cols-4 gap-2">
          {particleSubjects.map(s => {
            const available = availableSubjectIds.has(s.id);
            const selected = subjectId === s.id;
            return (
              <button
                key={s.id}
                onClick={() => setSubjectId(selected ? '' : s.id)}
                disabled={!available && !selected}
                className={`py-3 rounded-2xl border-2 font-bold text-base transition-all btn-puffy
                  ${selected
                    ? 'border-primary bg-primary text-primary-foreground'
                    : available
                    ? 'border-primary/20 bg-card hover:border-primary/50'
                    : 'border-muted/30 bg-muted/20 text-muted-foreground opacity-40'
                  }`}
              >
                {s.text}
              </button>
            );
          })}
        </div>
      </div>

      {/* 조사 선택 */}
      <div className="mb-5">
        <p className="text-sm font-bold mb-2 px-3 py-1 rounded-full inline-flex bg-accent/10 text-accent">조사 🏷️</p>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
          {(Object.keys(particleLabels) as ParticleId[]).map(pid => {
            const { label, hint, color } = particleLabels[pid];
            const available = availableParticleIds.has(pid);
            const selected = particleId === pid;
            return (
              <button
                key={pid}
                onClick={() => setParticleId(selected ? '' : pid)}
                disabled={!available && !selected}
                className={`py-3 px-2 rounded-2xl border-2 font-bold text-sm transition-all btn-puffy flex flex-col items-center gap-0.5
                  ${selected ? 'text-white' : available ? 'bg-card' : 'opacity-40'}
                `}
                style={selected
                  ? { background: color, borderColor: color }
                  : available
                  ? { borderColor: color + '60' }
                  : { borderColor: '#ddd' }
                }
              >
                <span className="text-lg font-extrabold">{label}</span>
                <span className="hidden sm:block text-[11px] font-normal opacity-80">{hint}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* 동작 선택 */}
      <div className="mb-6">
        <p className="text-sm font-bold mb-2 px-3 py-1 rounded-full inline-flex bg-secondary text-secondary-foreground">무엇을/동사 ✨</p>
        <div className="grid grid-cols-2 gap-2">
          {particleActions.map(a => {
            const available = availableActionIds.has(a.id);
            const selected = actionId === a.id;
            return (
              <button
                key={a.id}
                onClick={() => setActionId(selected ? '' : a.id)}
                disabled={!available && !selected}
                className={`py-3 px-4 rounded-2xl border-2 font-bold text-base text-center transition-all btn-puffy
                  ${selected
                    ? 'border-secondary-foreground/50 bg-secondary text-secondary-foreground'
                    : available
                    ? 'border-primary/20 bg-card hover:border-primary/40'
                    : 'border-muted/30 bg-muted/20 text-muted-foreground opacity-40'
                  }`}
              >
                {a.text}
              </button>
            );
          })}
        </div>
      </div>

      {/* 문장 미리보기 */}
      <div className={`mb-5 rounded-2xl border-2 border-dashed px-6 py-4 text-center transition-all
        ${sentence ? 'border-primary/40 bg-primary/5' : 'border-muted/30 bg-muted/10'}`}>
        {sentence
          ? <p className="text-2xl font-extrabold text-primary tracking-wide">{sentence}</p>
          : <p className="text-muted-foreground text-base">위에서 선택하면 문장이 여기 나와요</p>
        }
      </div>

      <button
        onClick={handleAdd}
        disabled={!canAdd}
        className="w-full flex items-center justify-center gap-2 rounded-2xl bg-primary text-primary-foreground py-4 text-lg font-bold disabled:opacity-30 btn-puffy"
      >
        <Plus className="w-6 h-6" />
        카드 추가하기!
      </button>
    </div>
  );
}
