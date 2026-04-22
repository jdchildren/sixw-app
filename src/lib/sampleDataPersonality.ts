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
import responsibleImg from '@/assets/personality-responsible.png';
import honestImg from '@/assets/personality-honest.png';
import meanImg from '@/assets/personality-mean.png';
import greedyImg from '@/assets/personality-greedy.png';
import hastyImg from '@/assets/personality-hasty.png';

export interface PersonalityWord {
  id: string;
  text: string;
  imageUrl: string;
}

export const personalityWords: PersonalityWord[] = [
  { id: 'kind', text: '친절해요', imageUrl: kindImg },
  { id: 'shy-personality', text: '수줍어요', imageUrl: shyImg },
  { id: 'brave', text: '용감해요', imageUrl: braveImg },
  { id: 'cheerful', text: '명랑해요', imageUrl: cheerfulImg },
  { id: 'quiet', text: '조용해요', imageUrl: quietImg },
  { id: 'diligent', text: '부지런해요', imageUrl: diligentImg },
  { id: 'lazy', text: '게을러요', imageUrl: lazyImg },
  { id: 'honest', text: '정직해요', imageUrl: honestImg },
  { id: 'careful', text: '꼼꼼해요', imageUrl: carefulImg },
  { id: 'careless', text: '덜렁대요', imageUrl: carelessImg },
  { id: 'patient', text: '참을성이 많아요', imageUrl: patientImg },
  { id: 'curious', text: '호기심이 많아요', imageUrl: curiousImg },
  { id: 'generous', text: '너그러워요', imageUrl: generousImg },
  { id: 'stubborn', text: '고집이 세요', imageUrl: stubbornImg },
  { id: 'humorous', text: '유머러스해요', imageUrl: humorousImg },
  { id: 'positive', text: '긍정적이에요', imageUrl: positiveImg },
  { id: 'sensitive', text: '예민해요', imageUrl: sensitiveImg },
  { id: 'thrifty', text: '알뜰해요', imageUrl: thriftyImg },
  { id: 'responsible', text: '책임감이 있어요', imageUrl: responsibleImg },
  { id: 'mean', text: '심술궂어요', imageUrl: meanImg },
  { id: 'greedy', text: '욕심이 많아요', imageUrl: greedyImg },
  { id: 'hasty', text: '성급해요', imageUrl: hastyImg },
];
