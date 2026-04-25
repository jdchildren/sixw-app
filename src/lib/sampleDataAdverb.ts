import adverbSpeedFast    from '@/assets/adverb-speed-fast.png';
import adverbSpeedSlow    from '@/assets/adverb-speed-slow.png';
import adverbSpeedCompare from '@/assets/adverb-speed-compare.png';
import adverbAmountMany   from '@/assets/adverb-amount-many.png';
import adverbAmountMod    from '@/assets/adverb-amount-moderate.png';
import adverbAmountLittle from '@/assets/adverb-amount-little.png';
import adverbAmountCompare from '@/assets/adverb-amount-compare.png';
import adverbSizeBig      from '@/assets/adverb-size-big.png';
import adverbSizeSmall    from '@/assets/adverb-size-small.png';
import adverbSizeCompare   from '@/assets/adverb-size-compare.png';
import adverbForceGentle  from '@/assets/adverb-force-gentle.png';
import adverbForceStrong  from '@/assets/adverb-force-strong.png';
import adverbForceCompare from '@/assets/adverb-force-compare.png';
import adverbGripTight    from '@/assets/adverb-grip-tight.png';
import adverbGripLight    from '@/assets/adverb-grip-light.png';
import adverbGripCompare  from '@/assets/adverb-grip-compare.png';

export interface AdverbItem {
  adverb: string;
  verb: string;
  imageUrl?: string;
}

export interface AdverbGroupCard {
  label: string;      // 카드에 표시될 문장
  imageUrl?: string;  // 비교 이미지 (두 개념이 한 장에)
}

export interface AdverbGroup {
  id: string;
  category: string;
  items: AdverbItem[];
  groupCard?: AdverbGroupCard; // 그룹 추가 시 함께 추가되는 보너스 비교 카드
}

export interface AdverbCard {
  id: string;
  sentence: string;
  imageUrl?: string;
}

export const adverbGroups: AdverbGroup[] = [
  { id: 'speed',    category: '속도', items: [
    { adverb: '빨리',   verb: '가요',   imageUrl: adverbSpeedFast },
    { adverb: '천천히', verb: '가요',   imageUrl: adverbSpeedSlow },
  ], groupCard: { label: '빨리 / 천천히 가요', imageUrl: adverbSpeedCompare }},
  { id: 'amount',   category: '양',   items: [
    { adverb: '많이',   verb: '먹어요', imageUrl: adverbAmountMany },
    { adverb: '적당히', verb: '먹어요', imageUrl: adverbAmountMod },
    { adverb: '조금',   verb: '먹어요', imageUrl: adverbAmountLittle },
  ], groupCard: { label: '많이 / 조금 먹어요', imageUrl: adverbAmountCompare }},
  { id: 'size',     category: '크기', items: [
    { adverb: '크게',   verb: '말해요', imageUrl: adverbSizeBig },
    { adverb: '작게',   verb: '말해요', imageUrl: adverbSizeSmall },
  ], groupCard: { label: '크게 / 작게 말해요', imageUrl: adverbSizeCompare }},
  { id: 'force1',   category: '힘',   items: [
    { adverb: '살살',    verb: '공을 던져요', imageUrl: adverbForceGentle },
    { adverb: '세게',    verb: '공을 던져요', imageUrl: adverbForceStrong },
  ], groupCard: { label: '살살 / 세게 공을 차요', imageUrl: adverbForceCompare }},
  { id: 'force2',   category: '힘',   items: [
    { adverb: '꽉',      verb: '잡아요', imageUrl: adverbGripTight },
    { adverb: '살짝',    verb: '잡아요', imageUrl: adverbGripLight },
  ], groupCard: { label: '꽉 / 살짝 잡아요', imageUrl: adverbGripCompare }},
  { id: 'together', category: '함께', items: [
    { adverb: '함께',    verb: '놀아요' },
    { adverb: '혼자',    verb: '놀아요' },
  ]},
  { id: 'route',    category: '경로', items: [
    { adverb: '바로',    verb: '가요' },
    { adverb: '돌아서',  verb: '가요' },
  ]},
  { id: 'method',   category: '방법', items: [
    { adverb: '바르게',  verb: '걸어요' },
    { adverb: '거꾸로',  verb: '걸어요' },
  ]},
  { id: 'freq',     category: '빈도', items: [
    { adverb: '항상',    verb: '운동해요' },
    { adverb: '자주',    verb: '운동해요' },
    { adverb: '가끔',    verb: '운동해요' },
  ]},
  { id: 'dist',     category: '거리', items: [
    { adverb: '멀리',    verb: '서요' },
    { adverb: '가까이',  verb: '서요' },
  ]},
  { id: 'height',   category: '높이', items: [
    { adverb: '높이',    verb: '점프해요' },
    { adverb: '낮게',    verb: '앉아요' },
  ]},
  { id: 'full',     category: '상태', items: [
    { adverb: '가득',    verb: '담아요' },
    { adverb: '텅',      verb: '비워요' },
  ]},
  { id: 'clean',    category: '상태', items: [
    { adverb: '깨끗이',  verb: '씻어요' },
    { adverb: '더럽게',  verb: '놀아요' },
  ]},
  { id: 'length',   category: '상태', items: [
    { adverb: '길게',    verb: '잘라요' },
    { adverb: '짧게',    verb: '잘라요' },
  ]},
  { id: 'time',     category: '시간', items: [
    { adverb: '일찍',    verb: '일어나요' },
    { adverb: '늦게',    verb: '일어나요' },
  ]},
  { id: 'temp',     category: '온도', items: [
    { adverb: '따뜻하게', verb: '대해요' },
    { adverb: '차갑게',  verb: '대해요' },
  ]},
  { id: 'order',    category: '순서', items: [
    { adverb: '먼저',    verb: '해요' },
    { adverb: '나중에',  verb: '해요' },
  ]},
  { id: 'posture',  category: '태도', items: [
    { adverb: '바르게',     verb: '앉아요' },
    { adverb: '삐딱하게',   verb: '앉아요' },
  ]},
  { id: 'emotion',  category: '감정', items: [
    { adverb: '신나게',     verb: '말해요' },
    { adverb: '시무룩하게', verb: '말해요' },
  ]},
  { id: 'sound',    category: '소리', items: [
    { adverb: '조용히',     verb: '놀아요' },
    { adverb: '시끄럽게',   verb: '놀아요' },
  ]},
  { id: 'care',     category: '정성', items: [
    { adverb: '꼼꼼히',     verb: '해요' },
    { adverb: '대충',       verb: '해요' },
  ]},
];
