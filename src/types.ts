export interface TimelineEvent {
  id: string;
  year: number;
  title: string;
  shortDesc: string;
  fullDesc: string;
  category: 'policy' | 'clash' | 'resistance' | 'change';
  location?: string;
}

export interface MapMarker {
  id: string;
  name: string;
  x: number; // percentage coordinate x on 0-100 SVG
  y: number; // percentage coordinate y on 0-100 SVG
  fact: string;
  details: string;
  imageAlt?: string;
}

export interface QuizQuestion {
  id: number;
  question: string;
  options: string[];
  correctAnswer: string;
  explanation: string;
}

export interface ReferenceItem {
  id: string;
  title: string;
  sourceType: 'website' | 'video' | 'book';
  url: string;
  authorOrPublisher: string;
  usefulness: string;
}
