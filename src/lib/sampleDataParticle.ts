import particleRabbitIGaEatApple from '@/assets/particle-rabbit-i-ga-eat-apple.png';
import particleRabbitEunNeunEatApple from '@/assets/particle-rabbit-eun-neun-eat-apple.png';
import particleRabbitDoEatApple from '@/assets/particle-rabbit-do-eat-apple.png';
import particleRabbitManEatApple from '@/assets/particle-rabbit-man-eat-apple.png';
import particleBearIGaEatApple from '@/assets/particle-bear-i-ga-eat-apple.png';
import particleBearEunNeunEatApple from '@/assets/particle-bear-eun-neun-eat-apple.png';
import particleBearDoEatApple from '@/assets/particle-bear-do-eat-apple.png';
import particleBearManEatApple from '@/assets/particle-bear-man-eat-apple.png';
import particleSheepIGaEatApple from '@/assets/particle-sheep-i-ga-eat-apple.png';
import particleSheepEunNeunEatApple from '@/assets/particle-sheep-eun-neun-eat-apple.png';
import particleSheepDoEatApple from '@/assets/particle-sheep-do-eat-apple.png';
import particleSheepManEatApple from '@/assets/particle-sheep-man-eat-apple.png';
import particleFoxIGaEatApple from '@/assets/particle-fox-i-ga-eat-apple.png';
import particleFoxEunNeunEatApple from '@/assets/particle-fox-eun-neun-eat-apple.png';
import particleFoxDoEatApple from '@/assets/particle-fox-do-eat-apple.png';
import particleFoxManEatApple from '@/assets/particle-fox-man-eat-apple.png';
import particleRabbitIGaWearHat from '@/assets/particle-rabbit-i-ga-wear-hat.png';
import particleRabbitEunNeunWearHat from '@/assets/particle-rabbit-eun-neun-wear-hat.png';
import particleRabbitDoWearHat from '@/assets/particle-rabbit-do-wear-hat.png';
import particleRabbitManWearHat from '@/assets/particle-rabbit-man-wear-hat.png';
import particleBearIGaWearHat from '@/assets/particle-bear-i-ga-wear-hat.png';
import particleBearEunNeunWearHat from '@/assets/particle-bear-eun-neun-wear-hat.png';
import particleBearDoWearHat from '@/assets/particle-bear-do-wear-hat.png';
import particleBearManWearHat from '@/assets/particle-bear-man-wear-hat.png';
import particleSheepIGaWearHat from '@/assets/particle-sheep-i-ga-wear-hat.png';
import particleSheepEunNeunWearHat from '@/assets/particle-sheep-eun-neun-wear-hat.png';
import particleSheepDoWearHat from '@/assets/particle-sheep-do-wear-hat.png';
import particleSheepManWearHat from '@/assets/particle-sheep-man-wear-hat.png';
import particleFoxIGaWearHat from '@/assets/particle-fox-i-ga-wear-hat.png';
import particleFoxEunNeunWearHat from '@/assets/particle-fox-eun-neun-wear-hat.png';
import particleFoxDoWearHat from '@/assets/particle-fox-do-wear-hat.png';
import particleFoxManWearHat from '@/assets/particle-fox-man-wear-hat.png';
import particleRabbitIGaReadBook from '@/assets/particle-rabbit-i-ga-read-book.png';
import particleRabbitEunNeunReadBook from '@/assets/particle-rabbit-eun-neun-read-book.png';
import particleRabbitDoReadBook from '@/assets/particle-rabbit-do-read-book.png';
import particleRabbitManReadBook from '@/assets/particle-rabbit-man-read-book.png';
import particleBearIGaReadBook from '@/assets/particle-bear-i-ga-read-book.png';
import particleBearEunNeunReadBook from '@/assets/particle-bear-eun-neun-read-book.png';
import particleBearDoReadBook from '@/assets/particle-bear-do-read-book.png';
import particleBearManReadBook from '@/assets/particle-bear-man-read-book.png';
import particleSheepIGaReadBook from '@/assets/particle-sheep-i-ga-read-book.png';
import particleSheepEunNeunReadBook from '@/assets/particle-sheep-eun-neun-read-book.png';
import particleSheepDoReadBook from '@/assets/particle-sheep-do-read-book.png';
import particleSheepManReadBook from '@/assets/particle-sheep-man-read-book.png';
import particleFoxIGaReadBook from '@/assets/particle-fox-i-ga-read-book.png';
import particleFoxEunNeunReadBook from '@/assets/particle-fox-eun-neun-read-book.png';
import particleFoxDoReadBook from '@/assets/particle-fox-do-read-book.png';
import particleFoxManReadBook from '@/assets/particle-fox-man-read-book.png';
import particleRabbitIGaDrum from '@/assets/particle-rabbit-i-ga-drum.png';
import particleRabbitEunNeunDrum from '@/assets/particle-rabbit-eun-neun-drum.png';
import particleRabbitDoDrum from '@/assets/particle-rabbit-do-drum.png';
import particleRabbitManDrum from '@/assets/particle-rabbit-man-drum.png';
import particleBearIGaDrum from '@/assets/particle-bear-i-ga-drum.png';
import particleBearEunNeunDrum from '@/assets/particle-bear-eun-neun-drum.png';
import particleBearDoDrum from '@/assets/particle-bear-do-drum.png';
import particleBearManDrum from '@/assets/particle-bear-man-drum.png';
import particleSheepIGaDrum from '@/assets/particle-sheep-i-ga-drum.png';
import particleSheepEunNeunDrum from '@/assets/particle-sheep-eun-neun-drum.png';
import particleSheepDoDrum from '@/assets/particle-sheep-do-drum.png';
import particleSheepManDrum from '@/assets/particle-sheep-man-drum.png';
import particleFoxIGaDrum from '@/assets/particle-fox-i-ga-drum.png';
import particleFoxEunNeunDrum from '@/assets/particle-fox-eun-neun-drum.png';
import particleFoxDoDrum from '@/assets/particle-fox-do-drum.png';
import particleFoxManDrum from '@/assets/particle-fox-man-drum.png';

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
  { id: 'wear-hat',    text: '모자를 써요' },
  { id: 'read-book',   text: '책을 읽어요' },
  { id: 'drum',        text: '북을 쳐요' },
];

