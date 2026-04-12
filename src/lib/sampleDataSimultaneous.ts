export interface SimultaneousWord {
  id: string;
  text: string;
}

export interface SimultaneousLink {
  word1Id: string;
  word2Id: string;
  imageUrl: string;
}

export const simultaneousWords: SimultaneousWord[] = [
  // { id: 'sing', text: '노래하면서' },
  // { id: 'dance', text: '춤추면서' },
];

export const simultaneousLinks: SimultaneousLink[] = [
  // { word1Id: 'sing', word2Id: 'dance', imageUrl: '' },
  // This single link covers both:
  //   "노래하면서 춤춰요" AND "춤추면서 노래해요"
];
