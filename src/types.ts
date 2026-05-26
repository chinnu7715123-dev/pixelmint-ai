export type ToolCategory = 
  | 'all'
  | 'ai'
  | 'editing'
  | 'converter'
  | 'social'
  | 'utilities';

export interface ImageTool {
  id: string;
  name: string;
  description: string;
  category: Exclude<ToolCategory, 'all'>;
  icon: string; // Dynamic icon identifier for lucide-react
  gradient: string; // Tailwind gradient classes
  glowColor: 'cyan' | 'purple' | 'pink';
  previewImage: string; // Beautiful preview illustration or mock
  isTrending?: boolean;
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  avatar: string;
  rating: number;
  content: string;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export interface PricingPlan {
  name: string;
  price: string;
  period: string;
  gradient: string;
  description: string;
  features: string[];
  buttonText: string;
  isPopular?: boolean;
}

export interface HistoryItem {
  id: string;
  toolName: string;
  toolId: string;
  timestamp: string;
  imageUrl: string;
  actionType: 'generated' | 'edited' | 'converted';
}
