import { whoQuestions }   from './sampleDataWho';
import { whereQuestions } from './sampleDataWhere';
import { whenQuestions }  from './sampleDataWhen';
import { whatQuestions }  from './sampleDataWhat';
import { whyQuestions }   from './sampleDataWhy';
import { howQuestions }   from './sampleDataHow';

export type SixWType = '누가' | '무엇' | '어디서' | '언제' | '왜' | '어떻게';

// 모든 문제는 주관식
export interface SixWProblem {
  id: string;
  num: number;
  wType: SixWType;
  question: string;
  answer: string;
  imageUrl?: string;
}

// ─── 덱 기반 타입 (어떻게) 설정 ──────────────────────────────────────────────

import { getAllSentences, WorksheetSentence, DeckId } from './worksheetGenerator';

interface DeckConfig {
  roles: string[];
  allowedDecks: DeckId[];
  maxPool: number;
}

const DECK_CONFIG: Partial<Record<SixWType, DeckConfig>> = {};

// ─── 커스텀 질문 풀 ───────────────────────────────────────────────────────────

const CUSTOM_POOL: Partial<Record<SixWType, { id: string; question: string; answer: string; imageUrl?: string }[]>> = {
  '누가':   whoQuestions,
  '무엇':   whatQuestions,
  '어디서':  whereQuestions,
  '언제':   whenQuestions,
  '왜':     whyQuestions,
  '어떻게': howQuestions,
};

// ─── 헬퍼 ────────────────────────────────────────────────────────────────────

function shuffle<T>(arr: T[]): T[] {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

function getAnswer(item: WorksheetSentence, roles: string[]): string | null {
  const part = item.parts.find(p => roles.includes(p.role));
  return part ? part.text : null;
}

// ─── 덱 기반 질문 생성 ────────────────────────────────────────────────────────

function buildQuestion(item: WorksheetSentence, wType: SixWType): string {
  const { parts, deckId } = item;
  const get = (role: string) => parts.find(p => p.role === role)?.text ?? '';

  if (wType === '왜') {
    const subj = get('subject');
    if (deckId === 'purpose')      return `${subj} 왜 ${get('action')}?`;
    return `${subj} 왜 ${get('result')}?`;  // cause-effect, reason
  }

  if (wType === '어떻게') {
    if (deckId === 'adverb')       return `어떻게 ${get('verb')}?`;
    if (deckId === 'emotion')      return `어떻게 느껴요?`;
    if (deckId === 'personality')  return `성격이 어때요?`;
  }

  return item.fullSentence + '?';
}

function buildDeckPool(wType: SixWType): { question: string; answer: string; imageUrl?: string }[] {
  const cfg = DECK_CONFIG[wType];
  if (!cfg) return [];

  const all = getAllSentences().filter(s => cfg.allowedDecks.includes(s.deckId));
  const eligible = all.filter(s => getAnswer(s, cfg.roles) !== null);
  const capped = shuffle(eligible).slice(0, cfg.maxPool);

  return capped.map(item => ({
    question: buildQuestion(item, wType),
    answer:   getAnswer(item, cfg.roles)!,
    imageUrl: item.imageUrl,
  }));
}

// ─── 메인 생성 함수 ───────────────────────────────────────────────────────────

export function generateSixWProblems(
  count: number,
  selectedTypes: SixWType[],
): SixWProblem[] {
  if (selectedTypes.length === 0) return [];

  // 타입별 풀 구성
  const pools: Map<SixWType, { question: string; answer: string; imageUrl?: string }[]> = new Map();

  for (const wType of selectedTypes) {
    if (CUSTOM_POOL[wType]) {
      pools.set(wType, shuffle([...(CUSTOM_POOL[wType] ?? [])]));
    } else {
      pools.set(wType, buildDeckPool(wType));
    }
  }

  // 타입들을 섞어서 하나의 풀 만들기
  const combined: { wType: SixWType; question: string; answer: string; imageUrl?: string }[] = [];
  for (const wType of selectedTypes) {
    const p = pools.get(wType) ?? [];
    p.forEach(q => combined.push({ wType, ...q }));
  }
  const shuffledPool = shuffle(combined);

  if (shuffledPool.length === 0) return [];

  const problems: SixWProblem[] = [];
  for (let i = 0; i < count; i++) {
    const src = shuffledPool[i % shuffledPool.length];
    problems.push({
      id:       crypto.randomUUID(),
      num:      i + 1,
      wType:    src.wType,
      question: src.question,
      answer:   src.answer,
      imageUrl: src.imageUrl,
    });
  }
  return problems;
}
