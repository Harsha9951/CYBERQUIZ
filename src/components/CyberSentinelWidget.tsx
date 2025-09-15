import React, { useState, useEffect } from 'react';
import { Brain, Zap, Target, TrendingUp } from 'lucide-react';
import CyberSentinelCore from './CyberSentinelCore';
import { useApp } from '../context/AppContext';

interface CyberSentinelWidgetProps {
  className?: string;
  size?: 'small' | 'medium' | 'large';
}

const CyberSentinelWidget: React.FC<CyberSentinelWidgetProps> = ({
  className = '',
  size = 'medium'
}) => {
  const { user } = useApp();
  const [coreState, setCoreState] = useState<'idle' | 'correct' | 'wrong' | 'collab' | 'thinking'>('idle');
  const [lastQuizResult, setLastQuizResult] = useState<boolean | null>(null);

  // Listen for quiz events (in a real app, this would come from quiz context)
  useEffect(() => {
    const handleQuizEvent = (event: CustomEvent) => {
      const { type, result } = event.detail;
      
      switch (type) {
        case 'answer_selected':
          setCoreState('thinking');
          setTimeout(() => {
            setCoreState(result ? 'correct' : 'wrong');
            setLastQuizResult(result);
            setTimeout(() => setCoreState('idle'), 3000);
          }, 1000);
          break;
        case 'group_study_joined':
          setCoreState('collab');
          break;
        case 'group_study_left':
          setCoreState('idle');
          break;
        default:
          setCoreState('idle');
      }
    };

    window.addEventListener('cybercore:event', handleQuizEvent as EventListener);
    return () => window.removeEventListener('cybercore:event', handleQuizEvent as EventListener);
  }, []);

  if (!user) return null;

  const sizeClasses = {
    small: 'h-32 w-32',
    medium: 'h-48 w-48',
    large: 'h-64 w-64'
  };

  const evolution = Math.min(Math.floor(user.xp / 500), 10);
  const evolutionStages = [
    'Dormant Core',
    'Awakening',
    'Basic Sentinel',
    'Enhanced Guardian',
    'Advanced Protector',
    'Elite Defender',
    'Master Guardian',
    'Cyber Sage',
    'Digital Oracle',
    'Quantum Sentinel',
    'Transcendent Core'
  ];

  return (
    <div className={`bg-white dark:bg-gray-800 rounded-2xl p-6 border border-gray-200 dark:border-gray-700 ${className}`}>
      {/* Header */}
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center space-x-3">
          <div className="bg-gradient-to-r from-cyan-500 to-purple-500 w-8 h-8 rounded-lg flex items-center justify-center">
            <Brain className="h-4 w-4 text-white" />
          </div>
          <div>
            <h3 className="font-semibold text-gray-900 dark:text-white">
              Cyber Sentinel AI
            </h3>
            <p className="text-sm text-gray-600 dark:text-gray-400">
              {evolutionStages[evolution]}
            </p>
          </div>
        </div>
        
        <div className="text-right">
          <div className="text-sm font-medium text-cyan-400">
            Evolution {evolution}/10
          </div>
          <div className="text-xs text-gray-500 dark:text-gray-400">
            {user.xp % 500}/500 XP
          </div>
        </div>
      </div>

      {/* 3D Core */}
      <div className={`relative mx-auto ${sizeClasses[size]} mb-4`}>
        <CyberSentinelCore
          quizState={coreState}
          userLevel={user.level}
          xp={user.xp}
          streak={user.streak}
          className="w-full h-full"
        />
      </div>

      {/* Core Stats */}
      <div className="grid grid-cols-2 gap-4 mb-4">
        <div className="bg-gray-50 dark:bg-gray-700/50 rounded-lg p-3 text-center">
          <Zap className="h-4 w-4 text-yellow-400 mx-auto mb-1" />
          <div className="text-sm font-medium text-gray-900 dark:text-white">
            Energy Level
          </div>
          <div className="text-xs text-gray-600 dark:text-gray-400">
            {Math.min(100, Math.floor((user.xp / 3000) * 100))}%
          </div>
        </div>
        <div className="bg-gray-50 dark:bg-gray-700/50 rounded-lg p-3 text-center">
          <Target className="h-4 w-4 text-cyan-400 mx-auto mb-1" />
          <div className="text-sm font-medium text-gray-900 dark:text-white">
            Accuracy
          </div>
          <div className="text-xs text-gray-600 dark:text-gray-400">
            {user.abilityScore ? Math.round(((user.abilityScore - 800) / 2000) * 100) : 75}%
          </div>
        </div>
      </div>

      {/* Evolution Progress */}
      <div className="mb-4">
        <div className="flex justify-between text-xs mb-2">
          <span className="text-gray-600 dark:text-gray-400">Next Evolution</span>
          <span className="text-gray-600 dark:text-gray-400">
            {500 - (user.xp % 500)} XP needed
          </span>
        </div>
        <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2">
          <div
            className="bg-gradient-to-r from-cyan-500 to-purple-500 h-2 rounded-full transition-all duration-500"
            style={{ width: `${((user.xp % 500) / 500) * 100}%` }}
          ></div>
        </div>
      </div>

      {/* Core Status */}
      <div className="text-center">
        <div className={`inline-flex items-center space-x-2 px-3 py-2 rounded-full text-sm font-medium ${
          coreState === 'correct' ? 'bg-green-100 text-green-800 dark:bg-green-800/20 dark:text-green-400' :
          coreState === 'wrong' ? 'bg-red-100 text-red-800 dark:bg-red-800/20 dark:text-red-400' :
          coreState === 'thinking' ? 'bg-orange-100 text-orange-800 dark:bg-orange-800/20 dark:text-orange-400' :
          coreState === 'collab' ? 'bg-purple-100 text-purple-800 dark:bg-purple-800/20 dark:text-purple-400' :
          'bg-cyan-100 text-cyan-800 dark:bg-cyan-800/20 dark:text-cyan-400'
        }`}>
          <div className={`w-2 h-2 rounded-full ${
            coreState === 'correct' ? 'bg-green-500' :
            coreState === 'wrong' ? 'bg-red-500' :
            coreState === 'thinking' ? 'bg-orange-500 animate-pulse' :
            coreState === 'collab' ? 'bg-purple-500' :
            'bg-cyan-500'
          }`}></div>
          <span className="capitalize">
            {coreState === 'idle' ? 'Monitoring' : 
             coreState === 'thinking' ? 'Analyzing' :
             coreState === 'collab' ? 'Collaborating' :
             coreState}
          </span>
        </div>
      </div>

      {/* Interactive Hints */}
      <div className="mt-4 text-center">
        <p className="text-xs text-gray-500 dark:text-gray-400">
          {coreState === 'idle' && 'Your AI companion awaits your next challenge'}
          {coreState === 'thinking' && 'Processing your response...'}
          {coreState === 'correct' && '🎉 Excellent work! Core energy increased'}
          {coreState === 'wrong' && '💡 Learning opportunity detected'}
          {coreState === 'collab' && '🤝 Synchronized with study group'}
        </p>
      </div>
    </div>
  );
};

export default CyberSentinelWidget;