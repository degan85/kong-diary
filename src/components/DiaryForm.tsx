'use client';

import { useState } from 'react';
import { DiaryEntry, MOODS } from '@/types/diary';

interface Props {
  entry: DiaryEntry | null;
  onSave: (entry: DiaryEntry) => void;
  onCancel: () => void;
}

export default function DiaryForm({ entry, onSave, onCancel }: Props) {
  const [title, setTitle] = useState(entry?.title || '');
  const [content, setContent] = useState(entry?.content || '');
  const [mood, setMood] = useState(entry?.mood || '😊');
  const [date, setDate] = useState(entry?.date || new Date().toISOString().split('T')[0]);
  const [photo, setPhoto] = useState<string | undefined>(entry?.photo);

  const handlePhotoChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setPhoto(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    const newEntry: DiaryEntry = {
      id: entry?.id || Date.now().toString(),
      date,
      title,
      content,
      mood,
      photo,
      createdAt: entry?.createdAt || new Date().toISOString(),
    };
    
    onSave(newEntry);
  };

  return (
    <form onSubmit={handleSubmit} className="bg-white rounded-2xl p-4 shadow-lg mb-6">
      <h2 className="text-lg font-bold text-gray-800 mb-4">
        {entry ? '✏️ 일기 수정' : '📝 새 일기'}
      </h2>

      {/* Date */}
      <div className="mb-4">
        <label className="block text-sm text-gray-600 mb-1">날짜</label>
        <input
          type="date"
          value={date}
          onChange={(e) => setDate(e.target.value)}
          className="w-full px-3 py-2 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-pink-300"
        />
      </div>

      {/* Mood */}
      <div className="mb-4">
        <label className="block text-sm text-gray-600 mb-2">오늘 기분</label>
        <div className="flex flex-wrap gap-2">
          {MOODS.map((m) => (
            <button
              key={m.emoji}
              type="button"
              onClick={() => setMood(m.emoji)}
              className={`px-3 py-2 rounded-xl text-lg transition-all ${
                mood === m.emoji
                  ? 'bg-pink-100 ring-2 ring-pink-400'
                  : 'bg-gray-100 hover:bg-gray-200'
              }`}
            >
              {m.emoji}
            </button>
          ))}
        </div>
      </div>

      {/* Title */}
      <div className="mb-4">
        <label className="block text-sm text-gray-600 mb-1">제목</label>
        <input
          type="text"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="오늘 콩순이는..."
          className="w-full px-3 py-2 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-pink-300"
          required
        />
      </div>

      {/* Content */}
      <div className="mb-4">
        <label className="block text-sm text-gray-600 mb-1">내용</label>
        <textarea
          value={content}
          onChange={(e) => setContent(e.target.value)}
          placeholder="오늘 있었던 일을 기록해요..."
          rows={4}
          className="w-full px-3 py-2 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-pink-300 resize-none"
          required
        />
      </div>

      {/* Photo */}
      <div className="mb-4">
        <label className="block text-sm text-gray-600 mb-1">사진</label>
        <input
          type="file"
          accept="image/*"
          onChange={handlePhotoChange}
          className="w-full text-sm text-gray-500 file:mr-4 file:py-2 file:px-4 file:rounded-xl file:border-0 file:bg-pink-100 file:text-pink-700 hover:file:bg-pink-200"
        />
        {photo && (
          <div className="mt-2 relative">
            <img src={photo} alt="preview" className="w-full h-40 object-cover rounded-xl" />
            <button
              type="button"
              onClick={() => setPhoto(undefined)}
              className="absolute top-2 right-2 bg-black/50 text-white w-6 h-6 rounded-full text-sm"
            >
              ✕
            </button>
          </div>
        )}
      </div>

      {/* Buttons */}
      <div className="flex gap-2">
        <button
          type="button"
          onClick={onCancel}
          className="flex-1 py-2 bg-gray-200 hover:bg-gray-300 rounded-xl font-medium transition-all"
        >
          취소
        </button>
        <button
          type="submit"
          className="flex-1 py-2 bg-pink-400 hover:bg-pink-500 text-white rounded-xl font-medium transition-all"
        >
          저장
        </button>
      </div>
    </form>
  );
}
