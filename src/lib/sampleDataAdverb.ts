import adverbSpeedFast      from '@/assets/adverb-speed-fast.png';
import adverbSpeedSlow      from '@/assets/adverb-speed-slow.png';
import adverbSpeedCompare   from '@/assets/adverb-speed-compare.png';
import adverbAmountMany     from '@/assets/adverb-amount-many.png';
import adverbAmountMod      from '@/assets/adverb-amount-moderate.png';
import adverbAmountLittle   from '@/assets/adverb-amount-little.png';
import adverbAmountCompare  from '@/assets/adverb-amount-compare.png';
import adverbSizeBig        from '@/assets/adverb-size-big.png';
import adverbSizeSmall      from '@/assets/adverb-size-small.png';
import adverbSizeCompare    from '@/assets/adverb-size-compare.png';
import adverbForceGentle    from '@/assets/adverb-force-gentle.png';
import adverbForceStrong    from '@/assets/adverb-force-strong.png';
import adverbForceCompare   from '@/assets/adverb-force-compare.png';
import adverbGripTight      from '@/assets/adverb-grip-tight.png';
import adverbGripLight      from '@/assets/adverb-grip-light.png';
import adverbGripCompare    from '@/assets/adverb-grip-compare.png';
import adverbTogetherWith   from '@/assets/adverb-together-with.png';
import adverbTogetherAlone  from '@/assets/adverb-together-alone.png';
import adverbTogetherCompare from '@/assets/adverb-together-compare.png';
import adverbRouteDirect    from '@/assets/adverb-route-direct.png';
import adverbRouteAround    from '@/assets/adverb-route-around.png';
import adverbRouteCompare   from '@/assets/adverb-route-compare.png';
import adverbMethodCorrect  from '@/assets/adverb-method-correct.png';
import adverbMethodReverse  from '@/assets/adverb-method-reverse.png';
import adverbMethodCompare  from '@/assets/adverb-method-compare.png';
import adverbFreqAlways     from '@/assets/adverb-freq-always.png';
import adverbFreqOften      from '@/assets/adverb-freq-often.png';
import adverbFreqSometimes  from '@/assets/adverb-freq-sometimes.png';
import adverbDistFar        from '@/assets/adverb-dist-far.png';
import adverbDistNear       from '@/assets/adverb-dist-near.png';
import adverbDistCompare    from '@/assets/adverb-dist-compare.png';
import adverbHeightHigh     from '@/assets/adverb-height-high.png';
import adverbHeightLow      from '@/assets/adverb-height-low.png';
import adverbHeightCompare  from '@/assets/adverb-height-compare.png';
import adverbFullFull       from '@/assets/adverb-full-full.png';
import adverbCleanClean     from '@/assets/adverb-clean-clean.png';
import adverbCleanDirty     from '@/assets/adverb-clean-dirty.png';
import adverbLengthLong     from '@/assets/adverb-length-long.png';
import adverbLengthShort    from '@/assets/adverb-length-short.png';
import adverbTimeEarly      from '@/assets/adverb-time-early.png';
import adverbTimeLate       from '@/assets/adverb-time-late.png';
import adverbTempWarm       from '@/assets/adverb-temp-warm.png';
import adverbTempCold       from '@/assets/adverb-temp-cold.png';
import adverbWearWarm       from '@/assets/adverb-wear-warm.png';
import adverbWearCool       from '@/assets/adverb-wear-cool.png';
import adverbWearCompare    from '@/assets/adverb-wear-compare.png';
import adverbPostureStraight from '@/assets/adverb-posture-straight.png';
import adverbPostureSlouch  from '@/assets/adverb-posture-slouch.png';
import adverbPostureCompare from '@/assets/adverb-posture-compare.png';
import adverbSoundQuiet     from '@/assets/adverb-sound-quiet.png';
import adverbSoundLoud      from '@/assets/adverb-sound-loud.png';
import adverbSoundCompare   from '@/assets/adverb-sound-compare.png';
import adverbCareCareful    from '@/assets/adverb-care-careful.png';
import adverbCareSloppy     from '@/assets/adverb-care-sloppy.png';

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
    { adverb: '함께',    verb: '놀아요', imageUrl: adverbTogetherWith },
    { adverb: '혼자',    verb: '놀아요', imageUrl: adverbTogetherAlone },
  ], groupCard: { label: '함께 / 혼자 놀아요', imageUrl: adverbTogetherCompare }},
  { id: 'route',    category: '경로', items: [
    { adverb: '바로',    verb: '가요', imageUrl: adverbRouteDirect },
    { adverb: '돌아서',  verb: '가요', imageUrl: adverbRouteAround },
  ], groupCard: { label: '바로 / 돌아서 가요', imageUrl: adverbRouteCompare }},
  { id: 'method',   category: '방법', items: [
    { adverb: '제대로',  verb: '입어요', imageUrl: adverbMethodCorrect },
    { adverb: '거꾸로',  verb: '입어요', imageUrl: adverbMethodReverse },
  ], groupCard: { label: '제대로 / 거꾸로 입어요', imageUrl: adverbMethodCompare }},
  { id: 'freq',     category: '빈도', items: [
    { adverb: '항상',    verb: '운동해요', imageUrl: adverbFreqAlways },
    { adverb: '자주',    verb: '운동해요', imageUrl: adverbFreqOften },
    { adverb: '가끔',    verb: '운동해요', imageUrl: adverbFreqSometimes },
  ]},
  { id: 'dist',     category: '거리', items: [
    { adverb: '멀리',    verb: '서요', imageUrl: adverbDistFar },
    { adverb: '가까이',  verb: '서요', imageUrl: adverbDistNear },
  ], groupCard: { label: '멀리 / 가까이 서요', imageUrl: adverbDistCompare }},
  { id: 'height',   category: '높이', items: [
    { adverb: '높이',    verb: '던져요', imageUrl: adverbHeightHigh },
    { adverb: '낮게',    verb: '던져요', imageUrl: adverbHeightLow },
  ], groupCard: { label: '높이 / 낮게 던져요', imageUrl: adverbHeightCompare }},
  { id: 'full',     category: '상태', items: [
    { adverb: '가득',    verb: '채워요', imageUrl: adverbFullFull },
  ]},
  { id: 'clean',    category: '상태', items: [
    { adverb: '깨끗하게', verb: '치워요', imageUrl: adverbCleanClean },
    { adverb: '더럽게',  verb: '놀아요', imageUrl: adverbCleanDirty },
  ]},
  { id: 'length',   category: '상태', items: [
    { adverb: '길게',    verb: '만들어요', imageUrl: adverbLengthLong },
    { adverb: '짧게',    verb: '만들어요', imageUrl: adverbLengthShort },
  ]},
  { id: 'time',     category: '시간', items: [
    { adverb: '일찍',    verb: '일어나요', imageUrl: adverbTimeEarly },
    { adverb: '늦게',    verb: '일어나요', imageUrl: adverbTimeLate },
  ]},
  { id: 'temp',     category: '온도', items: [
    { adverb: '따뜻하게', verb: '데워요', imageUrl: adverbTempWarm },
    { adverb: '차갑게',  verb: '식혀요', imageUrl: adverbTempCold },
  ]},
  { id: 'posture',  category: '태도', items: [
    { adverb: '바르게',     verb: '앉아요', imageUrl: adverbPostureStraight },
    { adverb: '삐딱하게',   verb: '앉아요', imageUrl: adverbPostureSlouch },
  ], groupCard: { label: '바르게 / 삐딱하게 앉아요', imageUrl: adverbPostureCompare }},
  { id: 'wear',     category: '온도', items: [
    { adverb: '따뜻하게', verb: '입어요', imageUrl: adverbWearWarm },
    { adverb: '시원하게', verb: '입어요', imageUrl: adverbWearCool },
  ], groupCard: { label: '따뜻하게 / 시원하게 입어요', imageUrl: adverbWearCompare }},
  { id: 'sound',    category: '소리', items: [
    { adverb: '조용하게',   verb: '놀아요', imageUrl: adverbSoundQuiet },
    { adverb: '시끄럽게',   verb: '놀아요', imageUrl: adverbSoundLoud },
  ], groupCard: { label: '조용하게 / 시끄럽게 놀아요', imageUrl: adverbSoundCompare }},
  { id: 'care',     category: '정성', items: [
    { adverb: '꼼꼼히',     verb: '해요', imageUrl: adverbCareCareful },
    { adverb: '대충',       verb: '해요', imageUrl: adverbCareSloppy },
  ]},
];
