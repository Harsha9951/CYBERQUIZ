import React, { useState, useEffect } from 'react';
import * as Y from 'yjs';
import { Play, Users, Trophy, Clock, CheckCircle, XCircle } from 'lucide-react';
import { User } from '../types';
import { cybersecurityQuestions } from '../data/quizQuestions';

interface QuizState {
  isActive: boolean;
  currentQuestion: number;
  startTime: number;
  hostId: string;
  selectedQuestions: string[];
}

interface UserAnswer {
  userId: string;
  userName: string;
  answer: number;
  timestamp: number;
  isCorrect: boolean;
}

interface CollaborativeQuizProps {
  doc: Y.Doc;
  user: User;
  className?: string;
}

const CollaborativeQuiz: React.FC<CollaborativeQuizProps> = ({
  doc,
  user,
  className = '',
}) => {
  const [quizState, setQuizState] = useState<QuizState>({
    isActive: false,
    currentQuestion: 0,
    startTime: 0,
    hostId: '',
    selectedQuestions: [],
  });
  const [userAnswers, setUserAnswers] = useState<UserAnswer[]>([]);
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [showResults, setShowResults] = useState(false);

  const quizStateMap = doc.getMap<any>('quizState');
  const answersArray = doc.getArray<UserAnswer>('quizAnswers');

  useEffect(() => {
    const updateQuizState = () => {
      const state = quizStateMap.get('current');
      if (state) {
        setQuizState(state);
      }
    };

    const updateAnswers = () => {
      setUserAnswers(answersArray.toArray());
    };

    quizStateMap.observe(updateQuizState);
    answersArray.observe(updateAnswers);
    
    updateQuizState();
    updateAnswers();

    return () => {
      quizStateMap.unobserve(updateQuizState);
      answersArray.unobserve(updateAnswers);
    };
  }, [quizStateMap, answersArray]);

  const startQuiz = () => {
    // Select 5 random questions
    const shuffled = [...cybersecurityQuestions].sort(() => 0.5 - Math.random());
    const selected = shuffled.slice(0, 5).map(q => q.id);

    const newState: QuizState = {
      isActive: true,
      currentQuestion: 0,
      startTime: Date.now(),
      hostId: user.id,
      selectedQuestions: selected,
    };

    quizStateMap.set('current', newState);
    // Clear previous answers
    answersArray.delete(0, answersArray.length);
    setSelectedAnswer(null);
    setShowResults(false);
  };

  const submitAnswer = (answerIndex: number) => {
    if (!quizState.isActive || selectedAnswer !== null) return;

    const currentQ = getCurrentQuestion();
    if (!currentQ) return;

    const answer: UserAnswer = {
      userId: user.id,
      userName: user.name,
      answer: answerIndex,
      timestamp: Date.now(),
      isCorrect: answerIndex === currentQ.correctAnswer,
    };

    answersArray.push([answer]);
    setSelectedAnswer(answerIndex);
  };

  const nextQuestion = () => {
    if (quizState.hostId !== user.id) return;

    const newState = {
      ...quizState,
      currentQuestion: quizState.currentQuestion + 1,
    };

    if (newState.currentQuestion >= quizState.selectedQuestions.length) {
      newState.isActive = false;
      setShowResults(true);
    }

    quizStateMap.set('current', newState);
    setSelectedAnswer(null);
  };

  const getCurrentQuestion = () => {
    if (!quizState.selectedQuestions[quizState.currentQuestion]) return null;
    return cybersecurityQuestions.find(q => q.id === quizState.selectedQuestions[quizState.currentQuestion]);
  };

  const getCurrentQuestionAnswers = () => {
    return userAnswers.filter(answer => 
      // Answers for current question (based on timing and question index)
      answer.timestamp > quizState.startTime
    );
  };

  const getTeamScore = () => {
    const correctAnswers = userAnswers.filter(answer => answer.isCorrect).length;
    const totalAnswers = userAnswers.length;
    return totalAnswers > 0 ? Math.round((correctAnswers / totalAnswers) * 100) : 0;
  };

  const currentQuestion = getCurrentQuestion();
  const currentAnswers = getCurrentQuestionAnswers();
  const isHost = quizState.hostId === user.id;
  const hasAnswered = currentAnswers.some(a => a.userId === user.id);

  if (!quizState.isActive && !showResults) {
    return (
      <div className={`bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 p-8 text-center ${className}`}>
        <div className="mb-6">
          <Users className="h-16 w-16 text-cyan-400 mx-auto mb-4" />
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">
            Collaborative Quiz
          </h2>
          <p className="text-gray-600 dark:text-gray-400">
            Work together to solve cybersecurity challenges
          </p>
        </div>

        <div className="bg-gray-50 dark:bg-gray-700/50 rounded-xl p-6 mb-6">
          <h3 className="font-semibold text-gray-900 dark:text-white mb-4">How it works:</h3>
          <div className="space-y-2 text-sm text-gray-600 dark:text-gray-400">
            <p>• Everyone answers the same question simultaneously</p>
            <p>• See real-time responses from your team</p>
            <p>• Discuss answers and learn together</p>
            <p>• Track your team's collective score</p>
          </div>
        </div>

        <button
          onClick={startQuiz}
          className="bg-gradient-to-r from-cyan-500 to-purple-500 text-white px-8 py-3 rounded-xl font-semibold hover:from-cyan-400 hover:to-purple-400 transition-all duration-300 flex items-center space-x-2 mx-auto"
        >
          <Play className="h-5 w-5" />
          <span>Start Team Quiz</span>
        </button>
      </div>
    );
  }

  if (showResults) {
    return (
      <div className={`bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 p-8 text-center ${className}`}>
        <Trophy className="h-16 w-16 text-yellow-400 mx-auto mb-4" />
        <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">
          Quiz Complete!
        </h2>
        <div className="text-4xl font-bold text-cyan-400 mb-4">
          {getTeamScore()}%
        </div>
        <p className="text-gray-600 dark:text-gray-400 mb-6">
          Team Score
        </p>
        
        <div className="bg-gray-50 dark:bg-gray-700/50 rounded-xl p-6 mb-6">
          <h3 className="font-semibold text-gray-900 dark:text-white mb-4">Team Performance</h3>
          <div className="space-y-2">
            {Array.from(new Set(userAnswers.map(a => a.userId))).map(userId => {
              const userAnswersCount = userAnswers.filter(a => a.userId === userId);
              const correctCount = userAnswersCount.filter(a => a.isCorrect).length;
              const userName = userAnswersCount[0]?.userName || 'Unknown';
              
              return (
                <div key={userId} className="flex items-center justify-between">
                  <span className="text-gray-900 dark:text-white">{userName}</span>
                  <span className="text-cyan-400 font-semibold">
                    {correctCount}/{userAnswersCount.length}
                  </span>
                </div>
              );
            })}
          </div>
        </div>

        <button
          onClick={startQuiz}
          className="bg-gradient-to-r from-cyan-500 to-purple-500 text-white px-6 py-3 rounded-xl font-semibold hover:from-cyan-400 hover:to-purple-400 transition-all duration-300"
        >
          Start New Quiz
        </button>
      </div>
    );
  }

  if (!currentQuestion) {
    return (
      <div className={`bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 p-8 text-center ${className}`}>
        <p className="text-gray-600 dark:text-gray-400">Loading question...</p>
      </div>
    );
  }

  return (
    <div className={`bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 p-6 ${className}`}>
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center space-x-4">
          <h2 className="text-xl font-semibold text-gray-900 dark:text-white">
            Team Quiz
          </h2>
          <div className="flex items-center space-x-2 text-sm text-gray-600 dark:text-gray-400">
            <Clock className="h-4 w-4" />
            <span>Question {quizState.currentQuestion + 1} of {quizState.selectedQuestions.length}</span>
          </div>
        </div>
        <div className="text-right">
          <div className="text-2xl font-bold text-cyan-400">{getTeamScore()}%</div>
          <div className="text-sm text-gray-600 dark:text-gray-400">Team Score</div>
        </div>
      </div>

      {/* Progress */}
      <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2 mb-6">
        <div
          className="bg-gradient-to-r from-cyan-500 to-purple-500 h-2 rounded-full transition-all duration-300"
          style={{ 
            width: `${((quizState.currentQuestion + 1) / quizState.selectedQuestions.length) * 100}%` 
          }}
        ></div>
      </div>

      {/* Question */}
      <div className="mb-6">
        <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
          {currentQuestion.question}
        </h3>
        
        <div className="space-y-3">
          {currentQuestion.options.map((option, index) => {
            const userAnswersForOption = currentAnswers.filter(a => a.answer === index);
            const isSelected = selectedAnswer === index;
            const isCorrect = index === currentQuestion.correctAnswer;
            
            return (
              <button
                key={index}
                onClick={() => submitAnswer(index)}
                disabled={hasAnswered}
                className={`w-full p-4 text-left rounded-xl border-2 transition-all duration-300 ${
                  isSelected
                    ? isCorrect
                      ? 'border-green-400 bg-green-50 dark:bg-green-800/20'
                      : 'border-red-400 bg-red-50 dark:bg-red-800/20'
                    : hasAnswered && isCorrect
                    ? 'border-green-400 bg-green-50 dark:bg-green-800/20'
                    : 'border-gray-200 dark:border-gray-700 hover:border-cyan-400'
                }`}
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-3">
                    <div className={`w-6 h-6 rounded-full border-2 flex items-center justify-center ${
                      isSelected
                        ? isCorrect
                          ? 'border-green-400 bg-green-400'
                          : 'border-red-400 bg-red-400'
                        : hasAnswered && isCorrect
                        ? 'border-green-400 bg-green-400'
                        : 'border-gray-300'
                    }`}>
                      {hasAnswered && (
                        isSelected
                          ? isCorrect
                            ? <CheckCircle className="h-4 w-4 text-white" />
                            : <XCircle className="h-4 w-4 text-white" />
                          : isCorrect
                          ? <CheckCircle className="h-4 w-4 text-white" />
                          : null
                      )}
                    </div>
                    <span className="font-medium text-gray-900 dark:text-white">{option}</span>
                  </div>
                  
                  {userAnswersForOption.length > 0 && (
                    <div className="flex items-center space-x-1">
                      <Users className="h-4 w-4 text-gray-400" />
                      <span className="text-sm text-gray-600 dark:text-gray-400">
                        {userAnswersForOption.length}
                      </span>
                    </div>
                  )}
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Explanation */}
      {hasAnswered && (
        <div className="bg-blue-50 dark:bg-blue-800/20 border border-blue-200 dark:border-blue-800 rounded-xl p-4 mb-6">
          <h4 className="font-semibold text-blue-800 dark:text-blue-400 mb-2">
            Explanation
          </h4>
          <p className="text-blue-700 dark:text-blue-300">
            {currentQuestion.explanation}
          </p>
        </div>
      )}

      {/* Controls */}
      {isHost && hasAnswered && (
        <div className="flex justify-end">
          <button
            onClick={nextQuestion}
            className="bg-gradient-to-r from-cyan-500 to-purple-500 text-white px-6 py-2 rounded-xl font-semibold hover:from-cyan-400 hover:to-purple-400 transition-all duration-300"
          >
            {quizState.currentQuestion >= quizState.selectedQuestions.length - 1 ? 'Finish Quiz' : 'Next Question'}
          </button>
        </div>
      )}

      {/* Waiting message */}
      {!isHost && hasAnswered && (
        <div className="text-center text-gray-600 dark:text-gray-400">
          Waiting for host to continue...
        </div>
      )}
    </div>
  );
};

export default CollaborativeQuiz;