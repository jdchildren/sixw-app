import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Home, RefreshCw, FileText, Loader2, X } from 'lucide-react';
import html2canvas from 'html2canvas';
import { jsPDF } from 'jspdf';
import { SixWType, SixWProblem, generateSixWProblems } from '@/lib/sixWGenerator';

const SIX_W_TYPES: { id: SixWType; label: string; emoji: string }[] = [
  { id: '누가',   label: '누가',   emoji: '🙋' },
  { id: '무엇',   label: '무엇',   emoji: '🎁' },
  { id: '어디서',  label: '어디서',  emoji: '📍' },
  { id: '언제',   label: '언제',   emoji: '⏰' },
  { id: '왜',    label: '왜',    emoji: '💭' },
  { id: '어떻게',  label: '어떻게',  emoji: '🎯' },
];

const W_STYLE: Record<SixWType, { bg: string; text: string; border: string }> = {
  '누가':   { bg: 'bg-blue-50',   text: 'text-blue-700',   border: 'border-blue-200' },
  '무엇':   { bg: 'bg-teal-50',   text: 'text-teal-700',   border: 'border-teal-200' },
  '어디서':  { bg: 'bg-green-50',  text: 'text-green-700',  border: 'border-green-200' },
  '언제':   { bg: 'bg-purple-50', text: 'text-purple-700', border: 'border-purple-200' },
  '왜':    { bg: 'bg-orange-50', text: 'text-orange-700', border: 'border-orange-200' },
  '어떻게':  { bg: 'bg-pink-50',   text: 'text-pink-700',   border: 'border-pink-200' },
};

function numberCircle(n: number) {
  const circles = ['①','②','③','④','⑤','⑥','⑦','⑧','⑨','⑩',
                   '⑪','⑫','⑬','⑭','⑮','⑯','⑰','⑱','⑲','⑳'];
  return circles[n - 1] ?? `${n}.`;
}

// ─── Problem Card (preview) ──────────────────────────────────────────────────

function ProblemCard({ problem, onDelete, perPage }: {
  problem: SixWProblem;
  onDelete?: () => void;
  perPage: 4 | 6;
}) {
  const qSize   = perPage === 4 ? 'text-xl'  : 'text-lg';
  const ansSize = perPage === 4 ? 'text-sm'  : 'text-xs';

  const imgPct = perPage === 4 ? '62%' : problem.wType === '어디서' ? '70%' : problem.wType === '언제' ? '80%' : problem.wType === '어떻게' ? '80%' : '90%';

  return (
    <div className="relative border border-gray-200 rounded-lg p-2.5 flex flex-col justify-between bg-white h-full group">
      {onDelete && (
        <button
          onClick={onDelete}
          className="absolute top-2 right-2 w-7 h-7 rounded-full bg-white border-2 border-red-300 hover:bg-red-500 hover:border-red-500 hover:text-white text-red-400 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all z-10 shadow"
          title="문제 삭제"
        >
          <X className="w-4 h-4" />
        </button>
      )}

      {/* Number + Question */}
      <div className="flex items-start gap-1.5 w-full flex-shrink-0">
        <span className={`${qSize} font-bold text-primary flex-shrink-0 leading-snug`}>{numberCircle(problem.num)}</span>
        <span className={`${qSize} font-bold text-gray-800 leading-snug`}>{problem.question}</span>
      </div>

      {/* Image — fixed % of card height, centred */}
      <div className="w-full flex-shrink-0 flex items-center justify-center" style={{ height: imgPct }}>
        {problem.imageUrl ? (
          <img src={problem.imageUrl} alt="" className="max-h-full max-w-full object-contain rounded" />
        ) : (
          <div className="w-full h-full rounded bg-muted/30 flex items-center justify-center">
            <span className="text-2xl">🖼️</span>
          </div>
        )}
      </div>

      {/* Answer line */}
      <div className="flex-shrink-0 px-1">
        <p className={`${ansSize} text-gray-400 mb-1`}>답:</p>
        <div className="border-b-2 border-gray-400 w-full" />
      </div>
    </div>
  );
}

// ─── Canvas renderer (PDF) ───────────────────────────────────────────────────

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

