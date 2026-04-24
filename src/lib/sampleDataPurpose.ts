import purposeRabbitEatSnackWashHands from '@/assets/purpose-rabbit-eat-snack-wash-hands.png';
import purposeRabbitEatMealWashHands from '@/assets/purpose-rabbit-eat-meal-wash-hands.png';
import purposeRabbitHugBabyWashHands from '@/assets/purpose-rabbit-hug-baby-wash-hands.png';
import purposeRabbitDoHomeworkSitDesk from '@/assets/purpose-rabbit-do-homework-sit-desk.png';
import purposeRabbitDoHomeworkEnterRoom from '@/assets/purpose-rabbit-do-homework-enter-room.png';
import purposeRabbitPicnicPackLunch from '@/assets/purpose-rabbit-picnic-pack-lunch.png';
import purposeBearBuildHouseCarryBricks from '@/assets/purpose-bear-build-house-carry-bricks.png';
import purposeBearBuildHouseStackBricks from '@/assets/purpose-bear-build-house-stack-bricks.png';
import purposeBearSleepLieBed from '@/assets/purpose-bear-sleep-lie-bed.png';
import purposeBearSleepTurnOffLight from '@/assets/purpose-bear-sleep-turn-off-light.png';
import purposeBearSleepTurnOffTv from '@/assets/purpose-bear-sleep-turn-off-tv.png';
import purposeFoxDrinkWaterGetCup from '@/assets/purpose-fox-drink-water-get-cup.png';
import purposeFoxDrinkWaterGoWaterCooler from '@/assets/purpose-fox-drink-water-go-water-cooler.png';
import purposeFoxDrawGetPencils from '@/assets/purpose-fox-draw-get-pencils.png';
import purposeFoxDrawGetPaint from '@/assets/purpose-fox-draw-get-paint.png';
import purposeFoxWriteLetterSitDesk from '@/assets/purpose-fox-write-letter-sit-desk.png';
import purposeFoxDoHomeworkSitDesk from '@/assets/purpose-fox-do-homework-sit-desk.png';
import purposeSheepSleepLayBlanket from '@/assets/purpose-sheep-sleep-lay-blanket.png';
import purposeSheepSleepUsePillow from '@/assets/purpose-sheep-sleep-use-pillow.png';
import purposeSheepCleanGetBroom from '@/assets/purpose-sheep-clean-get-broom.png';
import purposeSheepVentilateOpenWindow from '@/assets/purpose-sheep-ventilate-open-window.png';
import purposeSheepEatAppleWashApple from '@/assets/purpose-sheep-eat-apple-wash-apple.png';
import purposeSheepEatApplePeelApple from '@/assets/purpose-sheep-eat-apple-peel-apple.png';

export interface PurposeWord {
  id: string;
  category: 'subject' | 'purpose' | 'action';
  text: string;
}

export interface PurposeLink {
  subjectId: string;
  purposeId: string;
  actionId: string;
  imageUrl?: string;
}

export const purposeWords: PurposeWord[] = [
  // subjects
  { id: 'subj-rabbit', category: 'subject', text: '토끼가' },
  { id: 'subj-bear', category: 'subject', text: '곰이' },
  { id: 'subj-fox', category: 'subject', text: '여우가' },
  { id: 'subj-sheep', category: 'subject', text: '양이' },

  // purposes
  { id: 'purpose-eat-snack', category: 'purpose', text: '간식을 먹으려고' },
  { id: 'purpose-eat-meal', category: 'purpose', text: '밥을 먹으려고' },
  { id: 'purpose-hug-baby', category: 'purpose', text: '아기를 안으려고' },
  { id: 'purpose-do-homework', category: 'purpose', text: '숙제를 하려고' },
  { id: 'purpose-build-house', category: 'purpose', text: '집을 지으려고' },
  { id: 'purpose-sleep', category: 'purpose', text: '잠을 자려고' },
  { id: 'purpose-drink-water', category: 'purpose', text: '물을 마시려고' },
  { id: 'purpose-draw', category: 'purpose', text: '그림을 그리려고' },
  { id: 'purpose-write-letter', category: 'purpose', text: '편지를 쓰려고' },
  { id: 'purpose-clean', category: 'purpose', text: '청소를 하려고' },
  { id: 'purpose-ventilate', category: 'purpose', text: '환기를 하려고' },
  { id: 'purpose-eat-apple', category: 'purpose', text: '사과를 먹으려고' },
  { id: 'purpose-picnic', category: 'purpose', text: '소풍가려고' },

  // actions
  { id: 'action-wash-hands', category: 'action', text: '손을 씻어요' },
  { id: 'action-sit-desk', category: 'action', text: '책상에 앉아요' },
  { id: 'action-enter-room', category: 'action', text: '방에 들어가요' },
  { id: 'action-pack-lunch', category: 'action', text: '도시락을 싸요' },
  { id: 'action-carry-bricks', category: 'action', text: '벽돌을 날라요' },
  { id: 'action-stack-bricks', category: 'action', text: '벽돌을 쌓아요' },
  { id: 'action-lie-bed', category: 'action', text: '침대에 누워요' },
  { id: 'action-turn-off-light', category: 'action', text: '불을 꺼요' },
  { id: 'action-turn-off-tv', category: 'action', text: '텔레비전을 꺼요' },
  { id: 'action-get-cup', category: 'action', text: '컵을 가져와요' },
  { id: 'action-go-water-cooler', category: 'action', text: '정수기로 가요' },
  { id: 'action-get-pencils', category: 'action', text: '색연필을 꺼내요' },
  { id: 'action-get-paint', category: 'action', text: '물감을 꺼내요' },
  { id: 'action-lay-blanket', category: 'action', text: '이불을 깔아요' },
  { id: 'action-use-pillow', category: 'action', text: '베개를 베요' },
  { id: 'action-get-broom', category: 'action', text: '빗자루를 가져와요' },
  { id: 'action-open-window', category: 'action', text: '창문을 열어요' },
  { id: 'action-wash-apple', category: 'action', text: '사과를 씻어요' },
  { id: 'action-peel-apple', category: 'action', text: '사과를 깎아요' },
];

