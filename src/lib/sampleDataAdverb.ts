export interface AdverbSingle {
  id: string;
  category: string;
  adverb: string;
  verb: string;
  imageUrl?: string;
}

export interface AdverbPair {
  id: string;
  category: string;
  leftAdverb: string;
  rightAdverb: string;
  verb: string;
  leftImageUrl?: string;
  rightImageUrl?: string;
}

export interface AdverbCard {
  id: string;
  sentence: string;
  imageUrl?: string;
}

export const adverbPairs: AdverbPair[] = [
  { id: 'speed',    category: '속도', leftAdverb: '빨리',      rightAdverb: '천천히',    verb: '달려요' },
  { id: 'amount',   category: '양',   leftAdverb: '많이',      rightAdverb: '조금',      verb: '먹어요' },
  { id: 'size',     category: '크기', leftAdverb: '크게',      rightAdverb: '작게',      verb: '말해요' },
  { id: 'force1',   category: '힘',   leftAdverb: '살살',      rightAdverb: '힘껏',      verb: '안아요' },
  { id: 'force2',   category: '힘',   leftAdverb: '꽉',        rightAdverb: '살짝',      verb: '잡아요' },
  { id: 'together', category: '함께', leftAdverb: '함께',      rightAdverb: '혼자',      verb: '놀아요' },
  { id: 'dir1',     category: '방향', leftAdverb: '앞으로',    rightAdverb: '뒤로',      verb: '가요' },
  { id: 'dir2',     category: '방향', leftAdverb: '위로',      rightAdverb: '아래로',    verb: '올라가요' },
  { id: 'dir3',     category: '방향', leftAdverb: '바로',      rightAdverb: '돌아서',    verb: '가요' },
  { id: 'dist',     category: '거리', leftAdverb: '멀리',      rightAdverb: '가까이',    verb: '서요' },
  { id: 'height',   category: '높이', leftAdverb: '높이',      rightAdverb: '낮게',      verb: '점프해요' },
  { id: 'full',     category: '상태', leftAdverb: '가득',      rightAdverb: '텅',        verb: '담아요' },
  { id: 'clean',    category: '상태', leftAdverb: '깨끗이',    rightAdverb: '더럽게',    verb: '씻어요' },
  { id: 'length',   category: '상태', leftAdverb: '길게',      rightAdverb: '짧게',      verb: '잘라요' },
  { id: 'time',     category: '시간', leftAdverb: '일찍',      rightAdverb: '늦게',      verb: '일어나요' },
  { id: 'temp',     category: '온도', leftAdverb: '따뜻하게',  rightAdverb: '차갑게',    verb: '대해요' },
  { id: 'order',    category: '순서', leftAdverb: '먼저',      rightAdverb: '나중에',    verb: '해요' },
  { id: 'posture',  category: '태도', leftAdverb: '바르게',    rightAdverb: '삐딱하게',  verb: '앉아요' },
  { id: 'emotion',  category: '감정', leftAdverb: '신나게',    rightAdverb: '시무룩하게', verb: '말해요' },
  { id: 'sound',    category: '소리', leftAdverb: '조용히',    rightAdverb: '시끄럽게',  verb: '놀아요' },
  { id: 'care',     category: '정성', leftAdverb: '꼼꼼히',    rightAdverb: '대충',      verb: '해요' },
];

export const adverbSingles: AdverbSingle[] = [
  { id: 'moderate', category: '양', adverb: '적당히', verb: '먹어요' },
];
