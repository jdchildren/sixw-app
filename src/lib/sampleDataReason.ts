import reasonRabbitPlayNoHomework from '@/assets/reason-rabbit-play-no-homework.png';

export interface ReasonWord {
  id: string;
  category: 'subject' | 'reason' | 'result';
  text: string;
}

export interface ReasonLink {
  subjectId: string;
  reasonId: string;
  resultId: string;
  imageUrl?: string;
}

export const reasonWords: ReasonWord[] = [
  { id: 'subj-rabbit', category: 'subject', text: '토끼가' },

  { id: 'reason-play', category: 'reason', text: '노느라' },

  { id: 'result-no-homework', category: 'result', text: '숙제를 못 했어요' },
];

export const reasonLinks: ReasonLink[] = [
  { subjectId: 'subj-rabbit', reasonId: 'reason-play', resultId: 'result-no-homework', imageUrl: reasonRabbitPlayNoHomework },
];
