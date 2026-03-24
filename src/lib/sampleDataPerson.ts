import { WordItem, SentenceLink } from '@/lib/cardStore';

// 3어절: 누가 누구에게/랑 해요 — 데이터를 여기에 추가하세요
export const personWords: WordItem[] = [
  // 주어
  { id: 'subj-rabbit', category: 'subject', text: '토끼가' },
  { id: 'subj-bear', category: 'subject', text: '곰이' },
  { id: 'subj-sheep', category: 'subject', text: '양이' },
  { id: 'subj-fox', category: 'subject', text: '여우가' },
  // 목적어 (누구에게/랑)
  { id: 'obj-rabbit', category: 'object', text: '토끼를' },
  { id: 'obj-bear', category: 'object', text: '곰을' },
  { id: 'obj-sheep', category: 'object', text: '양을' },
  { id: 'obj-fox', category: 'object', text: '여우를' },
  // 동사
  { id: 'verb-like', category: 'verb', text: '좋아해요' },
  { id: 'verb-push', category: 'verb', text: '밀어요' },
  { id: 'verb-dislike', category: 'verb', text: '싫어해요' },
  { id: 'verb-call', category: 'verb', text: '불러요' },
];

export const personLinks: SentenceLink[] = [];
