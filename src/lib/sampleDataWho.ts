// 누가 질문 — 이미지는 public/images/who/ 폴더에 있습니다
// 같은 이미지로 여러 질문을 만들 수 있습니다

export interface CustomWQuestion {
  id: string;
  question: string;
  answer: string;
  imageUrl?: string;
}

export const whoQuestions: CustomWQuestion[] = [

  // ── 골프 / 배드민턴 ──
  { id: 'who-01', question: '누가 골프채를 들고 있어요?',        answer: '곰이',   imageUrl: '/images/who/누가_골프배드민턴.png' },
  { id: 'who-02', question: '누가 배드민턴 라켓을 들고 있어요?', answer: '여우가', imageUrl: '/images/who/누가_골프배드민턴.png' },

  // ── 과일 ──
  { id: 'who-03', question: '누가 사과를 먹어요?',  answer: '곰이',   imageUrl: '/images/who/누가_과일.png' },
  { id: 'who-04', question: '누가 바나나를 먹어요?', answer: '양이',   imageUrl: '/images/who/누가_과일.png' },
  { id: 'who-05', question: '누가 포도를 먹어요?',  answer: '여우가', imageUrl: '/images/who/누가_과일.png' },

  // ── 모자 ──
  { id: 'who-06', question: '누가 야구모자를 쓰고 있어요?',         answer: '곰이',   imageUrl: '/images/who/누가_모자.png' },
  { id: 'who-07', question: '누가 보라색 모자를 쓰고 있어요?',   answer: '양이',   imageUrl: '/images/who/누가_모자.png' },
  { id: 'who-08', question: '누가 방울달린 모자를 쓰고 있어요?', answer: '여우가', imageUrl: '/images/who/누가_모자.png' },
  { id: 'who-09', question: '누가 노란색 모자를 쓰고 있어요?',   answer: '토끼가', imageUrl: '/images/who/누가_모자.png' },

  // ── 문어 / 조개 ──
  { id: 'who-10', question: '누가 문어를 잡았어요?', answer: '토끼가', imageUrl: '/images/who/누가_문어조개.png' },
  { id: 'who-11', question: '누가 조개를 들고 있어요?', answer: '양이',   imageUrl: '/images/who/누가_문어조개.png' },

  // ── 색종이 ──
  { id: 'who-12', question: '누가 빨간 색종이를 들고 있어요?', answer: '토끼가', imageUrl: '/images/who/누가_색종이.png' },
  { id: 'who-13', question: '누가 파란 색종이를 들고 있어요?', answer: '곰이',   imageUrl: '/images/who/누가_색종이.png' },
  { id: 'who-14', question: '누가 초록 색종이를 들고 있어요?', answer: '양이',   imageUrl: '/images/who/누가_색종이.png' },
  { id: 'who-15', question: '누가 노란 색종이를 들고 있어요?', answer: '여우가', imageUrl: '/images/who/누가_색종이.png' },

  // ── 셔츠 ──
  { id: 'who-16', question: '누가 노란 셔츠를 입었어요?', answer: '토끼가', imageUrl: '/images/who/누가_셔츠.png' },
  { id: 'who-17', question: '누가 초록 셔츠를 입었어요?', answer: '양이',   imageUrl: '/images/who/누가_셔츠.png' },
  { id: 'who-18', question: '누가 파란 셔츠를 입었어요?', answer: '여우가', imageUrl: '/images/who/누가_셔츠.png' },

  // ── 식물 ──
  { id: 'who-19', question: '누가 꽃을 들고 있어요?',      answer: '토끼가', imageUrl: '/images/who/누가_식물.png' },
  { id: 'who-20', question: '누가 화분을 들고 있어요?',     answer: '양이',   imageUrl: '/images/who/누가_식물.png' },
  { id: 'who-21', question: '누가 나뭇잎을 들고 있어요?',   answer: '곰이',   imageUrl: '/images/who/누가_식물.png' },

  // ── 신발 ──
  { id: 'who-22', question: '누가 샌들을 신었어요?',   answer: '토끼가', imageUrl: '/images/who/누가_신발.png' },
  { id: 'who-23', question: '누가 구두를 신었어요?',   answer: '곰이',   imageUrl: '/images/who/누가_신발.png' },
  { id: 'who-24', question: '누가 장화를 신었어요?',   answer: '양이',   imageUrl: '/images/who/누가_신발.png' },
  { id: 'who-25', question: '누가 운동화를 신었어요?', answer: '여우가', imageUrl: '/images/who/누가_신발.png' },

  // ── 안경 ──
  { id: 'who-26', question: '누가 안경을 쓰고 있어요?',    answer: '토끼가', imageUrl: '/images/who/누가_안경.png' },
  { id: 'who-27', question: '누가 선글라스를 쓰고 있어요?', answer: '양이',   imageUrl: '/images/who/누가_안경.png' },
  { id: 'who-28', question: '누가 우산을 들고 있어요?',    answer: '여우가', imageUrl: '/images/who/누가_안경.png' },

  // ── 음료수 ──
  { id: 'who-29', question: '누가 오렌지 주스를 마셔요?', answer: '여우가', imageUrl: '/images/who/누가_음료수.png' },
  { id: 'who-30', question: '누가 우유를 마셔요?',       answer: '양이',   imageUrl: '/images/who/누가_음료수.png' },

  // ── 인형 ──
  { id: 'who-31', question: '누가 토끼 인형을 들고 있어요?', answer: '토끼가', imageUrl: '/images/who/누가_인형.png' },
  { id: 'who-32', question: '누가 곰 인형을 들고 있어요?',  answer: '곰이',   imageUrl: '/images/who/누가_인형.png' },
  { id: 'who-33', question: '누가 병아리 인형을 안고 있어요?', answer: '양이',   imageUrl: '/images/who/누가_인형.png' },
  { id: 'who-34', question: '누가 고양이 인형을 들고 있어요?', answer: '여우가', imageUrl: '/images/who/누가_인형.png' },

  // ── 장난 ──
  { id: 'who-35', question: '누가 장난을 쳐요?', answer: '여우가', imageUrl: '/images/who/누가_장난.png' },
  { id: 'who-36', question: '누가 화가 났어요?', answer: '곰이',   imageUrl: '/images/who/누가_장난.png' },

  // ── 장난감 ──
  { id: 'who-37', question: '누가 블록으로 놀아요?',         answer: '토끼가', imageUrl: '/images/who/누가_장난감.png' },
  { id: 'who-38', question: '누가 공을 들고 있어요?',        answer: '곰이',   imageUrl: '/images/who/누가_장난감.png' },
  { id: 'who-39', question: '누가 인형을 안고 있어요?',      answer: '양이',   imageUrl: '/images/who/누가_장난감.png' },
  { id: 'who-40', question: '누가 자동차를 가지고 놀아요?',  answer: '여우가', imageUrl: '/images/who/누가_장난감.png' },

  // ── 겨울옷 ──
  { id: 'who-41', question: '누가 목도리를 둘렀어요?',    answer: '곰이',   imageUrl: '/images/who/누가겨울옷.png' },
  { id: 'who-42', question: '누가 장갑을 꼈어요?',       answer: '여우가', imageUrl: '/images/who/누가겨울옷.png' },
  { id: 'who-43', question: '누가 털모자를 쓰고 있어요?', answer: '양이',   imageUrl: '/images/who/누가겨울옷.png' },

  // ── 물총 ──
  { id: 'who-44', question: '누가 물총을 쏘아요?', answer: '토끼가', imageUrl: '/images/who/누가누구한테물총.png' },
  { id: 'who-45', question: '누가 물총을 맞아요?', answer: '여우가', imageUrl: '/images/who/누가누구한테물총.png' },

  // ── 공 ──
  { id: 'who-46', question: '누가 농구공을 들고 있어요?', answer: '토끼가', imageUrl: '/images/who/누가무슨공.png' },
  { id: 'who-47', question: '누가 축구공을 들고 있어요?', answer: '곰이',   imageUrl: '/images/who/누가무슨공.png' },
  { id: 'who-48', question: '누가 배구공을 들고 있어요?', answer: '양이',   imageUrl: '/images/who/누가무슨공.png' },
  { id: 'who-49', question: '누가 비치볼을 들고 있어요?', answer: '여우가', imageUrl: '/images/who/누가무슨공.png' },

  // ── 운동 ──
  { id: 'who-50', question: '누가 훌라후프를 해요?', answer: '양이',   imageUrl: '/images/who/누가무슨운동.png' },
  { id: 'who-51', question: '누가 줄넘기를 해요?',   answer: '여우가', imageUrl: '/images/who/누가무슨운동.png' },

  // ── 미술 재료 ──
  { id: 'who-52', question: '누가 연필을 들고 있어요?',   answer: '토끼가', imageUrl: '/images/who/누가미술재료.png' },
  { id: 'who-53', question: '누가 붓을 들고 있어요?',     answer: '곰이',   imageUrl: '/images/who/누가미술재료.png' },
  { id: 'who-54', question: '누가 크레파스를 들고 있어요?', answer: '여우가', imageUrl: '/images/who/누가미술재료.png' },

  // ── 색칠 ──
  { id: 'who-55', question: '누가 파란색으로 칠해요?',  answer: '여우가', imageUrl: '/images/who/누가색칠.png' },
  { id: 'who-56', question: '누가 분홍색으로 칠해요?',  answer: '토끼가', imageUrl: '/images/who/누가색칠.png' },
  { id: 'who-57', question: '누가 노란색으로 칠해요?',  answer: '곰이',   imageUrl: '/images/who/누가색칠.png' },

  // ── 선물 ──
  { id: 'who-58', question: '양이 누구에게 선물을 받아요?',  answer: '토끼에게', imageUrl: '/images/who/누구한테선물.png' },
  { id: 'who-59', question: '토끼가 누구에게 선물을 줘요?', answer: '양에게',   imageUrl: '/images/who/누구한테선물.png' },
];
