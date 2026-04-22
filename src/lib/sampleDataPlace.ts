import rabbitGrassRun from '@/assets/rabbit-grass-run.png';
import rabbitPlaygroundPlay from '@/assets/rabbit-playground-play.png';
import bearPoolSwim from '@/assets/bear-pool-swim.png';
import bearTableEat from '@/assets/bear-table-eat.png';
import foxBedSleep from '@/assets/fox-bed-sleep.png';
import foxBathroomWash from '@/assets/fox-bathroom-wash.png';
import sheepSchoolStudy from '@/assets/sheep-school-study.png';
import sheepLibraryRead from '@/assets/sheep-library-read.png';
import { WordItem, SentenceLink } from '@/lib/cardStore';

export const placeWords: WordItem[] = [
  // 주어
  { id: 'subj-rabbit', category: 'subject', text: '토끼가' },
  { id: 'subj-bear', category: 'subject', text: '곰이' },
  { id: 'subj-fox', category: 'subject', text: '여우가' },
  { id: 'subj-sheep', category: 'subject', text: '양이' },
  // 장소 (object 카테고리에 매핑)
  { id: 'place-grass', category: 'object', text: '풀밭에서' },
  { id: 'place-playground', category: 'object', text: '놀이터에서' },
  { id: 'place-pool', category: 'object', text: '수영장에서' },
  { id: 'place-table', category: 'object', text: '식탁에서' },
  { id: 'place-bed', category: 'object', text: '침대에서' },
  { id: 'place-bathroom', category: 'object', text: '화장실에서' },
  { id: 'place-school', category: 'object', text: '학교에서' },
  { id: 'place-library', category: 'object', text: '도서관에서' },
  // 동사
  { id: 'verb-run', category: 'verb', text: '뛰어요' },
  { id: 'verb-play', category: 'verb', text: '놀아요' },
  { id: 'verb-swim', category: 'verb', text: '수영해요' },
  { id: 'verb-eat', category: 'verb', text: '먹어요' },
  { id: 'verb-sleep', category: 'verb', text: '자요' },
  { id: 'verb-wash', category: 'verb', text: '씻어요' },
  { id: 'verb-study', category: 'verb', text: '공부해요' },
  { id: 'verb-read', category: 'verb', text: '책을 읽어요' },
];

export const placeLinks: SentenceLink[] = [
  { subjectId: 'subj-rabbit', objectId: 'place-grass', verbId: 'verb-run', imageUrl: rabbitGrassRun },
  { subjectId: 'subj-rabbit', objectId: 'place-playground', verbId: 'verb-play', imageUrl: rabbitPlaygroundPlay },
  { subjectId: 'subj-bear', objectId: 'place-pool', verbId: 'verb-swim', imageUrl: bearPoolSwim },
  { subjectId: 'subj-bear', objectId: 'place-table', verbId: 'verb-eat', imageUrl: bearTableEat },
  { subjectId: 'subj-fox', objectId: 'place-bed', verbId: 'verb-sleep', imageUrl: foxBedSleep },
  { subjectId: 'subj-fox', objectId: 'place-bathroom', verbId: 'verb-wash', imageUrl: foxBathroomWash },
  { subjectId: 'subj-sheep', objectId: 'place-school', verbId: 'verb-study', imageUrl: sheepSchoolStudy },
  { subjectId: 'subj-sheep', objectId: 'place-library', verbId: 'verb-read', imageUrl: sheepLibraryRead },
];
