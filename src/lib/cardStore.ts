export type WordCategory = 'subject' | 'object' | 'verb';

export interface WordItem {
  id: string;
  category: WordCategory;
  text: string;
  imageUrl: string; // base64 data URL
  linkedObjectIds?: string[]; // 동사에만 사용: 연결된 목적어 ID 목록
}

export interface SentenceCard {
  id: string;
  subject: WordItem;
  object: WordItem;
  verb: WordItem;
  sentence: string;
}

const STORAGE_KEY = 'sentence-card-words';

export function loadWords(): WordItem[] {
  try {
    const data = localStorage.getItem(STORAGE_KEY);
    return data ? JSON.parse(data) : [];
  } catch {
    return [];
  }
}

export function saveWords(words: WordItem[]) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(words));
}

export function getCategoryLabel(cat: WordCategory): string {
  switch (cat) {
    case 'subject': return '주어 (누가)';
    case 'object': return '목적어 (무엇을)';
    case 'verb': return '동사 (어떻게)';
  }
}

export function getCategoryColor(cat: WordCategory): string {
  switch (cat) {
    case 'subject': return 'bg-primary';
    case 'object': return 'bg-success';
    case 'verb': return 'bg-accent';
  }
}
