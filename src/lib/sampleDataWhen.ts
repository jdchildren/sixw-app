// 언제 질문 — 이미지는 public/images/when/ 폴더에 있습니다

export interface CustomWQuestion {
  id: string;
  question: string;
  answer: string;
  imageUrl?: string;
}

export const whenQuestions: CustomWQuestion[] = [

  // ── 사계절 ──
  { id: 'when-01', question: '언제 꽃이 펴요?',           answer: '봄에',   imageUrl: '/images/when/사계절.png' },
  { id: 'when-02', question: '언제 바다에서 수영해요?',   answer: '여름에', imageUrl: '/images/when/사계절.png' },
  { id: 'when-03', question: '언제 낙엽이 떨어져요?',     answer: '가을에', imageUrl: '/images/when/사계절.png' },
  { id: 'when-04', question: '언제 눈이 와요?',           answer: '겨울에', imageUrl: '/images/when/사계절.png' },

  // ── 아빠 언제 와요 ──
  { id: 'when-05', question: '아빠가 언제 집에 와요?', answer: '저녁에', imageUrl: '/images/when/아빠언제와요_저녁에.png' },

  // ── 가을 ──
  { id: 'when-06', question: '언제 밤을 주워요?',           answer: '가을에', imageUrl: '/images/when/언제가을.png' },
  { id: 'when-07', question: '언제 단풍놀이를 가요?',       answer: '가을에', imageUrl: '/images/when/언제가을.png' },
  { id: 'when-08', question: '언제 사과를 수확해요?',       answer: '가을에', imageUrl: '/images/when/언제가을.png' },

  // ── 블록 놀이 후 간식 ──
  { id: 'when-09', question: '간식은 언제 먹어요?',        answer: '블록 놀이를 하고 나서', imageUrl: '/images/when/언제간식먹어_블럭놀이하고.png' },

  // ── 겨울 ──
  { id: 'when-10', question: '귤은 언제 먹어요?',        answer: '겨울에', imageUrl: '/images/when/언제겨울.png' },
  { id: 'when-11', question: '언제 눈이 내려요?',        answer: '겨울에', imageUrl: '/images/when/언제겨울.png' },
  { id: 'when-12', question: '언제 목도리를 해요?',       answer: '겨울에', imageUrl: '/images/when/언제겨울.png' },

  // ── 색종이 접고 그림 그리기 ──
  { id: 'when-13', question: '그림은 언제 그려요?',           answer: '색종이를 접고 나서', imageUrl: '/images/when/언제그림그려요_색종이_접고.png' },

  // ── 점심시간 급식 ──
  { id: 'when-14', question: '언제 급식을 먹어요?',           answer: '점심시간에', imageUrl: '/images/when/언제급식먹어요_점심시간에.png' },
  { id: 'when-15', question: '학교에서 밥은 언제 먹어요?',   answer: '점심시간에', imageUrl: '/images/when/언제급식먹어요_점심시간에.png' },

  // ── 숙제하고 놀기 ──
  { id: 'when-16', question: '블록 놀이는 언제 해요?',       answer: '숙제하고 나서', imageUrl: '/images/when/언제놀아요_숙제하고.png' },
  { id: 'when-17', question: '언제 놀아요?',                 answer: '숙제하고 나서', imageUrl: '/images/when/언제놀아요_숙제하고.png' },

  // ── 소풍 도시락 ──
  { id: 'when-18', question: '도시락은 언제 먹어요?',        answer: '소풍 때', imageUrl: '/images/when/언제도시락먹어요_소풍때.png' },
  { id: 'when-19', question: '도시락은 언제 싸가요?',        answer: '소풍 때', imageUrl: '/images/when/언제도시락먹어요_소풍때.png' },

  // ── 봄 ──
  { id: 'when-20', question: '꽃놀이는 언제 가요?',          answer: '봄에', imageUrl: '/images/when/언제봄.png' },
  { id: 'when-21', question: '언제 나비가 날아다녀요?', answer: '봄에', imageUrl: '/images/when/언제봄.png' },

  // ── 아플 때 약 ──
  { id: 'when-23', question: '언제 약을 먹어요?',          answer: '아플 때', imageUrl: '/images/when/언제약먹어요_아플때.png' },
  { id: 'when-24', question: '언제 약을 먹어야 해요?',    answer: '아플 때', imageUrl: '/images/when/언제약먹어요_아플때.png' },

  // ── 밥 먹고 양치 ──
  { id: 'when-25', question: '언제 양치해요?',           answer: '밥 먹고 나서', imageUrl: '/images/when/언제양치해요_밥먹고나서.png' },
  { id: 'when-26', question: '언제 이를 닦아야 해요?',  answer: '밥 먹고 나서', imageUrl: '/images/when/언제양치해요_밥먹고나서.png' },

  // ── 여름 ──
  { id: 'when-27', question: '곰이 언제 수박을 먹어요?', answer: '여름에', imageUrl: '/images/when/언제여름.png' },
  { id: 'when-28', question: '매미가 언제 울어요?',      answer: '여름에', imageUrl: '/images/when/언제여름.png' },
  { id: 'when-29', question: '언제 수영하러 가요?',      answer: '여름에', imageUrl: '/images/when/언제여름.png' },

  // ── 아침에 일어나기 ──
  { id: 'when-30', question: '언제 일어나요?',           answer: '아침에', imageUrl: '/images/when/언제일어나요_아침에.png' },
  { id: 'when-31', question: '언제 알람이 울려요?',     answer: '아침에 / 일어나야 할 때', imageUrl: '/images/when/언제일어나요_아침에.png' },

  // ── 밤에 자기 ──
  { id: 'when-32', question: '언제 자요?',           answer: '밤에', imageUrl: '/images/when/언제자요_밤에.png' },
  { id: 'when-33', question: '언제 달이 떠요?',     answer: '밤에', imageUrl: '/images/when/언제자요_밤에.png' },

  // ── 생일 파티 ──
  { id: 'when-35', question: '곰이 언제 파티를 해요?',          answer: '생일에',  imageUrl: '/images/when/언제파티해_생일에.png' },
  { id: 'when-36', question: '언제 케이크에 촛불 불어요?',       answer: '생일에',  imageUrl: '/images/when/언제파티해_생일에.png' },
  { id: 'when-37', question: '언제 선물 받아요?',               answer: '생일에',  imageUrl: '/images/when/언제파티해_생일에.png' },

  // ── 요일 (수영/공부/축구/바둑/컴퓨터게임) ──
  { id: 'when-38', question: '토끼가 언제 수영해요?',               answer: '월요일에', imageUrl: '/images/when/언제뭐해요_요일.png' },
  { id: 'when-39', question: '곰이 언제 공부해요?',                 answer: '화요일에', imageUrl: '/images/when/언제뭐해요_요일.png' },
  { id: 'when-40', question: '양이 언제 축구를 해요?',              answer: '수요일에', imageUrl: '/images/when/언제뭐해요_요일.png' },
  { id: 'when-41', question: '여우가 언제 바둑을 둬요?',            answer: '목요일에', imageUrl: '/images/when/언제뭐해요_요일.png' },
  { id: 'when-42', question: '언제 컴퓨터 게임해요?',              answer: '금요일에', imageUrl: '/images/when/언제뭐해요_요일.png' },

  // ── 요일 (청소/댄스/도서관/캠핑/공작) ──
  { id: 'when-43', question: '토끼가 언제 청소를 해요?',    answer: '월요일에', imageUrl: '/images/when/언제뭐해요_요일1.png' },
  { id: 'when-44', question: '여우가 언제 댄스를 해요?',    answer: '화요일에', imageUrl: '/images/when/언제뭐해요_요일1.png' },
  { id: 'when-45', question: '양이 언제 도서관에 가요?',    answer: '수요일에', imageUrl: '/images/when/언제뭐해요_요일1.png' },
  { id: 'when-46', question: '곰이 언제 캠핑을 가요?',      answer: '목요일에', imageUrl: '/images/when/언제뭐해요_요일1.png' },
  { id: 'when-47', question: '토끼가 언제 공작을 해요?',    answer: '금요일에', imageUrl: '/images/when/언제뭐해요_요일1.png' },

  // ── 요일 (줄넘기/과학실험/블록놀이/정원가꾸기/음악) ──
  { id: 'when-48', question: '여우가 언제 줄넘기를 해요?',     answer: '월요일에', imageUrl: '/images/when/언제뭐해요_요일2.png' },
  { id: 'when-49', question: '곰이 언제 과학 실험을 해요?',    answer: '화요일에', imageUrl: '/images/when/언제뭐해요_요일2.png' },
  { id: 'when-50', question: '양이 언제 정원을 가꿔요?',       answer: '목요일에', imageUrl: '/images/when/언제뭐해요_요일2.png' },
  { id: 'when-51', question: '토끼가 언제 음악을 해요?',       answer: '금요일에', imageUrl: '/images/when/언제뭐해요_요일2.png' },

  // ── 요일 (미술/피아노/자전거/독서/베이킹) ──
  { id: 'when-52', question: '토끼가 언제 그림을 그려요?',  answer: '월요일에', imageUrl: '/images/when/언제뭐해요_요일3.png' },
  { id: 'when-53', question: '곰이 언제 피아노를 쳐요?',    answer: '화요일에', imageUrl: '/images/when/언제뭐해요_요일3.png' },
  { id: 'when-54', question: '양이 언제 자전거를 타요?',    answer: '수요일에', imageUrl: '/images/when/언제뭐해요_요일3.png' },
  { id: 'when-55', question: '여우가 언제 책을 읽어요?',    answer: '목요일에', imageUrl: '/images/when/언제뭐해요_요일3.png' },
  { id: 'when-56', question: '곰이 언제 베이킹을 해요?',    answer: '금요일에', imageUrl: '/images/when/언제뭐해요_요일3.png' },

  // ── 요일 (태권도/퍼즐/요리/산책/영화) ──
  { id: 'when-57', question: '곰이 언제 태권도를 해요?',        answer: '월요일에', imageUrl: '/images/when/언제뭐해요_요일6.png' },
  { id: 'when-58', question: '양이 언제 퍼즐을 해요?',          answer: '화요일에', imageUrl: '/images/when/언제뭐해요_요일6.png' },
  { id: 'when-59', question: '여우가 언제 요리를 해요?',         answer: '수요일에', imageUrl: '/images/when/언제뭐해요_요일6.png' },
  { id: 'when-60', question: '토끼가 언제 산책을 해요?',         answer: '목요일에', imageUrl: '/images/when/언제뭐해요_요일6.png' },
  { id: 'when-61', question: '언제 영화봐요?',                   answer: '금요일에', imageUrl: '/images/when/언제뭐해요_요일6.png' },
];
