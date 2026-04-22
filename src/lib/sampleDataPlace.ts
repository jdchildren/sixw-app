import rabbitGrassRun from '@/assets/rabbit-grass-run.png';
import rabbitBurrowIn from '@/assets/rabbit-burrow-in.png';
import foxMountainClimb from '@/assets/fox-mountain-climb.png';
import foxTreeHide from '@/assets/fox-tree-hide.png';
import bearCaveSleep from '@/assets/bear-cave-sleep.png';
import bearRiverWait from '@/assets/bear-river-wait.png';
import sheepPenLive from '@/assets/sheep-pen-live.png';
import bearForestWalk from '@/assets/bear-forest-walk.png';
import foxFieldSleep from '@/assets/fox-field-sleep.png';
import rabbitBoxPut from '@/assets/rabbit-box-put.png';
import foxBoxTake from '@/assets/fox-box-take.png';
import bearBoxDoodle from '@/assets/bear-box-doodle.png';
import sheepBoxSleep from '@/assets/sheep-box-sleep.png';
import rabbitPoolSwim from '@/assets/rabbit-pool-swim.png';
import sheepLibraryStudy from '@/assets/sheep-library-study.png';
import bearSchoolStudy from '@/assets/bear-school-study.png';
import foxRoomBe from '@/assets/fox-room-be.png';
import rabbitFridgePut from '@/assets/rabbit-fridge-put.png';
import foxFridgeTake from '@/assets/fox-fridge-take.png';
import bearCaveEat from '@/assets/bear-cave-eat.png';
import bearCaveDance from '@/assets/bear-cave-dance.png';
import bearRiverFish from '@/assets/bear-river-fish.png';
import bearCaveOut from '@/assets/bear-cave-out.png';
import bookShelfTake from '@/assets/book-shelf-take.png';
import bookShelfPut from '@/assets/book-shelf-put.png';
import toyBoxPut from '@/assets/toy-box-put.png';
import toyBoxTake from '@/assets/toy-box-take.png';
import candyJarPut from '@/assets/candy-jar-put.png';
import candyJarTake from '@/assets/candy-jar-take.png';
import coinBankPut from '@/assets/coin-bank-put.png';
import coinBankTake from '@/assets/coin-bank-take.png';
import coinWalletPut from '@/assets/coin-wallet-put.png';
import coinWalletTake from '@/assets/coin-wallet-take.png';
import coinBankDeposit from '@/assets/coin-bank-deposit.png';
import coinBankWithdraw from '@/assets/coin-bank-withdraw.png';
import { WordItem, SentenceLink } from '@/lib/cardStore';

export const placeWords: WordItem[] = [
  // 주어 (누가/무엇을)
  { id: 'subj-rabbit', category: 'subject', text: '토끼가' },
  { id: 'subj-fox', category: 'subject', text: '여우가' },
  { id: 'subj-bear', category: 'subject', text: '곰이' },
  { id: 'subj-sheep', category: 'subject', text: '양이' },
  { id: 'subj-book', category: 'subject', text: '책을' },
  { id: 'subj-milk', category: 'subject', text: '우유를' },
  { id: 'subj-toy', category: 'subject', text: '장난감을' },
  { id: 'subj-candy', category: 'subject', text: '사탕을' },
  { id: 'subj-coin', category: 'subject', text: '동전을' },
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
  { id: 'place-box-in', category: 'object', text: '상자에' },
  { id: 'place-box-from', category: 'object', text: '상자에서' },
  { id: 'place-pool', category: 'object', text: '수영장에서' },
  { id: 'place-library', category: 'object', text: '도서관에서' },
  { id: 'place-school', category: 'object', text: '학교에서' },
  { id: 'place-room', category: 'object', text: '방 안에' },
  { id: 'place-fridge-in', category: 'object', text: '냉장고에' },
  { id: 'place-fridge-from', category: 'object', text: '냉장고에서' },
  { id: 'place-shelf-in', category: 'object', text: '책장에' },
  { id: 'place-shelf-from', category: 'object', text: '책장에서' },
  { id: 'place-jar-in', category: 'object', text: '병에' },
  { id: 'place-jar-from', category: 'object', text: '병에서' },
  { id: 'place-bank-in', category: 'object', text: '저금통에' },
  { id: 'place-bank-from', category: 'object', text: '저금통에서' },
  { id: 'place-wallet-in', category: 'object', text: '지갑에' },
  { id: 'place-wallet-from', category: 'object', text: '지갑에서' },
  { id: 'place-bank-to', category: 'object', text: '은행에' },
  { id: 'place-bank-at', category: 'object', text: '은행에서' },
  // 동사
  { id: 'verb-run', category: 'verb', text: '뛰어요' },
  { id: 'verb-be-in', category: 'verb', text: '있어요' },
  { id: 'verb-climb', category: 'verb', text: '올라가요' },
  { id: 'verb-hide', category: 'verb', text: '숨어요' },
  { id: 'verb-sleep', category: 'verb', text: '자요' },
  { id: 'verb-wait', category: 'verb', text: '기다려요' },
  { id: 'verb-live', category: 'verb', text: '살아요' },
  { id: 'verb-walk', category: 'verb', text: '걸어요' },
  { id: 'verb-put', category: 'verb', text: '넣어요' },
  { id: 'verb-take', category: 'verb', text: '꺼내요' },
  { id: 'verb-doodle', category: 'verb', text: '낙서해요' },
  { id: 'verb-swim', category: 'verb', text: '수영해요' },
  { id: 'verb-study', category: 'verb', text: '공부해요' },
  { id: 'verb-eat', category: 'verb', text: '먹어요' },
  { id: 'verb-dance', category: 'verb', text: '춤춰요' },
  { id: 'verb-fish', category: 'verb', text: '낚시해요' },
  { id: 'verb-come-out', category: 'verb', text: '나와요' },
  { id: 'verb-deposit', category: 'verb', text: '맡겨요' },
  { id: 'verb-withdraw', category: 'verb', text: '찾아요' },
];

