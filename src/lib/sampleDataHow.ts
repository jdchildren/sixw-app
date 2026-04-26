// 어떻게 질문 — 이미지는 기존 adverb asset에서 고정 사용

import adverbSpeedFast      from '@/assets/adverb-speed-fast.png';
import adverbSpeedSlow      from '@/assets/adverb-speed-slow.png';
import adverbSizeBig        from '@/assets/adverb-size-big.png';
import adverbSizeSmall      from '@/assets/adverb-size-small.png';
import adverbForceGentle    from '@/assets/adverb-force-gentle.png';
import adverbForceStrong    from '@/assets/adverb-force-strong.png';
import adverbDistFar        from '@/assets/adverb-dist-far.png';
import adverbDistNear       from '@/assets/adverb-dist-near.png';
import adverbHeightHigh     from '@/assets/adverb-height-high.png';
import adverbHeightLow      from '@/assets/adverb-height-low.png';
import adverbCleanClean     from '@/assets/adverb-clean-clean.png';
import adverbCleanDirty     from '@/assets/adverb-clean-dirty.png';
import adverbTempWarm       from '@/assets/adverb-temp-warm.png';
import adverbTempCold       from '@/assets/adverb-temp-cold.png';
import adverbWearCool       from '@/assets/adverb-wear-cool.png';
import adverbPostureStraight from '@/assets/adverb-posture-straight.png';
import adverbPostureSlouch  from '@/assets/adverb-posture-slouch.png';

export interface CustomWQuestion {
  id: string;
  question: string;
  answer: string;
  imageUrl?: string;
}

