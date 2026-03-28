export interface ConditionalWord {
  id: string;
  category: 'condition' | 'action';
  text: string;
}

export interface ConditionalLink {
  conditionId: string;
  actionId: string;
  imageUrl: string;
}

export const conditionalWords: ConditionalWord[] = [
  // 조건 (~면)
  // 행동 (~해요)
];

export const conditionalLinks: ConditionalLink[] = [];