export const placeLinks: SentenceLink[] = [
  // 1차
  { subjectId: 'subj-rabbit', objectId: 'place-grass', verbId: 'verb-run', imageUrl: rabbitGrassRun },
  { subjectId: 'subj-rabbit', objectId: 'place-burrow', verbId: 'verb-be-in', imageUrl: rabbitBurrowIn },
  { subjectId: 'subj-fox', objectId: 'place-mountain', verbId: 'verb-climb', imageUrl: foxMountainClimb },
  { subjectId: 'subj-fox', objectId: 'place-tree', verbId: 'verb-hide', imageUrl: foxTreeHide },
  { subjectId: 'subj-bear', objectId: 'place-cave', verbId: 'verb-sleep', imageUrl: bearCaveSleep },
  { subjectId: 'subj-bear', objectId: 'place-river', verbId: 'verb-wait', imageUrl: bearRiverWait },
  { subjectId: 'subj-sheep', objectId: 'place-pen', verbId: 'verb-live', imageUrl: sheepPenLive },
  { subjectId: 'subj-bear', objectId: 'place-forest', verbId: 'verb-walk', imageUrl: bearForestWalk },
  { subjectId: 'subj-fox', objectId: 'place-field', verbId: 'verb-sleep', imageUrl: foxFieldSleep },
  // 2차
  { subjectId: 'subj-book', objectId: 'place-box-in', verbId: 'verb-put', imageUrl: rabbitBoxPut },
  { subjectId: 'subj-book', objectId: 'place-box-from', verbId: 'verb-take', imageUrl: foxBoxTake },
  { subjectId: 'subj-bear', objectId: 'place-box-in', verbId: 'verb-doodle', imageUrl: bearBoxDoodle },
  { subjectId: 'subj-sheep', objectId: 'place-box-from', verbId: 'verb-sleep', imageUrl: sheepBoxSleep },
  { subjectId: 'subj-rabbit', objectId: 'place-pool', verbId: 'verb-swim', imageUrl: rabbitPoolSwim },
  { subjectId: 'subj-sheep', objectId: 'place-library', verbId: 'verb-study', imageUrl: sheepLibraryStudy },
  { subjectId: 'subj-bear', objectId: 'place-school', verbId: 'verb-study', imageUrl: bearSchoolStudy },
  { subjectId: 'subj-fox', objectId: 'place-room', verbId: 'verb-be-in', imageUrl: foxRoomBe },
  { subjectId: 'subj-milk', objectId: 'place-fridge-in', verbId: 'verb-put', imageUrl: rabbitFridgePut },
  { subjectId: 'subj-milk', objectId: 'place-fridge-from', verbId: 'verb-take', imageUrl: foxFridgeTake },
  // 3차
  { subjectId: 'subj-bear', objectId: 'place-cave', verbId: 'verb-eat', imageUrl: bearCaveEat },
  { subjectId: 'subj-bear', objectId: 'place-cave', verbId: 'verb-dance', imageUrl: bearCaveDance },
  { subjectId: 'subj-bear', objectId: 'place-river', verbId: 'verb-fish', imageUrl: bearRiverFish },
  { subjectId: 'subj-bear', objectId: 'place-cave', verbId: 'verb-come-out', imageUrl: bearCaveOut },
  // 4차
  { subjectId: 'subj-book', objectId: 'place-shelf-from', verbId: 'verb-take', imageUrl: bookShelfTake },
  { subjectId: 'subj-book', objectId: 'place-shelf-in', verbId: 'verb-put', imageUrl: bookShelfPut },
  // 5차
  { subjectId: 'subj-toy', objectId: 'place-box-in', verbId: 'verb-put', imageUrl: toyBoxPut },
  { subjectId: 'subj-toy', objectId: 'place-box-from', verbId: 'verb-take', imageUrl: toyBoxTake },
  { subjectId: 'subj-candy', objectId: 'place-jar-in', verbId: 'verb-put', imageUrl: candyJarPut },
  { subjectId: 'subj-candy', objectId: 'place-jar-from', verbId: 'verb-take', imageUrl: candyJarTake },
  { subjectId: 'subj-coin', objectId: 'place-bank-in', verbId: 'verb-put', imageUrl: coinBankPut },
  { subjectId: 'subj-coin', objectId: 'place-bank-from', verbId: 'verb-take', imageUrl: coinBankTake },
  // 6차 - 지갑/은행
  { subjectId: 'subj-coin', objectId: 'place-wallet-in', verbId: 'verb-put', imageUrl: coinWalletPut },
  { subjectId: 'subj-coin', objectId: 'place-wallet-from', verbId: 'verb-take', imageUrl: coinWalletTake },
  { subjectId: 'subj-coin', objectId: 'place-bank-to', verbId: 'verb-deposit', imageUrl: coinBankDeposit },
  { subjectId: 'subj-coin', objectId: 'place-bank-at', verbId: 'verb-withdraw', imageUrl: coinBankWithdraw },
];
