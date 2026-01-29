'use client';

import { DiaryEntry } from '@/types/diary';

interface Props {
  entries: DiaryEntry[];
  onEdit: (entry: DiaryEntry) => void;
  onDelete: (id: string) => void;
}

export default function DiaryList({ entries, onEdit, onDelete }: Props) {
  const formatDate = (dateStr: string) => {
    const date = new Date(dateStr);
    const month = date.getMonth() + 1;
    const day = date.getDate();
    const weekday = ['일', '월', '화', '수', '목', '금', '토'][date.getDay()];
    return `${month}월 ${day}일 (${weekday})`;
  };

  return (
    <div className="space-y-4">
      {entries.map((entry) => (
        <div
          key={entry.id}
          className="bg-white rounded-2xl p-4 shadow-md"
        >
          {/* Header */}
          <div className="flex items-center justify-between mb-2">
            <div className="flex items-center gap-2">
              <span className="text-2xl">{entry.mood}</span>
              <span className="text-sm text-gray-500">{formatDate(entry.date)}</span>
            </div>
            <div className="flex gap-1">
              <button
                onClick={() => onEdit(entry)}
                className="p-2 text-gray-400 hover:text-gray-600 transition-colors"
              >
                ✏️
              </button>
              <button
                onClick={() => onDelete(entry.id)}
                className="p-2 text-gray-400 hover:text-red-500 transition-colors"
              >
                🗑️
              </button>
            </div>
          </div>

          {/* Title */}
          <h3 className="font-bold text-gray-800 mb-1">{entry.title}</h3>

          {/* Content */}
          <p className="text-gray-600 text-sm whitespace-pre-wrap mb-2">
            {entry.content}
          </p>

          {/* Photo */}
          {entry.photo && (
            <img
              src={entry.photo}
              alt={entry.title}
              className="w-full h-48 object-cover rounded-xl"
            />
          )}
        </div>
      ))}
    </div>
  );
}
