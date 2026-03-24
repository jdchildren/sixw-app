import rabbitAppleEat from '@/assets/rabbit-apple-eat.png';
import rabbitApplePeel from '@/assets/rabbit-apple-peel.png';
import rabbitAppleSpit from '@/assets/rabbit-apple-spit.png';
import rabbitAppleGrind from '@/assets/rabbit-apple-grind.png';
import rabbitAppleWash from '@/assets/rabbit-apple-wash.png';
import rabbitAppleSplit from '@/assets/rabbit-apple-split.png';
import rabbitAppleCut from '@/assets/rabbit-apple-cut.png';
import bearAppleEat from '@/assets/bear-apple-eat.png';
import bearAppleSpit from '@/assets/bear-apple-spit.png';
import bearApplePeel from '@/assets/bear-apple-peel.png';
import bearAppleWash from '@/assets/bear-apple-wash.png';
import bearAppleGrind from '@/assets/bear-apple-grind.png';
import bearAppleSplit from '@/assets/bear-apple-split.png';
import bearAppleCut from '@/assets/bear-apple-cut.png';
import sheepHouseBuild from '@/assets/sheep-house-build.png';
import foxHouseBuild from '@/assets/fox-house-build.png';
import foxAppleEat from '@/assets/fox-apple-eat.png';
import foxApplePeel from '@/assets/fox-apple-peel.png';
import foxAppleWash from '@/assets/fox-apple-wash.png';
import foxAppleGrind from '@/assets/fox-apple-grind.png';
import rabbitFoxLike from '@/assets/rabbit-fox-like.png';
import rabbitBearLike from '@/assets/rabbit-bear-like.png';
import rabbitSheepLike from '@/assets/rabbit-sheep-like.png';
import rabbitSheepPush from '@/assets/rabbit-sheep-push.png';
import rabbitBearPush from '@/assets/rabbit-bear-push.png';
import rabbitFoxPush from '@/assets/rabbit-fox-push.png';
import rabbitFoxDislike from '@/assets/rabbit-fox-dislike.png';
import rabbitSheepDislike from '@/assets/rabbit-sheep-dislike.png';
import rabbitBearDislike from '@/assets/rabbit-bear-dislike.png';
import rabbitBearCall from '@/assets/rabbit-bear-call.png';
import rabbitFoxCall from '@/assets/rabbit-fox-call.png';
import rabbitSheepCall from '@/assets/rabbit-sheep-call.png';
import bearBookRead from '@/assets/bear-book-read.png';
import foxBookRead from '@/assets/fox-book-read.png';
import rabbitBookRead from '@/assets/rabbit-book-read.png';
import sheepBookRead from '@/assets/sheep-book-read.png';
import bearPictureDraw from '@/assets/bear-picture-draw.png';
import foxPictureDraw from '@/assets/fox-picture-draw.png';
import rabbitPictureDraw from '@/assets/rabbit-picture-draw.png';
import sheepPictureDraw from '@/assets/sheep-picture-draw.png';
import bearPaperCut from '@/assets/bear-paper-cut.png';
import foxPaperCut from '@/assets/fox-paper-cut.png';
import rabbitPaperCut from '@/assets/rabbit-paper-cut.png';
import sheepPaperCut from '@/assets/sheep-paper-cut.png';
import bearWaterDrink from '@/assets/bear-water-drink.png';
import foxWaterDrink from '@/assets/fox-water-drink.png';
import rabbitWaterDrink from '@/assets/rabbit-water-drink.png';
import sheepWaterDrink from '@/assets/sheep-water-drink.png';
import bearOrigamiFold from '@/assets/bear-origami-fold.png';
import foxOrigamiFold from '@/assets/fox-origami-fold.png';
import rabbitOrigamiFold from '@/assets/rabbit-origami-fold.png';
import sheepOrigamiFold from '@/assets/sheep-origami-fold.png';
import bearLetterWrite from '@/assets/bear-letter-write.png';
import foxLetterWrite from '@/assets/fox-letter-write.png';
import rabbitLetterWrite from '@/assets/rabbit-letter-write.png';
import sheepLetterWrite from '@/assets/sheep-letter-write.png';
import bearCreamApply from '@/assets/bear-cream-apply.png';
import foxCreamApply from '@/assets/fox-cream-apply.png';
import rabbitCreamApply from '@/assets/rabbit-cream-apply.png';
import sheepCreamApply from '@/assets/sheep-cream-apply.png';
import rabbitBlockStack from '@/assets/rabbit-block-stack.png';
import bearBlockStack from '@/assets/bear-block-stack.png';
import foxBlockStack from '@/assets/fox-block-stack.png';
import sheepBlockStack from '@/assets/sheep-block-stack.png';
import { WordItem, SentenceLink } from '@/lib/cardStore';

