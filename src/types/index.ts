export interface User {
  id: string;
  name: string;
  email: string;
  role: 'user' | 'admin';
  avatar?: string;
  xp: number;
  level: number;
  badges: Badge[];
  streak: number;
  abilityScore: number;
  cyberRiskProfile: CyberRiskProfile;
  completedQuizzes: string[];
  createdAt: Date;
  lastActive: Date;
}

export interface CyberRiskProfile {
  overallRisk: 'low' | 'medium' | 'high';
  strengths: string[];
  weaknesses: string[];
  recommendations: string[];
  categoryScores: { [category: string]: number };
  lastUpdated: Date;
}

export interface Quiz {
  id: string;
  title: string;
  description: string;
  category: string;
  questions: Question[];
  timeLimit: number;
  difficulty: 'easy' | 'medium' | 'hard';
  xpReward: number;
  createdAt: Date;
  updatedAt: Date;
}

export interface Question {
  id: string;
  question: string;
  options: string[];
  correctAnswer: number;
  explanation: string;
  difficulty: 'easy' | 'medium' | 'hard';
  category: string;
  difficultyScore: number;
  timesSeen: number;
  timesCorrect: number;
  tags: string[];
  questionType: 'text' | 'image' | 'audio' | 'video' | 'code';
  mediaUrl?: string;
}

export interface QuizAttempt {
  id: string;
  userId: string;
  quizId: string;
  score: number;
  totalQuestions: number;
  completedAt: Date;
  timeSpent: number;
  answers: QuestionAttempt[];
}

export interface QuestionAttempt {
  questionId: string;
  selectedAnswer: number;
  isCorrect: boolean;
  timeSpent: number;
  mentorUsed: boolean;
}

export interface Badge {
  id: string;
  name: string;
  description: string;
  icon: string;
  condition: string;
  unlockedAt?: Date;
  rarity: 'common' | 'uncommon' | 'rare' | 'epic' | 'legendary';
  xpRequired: number;
}

export interface LeaderboardEntry {
  userId: string;
  userName: string;
  avatar?: string;
  totalScore: number;
  totalQuizzes: number;
  averageScore: number;
  badges: number;
  level: number;
  rank: number;
}

export interface AIExplanation {
  explanation: string;
  whyWrong: string;
  remediation: string[];
  microtask: string;
  followUps: string[];
  confidence: number;
}

export interface StudyRoom {
  id: string;
  name: string;
  description: string;
  hostId: string;
  hostName: string;
  participants: number;
  maxParticipants: number;
  isPrivate: boolean;
  createdAt: Date;
  topic: string;
  settings: RoomSettings;
}

export interface RoomSettings {
  allowVoice: boolean;
  allowVideo: boolean;
  allowScreenShare: boolean;
  recordSession: boolean;
  aiTutorEnabled: boolean;
}