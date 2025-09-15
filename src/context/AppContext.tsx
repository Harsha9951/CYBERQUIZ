import React, { createContext, useContext, useState, ReactNode } from 'react';
import { User, Quiz, QuizAttempt, Badge, CyberRiskProfile } from '../types';
import { AdaptiveLearningEngine } from '../services/adaptiveLearning';

interface AppContextType {
  user: User | null;
  setUser: (user: User | null) => void;
  darkMode: boolean;
  toggleDarkMode: () => void;
  currentQuiz: Quiz | null;
  setCurrentQuiz: (quiz: Quiz | null) => void;
  quizAttempts: QuizAttempt[];
  addQuizAttempt: (attempt: QuizAttempt) => void;
  badges: Badge[];
  setBadges: (badges: Badge[]) => void;
  updateUserProfile: (attempts: QuizAttempt[]) => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
};

interface AppProviderProps {
  children: ReactNode;
}

export const AppProvider: React.FC<AppProviderProps> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [darkMode, setDarkMode] = useState(true);
  const [currentQuiz, setCurrentQuiz] = useState<Quiz | null>(null);
  const [quizAttempts, setQuizAttempts] = useState<QuizAttempt[]>([]);
  const [badges, setBadges] = useState<Badge[]>([]);

  const toggleDarkMode = () => {
    setDarkMode(!darkMode);
  };

  const addQuizAttempt = (attempt: QuizAttempt) => {
    setQuizAttempts(prev => [...prev, attempt]);
    
    // Update user profile with new attempt
    if (user) {
      updateUserProfile([...quizAttempts, attempt]);
    }
  };

  const updateUserProfile = (allAttempts: QuizAttempt[]) => {
    if (!user) return;

    // Calculate new ability score using adaptive learning
    let newAbilityScore = user.abilityScore;
    const recentAttempts = allAttempts.slice(-10); // Use last 10 attempts
    
    recentAttempts.forEach(attempt => {
      const avgCorrect = attempt.answers?.filter(a => a.isCorrect).length || 0;
      const avgTotal = attempt.answers?.length || 1;
      const performance = avgCorrect / avgTotal;
      
      // Simple ability adjustment
      if (performance > 0.8) {
        newAbilityScore += 20;
      } else if (performance < 0.4) {
        newAbilityScore -= 15;
      }
    });

    // Generate new cyber risk profile
    const questionAttempts = allAttempts.flatMap(attempt => attempt.answers || []);
    const mockQuestions = []; // In real app, fetch questions by ID
    const newRiskProfile = AdaptiveLearningEngine.generateCyberRiskProfile(questionAttempts, mockQuestions);

    // Calculate new level
    const newLevel = AdaptiveLearningEngine.calculateLevel(newAbilityScore);

    setUser(prev => prev ? {
      ...prev,
      abilityScore: Math.max(800, Math.min(2800, newAbilityScore)), // Clamp between 800-2800
      level: newLevel,
      cyberRiskProfile: newRiskProfile,
      lastActive: new Date()
    } : null);
  };

  const value: AppContextType = {
    user,
    setUser,
    darkMode,
    toggleDarkMode,
    currentQuiz,
    setCurrentQuiz,
    quizAttempts,
    addQuizAttempt,
    badges,
    setBadges,
    updateUserProfile,
  };

  return (
    <AppContext.Provider value={value}>
      <div className={darkMode ? 'dark' : ''}>
        {children}
      </div>
    </AppContext.Provider>
  );
};