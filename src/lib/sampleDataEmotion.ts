import emotionLonely from '@/assets/emotion-lonely.png';
import emotionExcited from '@/assets/emotion-excited.png';
import emotionHappy from '@/assets/emotion-happy.png';
import emotionRelaxed from '@/assets/emotion-relaxed.png';
import emotionScared from '@/assets/emotion-scared.png';
import emotionJealous from '@/assets/emotion-jealous.png';
import emotionAngry from '@/assets/emotion-angry.png';
import emotionProud from '@/assets/emotion-proud.png';
import emotionSatisfied from '@/assets/emotion-satisfied.png';
import emotionSad from '@/assets/emotion-sad.png';
import emotionDisappointed from '@/assets/emotion-disappointed.png';
import emotionGladToSeeYou from '@/assets/emotion-glad-to-see-you.png';
import emotionSulky from '@/assets/emotion-sulky.png';
import emotionHateful from '@/assets/emotion-hateful.png';
import emotionSurprised from '@/assets/emotion-surprised.png';
import emotionAnxious from '@/assets/emotion-anxious.png';
import emotionNervous from '@/assets/emotion-nervous.png';
import emotionAnnoyed from '@/assets/emotion-annoyed.png';
import emotionBored from '@/assets/emotion-bored.png';
import emotionShy from '@/assets/emotion-shy.png';
import emotionEmbarrassed from '@/assets/emotion-embarrassed.png';
import emotionWronged from '@/assets/emotion-wronged.png';
import emotionMiss from '@/assets/emotion-miss.png';
import emotionSuffering from '@/assets/emotion-suffering.png';
import emotionFrustrated from '@/assets/emotion-frustrated.png';
import emotionRegret from '@/assets/emotion-regret.png';

export interface EmotionWord {
  id: string;
  text: string;
  imageUrl: string;
}

export const emotionWords: EmotionWord[] = [
  { id: 'lonely', text: '외로워요', imageUrl: emotionLonely },
  { id: 'excited', text: '설레요', imageUrl: emotionExcited },
  { id: 'happy', text: '기뻐요', imageUrl: emotionHappy },
  { id: 'relaxed', text: '편안해요', imageUrl: emotionRelaxed },
  { id: 'scared', text: '무서워요', imageUrl: emotionScared },
  { id: 'jealous', text: '질투해요', imageUrl: emotionJealous },
  { id: 'angry', text: '화나요', imageUrl: emotionAngry },
  { id: 'proud', text: '자랑스러워요', imageUrl: emotionProud },
  { id: 'satisfied', text: '뿌듯해요', imageUrl: emotionSatisfied },
  { id: 'sad', text: '슬퍼요', imageUrl: emotionSad },
  { id: 'disappointed', text: '실망해요', imageUrl: emotionDisappointed },
  { id: 'glad-to-see-you', text: '반가워요', imageUrl: emotionGladToSeeYou },
  { id: 'sulky', text: '삐져요', imageUrl: emotionSulky },
  { id: 'hateful', text: '미워요', imageUrl: emotionHateful },
  { id: 'surprised', text: '놀라요', imageUrl: emotionSurprised },
  { id: 'anxious', text: '불안해요', imageUrl: emotionAnxious },
  { id: 'nervous', text: '조마조마해요', imageUrl: emotionNervous },
  { id: 'annoyed', text: '짜증나요', imageUrl: emotionAnnoyed },
  { id: 'bored', text: '지루해요', imageUrl: emotionBored },
  { id: 'shy', text: '쑥스러워요', imageUrl: emotionShy },
  { id: 'happy2', text: '행복해요', imageUrl: emotionHappy },
  { id: 'embarrassed', text: '창피해요', imageUrl: emotionEmbarrassed },
  { id: 'wronged', text: '억울해요', imageUrl: emotionWronged },
  { id: 'miss', text: '그리워요', imageUrl: emotionMiss },
  { id: 'suffering', text: '괴로워요', imageUrl: emotionSuffering },
  { id: 'frustrated', text: '답답해요', imageUrl: emotionFrustrated },
  { id: 'regret', text: '후회해요', imageUrl: emotionRegret },
];
