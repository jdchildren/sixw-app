export type WordCategory = 'subject' | 'object' | 'verb';

export interface WordItem {
  id: string;
  category: WordCategory;
  text: string;
  imageUrl: string; // base64 data URL
}

export interface SentenceLink {
  subjectId: string;
  objectId: string;
  verbId: string;
}

export interface SentenceCard {
  id: string;
  subject: WordItem;
  object: WordItem;
  verb: WordItem;
  sentence: string;
}

const WORDS_KEY = 'sentence-card-words';
const LINKS_KEY = 'sentence-card-links';

export function loadWords(): WordItem[] {
  try {
    const data = localStorage.getItem(WORDS_KEY);
    return data ? JSON.parse(data) : [];
  } catch {
    return [];
  }
}

export function saveWords(words: WordItem[]) {
  localStorage.setItem(WORDS_KEY, JSON.stringify(words));
}

export function loadLinks(): SentenceLink[] {
  try {
    const data = localStorage.getItem(LINKS_KEY);
    return data ? JSON.parse(data) : [];
  } catch {
    return [];
  }
}

export function saveLinks(links: SentenceLink[]) {
  localStorage.setItem(LINKS_KEY, JSON.stringify(links));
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
