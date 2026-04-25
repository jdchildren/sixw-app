import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Home, RefreshCw, FileText, Loader2 } from 'lucide-react';
import html2canvas from 'html2canvas';
import { jsPDF } from 'jspdf';
import {
  DeckId, ProblemType, WorksheetProblem,
  DECK_INFO, generateProblems, renderWithBlank,
} from '@/lib/worksheetGenerator';

const ALL_DECK_IDS = Object.keys(DECK_INFO) as DeckId[];
const PROBLEM_TYPES: { id: ProblemType; label: string; desc: string }[] = [
  { id: 'fill-blank',      label: '빈칸 채우기',    desc: '문장의 일부를 ___ 로 가려요' },
  { id: 'copy',            label: '문장 따라쓰기',   desc: '문장을 보고 따라 써요' },
  { id: 'write',           label: '문장 전체 쓰기',  desc: '그림을 보고 문장을 써요' },
  { id: 'multiple-choice', label: '객관식',          desc: '4개 중에 맞는 답을 골라요' },
  { id: '6w',              label: '6하원칙 질문',    desc: '누가/무엇을/왜/어디서 물어봐요' },
];
const PER_PAGE_OPTIONS = [4, 6, 8] as const;

function numberCircle(n: number) {
  const circles = ['①','②','③','④','⑤','⑥','⑦','⑧','⑨','⑩',
                   '⑪','⑫','⑬','⑭','⑮','⑯','⑰','⑱','⑲','⑳'];
  return circles[n - 1] ?? `${n}.`;
}

function ProblemCard({ problem, small }: { problem: WorksheetProblem; small?: boolean }) {
  const { type, item, blankPartIndex, choices, questions } = problem;
  const fs = small ? 'text-xs' : 'text-sm';
  const imgH = small ? 'h-20' : 'h-28';

  const renderContent = () => {
    switch (type) {
      case 'fill-blank':
        return (
          <div className={`${fs} font-bold text-center mt-1 leading-relaxed`}>
            {blankPartIndex !== undefined
              ? renderWithBlank(item.parts, blankPartIndex)
              : item.fullSentence}
            <div className="mt-2 border-b border-gray-400 w-full" />
          </div>
        );

      case 'copy':
        return (
          <div className="w-full mt-1">
            <p className={`${fs} font-bold text-center text-gray-300 leading-relaxed`}>{item.fullSentence}</p>
            <div className="mt-1 space-y-1">
              <div className="border-b border-dashed border-gray-300 h-5" />
            </div>
          </div>
        );

      case 'write':
        return (
          <div className="w-full mt-1 space-y-1">
            <div className="border-b border-dashed border-gray-300 h-5" />
            <div className="border-b border-dashed border-gray-300 h-5" />
          </div>
        );

      case 'multiple-choice':
        return (
          <div className="w-full mt-1">
            <p className={`${fs} font-bold text-center leading-relaxed mb-1`}>
              {blankPartIndex !== undefined
                ? renderWithBlank(item.parts, blankPartIndex)
                : item.fullSentence}
            </p>
            <div className="grid grid-cols-2 gap-0.5">
              {(choices ?? []).map((c, i) => (
                <div key={i} className={`${fs} border rounded px-1 py-0.5 text-center`}>
                  {['①','②','③','④'][i]} {c}
                </div>
              ))}
            </div>
          </div>
        );

      case '6w':
        return (
          <div className="w-full mt-1 space-y-0.5">
            {(questions ?? []).map((q, i) => (
              <div key={i} className="flex items-center gap-1">
                <span className={`${fs} font-bold text-primary whitespace-nowrap`}>{q.q}</span>
                <div className="flex-1 border-b border-dashed border-gray-300" />
              </div>
            ))}
          </div>
        );
    }
  };

  return (
    <div className="border-2 border-gray-200 rounded-xl p-2 flex flex-col items-center bg-white h-full">
      <div className="flex items-center gap-1 w-full mb-1">
        <span className="text-base font-bold text-primary">{numberCircle(problem.num)}</span>
        <span className="text-xs text-muted-foreground">{item.deckName}</span>
      </div>
      {item.imageUrl ? (
        <img src={item.imageUrl} alt="" className={`${imgH} w-auto object-contain rounded-lg`} />
      ) : (
        <div className={`${imgH} w-full rounded-lg bg-muted/30 flex items-center justify-center`}>
          <span className="text-2xl">🖼️</span>
        </div>
      )}
      {renderContent()}
    </div>
  );
}

