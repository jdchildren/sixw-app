// 왜 질문 — 이미지는 기존 덱 asset에서 고정 사용

import causeSheepFallCry        from '@/assets/cause-sheep-fall-cry.png';
import causeRabbitEatFull        from '@/assets/cause-rabbit-eat-full.png';
import causeRabbitSickHospital   from '@/assets/cause-rabbit-sick-hospital.png';
import causeBearSleepyPunish     from '@/assets/cause-bear-sleepy-punish.png';
import causeBearTiredSleepy      from '@/assets/cause-bear-tired-sleepy.png';

import reasonRabbitPlayNoHomework from '@/assets/reason-rabbit-play-no-homework.png';
import reasonBearRunOutOfBreath   from '@/assets/reason-bear-run-out-of-breath.png';
import reasonRabbitPuzzleFox      from '@/assets/reason-rabbit-puzzle-fox.png';
import reasonFoxTvLate            from '@/assets/reason-fox-tv-late.png';
import reasonFoxPhoneNoHear       from '@/assets/reason-fox-phone-no-hear.png';
import reasonFoxEatNoSpeak        from '@/assets/reason-fox-eat-no-speak.png';
import reasonBearGameNoHear       from '@/assets/reason-bear-game-no-hear.png';
import reasonFoxSoccerSweat       from '@/assets/reason-fox-soccer-sweat.png';

import purposeRabbitEatSnackWashHands from '@/assets/purpose-rabbit-eat-snack-wash-hands.png';
import purposeRabbitDoHomeworkSitDesk from '@/assets/purpose-rabbit-do-homework-sit-desk.png';
import purposeRabbitPicnicPackLunch   from '@/assets/purpose-rabbit-picnic-pack-lunch.png';
import purposeBearBuildHouseCarryBricks from '@/assets/purpose-bear-build-house-carry-bricks.png';
import purposeBearSleepLieBed         from '@/assets/purpose-bear-sleep-lie-bed.png';
import purposeFoxDrinkWaterGetCup     from '@/assets/purpose-fox-drink-water-get-cup.png';
import purposeFoxDrawGetPencils       from '@/assets/purpose-fox-draw-get-pencils.png';
import purposeFoxWriteLetterSitDesk   from '@/assets/purpose-fox-write-letter-sit-desk.png';
import purposeSheepCleanGetBroom      from '@/assets/purpose-sheep-clean-get-broom.png';
import purposeSheepVentilateOpenWindow from '@/assets/purpose-sheep-ventilate-open-window.png';
import purposeSheepEatAppleWashApple  from '@/assets/purpose-sheep-eat-apple-wash-apple.png';

export interface CustomWQuestion {
  id: string;
  question: string;
  answer: string;
  imageUrl?: string;
}

