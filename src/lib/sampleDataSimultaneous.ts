import simulSingWash from '@/assets/simul-sing-wash.png';
import simulPlayWash from '@/assets/simul-play-wash.png';
import simulEatTalk from '@/assets/simul-eat-talk.png';
import simulSingDraw from '@/assets/simul-sing-draw.png';
import simulCallDraw from '@/assets/simul-call-draw.png';
import simulEatTv from '@/assets/simul-eat-tv.png';
import simulReadEat from '@/assets/simul-read-eat.png';
import simulVideoPoop from '@/assets/simul-video-poop.png';
import simulNewspaperPoop from '@/assets/simul-newspaper-poop.png';
import simulEatWalk from '@/assets/simul-eat-walk.png';
import simulCookCall from '@/assets/simul-cook-call.png';
import simulSingWalk from '@/assets/simul-sing-walk.png';
import simulReadMusic from '@/assets/simul-read-music.png';
import simulCookVideo from '@/assets/simul-cook-video.png';
import simulSingDance from '@/assets/simul-sing-dance.png';
import simulCleanVideo from '@/assets/simul-clean-video.png';
import simulCallClean from '@/assets/simul-call-clean.png';
import simulSingPiano from '@/assets/simul-sing-piano.png';
import simulShoutCry from '@/assets/simul-shout-cry.png';
import simulCryRun from '@/assets/simul-cry-run.png';
import simulLaughClap from '@/assets/simul-laugh-clap.png';
import simulLaughDance from '@/assets/simul-laugh-dance.png';

export interface SimultaneousWord {
  id: string;
  whileText: string;
  doText: string;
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
  { id: 'tv', whileText: '텔레비전 보면서', doText: '텔레비전 봐요' },
  { id: 'read', whileText: '책 읽으면서', doText: '책 읽어요' },
  { id: 'video', whileText: '동영상 보면서', doText: '동영상 봐요' },
  { id: 'poop', whileText: '똥 싸면서', doText: '똥 싸요' },
  { id: 'newspaper', whileText: '신문 읽으면서', doText: '신문 읽어요' },
  { id: 'walk', whileText: '걸으면서', doText: '걸어요' },
  { id: 'cook', whileText: '요리하면서', doText: '요리해요' },
  { id: 'listen_music', whileText: '음악 들으면서', doText: '음악 들어요' },
  { id: 'dance', whileText: '춤추면서', doText: '춤춰요' },
  { id: 'clean', whileText: '청소하면서', doText: '청소해요' },
  { id: 'sing2', whileText: '노래 부르면서', doText: '노래 불러요' },
  { id: 'piano', whileText: '피아노 치면서', doText: '피아노 쳐요' },
  { id: 'shout', whileText: '소리 지르면서', doText: '소리 질러요' },
  { id: 'cry', whileText: '울면서', doText: '울어요' },
  { id: 'run', whileText: '달려가면서', doText: '달려가요' },
  { id: 'laugh', whileText: '웃으면서', doText: '웃어요' },
  { id: 'clap', whileText: '박수 치면서', doText: '박수 쳐요' },
];

export const simultaneousLinks: SimultaneousLink[] = [
  { word1Id: 'sing', word2Id: 'wash', imageUrl: simulSingWash },
  { word1Id: 'play', word2Id: 'wash', imageUrl: simulPlayWash },
  { word1Id: 'eat', word2Id: 'talk', imageUrl: simulEatTalk },
  { word1Id: 'sing', word2Id: 'draw', imageUrl: simulSingDraw },
  { word1Id: 'call', word2Id: 'draw', imageUrl: simulCallDraw },
  { word1Id: 'eat', word2Id: 'tv', imageUrl: simulEatTv },
  { word1Id: 'read', word2Id: 'eat', imageUrl: simulReadEat },
  { word1Id: 'video', word2Id: 'poop', imageUrl: simulVideoPoop },
  { word1Id: 'newspaper', word2Id: 'poop', imageUrl: simulNewspaperPoop },
  { word1Id: 'eat', word2Id: 'walk', imageUrl: simulEatWalk },
  { word1Id: 'cook', word2Id: 'call', imageUrl: simulCookCall },
  { word1Id: 'sing', word2Id: 'walk', imageUrl: simulSingWalk },
  { word1Id: 'read', word2Id: 'listen_music', imageUrl: simulReadMusic },
  { word1Id: 'cook', word2Id: 'video', imageUrl: simulCookVideo },
  { word1Id: 'sing', word2Id: 'dance', imageUrl: simulSingDance },
  { word1Id: 'clean', word2Id: 'video', imageUrl: simulCleanVideo },
  { word1Id: 'call', word2Id: 'clean', imageUrl: simulCallClean },
  { word1Id: 'sing2', word2Id: 'piano', imageUrl: simulSingPiano },
  { word1Id: 'shout', word2Id: 'cry', imageUrl: simulShoutCry },
  { word1Id: 'cry', word2Id: 'run', imageUrl: simulCryRun },
  { word1Id: 'laugh', word2Id: 'clap', imageUrl: simulLaughClap },
  { word1Id: 'laugh', word2Id: 'dance', imageUrl: simulLaughDance },
];
