import simulSingWash from '@/assets/simul-sing-wash.png';
import simulPlayWash from '@/assets/simul-play-wash.png';
import simulEatTalk from '@/assets/simul-eat-talk.png';
import simulSingDraw from '@/assets/simul-sing-draw.png';
import simulCallDraw from '@/assets/simul-call-draw.png';

export interface SimultaneousWord {
  id: string;
  whileText: string;  // ~면서 form
  doText: string;     // ~해요 form
}

export interface SimultaneousLink {
  word1Id: string;
  word2Id: string;
  imageUrl: string;
}

export const simultaneousWords: SimultaneousWord[] = [
  { id: 'sing', whileText: '노래하면서', doText: '노래해요' },
  { id: 'wash', whileText: '씻으면서', doText: '씻어요' },
  { id: 'play', whileText: '놀면서', doText: '놀아요' },
  { id: 'eat', whileText: '먹으면서', doText: '먹어요' },
  { id: 'talk', whileText: '말하면서', doText: '말해요' },
  { id: 'draw', whileText: '그림 그리면서', doText: '그림 그려요' },
  { id: 'call', whileText: '전화하면서', doText: '전화해요' },
];

export const simultaneousLinks: SimultaneousLink[] = [
  { word1Id: 'sing', word2Id: 'wash', imageUrl: simulSingWash },
  { word1Id: 'play', word2Id: 'wash', imageUrl: simulPlayWash },
  { word1Id: 'eat', word2Id: 'talk', imageUrl: simulEatTalk },
  { word1Id: 'sing', word2Id: 'draw', imageUrl: simulSingDraw },
  { word1Id: 'call', word2Id: 'draw', imageUrl: simulCallDraw },
];
