import { sampleWords, sampleLinks } from './sampleData';
import { personWords, personLinks } from './sampleDataPerson';
import { causeWords, causeLinks } from './sampleDataCause';
import { reasonWords, reasonLinks } from './sampleDataReason';
import { conditionalWords, conditionalLinks } from './sampleDataConditional';
import { simultaneousWords, simultaneousLinks } from './sampleDataSimultaneous';
import { placeWords, placeLinks } from './sampleDataPlace';
import { purposeWords, purposeLinks } from './sampleDataPurpose';
import { particleSubjects, particleActions, particleLinks, particleLabels } from './sampleDataParticle';
import { emotionWords } from './sampleDataEmotion';
import { personalityWords } from './sampleDataPersonality';
import { adverbGroups } from './sampleDataAdverb';

export type DeckId =
  | 'three-word' | 'three-word-person' | 'cause-effect'
  | 'reason' | 'conditional' | 'simultaneous'
  | 'place' | 'purpose' | 'particle'
  | 'emotion' | 'personality' | 'adverb';

export type ProblemType = 'fill-blank' | 'copy' | 'write' | 'multiple-choice' | '6w';

export interface SentencePart {
  text: string;
  role: string; // 'subject' | 'object' | 'verb' | 'cause' | 'result' | 'condition' | 'action' | 'while' | 'reason' | 'purpose' | 'particle' | 'adverb' | 'word'
}

export interface WorksheetSentence {
  id: string;
  deckId: DeckId;
  deckName: string;
  fullSentence: string;
  parts: SentencePart[];
  imageUrl?: string;
  multipleActors?: boolean; // true when image contains 2+ animal characters
}

export interface WorksheetProblem {
  id: string;
  num: number;
  type: ProblemType;
  item: WorksheetSentence;
  // fill-blank (particle/connector blanking)
  fillBlankDisplay?: string;    // e.g. "토끼( ) 사과( ) 먹어요"
  fillBlankAnswers?: string[];  // e.g. ["가", "를"]
  // multiple-choice
  blankPartIndex?: number;
  choices?: string[];
  correctChoiceIndex?: number;
  // 6W
  questions?: { q: string; a: string }[];
}

// ─── Fill-blank: particle / connector blanking ───────────────────────────────

function getFillBlank(item: WorksheetSentence): { display: string; answers: string[] } {
  const { parts, deckId } = item;

  // Helper: strip N chars from end
  const strip = (text: string, n: number) => ({
    base: text.slice(0, -n),
    particle: text.slice(-n),
  });

  // Helper: detect place particle length (에서=2, 에=1)
  const placeParticleLen = (text: string) =>
    text.endsWith('에서') || text.endsWith('에서') ? 2 : 1;

  // Helper: detect person particle (이랑=2, 에게=2, 랑=1)
  const personParticleLen = (text: string) => {
    if (text.endsWith('이랑') || text.endsWith('에게')) return 2;
    return 1; // 랑
  };

  switch (deckId) {
    case 'three-word':
    case 'cause-effect': {
      const subj = strip(parts[0].text, 1);
      const obj  = strip(parts[1].text, 1);
      const verb = parts[2].text;
      return {
        display: `${subj.base}( ) ${obj.base}( ) ${verb}`,
        answers: [subj.particle, obj.particle],
      };
    }
    case 'three-word-person': {
      const subj   = strip(parts[0].text, 1);
      const pLen   = personParticleLen(parts[1].text);
      const person = strip(parts[1].text, pLen);
      const verb   = parts[2].text;
      return {
        display: `${subj.base}( ) ${person.base}( ) ${verb}`,
        answers: [subj.particle, person.particle],
      };
    }
    case 'reason': {
      // blank "느라" (last 2 chars of reason)
      const subj   = parts[0].text;
      const reason = strip(parts[1].text, 2);
      const result = parts[2].text;
      return {
        display: `${subj} ${reason.base}( ) ${result}`,
        answers: [reason.particle],
      };
    }
    case 'conditional': {
      // blank "면" (last 1 char of condition)
      const cond   = strip(parts[0].text, 1);
      const action = parts[1].text;
      return {
        display: `${cond.base}( ) ${action}`,
        answers: [cond.particle],
      };
    }
    case 'simultaneous': {
      // blank "면서" (last 2 chars of while word)
      const w      = strip(parts[0].text, 2);
      const action = parts[1].text;
      return {
        display: `${w.base}( ) ${action}`,
        answers: [w.particle],
      };
    }
    case 'place': {
      const subj  = parts[0].text;
      const pLen  = placeParticleLen(parts[1].text);
      const place = strip(parts[1].text, pLen);
      const verb  = parts[2].text;
      return {
        display: `${subj} ${place.base}( ) ${verb}`,
        answers: [place.particle],
      };
    }
    case 'purpose': {
      // blank "려고" (last 2 chars of purpose)
      const subj    = parts[0].text;
      const purpose = strip(parts[1].text, 2);
      const action  = parts[2].text;
      return {
        display: `${subj} ${purpose.base}( ) ${action}`,
        answers: [purpose.particle],
      };
    }
    case 'particle': {
      // parts: [subject base, particle, action]
      const subj     = parts[0].text;
      const particle = parts[1].text;
      const action   = parts[2].text;
      return {
        display: `${subj}( ) ${action}`,
        answers: [particle],
      };
    }
    case 'adverb': {
      // blank the whole adverb
      const verb = parts[1].text;
      return {
        display: `( ) ${verb}`,
        answers: [parts[0].text],
      };
    }
    default:
      return { display: item.fullSentence, answers: [] };
  }
}