async function renderProblemPage(
  problems: SixWProblem[],
  pageTitle: string,
  perPage: number,
): Promise<HTMLCanvasElement> {
  const W = 794;
  const H = 1123;
  const cols = 2;
  const rows = Math.ceil(problems.length / cols);
  const pad = 26;
  const colGap = 10;
  const rowGap = 10;
  const headerH = 60;

  const totalGridH = H - pad * 2 - headerH - rowGap * (rows - 1);
  const cellH = Math.floor(totalGridH / rows);
  const cellW = Math.floor((W - pad * 2 - colGap) / cols);

  const fs       = perPage <= 4 ? 22  : 19;  // 질문 폰트
  const imgFixed = perPage <= 4 ? 330 : 215; // 이미지 고정 높이
  const ansH     = perPage <= 4 ? 48  : 40;  // 답 쓰는 공간

  const dataUrls = await Promise.all(
    problems.map(p =>
      p.imageUrl ? toDataURL(p.imageUrl).catch(() => null) : Promise.resolve(null)
    )
  );

  const wrap = document.createElement('div');
  wrap.style.cssText = `position:absolute;left:-99999px;top:0;width:${W}px;height:${H}px;background:#fff;padding:${pad}px;box-sizing:border-box;font-family:Jua,Noto Sans KR,sans-serif;`;

  // Header
  const header = document.createElement('div');
  header.style.cssText = `display:flex;justify-content:space-between;align-items:flex-end;margin-bottom:12px;padding-bottom:8px;border-bottom:2.5px solid #d1d5db;height:${headerH - 20}px;`;
  header.innerHTML = `
    <span style="font-size:19px;font-weight:700;color:#111;">${pageTitle}</span>
    <div style="display:flex;align-items:center;gap:16px;">
      <span style="font-size:12px;color:#555;">이름: <span style="display:inline-block;width:80px;border-bottom:1.5px solid #999;">&nbsp;</span></span>
      <span style="font-size:12px;color:#555;">날짜: <span style="display:inline-block;width:64px;border-bottom:1.5px solid #999;">&nbsp;</span></span>
    </div>
  `;
  wrap.appendChild(header);

  // Grid
  const grid = document.createElement('div');
  grid.style.cssText = `display:grid;grid-template-columns:${cellW}px ${cellW}px;row-gap:${rowGap}px;column-gap:${colGap}px;`;

  for (let i = 0; i < problems.length; i++) {
    const p = problems[i];

    const cell = document.createElement('div');
    cell.style.cssText = `width:${cellW}px;height:${cellH}px;border:1.5px solid #d1d5db;border-radius:10px;padding:8px 10px 10px;background:#fff;display:flex;flex-direction:column;box-sizing:border-box;overflow:hidden;`;

    // ① 번호 + 질문
    const numRow = document.createElement('div');
    numRow.style.cssText = `display:flex;align-items:flex-start;gap:6px;margin-bottom:14px;flex-shrink:0;`;
    numRow.innerHTML = `
      <span style="font-size:${fs + 1}px;font-weight:700;color:hsl(340,75%,55%);flex-shrink:0;line-height:1.4;">${numberCircle(p.num)}</span>
      <span style="font-size:${fs}px;font-weight:700;color:#111;word-break:keep-all;line-height:1.4;">${p.question}</span>
    `;
    cell.appendChild(numRow);

    // ② 이미지 (고정 높이)
    const imgWrap = document.createElement('div');
    imgWrap.style.cssText = `width:100%;height:${imgFixed}px;flex-shrink:0;display:flex;align-items:center;justify-content:center;margin-bottom:8px;`;
    if (dataUrls[i]) {
      const imgEl = document.createElement('img');
      imgEl.src = dataUrls[i]!;
      imgEl.style.cssText = `max-width:${cellW - 24}px;max-height:${imgFixed}px;object-fit:contain;border-radius:6px;`;
      imgWrap.appendChild(imgEl);
    } else {
      imgWrap.style.cssText += `background:#f3f4f6;border-radius:6px;`;
    }
    cell.appendChild(imgWrap);

    // ③ 답 쓰는 공간
    const ansWrap = document.createElement('div');
    ansWrap.style.cssText = `width:100%;flex:1;display:flex;flex-direction:column;justify-content:flex-end;padding:0 4px;min-height:${ansH}px;`;
    const ansLabel = document.createElement('div');
    ansLabel.style.cssText = `font-size:16px;color:#888;margin-bottom:4px;`;
    ansLabel.textContent = '답:';
    const ansLine = document.createElement('div');
    ansLine.style.cssText = `width:100%;border-bottom:1.5px solid #999;height:24px;`;
    ansWrap.appendChild(ansLabel);
    ansWrap.appendChild(ansLine);
    cell.appendChild(ansWrap);

    grid.appendChild(cell);
  }

  wrap.appendChild(grid);
  document.body.appendChild(wrap);

  try {
    await Promise.all(
      Array.from(wrap.querySelectorAll('img')).map(img =>
        img.complete ? Promise.resolve() : new Promise<void>(r => { img.onload = r; img.onerror = r; })
      )
    );
    await document.fonts.ready;
    return await html2canvas(wrap, { scale: 2, backgroundColor: '#fff', useCORS: true, allowTaint: true, logging: false });
  } finally {
    wrap.remove();
  }
}

