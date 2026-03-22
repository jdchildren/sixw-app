export type WordCategory = 'subject' | 'object' | 'verb';

export interface WordItem {
  id: string;
  category: WordCategory;
  text: string;
}

export interface SentenceLink {
  subjectId: string;
  objectId: string;
  verbId: string;
  imageUrl: string; // 이 조합의 고유 이미지
}

export interface SentenceCard {
  id: string;
  subject: WordItem;
  object: WordItem;
  verb: WordItem;
  sentence: string;
  imageUrl: string;
}

export function getCategoryLabel(cat: WordCategory): string {
  switch (cat) {
    case 'subject': return '주어 (누가)';
    case 'object': return '목적어 (무엇을)';
    case 'verb': return '동사 (어떻게)';
  }
}
