// 어디서 질문 — 이미지는 public/images/where/ 폴더에 있습니다

export interface CustomWQuestion {
  id: string;
  question: string;
  answer: string;
  imageUrl?: string;
}

export const whereQuestions: CustomWQuestion[] = [
  { id: 'where-01', question: '여우가 어디서 낚시해요?',         answer: '강가에서 / 강에서',   imageUrl: '/images/where/강가에서.png' },
  { id: 'where-02', question: '동물들이 어디서 영화를 봐요?',    answer: '극장에서',   imageUrl: '/images/where/극장에서.png' },
  { id: 'where-03', question: '양과 여우가 어디서 기다려요?',    answer: '기차역에서', imageUrl: '/images/where/기차역에서.png' },
  { id: 'where-04', question: '여우가 어디서 꽃을 사요?',        answer: '꽃가게에서', imageUrl: '/images/where/꽃가게에서.png' },
  { id: 'where-05', question: '토끼가 어디서 당근을 꺼내요?',    answer: '냉장고에서', imageUrl: '/images/where/냉장고에서.png' },
  { id: 'where-06', question: '동물들이 어디에 있어요?',          answer: '놀이동산에서', imageUrl: '/images/where/놀이동산에서.png' },
  { id: 'where-07', question: '동물들이 어디서 놀아요?',         answer: '놀이터에서', imageUrl: '/images/where/놀이터에서.png' },
  { id: 'where-08', question: '토끼와 곰이 어디서 수영해요?',    answer: '바다에서',   imageUrl: '/images/where/바다에서.png' },
  { id: 'where-09', question: '곰이 어디서 요리해요?',           answer: '부엌에서',   imageUrl: '/images/where/부엌에서.png' },
  { id: 'where-10', question: '여우와 곰이 어디서 만나요?',      answer: '분수대에서', imageUrl: '/images/where/분수대에서.png' },
  { id: 'where-11', question: '곰과 양이 어디에 있어요?',        answer: '산에',       imageUrl: '/images/where/산에서.png' },
  { id: 'where-12', question: '여우가 어디에 있어요?',           answer: '식당에',     imageUrl: '/images/where/식당에서.png' },
  { id: 'where-13', question: '토끼와 양이 어디서 달려요?',      answer: '운동장에서', imageUrl: '/images/where/운동장에서.png' },
  { id: 'where-14', question: '곰이 어디에 있어요?',             answer: '정류장에',   imageUrl: '/images/where/정류장에서.png' },
  { id: 'where-15', question: '여우가 어디서 자요?',             answer: '침대에서',   imageUrl: '/images/where/침대에서.png' },
  { id: 'where-16', question: '토끼와 양이 어디에 있어요?',       answer: '카페에',     imageUrl: '/images/where/카페에서.png' },
  { id: 'where-17', question: '양과 여우가 어디서 공부해요?',    answer: '학교에서',   imageUrl: '/images/where/학교에서.png' },

  // ── 새 장소 ──
  { id: 'where-18', question: '동물이 어디서 걸어요?',           answer: '거리에서',         imageUrl: '/images/where/거리에서.png' },
  { id: 'where-19', question: '동물들이 어디에 있어요?',         answer: '궁궐에서',         imageUrl: '/images/where/궁궐에서.png' },
  { id: 'where-20', question: '동물들이 어디에 있어요?',         answer: '동물원에서',       imageUrl: '/images/where/동물원에서.png' },
  { id: 'where-21', question: '동물들이 어디서 장을 봐요?',      answer: '마트에서',         imageUrl: '/images/where/마트에서.png' },
  { id: 'where-22', question: '동물들이 어디에 있어요?',         answer: '미술관에서',       imageUrl: '/images/where/미술관에서.png' },
  { id: 'where-23', question: '동물들이 어디에 있어요?',         answer: '박물관에서',       imageUrl: '/images/where/박물관에서.png' },
  { id: 'where-24', question: '동물이 어디에 있어요?',           answer: '병원에서',         imageUrl: '/images/where/병원에서.png' },
  { id: 'where-25', question: '동물들이 어디에 있어요?',         answer: '비행기에서',       imageUrl: '/images/where/비행기에서.png' },
  { id: 'where-26', question: '동물이 어디에 있어요?',           answer: '사막에서',         imageUrl: '/images/where/사막에서.png' },
  { id: 'where-27', question: '동물이 어디서 꺼내요?',           answer: '서랍에서',         imageUrl: '/images/where/서랍에서.png' },
  { id: 'where-28', question: '동물이 어디에 있어요?',           answer: '숲에서 / 정글에서', imageUrl: '/images/where/숲에서_정글에서.png' },
  { id: 'where-29', question: '동물이 어디서 음료를 뽑아요?',    answer: '자판기에서',       imageUrl: '/images/where/자판기에서.png' },
  { id: 'where-30', question: '동물이 어디에 있어요?',           answer: '화장실에서',       imageUrl: '/images/where/화장실에서.png' },

  // ── 위치 전치사 ──
  { id: 'where-31', question: '토끼가 어디에 있어요?',           answer: '나무 뒤에',        imageUrl: '/images/where/나무뒤에.png' },
  { id: 'where-32', question: '고양이가 어디에 있어요?',         answer: '상자 안에',        imageUrl: '/images/where/상자안에.png' },
  { id: 'where-33', question: '개미가 어디에 있어요?',           answer: '상자 앞에',        imageUrl: '/images/where/상자앞에.png' },
  { id: 'where-34', question: '개미가 어디에 있어요?',           answer: '상자 옆에',        imageUrl: '/images/where/상자옆에.png' },
  { id: 'where-35', question: '개미가 어디에 있어요?',           answer: '상자 위에',        imageUrl: '/images/where/상자위에.png' },
  { id: 'where-36', question: '책이 어디에 있어요?',             answer: '상자 밑에',        imageUrl: '/images/where/책은상자밑에아래.png' },
];
