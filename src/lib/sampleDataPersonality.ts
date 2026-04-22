import placeholder from '/placeholder.svg';

export interface PersonalityWord {
  id: string;
  text: string;
  imageUrl: string;
}

// 이미지는 추후 src/assets/personality-{id}.png 로 교체 예정.
// 현재는 placeholder를 사용합니다.
export const personalityWords: PersonalityWord[] = [
  { id: 'kind', text: '친절해요', imageUrl: placeholder },
  { id: 'shy-personality', text: '수줍어요', imageUrl: placeholder },
  { id: 'brave', text: '용감해요', imageUrl: placeholder },
  { id: 'cheerful', text: '명랑해요', imageUrl: placeholder },
  { id: 'quiet', text: '조용해요', imageUrl: placeholder },
  { id: 'active', text: '활발해요', imageUrl: placeholder },
  { id: 'diligent', text: '부지런해요', imageUrl: placeholder },
  { id: 'lazy', text: '게을러요', imageUrl: placeholder },
  { id: 'honest', text: '정직해요', imageUrl: placeholder },
  { id: 'careful', text: '꼼꼼해요', imageUrl: placeholder },
  { id: 'careless', text: '덜렁대요', imageUrl: placeholder },
  { id: 'patient', text: '참을성이 많아요', imageUrl: placeholder },
  { id: 'curious', text: '호기심이 많아요', imageUrl: placeholder },
  { id: 'generous', text: '너그러워요', imageUrl: placeholder },
  { id: 'stubborn', text: '고집이 세요', imageUrl: placeholder },
  { id: 'gentle', text: '온순해요', imageUrl: placeholder },
  { id: 'humorous', text: '유머가 많아요', imageUrl: placeholder },
  { id: 'positive', text: '긍정적이에요', imageUrl: placeholder },
  { id: 'sensitive', text: '예민해요', imageUrl: placeholder },
  { id: 'sociable', text: '사교적이에요', imageUrl: placeholder },
];
