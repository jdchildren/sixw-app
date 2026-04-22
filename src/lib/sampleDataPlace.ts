import rabbitGrassRun from '@/assets/rabbit-grass-run.png';
import rabbitBurrowIn from '@/assets/rabbit-burrow-in.png';
import foxMountainClimb from '@/assets/fox-mountain-climb.png';
import foxTreeHide from '@/assets/fox-tree-hide.png';
import bearCaveSleep from '@/assets/bear-cave-sleep.png';
import bearRiverWait from '@/assets/bear-river-wait.png';
import sheepPenLive from '@/assets/sheep-pen-live.png';
import bearForestWalk from '@/assets/bear-forest-walk.png';
import foxFieldSleep from '@/assets/fox-field-sleep.png';
import { WordItem, SentenceLink } from '@/lib/cardStore';

export const placeWords: WordItem[] = [
  // 주어
  { id: 'subj-rabbit', category: 'subject', text: '토끼가' },
  { id: 'subj-fox', category: 'subject', text: '여우가' },
  { id: 'subj-bear', category: 'subject', text: '곰이' },
  { id: 'subj-sheep', category: 'subject', text: '양이' },
  // 장소 (object 카테고리에 매핑)
  { id: 'place-grass', category: 'object', text: '풀밭에서' },
  { id: 'place-burrow', category: 'object', text: '굴속에' },
  { id: 'place-mountain', category: 'object', text: '산에' },
  { id: 'place-tree', category: 'object', text: '나무 뒤에' },
  { id: 'place-cave', category: 'object', text: '동굴에서' },
  { id: 'place-river', category: 'object', text: '강가에서' },
  { id: 'place-pen', category: 'object', text: '우리에서' },
  { id: 'place-forest', category: 'object', text: '숲속에서' },
  { id: 'place-field', category: 'object', text: '들판에서' },
  // 동사
  { id: 'verb-run', category: 'verb', text: '뛰어요' },
  { id: 'verb-be-in', category: 'verb', text: '있어요' },
  { id: 'verb-climb', category: 'verb', text: '올라가요' },
  { id: 'verb-hide', category: 'verb', text: '숨어요' },
  { id: 'verb-sleep', category: 'verb', text: '자요' },
  { id: 'verb-wait', category: 'verb', text: '기다려요' },
  { id: 'verb-live', category: 'verb', text: '살아요' },
  { id: 'verb-walk', category: 'verb', text: '걸어요' },
];

export const placeLinks: SentenceLink[] = [
  { subjectId: 'subj-rabbit', objectId: 'place-grass', verbId: 'verb-run', imageUrl: rabbitGrassRun },
  { subjectId: 'subj-rabbit', objectId: 'place-burrow', verbId: 'verb-be-in', imageUrl: rabbitBurrowIn },
  { subjectId: 'subj-fox', objectId: 'place-mountain', verbId: 'verb-climb', imageUrl: foxMountainClimb },
  { subjectId: 'subj-fox', objectId: 'place-tree', verbId: 'verb-hide', imageUrl: foxTreeHide },
  { subjectId: 'subj-bear', objectId: 'place-cave', verbId: 'verb-sleep', imageUrl: bearCaveSleep },
  { subjectId: 'subj-bear', objectId: 'place-river', verbId: 'verb-wait', imageUrl: bearRiverWait },
  { subjectId: 'subj-sheep', objectId: 'place-pen', verbId: 'verb-live', imageUrl: sheepPenLive },
  { subjectId: 'subj-bear', objectId: 'place-forest', verbId: 'verb-walk', imageUrl: bearForestWalk },
  { subjectId: 'subj-fox', objectId: 'place-field', verbId: 'verb-sleep', imageUrl: foxFieldSleep },
];
