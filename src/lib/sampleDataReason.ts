import reasonRabbitPlayNoHomework from '@/assets/reason-rabbit-play-no-homework.png';
import reasonRabbitPlayNoMeal from '@/assets/reason-rabbit-play-no-meal.png';
import reasonBearRunOutOfBreath from '@/assets/reason-bear-run-out-of-breath.png';
import reasonRabbitPuzzleFox from '@/assets/reason-rabbit-puzzle-fox.png';
import reasonFoxTvLate from '@/assets/reason-fox-tv-late.png';
import reasonSheepTvNoHear from '@/assets/reason-sheep-tv-no-hear.png';
import reasonSheepTvNoHomework from '@/assets/reason-sheep-tv-no-homework.png';
import reasonFoxPhoneNoHear from '@/assets/reason-fox-phone-no-hear.png';
import reasonFoxEatNoSpeak from '@/assets/reason-fox-eat-no-speak.png';
import reasonBearGameNoHear from '@/assets/reason-bear-game-no-hear.png';
import reasonFoxSoccerSweat from '@/assets/reason-fox-soccer-sweat.png';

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
  // subjects
  { id: 'subj-rabbit', category: 'subject', text: '토끼가' },
  { id: 'subj-bear', category: 'subject', text: '곰이' },
  { id: 'subj-fox', category: 'subject', text: '여우가' },
  { id: 'subj-sheep', category: 'subject', text: '양이' },

  // reasons
  { id: 'reason-play', category: 'reason', text: '노느라' },
  { id: 'reason-run', category: 'reason', text: '뛰어오느라' },
  { id: 'reason-puzzle', category: 'reason', text: '퍼즐을 맞추느라' },
  { id: 'reason-tv', category: 'reason', text: '텔레비전 보느라' },
  { id: 'reason-phone', category: 'reason', text: '전화하느라' },
  { id: 'reason-eat', category: 'reason', text: '먹느라' },
  { id: 'reason-game', category: 'reason', text: '게임하느라' },
  { id: 'reason-soccer', category: 'reason', text: '축구하느라' },

  // results
  { id: 'result-no-homework', category: 'result', text: '숙제를 못 했어요' },
  { id: 'result-no-meal', category: 'result', text: '밥을 못 먹었어요' },
  { id: 'result-out-of-breath', category: 'result', text: '숨이 찼어요' },
  { id: 'result-fox-came', category: 'result', text: '여우가 온 줄 몰랐어요' },
  { id: 'result-late', category: 'result', text: '지각했어요' },
  { id: 'result-no-hear', category: 'result', text: '말을 못 들었어요' },
  { id: 'result-no-speak', category: 'result', text: '말을 못 했어요' },
  { id: 'result-sweat', category: 'result', text: '땀을 흘렸어요' },
];

export const reasonLinks: ReasonLink[] = [
  { subjectId: 'subj-rabbit', reasonId: 'reason-play', resultId: 'result-no-homework', imageUrl: reasonRabbitPlayNoHomework },
  { subjectId: 'subj-rabbit', reasonId: 'reason-play', resultId: 'result-no-meal', imageUrl: reasonRabbitPlayNoMeal },
  { subjectId: 'subj-bear', reasonId: 'reason-run', resultId: 'result-out-of-breath', imageUrl: reasonBearRunOutOfBreath },
  { subjectId: 'subj-rabbit', reasonId: 'reason-puzzle', resultId: 'result-fox-came', imageUrl: reasonRabbitPuzzleFox },
  { subjectId: 'subj-fox', reasonId: 'reason-tv', resultId: 'result-late', imageUrl: reasonFoxTvLate },
  { subjectId: 'subj-sheep', reasonId: 'reason-tv', resultId: 'result-no-hear', imageUrl: reasonSheepTvNoHear },
  { subjectId: 'subj-sheep', reasonId: 'reason-tv', resultId: 'result-no-homework', imageUrl: reasonSheepTvNoHomework },
  { subjectId: 'subj-fox', reasonId: 'reason-phone', resultId: 'result-no-hear', imageUrl: reasonFoxPhoneNoHear },
  { subjectId: 'subj-fox', reasonId: 'reason-eat', resultId: 'result-no-speak', imageUrl: reasonFoxEatNoSpeak },
  { subjectId: 'subj-bear', reasonId: 'reason-game', resultId: 'result-no-hear', imageUrl: reasonBearGameNoHear },
  { subjectId: 'subj-fox', reasonId: 'reason-soccer', resultId: 'result-sweat', imageUrl: reasonFoxSoccerSweat },
];
