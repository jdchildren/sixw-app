export interface SimultaneousWord {
  id: string;
  category: 'while' | 'action';
  text: string;
}

export interface SimultaneousLink {
  whileId: string;
  actionId: string;
  imageUrl: string;
}

export const simultaneousWords: SimultaneousWord[] = [
  // ~면서
  // { id: 'while-example', category: 'while', text: '노래하면서' },

  // ~해요
  // { id: 'act-example', category: 'action', text: '춤춰요' },
];

export const simultaneousLinks: SimultaneousLink[] = [
  // { whileId: 'while-example', actionId: 'act-example', imageUrl: '' },
];