export const purposeLinks: PurposeLink[] = [
  // 토끼가
  { subjectId: 'subj-rabbit', purposeId: 'purpose-eat-snack',    actionId: 'action-wash-hands',  imageUrl: purposeRabbitEatSnackWashHands },
  { subjectId: 'subj-rabbit', purposeId: 'purpose-eat-meal',     actionId: 'action-wash-hands',  imageUrl: purposeRabbitEatMealWashHands },
  { subjectId: 'subj-rabbit', purposeId: 'purpose-hug-baby',     actionId: 'action-wash-hands',  imageUrl: purposeRabbitHugBabyWashHands },
  { subjectId: 'subj-rabbit', purposeId: 'purpose-do-homework',  actionId: 'action-sit-desk',    imageUrl: purposeRabbitDoHomeworkSitDesk },
  { subjectId: 'subj-rabbit', purposeId: 'purpose-do-homework',  actionId: 'action-enter-room',  imageUrl: purposeRabbitDoHomeworkEnterRoom },
  { subjectId: 'subj-rabbit', purposeId: 'purpose-picnic',       actionId: 'action-pack-lunch',  imageUrl: purposeRabbitPicnicPackLunch },

  // 곰이
  { subjectId: 'subj-bear', purposeId: 'purpose-build-house',  actionId: 'action-carry-bricks', imageUrl: purposeBearBuildHouseCarryBricks },
  { subjectId: 'subj-bear', purposeId: 'purpose-build-house',  actionId: 'action-stack-bricks', imageUrl: purposeBearBuildHouseStackBricks },
  { subjectId: 'subj-bear', purposeId: 'purpose-sleep',        actionId: 'action-lie-bed',       imageUrl: purposeBearSleepLieBed },
  { subjectId: 'subj-bear', purposeId: 'purpose-sleep',        actionId: 'action-turn-off-light', imageUrl: purposeBearSleepTurnOffLight },
  { subjectId: 'subj-bear', purposeId: 'purpose-sleep',        actionId: 'action-turn-off-tv',    imageUrl: purposeBearSleepTurnOffTv },

  // 여우가
  { subjectId: 'subj-fox', purposeId: 'purpose-drink-water',  actionId: 'action-get-cup',         imageUrl: purposeFoxDrinkWaterGetCup },
  { subjectId: 'subj-fox', purposeId: 'purpose-drink-water',  actionId: 'action-go-water-cooler', imageUrl: purposeFoxDrinkWaterGoWaterCooler },
  { subjectId: 'subj-fox', purposeId: 'purpose-draw',         actionId: 'action-get-pencils',     imageUrl: purposeFoxDrawGetPencils },
  { subjectId: 'subj-fox', purposeId: 'purpose-draw',         actionId: 'action-get-paint',       imageUrl: purposeFoxDrawGetPaint },
  { subjectId: 'subj-fox', purposeId: 'purpose-write-letter', actionId: 'action-sit-desk',     imageUrl: purposeFoxWriteLetterSitDesk },
  { subjectId: 'subj-fox', purposeId: 'purpose-do-homework',  actionId: 'action-sit-desk',     imageUrl: purposeFoxDoHomeworkSitDesk },

  // 양이
  { subjectId: 'subj-sheep', purposeId: 'purpose-sleep',       actionId: 'action-lay-blanket',  imageUrl: purposeSheepSleepLayBlanket },
  { subjectId: 'subj-sheep', purposeId: 'purpose-sleep',       actionId: 'action-use-pillow',   imageUrl: purposeSheepSleepUsePillow },
  { subjectId: 'subj-sheep', purposeId: 'purpose-clean',       actionId: 'action-get-broom',    imageUrl: purposeSheepCleanGetBroom },
  { subjectId: 'subj-sheep', purposeId: 'purpose-ventilate',   actionId: 'action-open-window',  imageUrl: purposeSheepVentilateOpenWindow },
  { subjectId: 'subj-sheep', purposeId: 'purpose-eat-apple',   actionId: 'action-wash-apple',   imageUrl: purposeSheepEatAppleWashApple },
  { subjectId: 'subj-sheep', purposeId: 'purpose-eat-apple',   actionId: 'action-peel-apple',   imageUrl: purposeSheepEatApplePeelApple },
];
