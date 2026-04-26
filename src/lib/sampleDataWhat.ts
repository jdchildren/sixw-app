// 무엇 질문 — 이미지는 public/images/what/ 폴더에 있습니다

export interface CustomWQuestion {
  id: string;
  question: string;
  answer: string;
  imageUrl?: string;
}

export const whatQuestions: CustomWQuestion[] = [

  // ── 꽃에 물주기 ──
  { id: 'what-01', question: '꽃에 무엇을 줘요?',    answer: '물을',      imageUrl: '/images/what/꽃에무엇을줘요.png' },
  { id: 'what-02', question: '무엇에 물을 줘요?',    answer: '꽃에',      imageUrl: '/images/what/무엇에_물줘요.png' },

  // ── 오리기 ──
  { id: 'what-03', question: '무엇으로 오려요?',      answer: '가위로',    imageUrl: '/images/what/무엇으로_오려요.png' },

  // ── 잡기 ──
  { id: 'what-04', question: '무엇으로 잡아요?',      answer: '살충제로',  imageUrl: '/images/what/무엇으로_잡아요.png' },
  { id: 'what-04b', question: '무엇을 잡아요?',       answer: '벌레를',    imageUrl: '/images/what/무엇으로_잡아요.png' },
  { id: 'what-05', question: '무엇으로 잡아요?',      answer: '낚시대로',  imageUrl: '/images/what/무엇으로잡아요_낚시대.png' },

  // ── 마시기 ──
  { id: 'what-06', question: '무엇으로 마셔요?',      answer: '컵으로',    imageUrl: '/images/what/무엇으로마셔요.png' },
  { id: 'what-07', question: '무엇을 마셔요?',        answer: '주스를',    imageUrl: '/images/what/무엇을_마셔요.png' },

  // ── 말리기 ──
  { id: 'what-08', question: '무엇으로 말려요?',      answer: '드라이기로', imageUrl: '/images/what/무엇으로말려요.png' },
  { id: 'what-09', question: '무엇을 말려요?',        answer: '머리를',    imageUrl: '/images/what/무엇을말려요.png' },

  // ── 빗기 ──
  { id: 'what-10', question: '무엇으로 빗어요?',      answer: '빗으로',    imageUrl: '/images/what/무엇으로빗어요.png' },
  { id: 'what-11', question: '무엇을 빗어요?',        answer: '털을',      imageUrl: '/images/what/무엇을_빗어요.png' },

  // ── 자르기 ──
  { id: 'what-12', question: '무엇으로 잘라요?',      answer: '칼로',      imageUrl: '/images/what/무엇으로잘라요.png' },
  { id: 'what-13', question: '무엇을 잘라요?',        answer: '종이를',    imageUrl: '/images/what/무엇을_잘라요.png' },
  { id: 'what-14', question: '무엇을 잘라요?',        answer: '당근을',    imageUrl: '/images/what/무엇을잘라요.png' },

  // ── 넣기 ──
  { id: 'what-15', question: '무엇을 넣어요?',        answer: '운동화를',  imageUrl: '/images/what/무엇을넣어요1.png' },
  { id: 'what-16', question: '무엇을 넣어요?',        answer: '모자를',    imageUrl: '/images/what/무엇을넣어요2.png' },
  { id: 'what-17', question: '무엇을 넣어요?',        answer: '장갑을',    imageUrl: '/images/what/무엇을넣어요3.png' },

  // ── 만들기 ──
  { id: 'what-18', question: '무엇을 만들어요?',      answer: '병아리를',  imageUrl: '/images/what/무엇을만들어1.png' },
  { id: 'what-19', question: '무엇을 만들어요?',      answer: '기차를',    imageUrl: '/images/what/무엇을만들어2.png' },
  { id: 'what-20', question: '무엇을 만들어요?',      answer: '집을',      imageUrl: '/images/what/무엇을만들어3.png' },
  { id: 'what-21', question: '무엇을 만들어요?',      answer: '나무를',    imageUrl: '/images/what/무엇을만들어4.png' },
  { id: 'what-22', question: '무엇을 만들어요?',      answer: '로켓을',    imageUrl: '/images/what/무엇을만들어무엇으로칠해.png' },
  { id: 'what-23', question: '무엇으로 칠해요?',      answer: '물감으로',  imageUrl: '/images/what/무엇을만들어무엇으로칠해.png' },

  // ── 먹기 ──
  { id: 'what-24', question: '무엇을 먹어요?',        answer: '땅콩을',    imageUrl: '/images/what/무엇을먹어요1.png' },
  { id: 'what-25', question: '무엇을 먹어요?',        answer: '당근을',    imageUrl: '/images/what/무엇을먹어요2.png' },
  { id: 'what-26', question: '무엇을 먹어요?',        answer: '포도를',    imageUrl: '/images/what/무엇을먹어요3.png' },
  { id: 'what-27', question: '무엇을 먹어요?',        answer: '생선을',    imageUrl: '/images/what/무엇을먹어요4.png' },

  // ── 그리기 ──
  { id: 'what-28', question: '무엇을 그려요?',        answer: '별을',      imageUrl: '/images/what/무엇을무엇으로그려.png' },
  { id: 'what-29', question: '무엇으로 그려요?',      answer: '크레파스로', imageUrl: '/images/what/무엇을무엇으로그려.png' },
  { id: 'what-30', question: '무엇을 그려요?',        answer: '하트를',    imageUrl: '/images/what/무엇을무엇으로그려1.png' },
  { id: 'what-31', question: '무엇으로 그려요?',      answer: '빨간 크레파스로', imageUrl: '/images/what/무엇을무엇으로그려1.png' },

  // ── 줍기 ──
  { id: 'what-32', question: '무엇을 받았어요?',       answer: '버섯을',    imageUrl: '/images/what/무엇을바당요_버섯.png' },

  // ── 받기 ──
  { id: 'what-33', question: '무엇을 받았어요?',       answer: '팽이를',    imageUrl: '/images/what/무엇을받아.png' },
  { id: 'what-34', question: '무엇을 받았어요?',       answer: '동화책을',  imageUrl: '/images/what/무엇을받아요_동화.png' },
  { id: 'what-35', question: '무엇을 받았어요?',       answer: '리본을',    imageUrl: '/images/what/무엇을받아요_리본끈.png' },

  // ── 잡기 ──
  { id: 'what-36', question: '무엇을 잡았어요?',       answer: '물고기를',  imageUrl: '/images/what/무엇을잡아요_물고기.png' },
  { id: 'what-37', question: '무엇을 잡았어요?',       answer: '벌레를',    imageUrl: '/images/what/무엇을잡아요.png' },

  // ── 뭐 해요 ──
  { id: 'what-38', question: '뭐 해요?',              answer: '운동해요',  imageUrl: '/images/what/뭐해요1.png' },
  { id: 'what-39', question: '뭐 해요?',              answer: '수영해요',   imageUrl: '/images/what/뭐해요2.png' },
  { id: 'what-40', question: '뭐 해요?',              answer: '책을 읽어요', imageUrl: '/images/what/뭐해요3.png' },
  { id: 'what-41', question: '뭐 해요?',              answer: '뜨개질해요', imageUrl: '/images/what/뭐해요4.png' },
  { id: 'what-42', question: '뭐 해요?',              answer: '청소해요',   imageUrl: '/images/what/뭐해요5.png' },
];