export const DECK_INFO: Record<DeckId, { name: string; emoji: string; premium: boolean }> = {
  'three-word':        { name: '누가 무엇을 ~해요',        emoji: '📝', premium: false },
  'three-word-person': { name: '누가 누구에게/랑 ~해요',   emoji: '🤝', premium: false },
  'cause-effect':      { name: '누가 ~해서 ~해요',          emoji: '🔗', premium: false },
  'reason':            { name: '누가 ~느라 ~해요',          emoji: '💭', premium: true  },
  'conditional':       { name: '~면 ~해요',                 emoji: '🔮', premium: false },
  'simultaneous':      { name: '~면서 ~해요',               emoji: '🎵', premium: false },
  'place':             { name: '누가/무엇을 ~에/에서 ~해요', emoji: '📍', premium: true  },
  'purpose':           { name: '누가 ~하려고 ~해요',         emoji: '🎯', premium: true  },
  'particle':          { name: '은/는/이/가/도/만',          emoji: '🏷️', premium: true  },
  'emotion':           { name: '감정을 나타내는 말',          emoji: '😊', premium: false },
  'personality':       { name: '성격을 나타내는 말',          emoji: '💫', premium: false },
  'adverb':            { name: '동사를 꾸며주는 말',          emoji: '✏️', premium: true  },
};

