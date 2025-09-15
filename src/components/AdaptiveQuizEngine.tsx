import React, { useState, useEffect } from 'react';
import { Brain, Zap, Target, Clock, CheckCircle, XCircle, Lightbulb, ArrowRight } from 'lucide-react';
import { Question, QuestionAttempt, AIExplanation } from '../types';
import { AdaptiveLearningEngine } from '../services/adaptiveLearning';
import { AIMentorService } from '../services/aiMentor';
import { useApp } from '../context/AppContext';
import { cybersecurityQuestions } from '../data/quizQuestions';

interface AdaptiveQuizEngineProps {
  category?: string;
  onComplete: (attempts: QuestionAttempt[], finalScore: number) => void;
}

const AdaptiveQuizEngine: React.FC<AdaptiveQuizEngineProps> = ({ category, onComplete }) => {
  const { user } = useApp();
  const [currentQuestion, setCurrentQuestion] = useState<Question | null>(null);
  const [questionAttempts, setQuestionAttempts] = useState<QuestionAttempt[]>([]);
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [showExplanation, setShowExplanation] = useState(false);
  const [aiExplanation, setAiExplanation] = useState<AIExplanation | null>(null);
  const [isLoadingMentor, setIsLoadingMentor] = useState(false);
  const [questionStartTime, setQuestionStartTime] = useState<number>(Date.now());
  const [questionsAnswered, setQuestionsAnswered] = useState(0);
  const [currentStreak, setCurrentStreak] = useState(0);
  const [showMentorHelp, setShowMentorHelp] = useState(false);

  const maxQuestions = 10;
  const userAbility = user?.abilityScore || 1500;

  useEffect(() => {
    loadNextQuestion();
  }, []);

  const loadNextQuestion = () => {
    if (questionsAnswered >= maxQuestions) {
      completeQuiz();
      return;
    }

    // Filter questions by category if specified
    let availableQuestions = cybersecurityQuestions;
    if (category) {
      availableQuestions = cybersecurityQuestions.filter(q => q.category === category);
    }

    // Remove already answered questions
    const answeredQuestionIds = questionAttempts.map(attempt => attempt.questionId);
    const unansweredQuestions = availableQuestions.filter(q => !answeredQuestionIds.includes(q.id));

    if (unansweredQuestions.length === 0) {
      completeQuiz();
      return;
    }

    // Use adaptive algorithm to select next question
    const nextQuestion = AdaptiveLearningEngine.selectNextQuestion(userAbility, unansweredQuestions);
    
    if (nextQuestion) {
      setCurrentQuestion(nextQuestion);
      setSelectedAnswer(null);
      setShowExplanation(false);
      setAiExplanation(null);
      setShowMentorHelp(false);
      setQuestionStartTime(Date.now());
    } else {
      completeQuiz();
    }
  };

  const handleAnswerSelect = (answerIndex: number) => {
    if (selectedAnswer !== null) return;
    
    setSelectedAnswer(answerIndex);
    const timeSpent = Date.now() - questionStartTime;
    const isCorrect = answerIndex === currentQuestion!.correctAnswer;

    // Create question attempt record
    const attempt: QuestionAttempt = {
      questionId: currentQuestion!.id,
      selectedAnswer: answerIndex,
      isCorrect,
      timeSpent,
      mentorUsed: false
    };

    setQuestionAttempts(prev => [...prev, attempt]);
    
    // Update streak
    if (isCorrect) {
      setCurrentStreak(prev => prev + 1);
    } else {
      setCurrentStreak(0);
    }

    setShowExplanation(true);
  };

  const handleAskMentor = async () => {
    if (!currentQuestion || selectedAnswer === null) return;

    setIsLoadingMentor(true);
    setShowMentorHelp(true);

    try {
      const explanation = await AIMentorService.getExplanation(
        currentQuestion.id,
        selectedAnswer,
        currentQuestion,
        { abilityScore: userAbility, weaknesses: user?.cyberRiskProfile?.weaknesses }
      );
      
      setAiExplanation(explanation);
      
      // Mark that mentor was used for this question
      setQuestionAttempts(prev => 
        prev.map(attempt => 
          attempt.questionId === currentQuestion.id 
            ? { ...attempt, mentorUsed: true }
            : attempt
        )
      );
    } catch (error) {
      console.error('Failed to get AI explanation:', error);
    } finally {
      setIsLoadingMentor(false);
    }
  };

  const handleNextQuestion = () => {
    setQuestionsAnswered(prev => prev + 1);
    loadNextQuestion();
  };

  const completeQuiz = () => {
    const correctAnswers = questionAttempts.filter(attempt => attempt.isCorrect).length;
    const finalScore = Math.round((correctAnswers / questionAttempts.length) * 100);
    onComplete(questionAttempts, finalScore);
  };

  const getStreakMessage = () => {
    if (currentStreak >= 5) return "🔥 On fire! Amazing streak!";
    if (currentStreak >= 3) return "⚡ Great streak going!";
    if (currentStreak >= 2) return "✨ Building momentum!";
    return "";
  };

  const getQuestionTypeIcon = (type: string) => {
    switch (type) {
      case 'image': return '🖼️';
      case 'audio': return '🎵';
      case 'video': return '🎬';
      case 'code': return '💻';
      default: return '📝';
    }
  };

  if (!currentQuestion) {
    return (
      <div className="flex items-center justify-center min-h-96">
        <div className="text-center">
          <Brain className="h-16 w-16 text-cyan-400 mx-auto mb-4 animate-pulse" />
          <p className="text-gray-600 dark:text-gray-400">Loading adaptive question...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto">
      {/* Header with Progress */}
      <div className="bg-white dark:bg-gray-800 rounded-2xl p-6 border border-gray-200 dark:border-gray-700 mb-6">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center space-x-3">
            <div className="bg-gradient-to-r from-cyan-500 to-purple-500 w-10 h-10 rounded-xl flex items-center justify-center">
              <Brain className="h-5 w-5 text-white" />
            </div>
            <div>
              <h2 className="text-xl font-semibold text-gray-900 dark:text-white">
                Adaptive Learning Engine
              </h2>
              <p className="text-sm text-gray-600 dark:text-gray-400">
                AI-powered difficulty adjustment
              </p>
            </div>
          </div>
          
          <div className="flex items-center space-x-4">
            {currentStreak > 0 && (
              <div className="flex items-center space-x-2 bg-orange-100 dark:bg-orange-800/20 px-3 py-1 rounded-full">
                <Zap className="h-4 w-4 text-orange-500" />
                <span className="text-sm font-medium text-orange-700 dark:text-orange-400">
                  {currentStreak} streak
                </span>
              </div>
            )}
            <div className="text-sm text-gray-600 dark:text-gray-400">
              {questionsAnswered + 1} of {maxQuestions}
            </div>
          </div>
        </div>

        {/* Progress Bar */}
        <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2">
          <div
            className="bg-gradient-to-r from-cyan-500 to-purple-500 h-2 rounded-full transition-all duration-300"
            style={{ width: `${((questionsAnswered + 1) / maxQuestions) * 100}%` }}
          ></div>
        </div>

        {getStreakMessage() && (
          <div className="mt-3 text-center text-sm font-medium text-orange-600 dark:text-orange-400">
            {getStreakMessage()}
          </div>
        )}
      </div>

      {/* Question Card */}
      <div className="bg-white dark:bg-gray-800 rounded-2xl p-8 border border-gray-200 dark:border-gray-700">
        <div className="mb-6">
          <div className="flex items-center space-x-3 mb-4">
            <span className="text-2xl">{getQuestionTypeIcon(currentQuestion.questionType || 'text')}</span>
            <div className="flex items-center space-x-2">
              <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                currentQuestion.difficulty === 'easy' 
                  ? 'bg-green-100 text-green-800 dark:bg-green-800/20 dark:text-green-400'
                  : currentQuestion.difficulty === 'medium'
                  ? 'bg-yellow-100 text-yellow-800 dark:bg-yellow-800/20 dark:text-yellow-400'
                  : 'bg-red-100 text-red-800 dark:bg-red-800/20 dark:text-red-400'
              }`}>
                {currentQuestion.difficulty}
              </span>
              <span className="text-xs text-gray-500 dark:text-gray-400">
                {currentQuestion.category}
              </span>
            </div>
          </div>
          
          <h3 className="text-2xl font-semibold text-gray-900 dark:text-white mb-4">
            {currentQuestion.question}
          </h3>

          {/* Media content for non-text questions */}
          {currentQuestion.mediaUrl && (
            <div className="mb-6 p-4 bg-gray-50 dark:bg-gray-700/50 rounded-xl">
              <p className="text-sm text-gray-600 dark:text-gray-400 mb-2">
                📎 Media content would be displayed here
              </p>
              <div className="text-xs text-gray-500 dark:text-gray-500">
                URL: {currentQuestion.mediaUrl}
              </div>
            </div>
          )}
        </div>

        {/* Answer Options */}
        <div className="space-y-4 mb-8">
          {currentQuestion.options.map((option, index) => (
            <button
              key={index}
              onClick={() => handleAnswerSelect(index)}
              disabled={selectedAnswer !== null}
              className={`w-full p-4 text-left rounded-xl border-2 transition-all duration-300 ${
                selectedAnswer === index
                  ? showExplanation
                    ? index === currentQuestion.correctAnswer
                      ? 'border-green-400 bg-green-50 dark:bg-green-800/20 text-green-800 dark:text-green-400'
                      : 'border-red-400 bg-red-50 dark:bg-red-800/20 text-red-800 dark:text-red-400'
                    : 'border-cyan-400 bg-cyan-50 dark:bg-cyan-800/20 text-cyan-800 dark:text-cyan-400'
                  : showExplanation && index === currentQuestion.correctAnswer
                  ? 'border-green-400 bg-green-50 dark:bg-green-800/20 text-green-800 dark:text-green-400'
                  : 'border-gray-200 dark:border-gray-700 text-gray-900 dark:text-white hover:border-cyan-400 hover:bg-cyan-50 dark:hover:bg-cyan-800/10'
              }`}
            >
              <div className="flex items-center space-x-3">
                <div className={`w-6 h-6 rounded-full border-2 flex items-center justify-center ${
                  selectedAnswer === index
                    ? showExplanation
                      ? index === currentQuestion.correctAnswer
                        ? 'border-green-400 bg-green-400'
                        : 'border-red-400 bg-red-400'
                      : 'border-cyan-400 bg-cyan-400'
                    : showExplanation && index === currentQuestion.correctAnswer
                    ? 'border-green-400 bg-green-400'
                    : 'border-gray-300'
                }`}>
                  {showExplanation && (
                    selectedAnswer === index
                      ? index === currentQuestion.correctAnswer
                        ? <CheckCircle className="h-4 w-4 text-white" />
                        : <XCircle className="h-4 w-4 text-white" />
                      : index === currentQuestion.correctAnswer
                      ? <CheckCircle className="h-4 w-4 text-white" />
                      : null
                  )}
                </div>
                <span className="font-medium">{option}</span>
              </div>
            </button>
          ))}
        </div>

        {/* Standard Explanation */}
        {showExplanation && (
          <div className="bg-blue-50 dark:bg-blue-800/20 border border-blue-200 dark:border-blue-800 rounded-xl p-4 mb-6">
            <h4 className="font-semibold text-blue-800 dark:text-blue-400 mb-2">
              Explanation
            </h4>
            <p className="text-blue-700 dark:text-blue-300">
              {currentQuestion.explanation}
            </p>
          </div>
        )}

        {/* AI Mentor Section */}
        {showExplanation && !showMentorHelp && (
          <div className="mb-6">
            <button
              onClick={handleAskMentor}
              disabled={isLoadingMentor}
              className="flex items-center space-x-2 bg-gradient-to-r from-purple-500 to-pink-500 text-white px-4 py-2 rounded-xl hover:from-purple-400 hover:to-pink-400 transition-all duration-300 disabled:opacity-50"
            >
              <Lightbulb className="h-4 w-4" />
              <span>Ask AI Mentor</span>
              {isLoadingMentor && (
                <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white"></div>
              )}
            </button>
          </div>
        )}

        {/* AI Mentor Response */}
        {aiExplanation && showMentorHelp && (
          <div className="bg-gradient-to-r from-purple-50 to-pink-50 dark:from-purple-800/20 dark:to-pink-800/20 border border-purple-200 dark:border-purple-800 rounded-xl p-6 mb-6">
            <div className="flex items-center space-x-2 mb-4">
              <Brain className="h-5 w-5 text-purple-600 dark:text-purple-400" />
              <h4 className="font-semibold text-purple-800 dark:text-purple-400">
                AI Mentor Explanation
              </h4>
              <div className="bg-purple-100 dark:bg-purple-800/30 px-2 py-1 rounded text-xs text-purple-700 dark:text-purple-300">
                {Math.round(aiExplanation.confidence * 100)}% confidence
              </div>
            </div>
            
            <div className="space-y-4">
              <div>
                <p className="text-purple-700 dark:text-purple-300 mb-2">
                  {aiExplanation.explanation}
                </p>
                {aiExplanation.whyWrong && (
                  <p className="text-red-600 dark:text-red-400 text-sm">
                    <strong>Why your answer was incorrect:</strong> {aiExplanation.whyWrong}
                  </p>
                )}
              </div>

              {aiExplanation.remediation.length > 0 && (
                <div>
                  <h5 className="font-medium text-purple-800 dark:text-purple-400 mb-2">
                    💡 How to improve:
                  </h5>
                  <ul className="list-disc list-inside space-y-1 text-sm text-purple-700 dark:text-purple-300">
                    {aiExplanation.remediation.map((step, index) => (
                      <li key={index}>{step}</li>
                    ))}
                  </ul>
                </div>
              )}

              {aiExplanation.microtask && (
                <div className="bg-yellow-100 dark:bg-yellow-800/20 border border-yellow-200 dark:border-yellow-800 rounded-lg p-3">
                  <h5 className="font-medium text-yellow-800 dark:text-yellow-400 mb-1">
                    🎯 Quick Practice Task:
                  </h5>
                  <p className="text-sm text-yellow-700 dark:text-yellow-300">
                    {aiExplanation.microtask}
                  </p>
                </div>
              )}

              {aiExplanation.followUps.length > 0 && (
                <div>
                  <h5 className="font-medium text-purple-800 dark:text-purple-400 mb-2">
                    🤔 Think about this:
                  </h5>
                  <ul className="list-disc list-inside space-y-1 text-sm text-purple-700 dark:text-purple-300">
                    {aiExplanation.followUps.map((question, index) => (
                      <li key={index}>{question}</li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          </div>
        )}

        {/* Navigation */}
        {showExplanation && (
          <div className="flex justify-end">
            <button
              onClick={handleNextQuestion}
              className="flex items-center space-x-2 bg-gradient-to-r from-cyan-500 to-purple-500 text-white px-6 py-3 rounded-xl font-semibold hover:from-cyan-400 hover:to-purple-400 transition-all duration-300"
            >
              <span>
                {questionsAnswered >= maxQuestions - 1 ? 'Complete Quiz' : 'Next Question'}
              </span>
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default AdaptiveQuizEngine;