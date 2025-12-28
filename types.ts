
export enum ViewType {
  DASHBOARD = 'dashboard',
  SAVED_ITEMS = 'saved_items',
  AI_PILOT = 'ai_pilot',
  ROADMAP = 'roadmap'
}

export interface SavedItem {
  id: string;
  title: string;
  category: 'technical' | 'marketing' | 'creative' | 'business';
  content: string;
  timestamp: string;
}

export interface Message {
  role: 'user' | 'model';
  text: string;
  timestamp: Date;
}

export interface ProjectStats {
  completionRate: number;
  activeTasks: number;
  totalNotes: number;
  aiInteractions: number;
}
