import React from 'react';
import { Shield, TrendingUp, TrendingDown, AlertTriangle, CheckCircle, Target, Brain } from 'lucide-react';
import { CyberRiskProfile as CyberRiskProfileType } from '../types';

interface CyberRiskProfileProps {
  profile: CyberRiskProfileType;
  className?: string;
}

const CyberRiskProfile: React.FC<CyberRiskProfileProps> = ({ profile, className = '' }) => {
  const getRiskColor = (risk: string) => {
    switch (risk) {
      case 'low': return 'text-green-400 bg-green-100 dark:bg-green-800/20';
      case 'medium': return 'text-yellow-400 bg-yellow-100 dark:bg-yellow-800/20';
      case 'high': return 'text-red-400 bg-red-100 dark:bg-red-800/20';
      default: return 'text-gray-400 bg-gray-100 dark:bg-gray-800/20';
    }
  };

  const getRiskIcon = (risk: string) => {
    switch (risk) {
      case 'low': return <CheckCircle className="h-5 w-5" />;
      case 'medium': return <AlertTriangle className="h-5 w-5" />;
      case 'high': return <AlertTriangle className="h-5 w-5" />;
      default: return <Shield className="h-5 w-5" />;
    }
  };

  const getScoreColor = (score: number) => {
    if (score >= 80) return 'text-green-500';
    if (score >= 60) return 'text-yellow-500';
    return 'text-red-500';
  };

  return (
    <div className={`bg-white dark:bg-gray-800 rounded-2xl p-6 border border-gray-200 dark:border-gray-700 ${className}`}>
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center space-x-3">
          <div className="bg-gradient-to-r from-cyan-500 to-purple-500 w-10 h-10 rounded-xl flex items-center justify-center">
            <Brain className="h-5 w-5 text-white" />
          </div>
          <div>
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
              Cyber Risk Profile
            </h3>
            <p className="text-sm text-gray-600 dark:text-gray-400">
              AI-generated security assessment
            </p>
          </div>
        </div>
        
        <div className={`flex items-center space-x-2 px-3 py-2 rounded-full ${getRiskColor(profile.overallRisk)}`}>
          {getRiskIcon(profile.overallRisk)}
          <span className="font-semibold capitalize">{profile.overallRisk} Risk</span>
        </div>
      </div>

      {/* Category Scores */}
      <div className="mb-6">
        <h4 className="font-medium text-gray-900 dark:text-white mb-4">Security Knowledge Areas</h4>
        <div className="space-y-3">
          {Object.entries(profile.categoryScores).map(([category, score]) => (
            <div key={category} className="flex items-center justify-between">
              <span className="text-sm text-gray-700 dark:text-gray-300">{category}</span>
              <div className="flex items-center space-x-3">
                <div className="w-24 bg-gray-200 dark:bg-gray-700 rounded-full h-2">
                  <div
                    className={`h-2 rounded-full transition-all duration-500 ${
                      score >= 80 ? 'bg-green-500' : score >= 60 ? 'bg-yellow-500' : 'bg-red-500'
                    }`}
                    style={{ width: `${score}%` }}
                  ></div>
                </div>
                <span className={`text-sm font-medium ${getScoreColor(score)}`}>
                  {Math.round(score)}%
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Strengths and Weaknesses */}
      <div className="grid md:grid-cols-2 gap-6 mb-6">
        {/* Strengths */}
        <div>
          <div className="flex items-center space-x-2 mb-3">
            <TrendingUp className="h-4 w-4 text-green-500" />
            <h4 className="font-medium text-gray-900 dark:text-white">Strengths</h4>
          </div>
          {profile.strengths.length > 0 ? (
            <div className="space-y-2">
              {profile.strengths.map((strength, index) => (
                <div key={index} className="flex items-center space-x-2">
                  <CheckCircle className="h-3 w-3 text-green-500 flex-shrink-0" />
                  <span className="text-sm text-gray-700 dark:text-gray-300">{strength}</span>
                </div>
              ))}
            </div>
          ) : (
            <p className="text-sm text-gray-500 dark:text-gray-400">
              Complete more quizzes to identify your strengths
            </p>
          )}
        </div>

        {/* Weaknesses */}
        <div>
          <div className="flex items-center space-x-2 mb-3">
            <TrendingDown className="h-4 w-4 text-red-500" />
            <h4 className="font-medium text-gray-900 dark:text-white">Areas to Improve</h4>
          </div>
          {profile.weaknesses.length > 0 ? (
            <div className="space-y-2">
              {profile.weaknesses.map((weakness, index) => (
                <div key={index} className="flex items-center space-x-2">
                  <Target className="h-3 w-3 text-red-500 flex-shrink-0" />
                  <span className="text-sm text-gray-700 dark:text-gray-300">{weakness}</span>
                </div>
              ))}
            </div>
          ) : (
            <p className="text-sm text-green-600 dark:text-green-400">
              Great job! No major weaknesses identified.
            </p>
          )}
        </div>
      </div>

      {/* Recommendations */}
      <div>
        <h4 className="font-medium text-gray-900 dark:text-white mb-3">
          🎯 Personalized Recommendations
        </h4>
        <div className="space-y-2">
          {profile.recommendations.map((recommendation, index) => (
            <div key={index} className="bg-blue-50 dark:bg-blue-800/20 border border-blue-200 dark:border-blue-800 rounded-lg p-3">
              <p className="text-sm text-blue-800 dark:text-blue-300">
                {recommendation}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* Last Updated */}
      <div className="mt-4 pt-4 border-t border-gray-200 dark:border-gray-700">
        <p className="text-xs text-gray-500 dark:text-gray-400 text-center">
          Last updated: {profile.lastUpdated.toLocaleDateString()}
        </p>
      </div>
    </div>
  );
};

export default CyberRiskProfile;