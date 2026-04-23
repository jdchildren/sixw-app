export interface ReasonWord {
  id: string;
  category: 'subject' | 'reason' | 'result';
  text: string;
}

export interface ReasonLink {
  subjectId: string;
  reasonId: string;
  resultId: string;
}

export const reasonWords: ReasonWord[] = [
  // 주어
  { id: 'subj-rabbit', category: 'subject', text: '토끼가' },
  { id: 'subj-sheep', category: 'subject', text: '양이' },
  { id: 'subj-bear', category: 'subject', text: '곰이' },
  { id: 'subj-fox', category: 'subject', text: '여우가' },

  // ~느라 (원인 행동)
  { id: 'reason-play', category: 'reason', text: '노느라' },
  { id: 'reason-draw', category: 'reason', text: '그림 그리느라' },
  { id: 'reason-honey', category: 'reason', text: '꿀 먹느라' },
  { id: 'reason-game', category: 'reason', text: '게임하느라' },
  { id: 'reason-read', category: 'reason', text: '책 읽느라' },
  { id: 'reason-run', category: 'reason', text: '뛰느라' },
  { id: 'reason-exercise', category: 'reason', text: '운동하느라' },
  { id: 'reason-sing', category: 'reason', text: '노래하느라' },
  { id: 'reason-sleep', category: 'reason', text: '자느라' },
  { id: 'reason-cartoon', category: 'reason', text: '만화 보느라' },

  // ~해요 (결과)
  { id: 'result-no-homework', category: 'result', text: '숙제를 못 했어요' },
  { id: 'result-no-meal', category: 'result', text: '밥을 안 먹었어요' },
  { id: 'result-hand-hurt', category: 'result', text: '손이 아파요' },
  { id: 'result-full', category: 'result', text: '배가 불러요' },
  { id: 'result-teeth-hurt', category: 'result', text: '이가 아파요' },
  { id: 'result-eyes-hurt', category: 'result', text: '눈이 아파요' },
  { id: 'result-late-sleep', category: 'result', text: '늦게 잤어요' },
  { id: 'result-fell', category: 'result', text: '넘어졌어요' },
  { id: 'result-sweat', category: 'result', text: '땀이 났어요' },
  { id: 'result-hungry', category: 'result', text: '배가 고파요' },
  { id: 'result-throat-hurt', category: 'result', text: '목이 아파요' },
  { id: 'result-forgot', category: 'result', text: '약속을 잊었어요' },
  { id: 'result-late-school', category: 'result', text: '학교에 늦었어요' },
];

export const reasonLinks: ReasonLink[] = [
  { subjectId: 'subj-rabbit', reasonId: 'reason-play', resultId: 'result-no-homework' },
  { subjectId: 'subj-rabbit', reasonId: 'reason-play', resultId: 'result-no-meal' },
  { subjectId: 'subj-sheep', reasonId: 'reason-draw', resultId: 'result-no-homework' },
  { subjectId: 'subj-sheep', reasonId: 'reason-draw', resultId: 'result-hand-hurt' },
  { subjectId: 'subj-bear', reasonId: 'reason-honey', resultId: 'result-full' },
  { subjectId: 'subj-bear', reasonId: 'reason-honey', resultId: 'result-teeth-hurt' },
  { subjectId: 'subj-fox', reasonId: 'reason-game', resultId: 'result-eyes-hurt' },
  { subjectId: 'subj-fox', reasonId: 'reason-game', resultId: 'result-late-sleep' },
  { subjectId: 'subj-rabbit', reasonId: 'reason-read', resultId: 'result-late-sleep' },
  { subjectId: 'subj-rabbit', reasonId: 'reason-read', resultId: 'result-eyes-hurt' },
  { subjectId: 'subj-sheep', reasonId: 'reason-run', resultId: 'result-fell' },
  { subjectId: 'subj-sheep', reasonId: 'reason-run', resultId: 'result-sweat' },
  { subjectId: 'subj-bear', reasonId: 'reason-exercise', resultId: 'result-sweat' },
  { subjectId: 'subj-bear', reasonId: 'reason-exercise', resultId: 'result-hungry' },
  { subjectId: 'subj-fox', reasonId: 'reason-sing', resultId: 'result-throat-hurt' },
  { subjectId: 'subj-fox', reasonId: 'reason-sing', resultId: 'result-no-meal' },
  { subjectId: 'subj-rabbit', reasonId: 'reason-sleep', resultId: 'result-forgot' },
  { subjectId: 'subj-rabbit', reasonId: 'reason-sleep', resultId: 'result-late-school' },
  { subjectId: 'subj-bear', reasonId: 'reason-cartoon', resultId: 'result-late-school' },
  { subjectId: 'subj-bear', reasonId: 'reason-cartoon', resultId: 'result-forgot' },
];
