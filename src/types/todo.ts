// 待辦事項類型定義
export interface TodoItem {
  id: number;
  title: string;
  isCompleted: boolean;
  createdAt: Date;
}

// 篩選類型
export type FilterType = 'all' | 'completed' | 'incomplete'; 