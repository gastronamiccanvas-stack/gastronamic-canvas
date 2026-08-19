export interface PinItem {
  id: string;
  title: string;
  description: string;
  category: 'pasta' | 'noodles' | 'breakfast' | 'fine-dining' | 'casserole';
  imageUrl: string;
  views: number;
  repins: number;
  likes: number;
  tags: string[];
  boardName: string;
  recipeIngredients: string[];
  prepTime: string;
  cookTime: string;
  createdAt: string;
  aiVisionPromptGenerated?: string;
}

export interface BotLog {
  id: string;
  timestamp: string;
  stage: 'capture' | 'ai_vision' | 'pinterest_api' | 'success';
  message: string;
  status: 'pending' | 'success' | 'info';
  details?: string;
}

export type ActiveTab = 'overview' | 'pins' | 'architecture' | 'privacy' | 'terms' | 'reviewer';