export const sampleWords: WordItem[] = [
  { id: 'subj-rabbit', category: 'subject', text: '토끼가' },
  { id: 'subj-bear', category: 'subject', text: '곰이' },
  { id: 'subj-sheep', category: 'subject', text: '양이' },
  { id: 'subj-fox', category: 'subject', text: '여우가' },
  { id: 'obj-apple', category: 'object', text: '사과를' },
  { id: 'obj-house', category: 'object', text: '집을' },
  { id: 'obj-fox', category: 'object', text: '여우를' },
  { id: 'obj-bear', category: 'object', text: '곰을' },
  { id: 'obj-sheep', category: 'object', text: '양을' },
  { id: 'obj-book', category: 'object', text: '책을' },
  { id: 'obj-picture', category: 'object', text: '그림을' },
  { id: 'obj-paper', category: 'object', text: '색종이를' },
  { id: 'obj-water', category: 'object', text: '물을' },
  
  { id: 'obj-letter', category: 'object', text: '글씨를' },
  { id: 'verb-eat', category: 'verb', text: '먹어요' },
  { id: 'verb-peel', category: 'verb', text: '깎아요' },
  { id: 'verb-spit', category: 'verb', text: '뱉어요' },
  { id: 'verb-grind', category: 'verb', text: '갈아요' },
  { id: 'verb-wash', category: 'verb', text: '씻어요' },
  { id: 'verb-split', category: 'verb', text: '쪼개요' },
  { id: 'verb-cut', category: 'verb', text: '잘라요' },
  { id: 'verb-build', category: 'verb', text: '지어요' },
  { id: 'verb-like', category: 'verb', text: '좋아해요' },
  { id: 'verb-push', category: 'verb', text: '밀어요' },
  { id: 'verb-dislike', category: 'verb', text: '싫어해요' },
  { id: 'verb-call', category: 'verb', text: '불러요' },
  { id: 'verb-read', category: 'verb', text: '읽어요' },
  { id: 'verb-draw', category: 'verb', text: '그려요' },
  { id: 'verb-drink', category: 'verb', text: '마셔요' },
  { id: 'verb-fold', category: 'verb', text: '접어요' },
  { id: 'verb-write', category: 'verb', text: '써요' },
  { id: 'obj-cream', category: 'object', text: '크림을' },
  { id: 'verb-apply', category: 'verb', text: '발라요' },
  { id: 'obj-block', category: 'object', text: '블록을' },
  { id: 'verb-stack', category: 'verb', text: '쌓아요' },
];

