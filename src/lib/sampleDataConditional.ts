import condSleepySleep from '@/assets/cond-sleepy-sleep.png';
import condRainUmbrella from '@/assets/cond-rain-umbrella.png';
import condHungryEat from '@/assets/cond-hungry-eat.png';
import condDirtyWash from '@/assets/cond-dirty-wash.png';
import condDirtyAirMask from '@/assets/cond-dirty-air-mask.png';
import condHotFan from '@/assets/cond-hot-fan.png';
import condColdCoat from '@/assets/cond-cold-coat.png';
import condMeetGreet from '@/assets/cond-meet-greet.png';
import condMessyClean from '@/assets/cond-messy-clean.png';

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
  { id: 'cond-dirty-air', category: 'condition', text: '공기가 나쁘면' },
  { id: 'cond-hot', category: 'condition', text: '더우면' },
  { id: 'cond-cold', category: 'condition', text: '추우면' },
  { id: 'cond-meet', category: 'condition', text: '만나면' },
  { id: 'cond-messy', category: 'condition', text: '지저분하면' },

  // 행동 (~해요)
  { id: 'act-sleep', category: 'action', text: '자요' },
  { id: 'act-umbrella', category: 'action', text: '우산 써요' },
  { id: 'act-eat', category: 'action', text: '밥 먹어요' },
  { id: 'act-wash', category: 'action', text: '씻어요' },
  { id: 'act-mask', category: 'action', text: '마스크 써요' },
  { id: 'act-fan', category: 'action', text: '부채질해요' },
  { id: 'act-coat', category: 'action', text: '외투 입어요' },
  { id: 'act-greet', category: 'action', text: '인사해요' },
  { id: 'act-clean', category: 'action', text: '청소해요' },
];

export const conditionalLinks: ConditionalLink[] = [
  { conditionId: 'cond-sleepy', actionId: 'act-sleep', imageUrl: condSleepySleep },
  { conditionId: 'cond-rain', actionId: 'act-umbrella', imageUrl: condRainUmbrella },
  { conditionId: 'cond-hungry', actionId: 'act-eat', imageUrl: condHungryEat },
  { conditionId: 'cond-dirty', actionId: 'act-wash', imageUrl: condDirtyWash },
  { conditionId: 'cond-dirty-air', actionId: 'act-mask', imageUrl: condDirtyAirMask },
  { conditionId: 'cond-hot', actionId: 'act-fan', imageUrl: condHotFan },
  { conditionId: 'cond-cold', actionId: 'act-coat', imageUrl: condColdCoat },
  { conditionId: 'cond-meet', actionId: 'act-greet', imageUrl: condMeetGreet },
  { conditionId: 'cond-messy', actionId: 'act-clean', imageUrl: condMessyClean },
];