async function renderAnswerKeyPage(
  problems: SixWProblem[],
  pageTitle: string,
): Promise<HTMLCanvasElement> {
  const W = 794;
  const H = 1123;
  const pad = 40;

  const wrap = document.createElement('div');
  wrap.style.cssText = `position:absolute;left:-99999px;top:0;width:${W}px;height:${H}px;background:#fff;padding:${pad}px;box-sizing:border-box;font-family:Jua,Noto Sans KR,sans-serif;`;

  // Header
  const header = document.createElement('div');
  header.style.cssText = `display:flex;justify-content:space-between;align-items:flex-end;margin-bottom:24px;padding-bottom:10px;border-bottom:2.5px solid #d1d5db;`;
  header.innerHTML = `
    <span style="font-size:19px;font-weight:700;color:#111;">${pageTitle}</span>
    <span style="font-size:13px;font-weight:700;color:hsl(340,75%,55%);">✔ 모범 답안</span>
  `;
  wrap.appendChild(header);

  // 안내 문구
  const hasHow = problems.some(p => p.wType === '어떻게');
  const note = document.createElement('p');
  note.textContent = hasHow
    ? '※ 아이의 다양한 표현을 인정해 주세요. 특히 어떻게 문제의 답은 개인에 따라 달라질 수 있으니 모범답안으로만 활용해 주세요.'
    : '※ 아이의 다양한 표현을 인정해 주세요. 아래는 모범 답안입니다.';
  note.style.cssText = `font-size:12px;color:#888;margin:0 0 16px;`;
  wrap.appendChild(note);

  // Answer list — 3 columns
  const grid = document.createElement('div');
  grid.style.cssText = `display:grid;grid-template-columns:repeat(3,1fr);gap:8px 24px;`;

  for (const p of problems) {
    const item = document.createElement('div');
    item.style.cssText = `font-size:14px;color:#333;padding:6px 0;border-bottom:1px solid #e5e7eb;word-break:keep-all;`;
    item.innerHTML = `<span style="font-weight:700;color:hsl(340,75%,55%);">${p.num}번</span>&nbsp;&nbsp;${p.answer}`;
    grid.appendChild(item);
  }

  wrap.appendChild(grid);
  document.body.appendChild(wrap);

  try {
    await document.fonts.ready;
    return await html2canvas(wrap, { scale: 2, backgroundColor: '#fff', useCORS: true, allowTaint: true, logging: false });
  } finally {
    wrap.remove();
  }
}

// ─── Main page ───────────────────────────────────────────────────────────────