export const sampleLinks: SentenceLink[] = [
  { subjectId: 'subj-rabbit', objectId: 'obj-apple', verbId: 'verb-eat', imageUrl: rabbitAppleEat },
  { subjectId: 'subj-rabbit', objectId: 'obj-apple', verbId: 'verb-peel', imageUrl: rabbitApplePeel },
  { subjectId: 'subj-rabbit', objectId: 'obj-apple', verbId: 'verb-spit', imageUrl: rabbitAppleSpit },
  { subjectId: 'subj-rabbit', objectId: 'obj-apple', verbId: 'verb-grind', imageUrl: rabbitAppleGrind },
  { subjectId: 'subj-rabbit', objectId: 'obj-apple', verbId: 'verb-wash', imageUrl: rabbitAppleWash },
  { subjectId: 'subj-rabbit', objectId: 'obj-apple', verbId: 'verb-split', imageUrl: rabbitAppleSplit },
  { subjectId: 'subj-rabbit', objectId: 'obj-apple', verbId: 'verb-cut', imageUrl: rabbitAppleCut },
  { subjectId: 'subj-bear', objectId: 'obj-apple', verbId: 'verb-eat', imageUrl: bearAppleEat },
  { subjectId: 'subj-bear', objectId: 'obj-apple', verbId: 'verb-spit', imageUrl: bearAppleSpit },
  { subjectId: 'subj-bear', objectId: 'obj-apple', verbId: 'verb-peel', imageUrl: bearApplePeel },
  { subjectId: 'subj-bear', objectId: 'obj-apple', verbId: 'verb-wash', imageUrl: bearAppleWash },
  { subjectId: 'subj-bear', objectId: 'obj-apple', verbId: 'verb-grind', imageUrl: bearAppleGrind },
  { subjectId: 'subj-bear', objectId: 'obj-apple', verbId: 'verb-split', imageUrl: bearAppleSplit },
  { subjectId: 'subj-bear', objectId: 'obj-apple', verbId: 'verb-cut', imageUrl: bearAppleCut },
  { subjectId: 'subj-sheep', objectId: 'obj-house', verbId: 'verb-build', imageUrl: sheepHouseBuild },
  { subjectId: 'subj-fox', objectId: 'obj-house', verbId: 'verb-build', imageUrl: foxHouseBuild },
  { subjectId: 'subj-fox', objectId: 'obj-apple', verbId: 'verb-eat', imageUrl: foxAppleEat },
  { subjectId: 'subj-fox', objectId: 'obj-apple', verbId: 'verb-peel', imageUrl: foxApplePeel },
  { subjectId: 'subj-fox', objectId: 'obj-apple', verbId: 'verb-wash', imageUrl: foxAppleWash },
  { subjectId: 'subj-fox', objectId: 'obj-apple', verbId: 'verb-grind', imageUrl: foxAppleGrind },
  { subjectId: 'subj-rabbit', objectId: 'obj-fox', verbId: 'verb-like', imageUrl: rabbitFoxLike },
  { subjectId: 'subj-rabbit', objectId: 'obj-bear', verbId: 'verb-like', imageUrl: rabbitBearLike },
  { subjectId: 'subj-rabbit', objectId: 'obj-sheep', verbId: 'verb-like', imageUrl: rabbitSheepLike },
  { subjectId: 'subj-rabbit', objectId: 'obj-sheep', verbId: 'verb-push', imageUrl: rabbitSheepPush },
  { subjectId: 'subj-rabbit', objectId: 'obj-bear', verbId: 'verb-push', imageUrl: rabbitBearPush },
  { subjectId: 'subj-rabbit', objectId: 'obj-fox', verbId: 'verb-push', imageUrl: rabbitFoxPush },
  { subjectId: 'subj-rabbit', objectId: 'obj-fox', verbId: 'verb-dislike', imageUrl: rabbitFoxDislike },
  { subjectId: 'subj-rabbit', objectId: 'obj-sheep', verbId: 'verb-dislike', imageUrl: rabbitSheepDislike },
  { subjectId: 'subj-rabbit', objectId: 'obj-bear', verbId: 'verb-dislike', imageUrl: rabbitBearDislike },
  { subjectId: 'subj-rabbit', objectId: 'obj-bear', verbId: 'verb-call', imageUrl: rabbitBearCall },
  { subjectId: 'subj-rabbit', objectId: 'obj-fox', verbId: 'verb-call', imageUrl: rabbitFoxCall },
  { subjectId: 'subj-rabbit', objectId: 'obj-sheep', verbId: 'verb-call', imageUrl: rabbitSheepCall },
  { subjectId: 'subj-bear', objectId: 'obj-book', verbId: 'verb-read', imageUrl: bearBookRead },
  { subjectId: 'subj-fox', objectId: 'obj-book', verbId: 'verb-read', imageUrl: foxBookRead },
  { subjectId: 'subj-rabbit', objectId: 'obj-book', verbId: 'verb-read', imageUrl: rabbitBookRead },
  { subjectId: 'subj-sheep', objectId: 'obj-book', verbId: 'verb-read', imageUrl: sheepBookRead },
  { subjectId: 'subj-bear', objectId: 'obj-picture', verbId: 'verb-draw', imageUrl: bearPictureDraw },
  { subjectId: 'subj-fox', objectId: 'obj-picture', verbId: 'verb-draw', imageUrl: foxPictureDraw },
  { subjectId: 'subj-rabbit', objectId: 'obj-picture', verbId: 'verb-draw', imageUrl: rabbitPictureDraw },
  { subjectId: 'subj-sheep', objectId: 'obj-picture', verbId: 'verb-draw', imageUrl: sheepPictureDraw },
  { subjectId: 'subj-bear', objectId: 'obj-paper', verbId: 'verb-cut', imageUrl: bearPaperCut },
  { subjectId: 'subj-fox', objectId: 'obj-paper', verbId: 'verb-cut', imageUrl: foxPaperCut },
  { subjectId: 'subj-rabbit', objectId: 'obj-paper', verbId: 'verb-cut', imageUrl: rabbitPaperCut },
  { subjectId: 'subj-sheep', objectId: 'obj-paper', verbId: 'verb-cut', imageUrl: sheepPaperCut },
  { subjectId: 'subj-bear', objectId: 'obj-water', verbId: 'verb-drink', imageUrl: bearWaterDrink },
  { subjectId: 'subj-fox', objectId: 'obj-water', verbId: 'verb-drink', imageUrl: foxWaterDrink },
  { subjectId: 'subj-rabbit', objectId: 'obj-water', verbId: 'verb-drink', imageUrl: rabbitWaterDrink },
  { subjectId: 'subj-sheep', objectId: 'obj-water', verbId: 'verb-drink', imageUrl: sheepWaterDrink },
  { subjectId: 'subj-bear', objectId: 'obj-paper', verbId: 'verb-fold', imageUrl: bearOrigamiFold },
  { subjectId: 'subj-fox', objectId: 'obj-paper', verbId: 'verb-fold', imageUrl: foxOrigamiFold },
  { subjectId: 'subj-rabbit', objectId: 'obj-paper', verbId: 'verb-fold', imageUrl: rabbitOrigamiFold },
  { subjectId: 'subj-sheep', objectId: 'obj-paper', verbId: 'verb-fold', imageUrl: sheepOrigamiFold },
  { subjectId: 'subj-bear', objectId: 'obj-letter', verbId: 'verb-write', imageUrl: bearLetterWrite },
  { subjectId: 'subj-fox', objectId: 'obj-letter', verbId: 'verb-write', imageUrl: foxLetterWrite },
  { subjectId: 'subj-rabbit', objectId: 'obj-letter', verbId: 'verb-write', imageUrl: rabbitLetterWrite },
  { subjectId: 'subj-sheep', objectId: 'obj-letter', verbId: 'verb-write', imageUrl: sheepLetterWrite },
  { subjectId: 'subj-bear', objectId: 'obj-cream', verbId: 'verb-apply', imageUrl: bearCreamApply },
  { subjectId: 'subj-fox', objectId: 'obj-cream', verbId: 'verb-apply', imageUrl: foxCreamApply },
  { subjectId: 'subj-rabbit', objectId: 'obj-cream', verbId: 'verb-apply', imageUrl: rabbitCreamApply },
  { subjectId: 'subj-sheep', objectId: 'obj-cream', verbId: 'verb-apply', imageUrl: sheepCreamApply },
  { subjectId: 'subj-rabbit', objectId: 'obj-block', verbId: 'verb-stack', imageUrl: rabbitBlockStack },
  { subjectId: 'subj-bear', objectId: 'obj-block', verbId: 'verb-stack', imageUrl: bearBlockStack },
  { subjectId: 'subj-fox', objectId: 'obj-block', verbId: 'verb-stack', imageUrl: foxBlockStack },
  { subjectId: 'subj-sheep', objectId: 'obj-block', verbId: 'verb-stack', imageUrl: sheepBlockStack },
];
