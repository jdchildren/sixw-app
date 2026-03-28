import condSleepySleep from '@/assets/cond-sleepy-sleep.png';
import condRainUmbrella from '@/assets/cond-rain-umbrella.png';
import condHungryEat from '@/assets/cond-hungry-eat.png';
import condDirtyWash from '@/assets/cond-dirty-wash.png';

export interface ConditionalWord {
  id: string;
  category: 'condition' | 'action';
  text: string;
}

export interface ConditionalLink {
  conditionId: string;
  actionId: string;
  imageUrl: string;
}

export const conditionalWords: ConditionalWord[] = [
  // 조건 (~면)
  { id: 'cond-sleepy', category: 'condition', text: '졸리면' },
  { id: 'cond-rain', category: 'condition', text: '비 오면' },
  { id: 'cond-hungry', category: 'condition', text: '배고프면' },
  { id: 'cond-dirty', category: 'condition', text: '더러우면' },

  // 행동 (~해요)
  { id: 'act-sleep', category: 'action', text: '자요' },
  { id: 'act-umbrella', category: 'action', text: '우산 써요' },
  { id: 'act-eat', category: 'action', text: '밥 먹어요' },
  { id: 'act-wash', category: 'action', text: '씻어요' },
];

export const conditionalLinks: ConditionalLink[] = [
  { conditionId: 'cond-sleepy', actionId: 'act-sleep', imageUrl: condSleepySleep },
  { conditionId: 'cond-rain', actionId: 'act-umbrella', imageUrl: condRainUmbrella },
  { conditionId: 'cond-hungry', actionId: 'act-eat', imageUrl: condHungryEat },
  { conditionId: 'cond-dirty', actionId: 'act-wash', imageUrl: condDirtyWash },
];