export default function Worksheet() {
  const navigate = useNavigate();
  const [selectedTypes, setSelectedTypes] = useState<SixWType[]>([]);
  const [problemCount, setProblemCount] = useState(12);
  const [perPage, setPerPage] = useState<4 | 6>(6);
  const [problems, setProblems] = useState<SixWProblem[]>([]);
  const [downloading, setDownloading] = useState(false);
  const [generated, setGenerated] = useState(false);

  const toggleType = (id: SixWType) =>
    setSelectedTypes(prev => prev.includes(id) ? prev.filter(t => t !== id) : [...prev, id]);

  const deleteProblem = (id: string) =>
    setProblems(prev => prev.filter(p => p.id !== id).map((p, i) => ({ ...p, num: i + 1 })));

  const handleGenerate = () => {
    if (!selectedTypes.length) return;
    setProblems(generateSixWProblems(problemCount, selectedTypes));
    setGenerated(true);
  };

  const handleDownload = async () => {
    if (!problems.length) return;
    setDownloading(true);
    try {
      const pdf = new jsPDF({ orientation: 'portrait', unit: 'mm', format: 'a4', compress: true });
      const pageW = 210, pageH = 297;

      const chunks: SixWProblem[][] = [];
      for (let i = 0; i < problems.length; i += perPage) chunks.push(problems.slice(i, i + perPage));

      const addCanvas = async (canvas: HTMLCanvasElement, isFirst: boolean) => {
        if (!isFirst) pdf.addPage('a4', 'portrait');
        const ratio = canvas.width / canvas.height;
        let w = pageW, h = w / ratio;
        if (h > pageH - 6) { h = pageH - 6; w = h * ratio; }
        pdf.addImage(canvas.toDataURL('image/jpeg', 0.95), 'JPEG', (pageW - w) / 2, (pageH - h) / 2, w, h);
      };

      const title = '6하원칙 질문';
      await addCanvas(await renderProblemPage(chunks[0], title, perPage), true);
      for (let i = 1; i < chunks.length; i++) {
        await addCanvas(await renderProblemPage(chunks[i], title, perPage), false);
      }
      // Single compact answer key page
      await addCanvas(await renderAnswerKeyPage(problems, title), false);

      const typeStr = selectedTypes.join('_');
      pdf.save(`6하원칙_질문_${typeStr}.pdf`);
    } finally {
      setDownloading(false);
    }
  };

  const pageChunks: SixWProblem[][] = [];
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
            <h1 className="font-bold text-xl leading-tight">6하원칙 질문 만들기 ❓</h1>
            <p className="text-xs text-muted-foreground">누가·어디서·언제·왜·어떻게 질문으로 문장 이해력을 키워요</p>
          </div>
        </div>
      </header>

      <main className="max-w-5xl mx-auto px-4 py-6 space-y-6">

        {/* Settings */}
        <div className="rounded-2xl border-2 border-primary/15 bg-card p-5 card-shadow space-y-5">

          {/* 6W type selection */}
          <div>
            <div className="flex items-center justify-between mb-2">
              <h2 className="font-bold text-base">질문 종류 선택</h2>
              <div className="flex gap-2">
                <button onClick={() => setSelectedTypes(SIX_W_TYPES.map(t => t.id))}
                  className="text-xs text-primary font-bold hover:underline">전체</button>
                <span className="text-muted-foreground">·</span>
                <button onClick={() => setSelectedTypes([])}
                  className="text-xs text-muted-foreground hover:underline">전체 해제</button>
              </div>
            </div>
            <div className="flex flex-wrap gap-2">
              {SIX_W_TYPES.map(({ id, label, emoji }) => {
                const on = selectedTypes.includes(id);
                const ws = W_STYLE[id];
                return (
                  <button key={id} onClick={() => toggleType(id)}
                    className={`flex items-center gap-1.5 px-4 py-2 rounded-2xl border-2 font-bold text-sm transition-all ${on ? `${ws.bg} ${ws.text} ${ws.border}` : 'border-muted bg-muted/30 text-muted-foreground'}`}>
                    <span>{emoji}</span>
                    {label}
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
                <button onClick={() => setProblemCount(c => Math.min(60, c + 4))}
                  className="w-8 h-8 rounded-xl border-2 font-bold text-lg flex items-center justify-center hover:bg-muted">+</button>
              </div>
            </div>
            <div>
              <h2 className="font-bold text-base mb-2">페이지당 문제 수</h2>
              <div className="flex gap-2">
                {([4, 6] as const).map(n => (
                  <button key={n} onClick={() => setPerPage(n)}
                    className={`px-4 py-2 rounded-xl border-2 font-bold text-sm transition-all ${perPage === n ? 'border-primary bg-primary/10 text-primary' : 'border-muted bg-muted/30 text-muted-foreground'}`}>
                    {n}문제
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Generate */}
          <button onClick={handleGenerate}
            disabled={!selectedTypes.length}
            className="w-full flex items-center justify-center gap-2 rounded-2xl bg-primary text-primary-foreground py-4 text-lg font-bold disabled:opacity-30 btn-puffy">
            <RefreshCw className="w-5 h-5" />
            문제 생성하기
          </button>
        </div>

        {/* Preview */}
        {generated && problems.length > 0 && (
          <div className="rounded-2xl border-2 border-accent/20 bg-card p-5 card-shadow">
            <div className="flex items-center justify-between mb-4 flex-wrap gap-3">
              <h2 className="font-bold text-lg">
                미리보기
                <span className="text-sm font-normal text-muted-foreground ml-2">
                  {problems.length}문제 · 문제지 {pageChunks.length}p + 정답지 1p
                </span>
              </h2>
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
                  {/* A4 세로 비율 컨테이너 */}
                  <div className="w-full border border-gray-200 rounded-xl bg-white shadow-sm overflow-hidden"
                    style={{ aspectRatio: '794 / 1123' }}>
                    <div className="p-4 h-full flex flex-col box-border">
                      {/* Page header */}
                      <div className="flex items-center justify-between pb-2 mb-3 border-b-2 border-gray-200 flex-shrink-0">
                        <span className="font-bold text-sm">6하원칙 질문</span>
                        <div className="flex gap-4 text-xs text-gray-400">
                          <span>이름: ___________</span>
                          <span>날짜: _________</span>
                        </div>
                      </div>
                      {/* Problem grid — rows fill remaining height */}
                      <div className={`grid grid-cols-2 gap-3 flex-1 min-h-0 ${perPage === 4 ? 'grid-rows-2' : 'grid-rows-3'}`}>
                        {chunk.map(p => (
                          <ProblemCard key={p.id} problem={p} onDelete={() => deleteProblem(p.id)} perPage={perPage} />
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <p className="mt-4 text-xs text-muted-foreground text-center">
              ※ PDF에는 문제지 {pageChunks.length}페이지 + 모범 답안 1페이지가 포함됩니다. 아이의 다양한 표현을 인정해 주세요.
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
