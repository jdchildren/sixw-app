import { WordItem, SentenceLink } from '@/lib/cardStore';

import causeSheepFallCry from '@/assets/cause-sheep-fall-cry.png';
import causeFoxFallCry from '@/assets/cause-fox-fall-cry.png';
import causeBearFallCry from '@/assets/cause-bear-fall-cry.png';
import causeRabbitFallCry from '@/assets/cause-rabbit-fall-cry.png';
import causeRabbitHungryEat from '@/assets/cause-rabbit-hungry-eat.png';
import causeRabbitEatFull from '@/assets/cause-rabbit-eat-full.png';

export const causeWords: WordItem[] = [
  // 주어
  { id: 'subj-rabbit', category: 'subject', text: '토끼가' },
  { id: 'subj-bear', category: 'subject', text: '곰이' },
  { id: 'subj-sheep', category: 'subject', text: '양이' },
  { id: 'subj-fox', category: 'subject', text: '여우가' },

  // 원인 (~해서) - object 카테고리로 매핑
  { id: 'cause-fall', category: 'object', text: '넘어져서' },
  { id: 'cause-hungry', category: 'object', text: '배고파서' },
  { id: 'cause-eat-много', category: 'object', text: '많이 먹어서' },

  // 결과 (~해요) - verb 카테고리로 매핑
  { id: 'result-cry', category: 'verb', text: '울어요' },
  { id: 'result-eat-a-lot', category: 'verb', text: '많이 먹어요' },
  { id: 'result-full', category: 'verb', text: '배불러요' },
];

export const causeLinks: SentenceLink[] = [
  { subjectId: 'subj-sheep', objectId: 'cause-fall', verbId: 'result-cry', imageUrl: causeSheepFallCry },
  { subjectId: 'subj-fox', objectId: 'cause-fall', verbId: 'result-cry', imageUrl: causeFoxFallCry },
  { subjectId: 'subj-bear', objectId: 'cause-fall', verbId: 'result-cry', imageUrl: causeBearFallCry },
  { subjectId: 'subj-rabbit', objectId: 'cause-fall', verbId: 'result-cry', imageUrl: causeRabbitFallCry },
  { subjectId: 'subj-rabbit', objectId: 'cause-hungry', verbId: 'result-eat-a-lot', imageUrl: causeRabbitHungryEat },
  { subjectId: 'subj-rabbit', objectId: 'cause-eat-много', verbId: 'result-full', imageUrl: causeRabbitEatFull },
];