export const howQuestions: CustomWQuestion[] = [
  { id: 'how-01', question: '어떻게 가요?',          answer: '빨리',           imageUrl: adverbSpeedFast },
  { id: 'how-02', question: '어떻게 가요?',          answer: '천천히',         imageUrl: adverbSpeedSlow },
  { id: 'how-03', question: '어떻게 말해요?',        answer: '크게',           imageUrl: adverbSizeBig },
  { id: 'how-04', question: '어떻게 말해요?',        answer: '작게',           imageUrl: adverbSizeSmall },
  { id: 'how-06', question: '공을 어떻게 던져요?',   answer: '세게',           imageUrl: adverbForceStrong },
  { id: 'how-07', question: '어떻게 서있어요?',          answer: '멀리',           imageUrl: adverbDistFar },
  { id: 'how-08', question: '어떻게 서있어요?',          answer: '가까이',         imageUrl: adverbDistNear },
  { id: 'how-09', question: '어떻게 던져요?',        answer: '높이',           imageUrl: adverbHeightHigh },
  { id: 'how-11', question: '어떻게 치워요?',        answer: '깨끗하게',       imageUrl: adverbCleanClean },
  { id: 'how-12', question: '어떻게 놀아요?',        answer: '더럽게',         imageUrl: adverbCleanDirty },
  { id: 'how-13', question: '어떻게 데워요?',        answer: '불에 끓여요',    imageUrl: adverbTempWarm },
  { id: 'how-14', question: '어떻게 식혀요?',        answer: '얼음물에 넣어요', imageUrl: adverbTempCold },
  { id: 'how-15', question: '더울때 어떻게 해요?',   answer: '시원하게 입어요', imageUrl: adverbWearCool },
  { id: 'how-16', question: '어떻게 앉아있어요?',    answer: '바르게',         imageUrl: adverbPostureStraight },
  { id: 'how-17', question: '어떻게 앉아있어요?',    answer: '삐딱하게',       imageUrl: adverbPostureSlouch },

  // ── 방법형 ──
  { id: 'how-18', question: '손이 더러워요. 어떻게 해요?',              answer: '비누로 씻어요',                                                    imageUrl: '/images/how/어떻게해요손.png' },
  { id: 'how-19', question: '이가 더러워요. 어떻게 해요?',              answer: '양치해요',                                                         imageUrl: '/images/how/어떻게닦아요.png' },
  { id: 'how-20', question: '너무 밝아서 잠이 안와요. 어떻게 해요?',   answer: '스위치를 눌러서 불을 꺼요',                                        imageUrl: '/images/how/어떻게불꺼요.png' },
  { id: 'how-21', question: '풍선을 어떻게 불어요?',                    answer: '입으로 불거나 펌프를 사용해요',                                    imageUrl: '/images/how/어떻게불어요풍선.png' },
  { id: 'how-22', question: '씨앗을 심고 싶어요. 어떻게 해요?',         answer: '화분에 흙을 넣고 심거나 텃밭에 땅을 파고 심어요',                 imageUrl: '/images/how/어떻게해요씨앗.png' },
  { id: 'how-23', question: '놀이동산에 어떻게 가요?',                  answer: '지하철을 타고 가요',                                               imageUrl: '/images/how/어떻게놀이동산가요.png' },
  { id: 'how-24', question: '손이 베었어요. 어떻게 해요?',              answer: '소독하고 약을 발라요, 많이 다쳤으면 병원에 가요',                  imageUrl: '/images/how/어떻게요손.png' },
  { id: 'how-25', question: '바지가 안 맞아요. 어떻게 해요?',           answer: '큰 걸로 바꿔요',                                                   imageUrl: '/images/how/안맞아어떡해.png' },
  { id: 'how-26', question: '살이 너무 쪘어요. 어떻게 해요?',           answer: '건강한 음식을 먹고 운동을 해서 살을 빼요',                         imageUrl: '/images/how/안맞아어떡해.png' },
  { id: 'how-27', question: '눈이 잘 안보여요. 어떻게 해요?',           answer: '안과에 가서 검사하고 안경을 써요',                                  imageUrl: '/images/how/어떻게눈.png' },
  { id: 'how-28', question: '간식을 먹고 싶은데 돈이 모자라요. 어떻게 해요?', answer: '돈을 더 모아서 오거나 다른 간식을 먹어요',                  imageUrl: '/images/how/돈이모자름.png' },

  // ── 상황형 ──
  { id: 'how-29', question: '공이 높은 곳에 올라갔어요. 어떻게 하지?',  answer: '어른에게 도움을 요청해서 긴 막대기로 쳐서 빼거나 사다리를 사용해서 가져와요', imageUrl: '/images/how/공이높은곳에올라갔어.png' },
  { id: 'how-30', question: '길을 잃었어요. 어떻게 하지?',              answer: '지도를 보거나 주변에 길을 물어봐요',                               imageUrl: '/images/how/길을잃었어.png' },
  { id: 'how-31', question: '숙제가 너무 어려워요. 어떻게 하지?',       answer: '책을 찾아보거나 별표를 해뒀다가 나중에 선생님이나 부모님께 여쭤봐요', imageUrl: '/images/how/너무어려움.png' },
  { id: 'how-32', question: '비가 오는데 우산이 없어요. 어떻게 하지?',  answer: '비가 그칠 거 같으면 잠깐 기다리거나, 방향이 같은 친구에게 씌워달라고 해요. 부모님에게 연락해요', imageUrl: '/images/how/비오는데우산없어.png' },
  { id: 'how-33', question: '신발을 못 찾겠어요. 어떻게 하지?',         answer: '천천히 찾아보거나 다른 친구들과 자기 신발이 어떤 건지 확인해요. 어른에게 도움을 요청해요', imageUrl: '/images/how/신발못찾아어떡해.png' },
  { id: 'how-34', question: '친구가 울어요. 어떻게 하지?',              answer: '다가가서 왜 우는지 물어보고 위로해줘요',                           imageUrl: '/images/how/친구가울어.png' },
  { id: 'how-35', question: '친구가 자꾸 놀려요. 어떻게 하지?',         answer: '싫다고 말하거나 무시해요. 그래도 안 되면 선생님이나 부모님께 알려요', imageUrl: '/images/how/친구가자꾸놀림.png' },
  { id: 'how-36', question: '친구가 훔치는 걸 봤어요. 어떻게 하지?',    answer: '친구에게 물건을 돌려놓으라고 말하거나 선생님, 어른과 의논해요',    imageUrl: '/images/how/친구가훔치는거봤음.png' },
  { id: 'how-37', question: '필통을 놓고 왔어요. 어떻게 하지?',         answer: '친구에게 연필과 지우개를 빌리거나 선생님께 빌려달라고 해요',       imageUrl: '/images/how/필통놓고옴_어떡해.png' },
  { id: 'how-38', question: '옷에 음식을 흘렸어요. 어떻게 하지?',       answer: '물이나 물티슈로 닦아보고 최대한 빨리 빨래해요',                    imageUrl: '/images/how/흘려서어떡해.png' },
];
