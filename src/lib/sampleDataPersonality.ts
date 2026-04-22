import placeholder from '/placeholder.svg';
import lazyImg from '@/assets/personality-lazy.png';
import diligentImg from '@/assets/personality-diligent.png';
import carefulImg from '@/assets/personality-careful.png';
import thriftyImg from '@/assets/personality-thrifty.png';
import positiveImg from '@/assets/personality-positive.png';
import generousImg from '@/assets/personality-generous.png';
import shyImg from '@/assets/personality-shy.png';
import stubbornImg from '@/assets/personality-stubborn.png';
import cheerfulImg from '@/assets/personality-cheerful.png';
import carelessImg from '@/assets/personality-careless.png';
import sensitiveImg from '@/assets/personality-sensitive.png';
import humorousImg from '@/assets/personality-humorous.png';
import braveImg from '@/assets/personality-brave.png';
import quietImg from '@/assets/personality-quiet.png';
import kindImg from '@/assets/personality-kind.png';
import curiousImg from '@/assets/personality-curious.png';
import patientImg from '@/assets/personality-patient.png';

export interface PersonalityWord {
  id: string;
  text: string;
  imageUrl: string;
}

// 이미지는 추후 src/assets/personality-{id}.png 로 교체 예정.
// 아직 이미지가 없는 항목은 placeholder를 사용합니다.
export const personalityWords: PersonalityWord[] = [
  { id: 'kind', text: '친절해요', imageUrl: kindImg },
  { id: 'shy-personality', text: '수줍어요', imageUrl: shyImg },
  { id: 'brave', text: '용감해요', imageUrl: braveImg },
  { id: 'cheerful', text: '명랑해요', imageUrl: cheerfulImg },
  { id: 'quiet', text: '조용해요', imageUrl: quietImg },
  { id: 'active', text: '활발해요', imageUrl: placeholder },
  { id: 'diligent', text: '부지런해요', imageUrl: diligentImg },
  { id: 'lazy', text: '게을러요', imageUrl: lazyImg },
  { id: 'honest', text: '정직해요', imageUrl: placeholder },
  { id: 'careful', text: '꼼꼼해요', imageUrl: carefulImg },
  { id: 'careless', text: '덜렁대요', imageUrl: carelessImg },
  { id: 'patient', text: '참을성이 많아요', imageUrl: patientImg },
  { id: 'curious', text: '호기심이 많아요', imageUrl: curiousImg },
  { id: 'generous', text: '너그러워요', imageUrl: generousImg },
  { id: 'stubborn', text: '고집이 세요', imageUrl: stubbornImg },
  { id: 'gentle', text: '온순해요', imageUrl: placeholder },
  { id: 'humorous', text: '유머러스해요', imageUrl: humorousImg },
  { id: 'positive', text: '긍정적이에요', imageUrl: positiveImg },
  { id: 'sensitive', text: '예민해요', imageUrl: sensitiveImg },
  { id: 'sociable', text: '사교적이에요', imageUrl: placeholder },
  { id: 'thrifty', text: '알뜰해요', imageUrl: thriftyImg },
];
