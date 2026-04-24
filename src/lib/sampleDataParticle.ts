export interface ParticleSubject {
  id: string;
  text: string;       // '토끼', '곰', ...
  i_ga: string;       // '가' or '이'
  eun_neun: string;   // '는' or '은'
}

export interface ParticleAction {
  id: string;
  text: string;       // '사과를 먹어요'
}

export interface ParticleLink {
  subjectId: string;
  particleId: 'i-ga' | 'eun-neun' | 'do' | 'man';
  actionId: string;
  imageUrl?: string;
}

export const particleSubjects: ParticleSubject[] = [
  { id: 'rabbit', text: '토끼', i_ga: '가', eun_neun: '는' },
  { id: 'bear',   text: '곰',   i_ga: '이', eun_neun: '은' },
  { id: 'sheep',  text: '양',   i_ga: '이', eun_neun: '은' },
  { id: 'fox',    text: '여우', i_ga: '가', eun_neun: '는' },
];

export const particleLabels: Record<string, { label: string; hint: string; color: string }> = {
  'i-ga':    { label: '이/가', hint: '토끼가 먹어요',           color: 'hsl(210 80% 55%)' },
  'eun-neun':{ label: '은/는', hint: '토끼는 먹고, 곰은 자요',  color: 'hsl(150 60% 45%)' },
  'do':      { label: '도',    hint: '곰도 먹어요',             color: 'hsl(38 90% 50%)'  },
  'man':     { label: '만',    hint: '토끼만 먹어요',           color: 'hsl(340 75% 55%)' },
};

export const particleActions: ParticleAction[] = [
  { id: 'eat-apple',   text: '사과를 먹어요' },
  { id: 'drink-water', text: '물을 마셔요' },
  { id: 'read-book',   text: '책을 읽어요' },
  { id: 'draw',        text: '그림을 그려요' },
];

// 모든 조합 (이미지는 나중에 추가)
const subjects = ['rabbit', 'bear', 'sheep', 'fox'];
const particles = ['i-ga', 'eun-neun', 'do', 'man'] as const;
const actions = ['eat-apple', 'drink-water', 'read-book', 'draw'];

export const particleLinks: ParticleLink[] = subjects.flatMap(subjectId =>
  particles.flatMap(particleId =>
    actions.map(actionId => ({ subjectId, particleId, actionId }))
  )
);

// 주어+조사 텍스트 계산 헬퍼
export function getSubjectWithParticle(subject: ParticleSubject, particleId: string): string {
  switch (particleId) {
    case 'i-ga':     return subject.text + subject.i_ga;
    case 'eun-neun': return subject.text + subject.eun_neun;
    case 'do':       return subject.text + '도';
    case 'man':      return subject.text + '만';
    default:         return subject.text;
  }
}
