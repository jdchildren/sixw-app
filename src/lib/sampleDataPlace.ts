import { WordItem, SentenceLink } from '@/lib/cardStore';

export const placeWords: WordItem[] = [
  // 주어
  { id: 'subj-rabbit', category: 'subject', text: '토끼가' },
  { id: 'subj-bear', category: 'subject', text: '곰이' },
  { id: 'subj-fox', category: 'subject', text: '여우가' },
  { id: 'subj-sheep', category: 'subject', text: '양이' },
  // 장소 (object 카테고리에 매핑)
  { id: 'place-grass', category: 'object', text: '풀밭에서' },
  // 동사
  { id: 'verb-run', category: 'verb', text: '뛰어요' },
];

export const placeLinks: SentenceLink[] = [];