// ─── Print-ready DOM renderer ────────────────────────────────────────────────

async function toDataURL(src: string): Promise<string> {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = () => {
      const c = document.createElement('canvas');
      c.width = img.naturalWidth; c.height = img.naturalHeight;
      c.getContext('2d')!.drawImage(img, 0, 0);
      resolve(c.toDataURL('image/png'));
    };
    img.onerror = reject;
    img.src = src;
  });
}

async function renderPageToCanvas(
  problems: WorksheetProblem[],
  perPage: number,
  pageTitle: string,
  isAnswerKey: boolean,
): Promise<HTMLCanvasElement> {
  const landscape = perPage === 8;
  const W = landscape ? 1123 : 794;
  const H = landscape ? 794  : 1123;
  const cols = perPage === 8 ? 4 : 2;
  const rows = perPage / cols;
  const pad = 32;
  const gap = 12;
  const cellW = Math.floor((W - pad * 2 - gap * (cols - 1)) / cols);
  const cellH = Math.floor((H - pad * 2 - gap * (rows - 1) - 60) / rows);

  const dataUrls = await Promise.all(
    problems.map(p => p.item.imageUrl ? toDataURL(p.item.imageUrl).catch(() => null) : Promise.resolve(null))
  );

  const wrap = document.createElement('div');
  wrap.style.cssText = `position:absolute;left:-99999px;top:0;width:${W}px;height:${H}px;background:#fff;padding:${pad}px;box-sizing:border-box;font-family:Jua,Noto Sans KR,sans-serif;`;

  // Header
  const header = document.createElement('div');
  header.style.cssText = `display:flex;justify-content:space-between;align-items:center;margin-bottom:16px;border-bottom:3px solid #e5e7eb;padding-bottom:8px;`;
  header.innerHTML = `<span style="font-size:22px;font-weight:700;color:#333;">${pageTitle}</span><span style="font-size:14px;color:#aaa;">${isAnswerKey ? '정답지' : '문제지'}</span>`;
  wrap.appendChild(header);

  const grid = document.createElement('div');
  grid.style.cssText = `display:grid;grid-template-columns:repeat(${cols},${cellW}px);grid-template-rows:repeat(${rows},${cellH}px);gap:${gap}px;`;

  for (let i = 0; i < problems.length; i++) {
    const p = problems[i];
    const cell = document.createElement('div');
    cell.style.cssText = `width:${cellW}px;height:${cellH}px;border:2px solid #e5e7eb;border-radius:12px;padding:8px;background:#fff;display:flex;flex-direction:column;align-items:center;box-sizing:border-box;overflow:hidden;`;

    // Number + deck label
    const numRow = document.createElement('div');
    numRow.style.cssText = `display:flex;align-items:center;gap:6px;width:100%;margin-bottom:6px;`;
    numRow.innerHTML = `<span style="font-size:18px;font-weight:700;color:hsl(340,75%,55%);">${numberCircle(p.num)}</span><span style="font-size:11px;color:#999;">${p.item.deckName}</span>`;
    cell.appendChild(numRow);

    // Image
    const imgH = Math.floor(cellH * 0.42);
    const imgWrap = document.createElement('div');
    imgWrap.style.cssText = `width:100%;height:${imgH}px;flex-shrink:0;display:flex;align-items:center;justify-content:center;margin-bottom:6px;`;
    if (dataUrls[i]) {
      const img = document.createElement('img');
      img.src = dataUrls[i]!;
      const imgSize = Math.min(cellW - 20, imgH);
      img.style.cssText = `width:${imgSize}px;height:${imgSize}px;object-fit:contain;border-radius:8px;`;
      imgWrap.appendChild(img);
    } else {
      imgWrap.style.cssText += 'border:1px dashed #ddd;border-radius:8px;background:#f9fafb;';
    }
    cell.appendChild(imgWrap);

    // Content
    const contentArea = document.createElement('div');
    contentArea.style.cssText = `width:100%;flex:1;display:flex;flex-direction:column;justify-content:flex-start;`;
    const fontSize = perPage === 4 ? 16 : perPage === 6 ? 14 : 12;

    if (isAnswerKey) {
      const ans = document.createElement('p');
      ans.textContent = p.item.fullSentence;
      ans.style.cssText = `font-size:${fontSize}px;font-weight:700;text-align:center;color:#333;word-break:keep-all;`;
      contentArea.appendChild(ans);
    } else {
      switch (p.type) {
        case 'fill-blank': {
          const sent = document.createElement('p');
          sent.textContent = p.blankPartIndex !== undefined
            ? renderWithBlank(p.item.parts, p.blankPartIndex)
            : p.item.fullSentence;
          sent.style.cssText = `font-size:${fontSize}px;font-weight:700;text-align:center;color:#333;word-break:keep-all;margin-bottom:6px;`;
          contentArea.appendChild(sent);
          const line = document.createElement('div');
          line.style.cssText = `width:90%;height:1px;background:#aaa;margin:4px auto 0;`;
          contentArea.appendChild(line);
          break;
        }
        case 'copy': {
          const sent = document.createElement('p');
          sent.textContent = p.item.fullSentence;
          sent.style.cssText = `font-size:${fontSize}px;font-weight:700;text-align:center;color:#ccc;word-break:keep-all;margin-bottom:4px;`;
          contentArea.appendChild(sent);
          const line = document.createElement('div');
          line.style.cssText = `width:90%;height:1px;border-top:1px dashed #bbb;margin:4px auto 0;`;
          contentArea.appendChild(line);
          break;
        }
        case 'write': {
          for (let li = 0; li < 2; li++) {
            const line = document.createElement('div');
            line.style.cssText = `width:90%;height:1px;border-top:1px dashed #bbb;margin:${li === 0 ? 4 : 12}px auto 0;`;
            contentArea.appendChild(line);
          }
          break;
        }
        case 'multiple-choice': {
          const sent = document.createElement('p');
          sent.textContent = p.blankPartIndex !== undefined
            ? renderWithBlank(p.item.parts, p.blankPartIndex)
            : p.item.fullSentence;
          sent.style.cssText = `font-size:${fontSize}px;font-weight:700;text-align:center;color:#333;word-break:keep-all;margin-bottom:4px;`;
          contentArea.appendChild(sent);
          const choiceGrid = document.createElement('div');
          choiceGrid.style.cssText = `display:grid;grid-template-columns:1fr 1fr;gap:3px;`;
          (p.choices ?? []).forEach((c, ci) => {
            const choice = document.createElement('div');
            choice.textContent = `${['①','②','③','④'][ci]} ${c}`;
            choice.style.cssText = `font-size:${fontSize - 1}px;border:1px solid #ddd;border-radius:4px;padding:2px 4px;text-align:center;`;
            choiceGrid.appendChild(choice);
          });
          contentArea.appendChild(choiceGrid);
          break;
        }
        case '6w': {
          (p.questions ?? []).forEach(q => {
            const row = document.createElement('div');
            row.style.cssText = `display:flex;align-items:center;gap:4px;margin-bottom:4px;`;
            const qLabel = document.createElement('span');
            qLabel.textContent = q.q;
            qLabel.style.cssText = `font-size:${fontSize - 1}px;font-weight:700;color:hsl(340,75%,55%);white-space:nowrap;`;
            const qLine = document.createElement('div');
            qLine.style.cssText = `flex:1;height:1px;border-top:1px dashed #bbb;`;
            row.appendChild(qLabel);
            row.appendChild(qLine);
            contentArea.appendChild(row);
          });
          break;
        }
      }
    }

    cell.appendChild(contentArea);
    grid.appendChild(cell);
  }

  wrap.appendChild(grid);
  document.body.appendChild(wrap);

  try {
    await Promise.all(Array.from(wrap.querySelectorAll('img')).map(img =>
      img.complete ? Promise.resolve() : new Promise<void>(r => { img.onload = r; img.onerror = r; })
    ));
    await document.fonts.ready;
    return await html2canvas(wrap, { scale: 2, backgroundColor: '#fff', useCORS: true, allowTaint: true, logging: false });
  } finally {
    wrap.remove();
  }
}

