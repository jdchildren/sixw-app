import { useState, useRef } from 'react';
import { Plus, X, Upload, Link } from 'lucide-react';
import { WordCategory, WordItem, getCategoryLabel, getCategoryColor } from '@/lib/cardStore';

interface WordManagerProps {
  words: WordItem[];
  onAdd: (word: Omit<WordItem, 'id'>) => void;
  onRemove: (id: string) => void;
  onUpdate?: (id: string, updates: Partial<WordItem>) => void;
  category: WordCategory;
}

export default function WordManager({ words, onAdd, onRemove, onUpdate, category }: WordManagerProps) {
  const [text, setText] = useState('');
  const [previewUrl, setPreviewUrl] = useState('');
  const [selectedObjectIds, setSelectedObjectIds] = useState<string[]>([]);
  const fileRef = useRef<HTMLInputElement>(null);
  const filtered = words.filter(w => w.category === category);
  const objects = words.filter(w => w.category === 'object');

  const handleFile = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => setPreviewUrl(reader.result as string);
    reader.readAsDataURL(file);
  };

  const toggleObjectId = (id: string) => {
    setSelectedObjectIds(prev =>
      prev.includes(id) ? prev.filter(x => x !== id) : [...prev, id]
    );
  };

  const handleAdd = () => {
    if (!text.trim() || !previewUrl) return;
    if (category === 'verb' && selectedObjectIds.length === 0) return;
    onAdd({
      category,
      text: text.trim(),
      imageUrl: previewUrl,
      ...(category === 'verb' ? { linkedObjectIds: selectedObjectIds } : {}),
    });
    setText('');
    setPreviewUrl('');
    setSelectedObjectIds([]);
    if (fileRef.current) fileRef.current.value = '';
  };

  const handleToggleLink = (verbId: string, objectId: string) => {
    const verb = words.find(w => w.id === verbId);
    if (!verb || !onUpdate) return;
    const current = verb.linkedObjectIds || [];
    const updated = current.includes(objectId)
      ? current.filter(x => x !== objectId)
      : [...current, objectId];
    onUpdate(verbId, { linkedObjectIds: updated });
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
          disabled={!text.trim() || !previewUrl || (category === 'verb' && selectedObjectIds.length === 0)}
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

      {/* 동사 등록 시 목적어 연결 선택 */}
      {category === 'verb' && previewUrl && text.trim() && (
        <div className="mb-3 p-3 rounded-lg border border-dashed border-muted-foreground/30">
          <p className="text-xs font-semibold text-muted-foreground mb-2 flex items-center gap-1">
            <Link className="w-3.5 h-3.5" />
            연결할 목적어 선택 (필수)
          </p>
          {objects.length === 0 ? (
            <p className="text-xs text-muted-foreground">먼저 목적어를 등록해주세요</p>
          ) : (
            <div className="flex flex-wrap gap-1.5">
              {objects.map(obj => (
                <button
                  key={obj.id}
                  onClick={() => toggleObjectId(obj.id)}
                  className={`flex items-center gap-1 px-2 py-1 rounded-md text-xs font-medium transition-all active:scale-[0.97] ${
                    selectedObjectIds.includes(obj.id)
                      ? 'bg-primary text-primary-foreground'
                      : 'bg-muted text-muted-foreground hover:bg-muted/80'
                  }`}
                >
                  <img src={obj.imageUrl} alt={obj.text} className="w-5 h-5 object-cover rounded" />
                  {obj.text}
                </button>
              ))}
            </div>
          )}
        </div>
      )}

      {/* Word list */}
      <div className="flex flex-col gap-2">
        {filtered.map(word => (
          <div key={word.id} className="rounded-lg border bg-background p-2 group hover:card-shadow transition-shadow">
            <div className="flex items-center gap-1.5 text-sm">
              <img src={word.imageUrl} alt={word.text} className="w-7 h-7 object-cover rounded" />
              <span className="font-medium">{word.text}</span>
              <button
                onClick={() => onRemove(word.id)}
                className="opacity-0 group-hover:opacity-100 ml-auto text-muted-foreground hover:text-destructive transition-all"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            </div>
            {/* 동사인 경우 연결된 목적어 표시 및 편집 */}
            {category === 'verb' && (
              <div className="mt-1.5 flex flex-wrap gap-1">
                {objects.map(obj => {
                  const linked = (word.linkedObjectIds || []).includes(obj.id);
                  return (
                    <button
                      key={obj.id}
                      onClick={() => handleToggleLink(word.id, obj.id)}
                      className={`flex items-center gap-0.5 px-1.5 py-0.5 rounded text-[10px] font-medium transition-all active:scale-[0.97] ${
                        linked
                          ? 'bg-primary/15 text-primary border border-primary/30'
                          : 'bg-muted/50 text-muted-foreground/50 hover:text-muted-foreground'
                      }`}
                    >
                      {obj.text}
                    </button>
                  );
                })}
              </div>
            )}
          </div>
        ))}
        {filtered.length === 0 && (
          <p className="text-xs text-muted-foreground py-1">아직 등록된 단어가 없습니다</p>
        )}
      </div>
    </div>
  );
}
