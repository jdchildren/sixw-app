import { WordItem, SentenceLink } from '@/lib/cardStore';

import causeSheepFallCry from '@/assets/cause-sheep-fall-cry.png';
import causeFoxFallCry from '@/assets/cause-fox-fall-cry.png';
import causeBearFallCry from '@/assets/cause-bear-fall-cry.png';
import causeRabbitFallCry from '@/assets/cause-rabbit-fall-cry.png';
import causeRabbitHungryEat from '@/assets/cause-rabbit-hungry-eat.png';
import causeRabbitEatFull from '@/assets/cause-rabbit-eat-full.png';
import causeBearHungryEat from '@/assets/cause-bear-hungry-eat.png';
import causeFoxHungryEat from '@/assets/cause-fox-hungry-eat.png';
import causeSheepHungryEat from '@/assets/cause-sheep-hungry-eat.png';
import causeBearEatFull from '@/assets/cause-bear-eat-full.png';
import causeFoxEatFull from '@/assets/cause-fox-eat-full.png';
import causeSheepEatFull from '@/assets/cause-sheep-eat-full.png';
import causeRabbitSickHospital from '@/assets/cause-rabbit-sick-hospital.png';
import causeFoxSickHospital from '@/assets/cause-fox-sick-hospital.png';
import causeBearSickMedicine from '@/assets/cause-bear-sick-medicine.png';
import causeSheepSickMedicine from '@/assets/cause-sheep-sick-medicine.png';
import causeBearSleepyPunish from '@/assets/cause-bear-sleepy-punish.png';
import causeSheepSleepyPunish from '@/assets/cause-sheep-sleepy-punish.png';
import causeFoxSleepyPunish from '@/assets/cause-fox-sleepy-punish.png';
import causeRabbitSleepyPunish from '@/assets/cause-rabbit-sleepy-punish.png';
import causeBearTiredSleepy from '@/assets/cause-bear-tired-sleepy.png';
import causeSheepTiredSleepy from '@/assets/cause-sheep-tired-sleepy.png';
import causeFoxTiredSleepy from '@/assets/cause-fox-tired-sleepy.png';
import causeRabbitTiredSleepy from '@/assets/cause-rabbit-tired-sleepy.png';

export const causeWords: WordItem[] = [
  // 주어
  { id: 'subj-rabbit', category: 'subject', text: '토끼가' },
  { id: 'subj-bear', category: 'subject', text: '곰이' },
  { id: 'subj-sheep', category: 'subject', text: '양이' },
  { id: 'subj-fox', category: 'subject', text: '여우가' },

  // 원인 (~해서) - object 카테고리로 매핑
  { id: 'cause-fall', category: 'object', text: '넘어져서' },
  { id: 'cause-hungry', category: 'object', text: '배고파서' },
  { id: 'cause-eat-much', category: 'object', text: '많이 먹어서' },
  { id: 'cause-sick', category: 'object', text: '아파서' },
  { id: 'cause-sleepy', category: 'object', text: '졸아서' },
  { id: 'cause-tired', category: 'object', text: '피곤해서' },

  // 결과 (~해요) - verb 카테고리로 매핑
  { id: 'result-cry', category: 'verb', text: '울어요' },
  { id: 'result-eat-a-lot', category: 'verb', text: '많이 먹어요' },
  { id: 'result-full', category: 'verb', text: '배불러요' },
  { id: 'result-hospital', category: 'verb', text: '병원에 가요' },
  { id: 'result-medicine', category: 'verb', text: '약을 먹어요' },
  { id: 'result-punish', category: 'verb', text: '벌을 서요' },
  { id: 'result-sleepy', category: 'verb', text: '졸아요' },
];

export const causeLinks: SentenceLink[] = [
  { subjectId: 'subj-sheep', objectId: 'cause-fall', verbId: 'result-cry', imageUrl: causeSheepFallCry },
  { subjectId: 'subj-fox', objectId: 'cause-fall', verbId: 'result-cry', imageUrl: causeFoxFallCry },
  { subjectId: 'subj-bear', objectId: 'cause-fall', verbId: 'result-cry', imageUrl: causeBearFallCry },
  { subjectId: 'subj-rabbit', objectId: 'cause-fall', verbId: 'result-cry', imageUrl: causeRabbitFallCry },
  { subjectId: 'subj-rabbit', objectId: 'cause-hungry', verbId: 'result-eat-a-lot', imageUrl: causeRabbitHungryEat },
  { subjectId: 'subj-rabbit', objectId: 'cause-eat-much', verbId: 'result-full', imageUrl: causeRabbitEatFull },
  { subjectId: 'subj-bear', objectId: 'cause-hungry', verbId: 'result-eat-a-lot', imageUrl: causeBearHungryEat },
  { subjectId: 'subj-fox', objectId: 'cause-hungry', verbId: 'result-eat-a-lot', imageUrl: causeFoxHungryEat },
  { subjectId: 'subj-sheep', objectId: 'cause-hungry', verbId: 'result-eat-a-lot', imageUrl: causeSheepHungryEat },
  { subjectId: 'subj-bear', objectId: 'cause-eat-much', verbId: 'result-full', imageUrl: causeBearEatFull },
  { subjectId: 'subj-fox', objectId: 'cause-eat-much', verbId: 'result-full', imageUrl: causeFoxEatFull },
  { subjectId: 'subj-sheep', objectId: 'cause-eat-much', verbId: 'result-full', imageUrl: causeSheepEatFull },
  { subjectId: 'subj-rabbit', objectId: 'cause-sick', verbId: 'result-hospital', imageUrl: causeRabbitSickHospital },
  { subjectId: 'subj-fox', objectId: 'cause-sick', verbId: 'result-hospital', imageUrl: causeFoxSickHospital },
  { subjectId: 'subj-bear', objectId: 'cause-sick', verbId: 'result-medicine', imageUrl: causeBearSickMedicine },
  { subjectId: 'subj-sheep', objectId: 'cause-sick', verbId: 'result-medicine', imageUrl: causeSheepSickMedicine },
  { subjectId: 'subj-bear', objectId: 'cause-sleepy', verbId: 'result-punish', imageUrl: causeBearSleepyPunish },
  { subjectId: 'subj-sheep', objectId: 'cause-sleepy', verbId: 'result-punish', imageUrl: causeSheepSleepyPunish },
  { subjectId: 'subj-fox', objectId: 'cause-sleepy', verbId: 'result-punish', imageUrl: causeFoxSleepyPunish },
  { subjectId: 'subj-rabbit', objectId: 'cause-sleepy', verbId: 'result-punish', imageUrl: causeRabbitSleepyPunish },
  { subjectId: 'subj-bear', objectId: 'cause-tired', verbId: 'result-sleepy', imageUrl: causeBearTiredSleepy },
  { subjectId: 'subj-sheep', objectId: 'cause-tired', verbId: 'result-sleepy', imageUrl: causeSheepTiredSleepy },
  { subjectId: 'subj-fox', objectId: 'cause-tired', verbId: 'result-sleepy', imageUrl: causeFoxTiredSleepy },
  { subjectId: 'subj-rabbit', objectId: 'cause-tired', verbId: 'result-sleepy', imageUrl: causeRabbitTiredSleepy },
];