// ─── Main page ───────────────────────────────────────────────────────────────

export default function Worksheet() {
  const navigate = useNavigate();
  const [selectedDecks, setSelectedDecks] = useState<DeckId[]>(ALL_DECK_IDS);
  const [selectedTypes, setSelectedTypes] = useState<ProblemType[]>(['fill-blank']);
  const [problemCount, setProblemCount] = useState(12);
  const [perPage, setPerPage] = useState<4 | 6 | 8>(4);
  const [problems, setProblems] = useState<WorksheetProblem[]>([]);
  const [downloading, setDownloading] = useState(false);
  const [generated, setGenerated] = useState(false);

  const toggleDeck = (id: DeckId) =>
    setSelectedDecks(prev => prev.includes(id) ? prev.filter(d => d !== id) : [...prev, id]);

  const toggleType = (id: ProblemType) =>
    setSelectedTypes(prev => prev.includes(id) ? prev.filter(t => t !== id) : [...prev, id]);

  const handleGenerate = () => {
    if (!selectedDecks.length || !selectedTypes.length) return;
    const p = generateProblems(problemCount, selectedTypes, selectedDecks);
    setProblems(p);
    setGenerated(true);
  };

  const handleDownload = async () => {
    if (!problems.length) return;
    setDownloading(true);
    try {
      const isLandscape = perPage === 8;
      const orientation = isLandscape ? 'landscape' : 'portrait';
      const pdf = new jsPDF({ orientation, unit: 'mm', format: 'a4', compress: true });
      const pageW = isLandscape ? 297 : 210;
      const pageH = isLandscape ? 210 : 297;

      // Chunk problems into pages
      const chunks: WorksheetProblem[][] = [];
      for (let i = 0; i < problems.length; i += perPage) {
        chunks.push(problems.slice(i, i + perPage));
      }
      // Answer key pages (one page per perPage chunk)
      const answerChunks: WorksheetProblem[][] = [];
      for (let i = 0; i < problems.length; i += perPage) {
        answerChunks.push(problems.slice(i, i + perPage));
      }

      const addPage = async (chunk: WorksheetProblem[], title: string, isKey: boolean, isFirst: boolean) => {
        const canvas = await renderPageToCanvas(chunk, perPage, title, isKey);
        if (!isFirst) pdf.addPage('a4', orientation);
        const ratio = canvas.width / canvas.height;
        let w = pageW, h = w / ratio;
        if (h > pageH - 6) { h = pageH - 6; w = h * ratio; }
        pdf.addImage(canvas.toDataURL('image/jpeg', 0.95), 'JPEG', (pageW - w) / 2, (pageH - h) / 2, w, h);
      };

      // Problem pages
      await addPage(chunks[0], '학습지 문제', false, true);
      for (let i = 1; i < chunks.length; i++) {
        await addPage(chunks[i], '학습지 문제', false, false);
      }
      // Answer key pages
      for (let i = 0; i < answerChunks.length; i++) {
        await addPage(answerChunks[i], '학습지 정답', true, false);
      }

      pdf.save('학습지.pdf');
    } finally {
      setDownloading(false);
    }
  };

  const cols = perPage === 8 ? 'grid-cols-4' : 'grid-cols-2';
  const pageChunks: WorksheetProblem[][] = [];
  for (let i = 0; i < problems.length; i += perPage) pageChunks.push(problems.slice(i, i + perPage));

  return (
    <div className="min-h-screen bg-background">
      <header className="border-b-4 border-primary/20 bg-card">
        <div className="max-w-5xl mx-auto px-4 py-4 flex items-center gap-3">
          <button onClick={() => navigate('/')}
            className="w-11 h-11 rounded-2xl border-2 border-primary/20 bg-primary/5 flex items-center justify-center hover:bg-primary/10 transition-colors btn-puffy">
            <Home className="w-5 h-5 text-primary" />
          </button>
          <div>
            <h1 className="font-bold text-xl leading-tight">학습지 만들기 📄</h1>
            <p className="text-xs text-muted-foreground">문제 유형과 덱을 선택해서 학습지를 만들어요</p>
          </div>
        </div>
      </header>

      <main className="max-w-5xl mx-auto px-4 py-6 space-y-6">

        {/* Settings */}
        <div className="rounded-2xl border-2 border-primary/15 bg-card p-5 card-shadow space-y-5">

          {/* Deck selection */}
          <div>
            <div className="flex items-center justify-between mb-2">
              <h2 className="font-bold text-base">덱 선택</h2>
              <div className="flex gap-2">
                <button onClick={() => setSelectedDecks(ALL_DECK_IDS)} className="text-xs text-primary font-bold hover:underline">전체 선택</button>
                <span className="text-muted-foreground">·</span>
                <button onClick={() => setSelectedDecks([])} className="text-xs text-muted-foreground hover:underline">전체 해제</button>
              </div>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
              {ALL_DECK_IDS.map(id => {
                const info = DECK_INFO[id];
                const on = selectedDecks.includes(id);
                return (
                  <button key={id} onClick={() => toggleDeck(id)}
                    className={`flex items-center gap-2 px-3 py-2 rounded-xl border-2 text-left text-sm font-medium transition-all ${on ? 'border-primary bg-primary/10 text-primary' : 'border-muted bg-muted/30 text-muted-foreground'}`}>
                    <span>{info.emoji}</span>
                    <span className="truncate text-xs">{info.name}</span>
                    {info.premium && <span className="ml-auto text-[10px] bg-amber-100 text-amber-600 px-1 rounded font-bold">P</span>}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Problem types */}
          <div>
            <h2 className="font-bold text-base mb-2">문제 유형 <span className="text-xs font-normal text-muted-foreground">(복수 선택 가능 — 순서대로 반복)</span></h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {PROBLEM_TYPES.map(pt => {
                const on = selectedTypes.includes(pt.id);
                return (
                  <button key={pt.id} onClick={() => toggleType(pt.id)}
                    className={`flex items-start gap-2 px-3 py-2 rounded-xl border-2 text-left transition-all ${on ? 'border-primary bg-primary/10' : 'border-muted bg-muted/30'}`}>
                    <div className={`w-4 h-4 mt-0.5 rounded border-2 flex-shrink-0 flex items-center justify-center ${on ? 'border-primary bg-primary' : 'border-muted-foreground'}`}>
                      {on && <span className="text-white text-[10px] font-bold">✓</span>}
                    </div>
                    <div>
                      <p className={`text-sm font-bold ${on ? 'text-primary' : 'text-foreground'}`}>{pt.label}</p>
                      <p className="text-xs text-muted-foreground">{pt.desc}</p>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Count + per page */}
          <div className="flex flex-wrap gap-6">
            <div>
              <h2 className="font-bold text-base mb-2">문제 수</h2>
              <div className="flex items-center gap-2">
                <button onClick={() => setProblemCount(c => Math.max(4, c - 4))}
                  className="w-8 h-8 rounded-xl border-2 font-bold text-lg flex items-center justify-center hover:bg-muted">−</button>
                <span className="w-10 text-center font-bold text-lg">{problemCount}</span>
                <button onClick={() => setProblemCount(c => Math.min(40, c + 4))}
                  className="w-8 h-8 rounded-xl border-2 font-bold text-lg flex items-center justify-center hover:bg-muted">+</button>
              </div>
            </div>
            <div>
              <h2 className="font-bold text-base mb-2">페이지당 문제 수</h2>
              <div className="flex gap-2">
                {PER_PAGE_OPTIONS.map(n => (
                  <button key={n} onClick={() => setPerPage(n)}
                    className={`px-4 py-2 rounded-xl border-2 font-bold text-sm transition-all ${perPage === n ? 'border-primary bg-primary/10 text-primary' : 'border-muted bg-muted/30 text-muted-foreground'}`}>
                    {n}문제{n === 8 ? ' (가로)' : ''}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Generate button */}
          <button onClick={handleGenerate}
            disabled={!selectedDecks.length || !selectedTypes.length}
            className="w-full flex items-center justify-center gap-2 rounded-2xl bg-primary text-primary-foreground py-4 text-lg font-bold disabled:opacity-30 btn-puffy">
            <RefreshCw className="w-5 h-5" />
            문제 생성하기
          </button>
        </div>

        {/* Preview */}
        {generated && problems.length > 0 && (
          <div className="rounded-2xl border-2 border-accent/20 bg-card p-5 card-shadow">
            <div className="flex items-center justify-between mb-4 flex-wrap gap-3">
              <h2 className="font-bold text-lg">미리보기 <span className="text-sm font-normal text-muted-foreground">({problems.length}문제 · {pageChunks.length}페이지 + 정답지 {pageChunks.length}페이지)</span></h2>
              {downloading ? (
                <div className="flex items-center gap-2 px-4 py-2.5 rounded-2xl bg-muted text-muted-foreground text-sm font-bold animate-pulse">
                  <Loader2 className="w-4 h-4 animate-spin" /> 생성 중...
                </div>
              ) : (
                <button onClick={handleDownload}
                  className="flex items-center gap-1.5 px-4 py-2.5 rounded-2xl bg-[hsl(var(--kiddy-orange))] text-white text-sm font-bold btn-puffy">
                  <FileText className="w-4 h-4" /> PDF 다운로드
                </button>
              )}
            </div>

            <div className="space-y-6">
              {pageChunks.map((chunk, pi) => (
                <div key={pi}>
                  <div className="flex items-center gap-2 mb-2">
                    <span className="text-xs font-bold text-muted-foreground bg-muted/50 px-2 py-0.5 rounded-full">
                      {pi + 1}페이지
                    </span>
                    <div className="flex-1 border-t border-dashed border-muted-foreground/20" />
                  </div>
                  <div className={`grid ${cols} gap-3`}>
                    {chunk.map(p => (
                      <ProblemCard key={p.id} problem={p} small={perPage === 8} />
                    ))}
                  </div>
                </div>
              ))}
            </div>

            <p className="mt-4 text-xs text-muted-foreground text-center">
              ※ PDF에는 문제지 {pageChunks.length}페이지 + 정답지 {pageChunks.length}페이지가 포함됩니다.
            </p>
          </div>
        )}
      </main>

      <footer className="max-w-5xl mx-auto px-4 py-4 text-center text-xs text-muted-foreground/60">
        * 본 페이지에 사용된 이미지는 AI를 활용하여 제작되었습니다.
      </footer>
    </div>
  );
}
