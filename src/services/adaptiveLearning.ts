import { Question, User, QuestionAttempt } from '../types';

export class AdaptiveLearningEngine {
  private static readonly TARGET_SUCCESS_RATE = 0.6;
  private static readonly ELO_K_FACTOR = 32;
  private static readonly ABILITY_SCALE = 400;

  /**
   * Calculate expected probability of correct answer using Elo-like formula
   */
  static calculateExpectedProbability(userAbility: number, questionDifficulty: number): number {
    const exponent = (questionDifficulty - userAbility) / this.ABILITY_SCALE;
    return 1 / (1 + Math.pow(10, exponent));
  }

  /**
   * Select next question based on adaptive algorithm
   * Targets ~60% success rate for optimal learning
   */
  static selectNextQuestion(userAbility: number, questionsPool: Question[]): Question | null {
    if (questionsPool.length === 0) return null;

    const targetP = this.TARGET_SUCCESS_RATE;
    
    // Score each question based on how close it is to target probability
    const scoredQuestions = questionsPool.map(question => {
      const expectedP = this.calculateExpectedProbability(userAbility, question.difficultyScore);
      const score = Math.abs(targetP - expectedP);
      return { question, score, expectedP };
    });

    // Sort by score (closest to target first)
    scoredQuestions.sort((a, b) => a.score - b.score);

    // Take top 15 candidates and add some randomization for variety
    const candidates = scoredQuestions.slice(0, Math.min(15, scoredQuestions.length));
    const randomIndex = Math.floor(Math.random() * candidates.length);
    
    return candidates[randomIndex].question;
  }

  /**
   * Update user ability and question difficulty after attempt (Elo-style)
   */
  static updateAbilityScores(
    userAbility: number, 
    questionDifficulty: number, 
    wasCorrect: boolean
  ): { newUserAbility: number; newQuestionDifficulty: number } {
    const expectedP = this.calculateExpectedProbability(userAbility, questionDifficulty);
    const actualResult = wasCorrect ? 1 : 0;

    const userAbilityChange = this.ELO_K_FACTOR * (actualResult - expectedP);
    const questionDifficultyChange = this.ELO_K_FACTOR * (expectedP - actualResult);

    return {
      newUserAbility: userAbility + userAbilityChange,
      newQuestionDifficulty: questionDifficulty + questionDifficultyChange
    };
  }

  /**
   * Generate cyber risk profile based on user performance
   */
  static generateCyberRiskProfile(attempts: QuestionAttempt[], questions: Question[]) {
    const categoryPerformance: { [category: string]: { correct: number; total: number } } = {};
    
    // Analyze performance by category
    attempts.forEach(attempt => {
      const question = questions.find(q => q.id === attempt.questionId);
      if (!question) return;

      if (!categoryPerformance[question.category]) {
        categoryPerformance[question.category] = { correct: 0, total: 0 };
      }

      categoryPerformance[question.category].total++;
      if (attempt.isCorrect) {
        categoryPerformance[question.category].correct++;
      }
    });

    // Calculate category scores
    const categoryScores: { [category: string]: number } = {};
    const strengths: string[] = [];
    const weaknesses: string[] = [];

    Object.entries(categoryPerformance).forEach(([category, performance]) => {
      const score = performance.total > 0 ? (performance.correct / performance.total) * 100 : 0;
      categoryScores[category] = score;

      if (score >= 80) {
        strengths.push(category);
      } else if (score < 60) {
        weaknesses.push(category);
      }
    });

    // Calculate overall risk
    const averageScore = Object.values(categoryScores).reduce((sum, score) => sum + score, 0) / Object.keys(categoryScores).length;
    const overallRisk = averageScore >= 80 ? 'low' : averageScore >= 60 ? 'medium' : 'high';

    // Generate recommendations
    const recommendations = this.generateRecommendations(weaknesses, categoryScores);

    return {
      overallRisk,
      strengths,
      weaknesses,
      recommendations,
      categoryScores,
      lastUpdated: new Date()
    };
  }

  private static generateRecommendations(weaknesses: string[], categoryScores: { [category: string]: number }): string[] {
    const recommendations: string[] = [];

    weaknesses.forEach(weakness => {
      const score = categoryScores[weakness];
      
      switch (weakness) {
        case 'Phishing':
          if (score < 40) {
            recommendations.push('Complete the Email Security Fundamentals course');
            recommendations.push('Practice with our Interactive Phishing Simulator');
          } else {
            recommendations.push('Review advanced phishing techniques and social engineering tactics');
          }
          break;
        case 'Password Security':
          recommendations.push('Learn about password managers and multi-factor authentication');
          recommendations.push('Take the Advanced Authentication Methods quiz');
          break;
        case 'Network Security':
          recommendations.push('Study VPN usage and secure Wi-Fi practices');
          recommendations.push('Complete the Network Security Essentials module');
          break;
        case 'Malware':
          recommendations.push('Learn about different types of malware and detection methods');
          recommendations.push('Practice with malware identification scenarios');
          break;
        default:
          recommendations.push(`Focus on improving your ${weakness} knowledge through targeted practice`);
      }
    });

    if (recommendations.length === 0) {
      recommendations.push('Continue practicing to maintain your strong cybersecurity awareness');
      recommendations.push('Consider taking advanced certification courses');
    }

    return recommendations.slice(0, 5); // Limit to 5 recommendations
  }

  /**
   * Determine if user should level up based on ability score
   */
  static calculateLevel(abilityScore: number): number {
    // Level progression based on ability score
    if (abilityScore < 1000) return 1;
    if (abilityScore < 1200) return 2;
    if (abilityScore < 1400) return 3;
    if (abilityScore < 1600) return 4;
    if (abilityScore < 1800) return 5;
    if (abilityScore < 2000) return 6;
    if (abilityScore < 2200) return 7;
    if (abilityScore < 2400) return 8;
    if (abilityScore < 2600) return 9;
    return 10;
  }

  /**
   * Calculate XP reward based on question difficulty and performance
   */
  static calculateXPReward(
    questionDifficulty: number, 
    wasCorrect: boolean, 
    timeSpent: number, 
    expectedTime: number = 30000
  ): number {
    let baseXP = Math.floor(questionDifficulty / 50); // Base XP from difficulty
    
    if (wasCorrect) {
      baseXP *= 2; // Double XP for correct answers
      
      // Bonus for quick answers
      if (timeSpent < expectedTime * 0.5) {
        baseXP *= 1.5;
      } else if (timeSpent < expectedTime * 0.75) {
        baseXP *= 1.2;
      }
    } else {
      baseXP *= 0.3; // Reduced XP for incorrect answers
    }

    return Math.max(1, Math.floor(baseXP));
  }
}