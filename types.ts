export interface Message {
  role: 'user' | 'model';
  text: string;
}

export interface ProgramRecommendation {
  title: string;
  description: string;
  matchReason: string;
  potentialCareers: string[];
}

export interface RecommendationResult {
  summary: string;
  programs: ProgramRecommendation[];
}

export enum AppState {
  WELCOME = 'WELCOME',
  QUIZ = 'QUIZ',
  ANALYZING = 'ANALYZING',
  RESULTS = 'RESULTS',
  ERROR = 'ERROR'
}