function shuffle<T>(arr: T[]): T[] {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

function pickRandom<T>(arr: T[], n: number): T[] {
  return shuffle(arr).slice(0, n);
}

// ─── Sentence extractors ────────────────────────────────────────────────────

function extractThreeWord(): WorksheetSentence[] {
  return sampleLinks.map((link, i) => {
    const subject = sampleWords.find(w => w.id === link.subjectId)!;
    const object  = sampleWords.find(w => w.id === link.objectId)!;
    const verb    = sampleWords.find(w => w.id === link.verbId)!;
    return {
      id: `three-word-${i}`,
      deckId: 'three-word',
      deckName: DECK_INFO['three-word'].name,
      fullSentence: `${subject.text} ${object.text} ${verb.text}`,
      parts: [
        { text: subject.text, role: 'subject' },
        { text: object.text,  role: 'object'  },
        { text: verb.text,    role: 'verb'    },
      ],
      imageUrl: link.imageUrl,
    };
  });
}

function extractThreeWordPerson(): WorksheetSentence[] {
  return personLinks.map((link, i) => {
    const subject = personWords.find(w => w.id === link.subjectId)!;
    const object  = personWords.find(w => w.id === link.objectId)!;
    const verb    = personWords.find(w => w.id === link.verbId)!;
    return {
      id: `three-word-person-${i}`,
      deckId: 'three-word-person',
      deckName: DECK_INFO['three-word-person'].name,
      fullSentence: `${subject.text} ${object.text} ${verb.text}`,
      parts: [
        { text: subject.text, role: 'subject' },
        { text: object.text,  role: 'person'  },
        { text: verb.text,    role: 'verb'    },
      ],
      imageUrl: link.imageUrl,
      multipleActors: true, // always two animal characters in image
    };
  });
}

function extractCauseEffect(): WorksheetSentence[] {
  return causeLinks.map((link, i) => {
    const subject = causeWords.find(w => w.id === link.subjectId)!;
    const cause   = causeWords.find(w => w.id === link.objectId)!;
    const result  = causeWords.find(w => w.id === link.verbId)!;
    return {
      id: `cause-effect-${i}`,
      deckId: 'cause-effect',
      deckName: DECK_INFO['cause-effect'].name,
      fullSentence: `${subject.text} ${cause.text} ${result.text}`,
      parts: [
        { text: subject.text, role: 'subject' },
        { text: cause.text,   role: 'cause'   },
        { text: result.text,  role: 'result'  },
      ],
      imageUrl: link.imageUrl,
    };
  });
}

function extractReason(): WorksheetSentence[] {
  return reasonLinks.map((link, i) => {
    const subject = reasonWords.find(w => w.id === link.subjectId)!;
    const reason  = reasonWords.find(w => w.id === link.reasonId)!;
    const result  = reasonWords.find(w => w.id === link.resultId)!;
    return {
      id: `reason-${i}`,
      deckId: 'reason',
      deckName: DECK_INFO['reason'].name,
      fullSentence: `${subject.text} ${reason.text} ${result.text}`,
      parts: [
        { text: subject.text, role: 'subject' },
        { text: reason.text,  role: 'reason'  },
        { text: result.text,  role: 'result'  },
      ],
      imageUrl: link.imageUrl,
    };
  });
}

function extractConditional(): WorksheetSentence[] {
  return conditionalLinks.map((link, i) => {
    const condition = conditionalWords.find(w => w.id === link.conditionId)!;
    const action    = conditionalWords.find(w => w.id === link.actionId)!;
    return {
      id: `conditional-${i}`,
      deckId: 'conditional',
      deckName: DECK_INFO['conditional'].name,
      fullSentence: `${condition.text} ${action.text}`,
      parts: [
        { text: condition.text, role: 'condition' },
        { text: action.text,    role: 'action'    },
      ],
      imageUrl: link.imageUrl,
    };
  });
}

function extractSimultaneous(): WorksheetSentence[] {
  return simultaneousLinks.map((link, i) => {
    const while1 = simultaneousWords.find(w => w.id === link.word1Id)!;
    const while2 = simultaneousWords.find(w => w.id === link.word2Id)!;
    return {
      id: `simultaneous-${i}`,
      deckId: 'simultaneous',
      deckName: DECK_INFO['simultaneous'].name,
      fullSentence: `${while1.whileText} ${while2.doText}`,
      parts: [
        { text: while1.whileText, role: 'while'  },
        { text: while2.doText,    role: 'action' },
      ],
      imageUrl: link.imageUrl,
    };
  });
}

function extractPlace(): WorksheetSentence[] {
  return placeLinks.map((link, i) => {
    const subject = placeWords.find(w => w.id === link.subjectId)!;
    const place   = placeWords.find(w => w.id === link.objectId)!;
    const verb    = placeWords.find(w => w.id === link.verbId)!;
    return {
      id: `place-${i}`,
      deckId: 'place',
      deckName: DECK_INFO['place'].name,
      fullSentence: `${subject.text} ${place.text} ${verb.text}`,
      parts: [
        { text: subject.text, role: 'subject' },
        { text: place.text,   role: 'place'   },
        { text: verb.text,    role: 'verb'    },
      ],
      imageUrl: link.imageUrl,
    };
  });
}

function extractPurpose(): WorksheetSentence[] {
  return purposeLinks.map((link, i) => {
    const subject = purposeWords.find(w => w.id === link.subjectId)!;
    const purpose = purposeWords.find(w => w.id === link.purposeId)!;
    const action  = purposeWords.find(w => w.id === link.actionId)!;
    return {
      id: `purpose-${i}`,
      deckId: 'purpose',
      deckName: DECK_INFO['purpose'].name,
      fullSentence: `${subject.text} ${purpose.text} ${action.text}`,
      parts: [
        { text: subject.text,  role: 'subject' },
        { text: purpose.text,  role: 'purpose' },
        { text: action.text,   role: 'action'  },
      ],
      imageUrl: link.imageUrl,
    };
  });
}

function extractParticle(): WorksheetSentence[] {
  return particleLinks.map((link, i) => {
    const subject    = particleSubjects.find(s => s.id === link.subjectId)!;
    const action     = particleActions.find(a => a.id === link.actionId)!;
    const particle   = particleLabels[link.particleId];
    const particleTxt = link.particleId === 'i-ga'
      ? subject.i_ga
      : link.particleId === 'eun-neun'
      ? subject.eun_neun
      : link.particleId === 'do' ? '도' : '만';
    const subjectFull = `${subject.text}${particleTxt}`;
    return {
      id: `particle-${i}`,
      deckId: 'particle',
      deckName: DECK_INFO['particle'].name,
      fullSentence: `${subjectFull} ${action.text}`,
      parts: [
        { text: subject.text,  role: 'subject'  },
        { text: particleTxt,   role: 'particle' },
        { text: action.text,   role: 'action'   },
      ],
      imageUrl: link.imageUrl,
    };
  });
}

function extractEmotion(): WorksheetSentence[] {
  return emotionWords.map((word, i) => ({
    id: `emotion-${i}`,
    deckId: 'emotion' as DeckId,
    deckName: DECK_INFO['emotion'].name,
    fullSentence: word.text,
    parts: [{ text: word.text, role: 'word' }],
    imageUrl: word.imageUrl,
  }));
}

function extractPersonality(): WorksheetSentence[] {
  return personalityWords.map((word, i) => ({
    id: `personality-${i}`,
    deckId: 'personality' as DeckId,
    deckName: DECK_INFO['personality'].name,
    fullSentence: word.text,
    parts: [{ text: word.text, role: 'word' }],
    imageUrl: word.imageUrl,
  }));
}

function extractAdverb(): WorksheetSentence[] {
  return adverbGroups.flatMap((group, gi) =>
    group.items.map((item, ii) => ({
      id: `adverb-${gi}-${ii}`,
      deckId: 'adverb' as DeckId,
      deckName: DECK_INFO['adverb'].name,
      fullSentence: `${item.adverb} ${item.verb}`,
      parts: [
        { text: item.adverb, role: 'adverb' },
        { text: item.verb,   role: 'verb'   },
      ],
      imageUrl: item.imageUrl,
    }))
  );
}

// ─── Master sentence pool ────────────────────────────────────────────────────

let _allSentences: WorksheetSentence[] | null = null;

export function getAllSentences(): WorksheetSentence[] {
  if (_allSentences) return _allSentences;
  _allSentences = [
    ...extractThreeWord(),
    ...extractThreeWordPerson(),
    ...extractCauseEffect(),
    ...extractReason(),
    ...extractConditional(),
    ...extractSimultaneous(),
    ...extractPlace(),
    ...extractPurpose(),
    ...extractParticle(),
    ...extractEmotion(),
    ...extractPersonality(),
    ...extractAdverb(),
  ];
  return _allSentences;
}

// ─── Distractor pool per role per deck ──────────────────────────────────────

function getDistractors(item: WorksheetSentence, blankIdx: number, all: WorksheetSentence[]): string[] {
  const targetRole = item.parts[blankIdx].role;
  const correctText = item.parts[blankIdx].text;

  // Collect candidates: same role, same deck first, then all decks
  const candidates = all
    .filter(s => s.deckId === item.deckId || s.parts.some(p => p.role === targetRole))
    .flatMap(s => s.parts.filter(p => p.role === targetRole).map(p => p.text))
    .filter(t => t !== correctText);

  const unique = [...new Set(candidates)];
  return pickRandom(unique, 3);
}

// ─── 6W question generator ───────────────────────────────────────────────────

function generate6WQuestions(item: WorksheetSentence): { q: string; a: string }[] {
  const { parts, deckId } = item;
  const find = (role: string) => parts.find(p => p.role === role)?.text ?? '';

  switch (deckId) {
    case 'three-word':
    case 'three-word-person':
      return [
        { q: '누가?', a: find('subject') },
        { q: deckId === 'three-word' ? '무엇을?' : '누구와/에게?', a: find(deckId === 'three-word' ? 'object' : 'person') },
        { q: '어떻게 했나요?', a: find('verb') },
      ];
    case 'cause-effect':
      return [
        { q: '누가?', a: find('subject') },
        { q: '왜?', a: find('cause') },
        { q: '어떻게 됐나요?', a: find('result') },
      ];
    case 'reason':
      return [
        { q: '누가?', a: find('subject') },
        { q: '무엇을 하느라?', a: find('reason') },
        { q: '어떻게 됐나요?', a: find('result') },
      ];
    case 'conditional':
      return [
        { q: '어떨 때?', a: find('condition') },
        { q: '어떻게 해요?', a: find('action') },
      ];
    case 'simultaneous':
      return [
        { q: '무엇을 하면서?', a: find('while') },
        { q: '무엇을 해요?', a: find('action') },
      ];
    case 'place':
      return [
        { q: '누가?', a: find('subject') },
        { q: '어디서?', a: find('place') },
        { q: '어떻게 했나요?', a: find('verb') },
      ];
    case 'purpose':
      return [
        { q: '누가?', a: find('subject') },
        { q: '무엇을 하려고?', a: find('purpose') },
        { q: '어떻게 했나요?', a: find('action') },
      ];
    case 'particle':
      return [
        { q: '누가?', a: `${find('subject')}${find('particle')}` },
        { q: '조사는?', a: find('particle') },
        { q: '어떻게 했나요?', a: find('action') },
      ];
    case 'adverb':
      return [
        { q: '어떻게?', a: find('adverb') },
        { q: '무엇을 해요?', a: find('verb') },
      ];
    case 'emotion':
    case 'personality':
      return [
        { q: '어떤 느낌인가요?', a: find('word') },
      ];
    default:
      return [{ q: '어떤 문장인가요?', a: item.fullSentence }];
  }
}

// ─── Blankable part selection ────────────────────────────────────────────────

function getBlankableIndices(item: WorksheetSentence): number[] {
  // For particle deck, blank the particle only
  if (item.deckId === 'particle') return [1];
  // For single-part decks, no fill-blank
  if (item.parts.length === 1) return [];
  // All parts are blankable by default
  return item.parts.map((_, i) => i);
}

// ─── Problem generator ───────────────────────────────────────────────────────

export function generateProblems(
  totalCount: number,
  typeDist: { type: ProblemType; count: number }[],
  deckIds: DeckId[],
): WorksheetProblem[] {
  const all = getAllSentences();
  const pool = shuffle(all.filter(s => deckIds.includes(s.deckId)));

  if (pool.length === 0 || typeDist.length === 0) return [];

  // Build page pattern e.g. [fill-blank, fill-blank, 6w, 6w]
  const pagePattern: ProblemType[] = typeDist.flatMap(d => Array(Math.max(1, d.count)).fill(d.type));

  const problems: WorksheetProblem[] = [];
  let poolIdx = 0;

  for (let i = 0; i < totalCount; i++) {
    const type = pagePattern[i % pagePattern.length];
    const item = pool[poolIdx % pool.length];
    poolIdx++;

    const problem: WorksheetProblem = {
      id: crypto.randomUUID(),
      num: i + 1,
      type,
      item,
    };

    if (type === 'fill-blank') {
      const blankable = getBlankableIndices(item);
      if (blankable.length > 0) {
        problem.blankPartIndex = blankable[0];
        const fb = getFillBlank(item);
        problem.fillBlankDisplay = fb.display;
        problem.fillBlankAnswers = fb.answers;
      } else {
        problem.type = 'write';
      }
    } else if (type === 'multiple-choice') {
      const blankable = getBlankableIndices(item);
      if (blankable.length > 0) {
        const blankIdx = blankable[Math.floor(Math.random() * blankable.length)];
        problem.blankPartIndex = blankIdx;
        const correct = item.parts[blankIdx].text;
        const distractors = getDistractors(item, blankIdx, all);
        if (distractors.length < 3) {
          problem.type = 'fill-blank';
          const fb = getFillBlank(item);
          problem.fillBlankDisplay = fb.display;
          problem.fillBlankAnswers = fb.answers;
        } else {
          const choicesRaw = shuffle([correct, ...distractors.slice(0, 3)]);
          problem.choices = choicesRaw;
          problem.correctChoiceIndex = choicesRaw.indexOf(correct);
        }
      } else {
        problem.type = 'write';
      }
    } else if (type === '6w') {
      problem.questions = generate6WQuestions(item);
    }

    problems.push(problem);
  }

  return problems;
}

// ─── Render sentence with blank ──────────────────────────────────────────────

export function renderWithBlank(parts: SentencePart[], blankIdx: number): string {
  return parts.map((p, i) => (i === blankIdx ? '___' : p.text)).join(' ');
}
