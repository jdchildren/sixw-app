import { WordItem, SentenceLink } from '@/lib/cardStore';

export const causeWords: WordItem[] = [
  // 주어
  // { id: 'subj-rabbit', category: 'subject', text: '토끼가' },
  // { id: 'subj-bear', category: 'subject', text: '곰이' },
  // { id: 'subj-sheep', category: 'subject', text: '양이' },
  // { id: 'subj-fox', category: 'subject', text: '여우가' },

  // 원인 (~해서) - object 카테고리로 매핑
  // 예: { id: 'cause-fall', category: 'object', text: '넘어져서' },
  // 예: { id: 'cause-eat-rice', category: 'object', text: '밥을 먹어서' },

  // 결과 (~해요) - verb 카테고리로 매핑
  // 예: { id: 'result-cry', category: 'verb', text: '울어요' },
  // 예: { id: 'result-full', category: 'verb', text: '배불러요' },
];

export const causeLinks: SentenceLink[] = [
  // 예: { subjectId: 'subj-rabbit', objectId: 'cause-fall', verbId: 'result-cry', imageUrl: '...' },
];