export const whyQuestions: CustomWQuestion[] = [

  // ── 해서 ──
  { id: 'why-01', question: '양이 왜 울어요?',          answer: '넘어져서',    imageUrl: causeSheepFallCry },
  { id: 'why-02', question: '토끼가 왜 배불러요?',       answer: '많이 먹어서', imageUrl: causeRabbitEatFull },
  { id: 'why-03', question: '토끼가 왜 병원에 가요?',    answer: '아파서',      imageUrl: causeRabbitSickHospital },
  { id: 'why-04', question: '곰이 왜 벌을 서요?',        answer: '졸아서',      imageUrl: causeBearSleepyPunish },

  // ── 느라 ──
  { id: 'why-06', question: '토끼가 왜 숙제를 못 했어요?',          answer: '노느라',           imageUrl: reasonRabbitPlayNoHomework },
  { id: 'why-07', question: '곰이 왜 숨이 찼어요?',                 answer: '뛰어오느라',       imageUrl: reasonBearRunOutOfBreath },
  { id: 'why-08', question: '토끼가 왜 여우가 온 줄 몰랐어요?',     answer: '퍼즐을 맞추느라', imageUrl: reasonRabbitPuzzleFox },
  { id: 'why-09', question: '여우가 왜 지각했어요?',                 answer: '텔레비전 보느라', imageUrl: reasonFoxTvLate },
  { id: 'why-10', question: '여우가 왜 말을 못 들었어요?',           answer: '전화하느라',       imageUrl: reasonFoxPhoneNoHear },
  { id: 'why-11', question: '여우가 왜 말을 못 했어요?',             answer: '먹느라',           imageUrl: reasonFoxEatNoSpeak },
  { id: 'why-12', question: '곰이 왜 말을 못 들었어요?',             answer: '게임하느라',       imageUrl: reasonBearGameNoHear },
  { id: 'why-13', question: '여우가 왜 땀을 흘렸어요?',              answer: '축구하느라',       imageUrl: reasonFoxSoccerSweat },

  // ── 려고 ──
  { id: 'why-14', question: '토끼가 왜 손을 씻어요?',        answer: '간식을 먹으려고', imageUrl: purposeRabbitEatSnackWashHands },
  { id: 'why-15', question: '토끼가 왜 책상에 앉아요?',      answer: '숙제를 하려고',   imageUrl: purposeRabbitDoHomeworkSitDesk },
  { id: 'why-16', question: '토끼가 왜 도시락을 싸요?',      answer: '소풍가려고',      imageUrl: purposeRabbitPicnicPackLunch },
  { id: 'why-17', question: '곰이 왜 벽돌을 날라요?',        answer: '집을 지으려고',   imageUrl: purposeBearBuildHouseCarryBricks },
  { id: 'why-18', question: '곰이 왜 침대에 누워요?',        answer: '잠을 자려고',     imageUrl: purposeBearSleepLieBed },
  { id: 'why-19', question: '여우가 왜 컵을 가져와요?',      answer: '물을 마시려고',   imageUrl: purposeFoxDrinkWaterGetCup },
  { id: 'why-20', question: '여우가 왜 색연필을 꺼내요?',    answer: '그림을 그리려고', imageUrl: purposeFoxDrawGetPencils },
  { id: 'why-21', question: '여우가 왜 책상에 앉아요?',      answer: '편지를 쓰려고',   imageUrl: purposeFoxWriteLetterSitDesk },
  { id: 'why-22', question: '양이 왜 빗자루를 가져와요?',    answer: '청소를 하려고',   imageUrl: purposeSheepCleanGetBroom },
  { id: 'why-23', question: '양이 왜 창문을 열어요?',        answer: '환기를 하려고',   imageUrl: purposeSheepVentilateOpenWindow },
  { id: 'why-24', question: '양이 왜 사과를 씻어요?',        answer: '사과를 먹으려고', imageUrl: purposeSheepEatAppleWashApple },

  // ── 추가 ──
  { id: 'why-25', question: '곰이 왜 약을 먹어요?',            answer: '아파서',                              imageUrl: '/images/when/언제약먹어요_아플때.png' },
  { id: 'why-26', question: '곰이 왜 불을 꺼요?',              answer: '자려고',                              imageUrl: '/images/why/왜불을꺼요_자려고.png' },
  { id: 'why-27', question: '곰이 왜 꽃바구니를 만들어요?',    answer: '아픈 친구한테 선물하려고 / 병문안 가려고', imageUrl: '/images/why/꽃바구니를_왜만들어요.png' },
  { id: 'why-28', question: '토끼가 왜 물을 마셔요?',          answer: '목이 말라서',                         imageUrl: '/images/why/왜물마셔요.png' },
  { id: 'why-29', question: '여우가 왜 선물을 포장해요?',       answer: '생일 선물을 주려고',                  imageUrl: '/images/why/왜선물포장해요.png' },
  { id: 'why-30', question: '여우가 왜 소리를 질러요?',         answer: '벌레가 무서워서',                     imageUrl: '/images/why/왜소리질러요_벌레놀라서.png' },
  { id: 'why-31', question: '양이 왜 양산을 써요?',             answer: '햇빛이 뜨거워서',                     imageUrl: '/images/why/왜양산써요.png' },
  { id: 'why-32', question: '곰이 왜 장갑을 끼고 목도리를 해요?', answer: '추워서',                            imageUrl: '/images/why/왜장갑껴요목도리해요.png' },
  { id: 'why-33', question: '곰이 왜 준비운동을 해요?',         answer: '수영하려고',                          imageUrl: '/images/why/왜준비운동해요.png' },
  { id: 'why-34', question: '양이 왜 컴퓨터를 켜요?',           answer: '게임을 하려고',                       imageUrl: '/images/why/왜컴퓨터켜요게임하려고.png' },
  { id: 'why-35', question: '토끼가 왜 뛰어요?',               answer: '친구가 기다려서 / 약속시간에 늦어서',  imageUrl: '/images/why/왜뛰어요친구가기다려서.png' },
  { id: 'why-36', question: '곰이 왜 저금해요?',               answer: '로봇을 사려고',                       imageUrl: '/images/why/왜저금해요로봇사려고.png' },
];
