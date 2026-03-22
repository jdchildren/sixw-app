import { useState, useRef } from 'react';
import { Plus, X, Upload } from 'lucide-react';
import { WordCategory, WordItem, getCategoryLabel, getCategoryColor } from '@/lib/cardStore';

interface WordManagerProps {
  words: WordItem[];
  onAdd: (word: Omit<WordItem, 'id'>) => void;
  onRemove: (id: string) => void;
  category: WordCategory;
}

export default function WordManager({ words, onAdd, onRemove, category }: WordManagerProps) {
  const [text, setText] = useState('');
  const [previewUrl, setPreviewUrl] = useState('');
  const fileRef = useRef<HTMLInputElement>(null);
  const filtered = words.filter(w => w.category === category);

  const handleFile = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => setPreviewUrl(reader.result as string);
    reader.readAsDataURL(file);
  };

  const handleAdd = () => {
    if (!text.trim() || !previewUrl) return;
    onAdd({ category, text: text.trim(), imageUrl: previewUrl });
    setText('');
    setPreviewUrl('');
    if (fileRef.current) fileRef.current.value = '';
  };

  return (
    <div className="rounded-xl border bg-card p-4 card-shadow">
      <h3 className="font-semibold text-sm mb-3 flex items-center gap-2">
        <span className={`w-2.5 h-2.5 rounded-full ${getCategoryColor(category)}`} />
        {getCategoryLabel(category)}
        <span className="text-muted-foreground font-normal">({filtered.length}개)</span>
      </h3>

      {/* Add form */}
      <div className="flex gap-2 mb-3">
        <input
          type="text"
          value={text}
          onChange={e => setText(e.target.value)}
          placeholder="단어 입력"
          className="flex-1 min-w-0 rounded-lg border bg-background px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-ring"
        />
        <label className="flex items-center gap-1 px-3 py-2 rounded-lg border cursor-pointer hover:bg-muted transition-colors text-sm">
          <Upload className="w-4 h-4" />
          <span className="hidden sm:inline">이미지</span>
          <input ref={fileRef} type="file" accept="image/*" onChange={handleFile} className="hidden" />
        </label>
        <button
          onClick={handleAdd}
          disabled={!text.trim() || !previewUrl}
          className="px-3 py-2 rounded-lg bg-primary text-primary-foreground text-sm font-medium disabled:opacity-40 hover:opacity-90 transition-opacity active:scale-[0.97]"
        >
          <Plus className="w-4 h-4" />
        </button>
      </div>

      {previewUrl && (
        <div className="mb-3 flex items-center gap-2 p-2 rounded-lg bg-muted">
          <img src={previewUrl} alt="미리보기" className="w-10 h-10 object-cover rounded" />
          <span className="text-xs text-muted-foreground">이미지 선택됨</span>
        </div>
      )}

      {/* Word list */}
      <div className="flex flex-wrap gap-2">
        {filtered.map(word => (
          <div
            key={word.id}
            className="flex items-center gap-1.5 rounded-lg border bg-background px-2 py-1.5 text-sm group hover:card-shadow transition-shadow"
          >
            <img src={word.imageUrl} alt={word.text} className="w-7 h-7 object-cover rounded" />
            <span className="font-medium">{word.text}</span>
            <button
              onClick={() => onRemove(word.id)}
              className="opacity-0 group-hover:opacity-100 ml-0.5 text-muted-foreground hover:text-destructive transition-all"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          </div>
        ))}
        {filtered.length === 0 && (
          <p className="text-xs text-muted-foreground py-1">아직 등록된 단어가 없습니다</p>
        )}
      </div>
    </div>
  );
}
