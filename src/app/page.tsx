'use client';

import { useState, useEffect } from 'react';
import DiaryList from '@/components/DiaryList';
import DiaryForm from '@/components/DiaryForm';
import { DiaryEntry } from '@/types/diary';

export default function Home() {
  const [entries, setEntries] = useState<DiaryEntry[]>([]);
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingEntry, setEditingEntry] = useState<DiaryEntry | null>(null);

  useEffect(() => {
    const saved = localStorage.getItem('kong-diary');
    if (saved) {
      setEntries(JSON.parse(saved));
    }
  }, []);

  const saveEntries = (newEntries: DiaryEntry[]) => {
    setEntries(newEntries);
    localStorage.setItem('kong-diary', JSON.stringify(newEntries));
  };

  const handleSave = (entry: DiaryEntry) => {
    if (editingEntry) {
      const updated = entries.map(e => e.id === entry.id ? entry : e);
      saveEntries(updated);
    } else {
      saveEntries([entry, ...entries]);
    }
    setIsFormOpen(false);
    setEditingEntry(null);
  };

  const handleEdit = (entry: DiaryEntry) => {
    setEditingEntry(entry);
    setIsFormOpen(true);
  };

  const handleDelete = (id: string) => {
    if (confirm('정말 삭제할까요?')) {
      saveEntries(entries.filter(e => e.id !== id));
    }
  };

  return (
    <main className="min-h-screen bg-gradient-to-br from-pink-50 to-yellow-50">
      <div className="max-w-md mx-auto px-4 py-6">
        {/* Header */}
        <div className="text-center mb-6">
          <h1 className="text-2xl font-bold text-gray-800">🐕 콩순이 다이어리</h1>
          <p className="text-gray-500 text-sm mt-1">소중한 일상을 기록해요</p>
        </div>

        {/* Add Button */}
        {!isFormOpen && (
          <button
            onClick={() => setIsFormOpen(true)}
            className="w-full py-3 mb-6 bg-pink-400 hover:bg-pink-500 text-white rounded-2xl font-medium shadow-lg transition-all"
          >
            ✏️ 새 일기 쓰기
          </button>
        )}

        {/* Form */}
        {isFormOpen && (
          <DiaryForm
            entry={editingEntry}
            onSave={handleSave}
            onCancel={() => {
              setIsFormOpen(false);
              setEditingEntry(null);
            }}
          />
        )}

        {/* List */}
        <DiaryList
          entries={entries}
          onEdit={handleEdit}
          onDelete={handleDelete}
        />

        {entries.length === 0 && !isFormOpen && (
          <div className="text-center py-12 text-gray-400">
            <p className="text-4xl mb-2">🐾</p>
            <p>아직 일기가 없어요</p>
            <p className="text-sm">첫 번째 일기를 써볼까요?</p>
          </div>
        )}
      </div>
    </main>
  );
}
