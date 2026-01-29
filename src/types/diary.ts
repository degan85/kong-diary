export interface DiaryEntry {
  id: string;
  date: string;
  title: string;
  content: string;
  mood: string;
  photo?: string;
  createdAt: string;
}

export const MOODS = [
  { emoji: '😊', label: '행복' },
  { emoji: '🥰', label: '사랑' },
  { emoji: '😴', label: '졸려' },
  { emoji: '🤒', label: '아파' },
  { emoji: '😋', label: '맛있어' },
  { emoji: '🐕', label: '산책' },
  { emoji: '🎾', label: '놀이' },
  { emoji: '🛁', label: '목욕' },
];