export const particleLinks: ParticleLink[] = [
  // 토끼 + 사과를 먹어요
  { subjectId: 'rabbit', particleId: 'i-ga',     actionId: 'eat-apple', imageUrl: particleRabbitIGaEatApple },
  { subjectId: 'rabbit', particleId: 'eun-neun', actionId: 'eat-apple', imageUrl: particleRabbitEunNeunEatApple },
  { subjectId: 'rabbit', particleId: 'do',        actionId: 'eat-apple', imageUrl: particleRabbitDoEatApple },
  { subjectId: 'rabbit', particleId: 'man',       actionId: 'eat-apple', imageUrl: particleRabbitManEatApple },
  // 곰 + 사과를 먹어요
  { subjectId: 'bear', particleId: 'i-ga',     actionId: 'eat-apple', imageUrl: particleBearIGaEatApple },
  { subjectId: 'bear', particleId: 'eun-neun', actionId: 'eat-apple', imageUrl: particleBearEunNeunEatApple },
  { subjectId: 'bear', particleId: 'do',        actionId: 'eat-apple', imageUrl: particleBearDoEatApple },
  { subjectId: 'bear', particleId: 'man',       actionId: 'eat-apple', imageUrl: particleBearManEatApple },
  // 양 + 사과를 먹어요
  { subjectId: 'sheep', particleId: 'i-ga',     actionId: 'eat-apple', imageUrl: particleSheepIGaEatApple },
  { subjectId: 'sheep', particleId: 'eun-neun', actionId: 'eat-apple', imageUrl: particleSheepEunNeunEatApple },
  { subjectId: 'sheep', particleId: 'do',        actionId: 'eat-apple', imageUrl: particleSheepDoEatApple },
  { subjectId: 'sheep', particleId: 'man',       actionId: 'eat-apple', imageUrl: particleSheepManEatApple },
  // 여우 + 사과를 먹어요
  { subjectId: 'fox', particleId: 'i-ga',     actionId: 'eat-apple', imageUrl: particleFoxIGaEatApple },
  { subjectId: 'fox', particleId: 'eun-neun', actionId: 'eat-apple', imageUrl: particleFoxEunNeunEatApple },
  { subjectId: 'fox', particleId: 'do',        actionId: 'eat-apple', imageUrl: particleFoxDoEatApple },
  { subjectId: 'fox', particleId: 'man',       actionId: 'eat-apple', imageUrl: particleFoxManEatApple },
  // 모자를 써요
  { subjectId: 'rabbit', particleId: 'i-ga',     actionId: 'wear-hat', imageUrl: particleRabbitIGaWearHat },
  { subjectId: 'rabbit', particleId: 'eun-neun', actionId: 'wear-hat', imageUrl: particleRabbitEunNeunWearHat },
  { subjectId: 'rabbit', particleId: 'do',        actionId: 'wear-hat', imageUrl: particleRabbitDoWearHat },
  { subjectId: 'rabbit', particleId: 'man',       actionId: 'wear-hat', imageUrl: particleRabbitManWearHat },
  { subjectId: 'bear',   particleId: 'i-ga',     actionId: 'wear-hat', imageUrl: particleBearIGaWearHat },
  { subjectId: 'bear',   particleId: 'eun-neun', actionId: 'wear-hat', imageUrl: particleBearEunNeunWearHat },
  { subjectId: 'bear',   particleId: 'do',        actionId: 'wear-hat', imageUrl: particleBearDoWearHat },
  { subjectId: 'bear',   particleId: 'man',       actionId: 'wear-hat', imageUrl: particleBearManWearHat },
  { subjectId: 'sheep',  particleId: 'i-ga',     actionId: 'wear-hat', imageUrl: particleSheepIGaWearHat },
  { subjectId: 'sheep',  particleId: 'eun-neun', actionId: 'wear-hat', imageUrl: particleSheepEunNeunWearHat },
  { subjectId: 'sheep',  particleId: 'do',        actionId: 'wear-hat', imageUrl: particleSheepDoWearHat },
  { subjectId: 'sheep',  particleId: 'man',       actionId: 'wear-hat', imageUrl: particleSheepManWearHat },
  { subjectId: 'fox',    particleId: 'i-ga',     actionId: 'wear-hat', imageUrl: particleFoxIGaWearHat },
  { subjectId: 'fox',    particleId: 'eun-neun', actionId: 'wear-hat', imageUrl: particleFoxEunNeunWearHat },
  { subjectId: 'fox',    particleId: 'do',        actionId: 'wear-hat', imageUrl: particleFoxDoWearHat },
  { subjectId: 'fox',    particleId: 'man',       actionId: 'wear-hat', imageUrl: particleFoxManWearHat },
  // 책을 읽어요
  { subjectId: 'rabbit', particleId: 'i-ga',     actionId: 'read-book', imageUrl: particleRabbitIGaReadBook },
  { subjectId: 'rabbit', particleId: 'eun-neun', actionId: 'read-book', imageUrl: particleRabbitEunNeunReadBook },
  { subjectId: 'rabbit', particleId: 'do',        actionId: 'read-book', imageUrl: particleRabbitDoReadBook },
  { subjectId: 'rabbit', particleId: 'man',       actionId: 'read-book', imageUrl: particleRabbitManReadBook },
  { subjectId: 'bear',   particleId: 'i-ga',     actionId: 'read-book', imageUrl: particleBearIGaReadBook },
  { subjectId: 'bear',   particleId: 'eun-neun', actionId: 'read-book', imageUrl: particleBearEunNeunReadBook },
  { subjectId: 'bear',   particleId: 'do',        actionId: 'read-book', imageUrl: particleBearDoReadBook },
  { subjectId: 'bear',   particleId: 'man',       actionId: 'read-book', imageUrl: particleBearManReadBook },
  { subjectId: 'sheep',  particleId: 'i-ga',     actionId: 'read-book', imageUrl: particleSheepIGaReadBook },
  { subjectId: 'sheep',  particleId: 'eun-neun', actionId: 'read-book', imageUrl: particleSheepEunNeunReadBook },
  { subjectId: 'sheep',  particleId: 'do',        actionId: 'read-book', imageUrl: particleSheepDoReadBook },
  { subjectId: 'sheep',  particleId: 'man',       actionId: 'read-book', imageUrl: particleSheepManReadBook },
  { subjectId: 'fox',    particleId: 'i-ga',     actionId: 'read-book', imageUrl: particleFoxIGaReadBook },
  { subjectId: 'fox',    particleId: 'eun-neun', actionId: 'read-book', imageUrl: particleFoxEunNeunReadBook },
  { subjectId: 'fox',    particleId: 'do',        actionId: 'read-book', imageUrl: particleFoxDoReadBook },
  { subjectId: 'fox',    particleId: 'man',       actionId: 'read-book', imageUrl: particleFoxManReadBook },
  // 북을 쳐요
  { subjectId: 'rabbit', particleId: 'i-ga',     actionId: 'drum', imageUrl: particleRabbitIGaDrum },
  { subjectId: 'rabbit', particleId: 'eun-neun', actionId: 'drum', imageUrl: particleRabbitEunNeunDrum },
  { subjectId: 'rabbit', particleId: 'do',        actionId: 'drum', imageUrl: particleRabbitDoDrum },
  { subjectId: 'rabbit', particleId: 'man',       actionId: 'drum', imageUrl: particleRabbitManDrum },
  { subjectId: 'bear',   particleId: 'i-ga',     actionId: 'drum', imageUrl: particleBearIGaDrum },
  { subjectId: 'bear',   particleId: 'eun-neun', actionId: 'drum', imageUrl: particleBearEunNeunDrum },
  { subjectId: 'bear',   particleId: 'do',        actionId: 'drum', imageUrl: particleBearDoDrum },
  { subjectId: 'bear',   particleId: 'man',       actionId: 'drum', imageUrl: particleBearManDrum },
  { subjectId: 'sheep',  particleId: 'i-ga',     actionId: 'drum', imageUrl: particleSheepIGaDrum },
  { subjectId: 'sheep',  particleId: 'eun-neun', actionId: 'drum', imageUrl: particleSheepEunNeunDrum },
  { subjectId: 'sheep',  particleId: 'do',        actionId: 'drum', imageUrl: particleSheepDoDrum },
  { subjectId: 'sheep',  particleId: 'man',       actionId: 'drum', imageUrl: particleSheepManDrum },
  { subjectId: 'fox',    particleId: 'i-ga',     actionId: 'drum', imageUrl: particleFoxIGaDrum },
  { subjectId: 'fox',    particleId: 'eun-neun', actionId: 'drum', imageUrl: particleFoxEunNeunDrum },
  { subjectId: 'fox',    particleId: 'do',        actionId: 'drum', imageUrl: particleFoxDoDrum },
  { subjectId: 'fox',    particleId: 'man',       actionId: 'drum', imageUrl: particleFoxManDrum },
];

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
