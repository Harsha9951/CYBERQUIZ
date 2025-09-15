import React, { useState, useEffect } from 'react';
import { 
  MessageSquare, 
  Filter, 
  Download, 
  Eye, 
  CheckCircle, 
  Clock, 
  AlertTriangle,
  Bug,
  Lightbulb,
  User,
  Calendar
} from 'lucide-react';

interface FeedbackItem {
  id: string;
  sentiment: 'happy' | 'neutral' | 'angry';
  feedbackType: 'general' | 'bug' | 'suggestion';
  message: string;
  submittedBy: string;
  userName: string;
  timestamp: Date;
  status: 'pending' | 'reviewed' | 'resolved';
  priority: 'low' | 'medium' | 'high';
}

const AdminFeedback: React.FC = () => {
  const [feedbackList, setFeedbackList] = useState<FeedbackItem[]>([]);
  const [filter, setFilter] = useState<'all' | 'happy' | 'neutral' | 'angry'>('all');
  const [typeFilter, setTypeFilter] = useState<'all' | 'general' | 'bug' | 'suggestion'>('all');
  const [statusFilter, setStatusFilter] = useState<'all' | 'pending' | 'reviewed' | 'resolved'>('all');
  const [selectedFeedback, setSelectedFeedback] = useState<FeedbackItem | null>(null);

  // Mock feedback data
  useEffect(() => {
    const mockFeedback: FeedbackItem[] = [
      {
        id: '1',
        sentiment: 'angry',
        feedbackType: 'bug',
        message: 'The quiz timer stops working when I switch tabs. This is really frustrating because I lose my progress and have to start over.',
        submittedBy: 'john.doe@example.com',
        userName: 'John Doe',
        timestamp: new Date(Date.now() - 2 * 60 * 60 * 1000), // 2 hours ago
        status: 'pending',
        priority: 'high'
      },
      {
        id: '2',
        sentiment: 'happy',
        feedbackType: 'general',
        message: 'I love the new scenario-based training! It really helps me understand how to identify phishing emails in real situations.',
        submittedBy: 'sarah.wilson@example.com',
        userName: 'Sarah Wilson',
        timestamp: new Date(Date.now() - 5 * 60 * 60 * 1000), // 5 hours ago
        status: 'reviewed',
        priority: 'low'
      },
      {
        id: '3',
        sentiment: 'neutral',
        feedbackType: 'suggestion',
        message: 'Could you add more questions about mobile security? I think that would be really valuable for the current threat landscape.',
        submittedBy: 'Anonymous',
        userName: 'Anonymous User',
        timestamp: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000), // 1 day ago
        status: 'pending',
        priority: 'medium'
      },
      {
        id: '4',
        sentiment: 'angry',
        feedbackType: 'general',
        message: 'The leaderboard seems unfair. Some users have way too many points compared to others. Are you sure the scoring system is working correctly?',
        submittedBy: 'mike.chen@example.com',
        userName: 'Mike Chen',
        timestamp: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000), // 2 days ago
        status: 'resolved',
        priority: 'high'
      },
      {
        id: '5',
        sentiment: 'happy',
        feedbackType: 'suggestion',
        message: 'The badge system is great! Maybe you could add team challenges where groups can compete together?',
        submittedBy: 'emma.taylor@example.com',
        userName: 'Emma Taylor',
        timestamp: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000), // 3 days ago
        status: 'reviewed',
        priority: 'low'
      }
    ];
    setFeedbackList(mockFeedback);
  }, []);

  const getSentimentIcon = (sentiment: string) => {
    switch (sentiment) {
      case 'happy': return '😊';
      case 'neutral': return '😐';
      case 'angry': return '😠';
      default: return '😐';
    }
  };

  const getSentimentColor = (sentiment: string) => {
    switch (sentiment) {
      case 'happy': return 'text-green-400 bg-green-100 dark:bg-green-800/20';
      case 'neutral': return 'text-yellow-400 bg-yellow-100 dark:bg-yellow-800/20';
      case 'angry': return 'text-red-400 bg-red-100 dark:bg-red-800/20';
      default: return 'text-gray-400 bg-gray-100 dark:bg-gray-800/20';
    }
  };

  const getTypeIcon = (type: string) => {
    switch (type) {
      case 'bug': return <Bug className="h-4 w-4" />;
      case 'suggestion': return <Lightbulb className="h-4 w-4" />;
      default: return <MessageSquare className="h-4 w-4" />;
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'resolved': return <CheckCircle className="h-4 w-4 text-green-400" />;
      case 'reviewed': return <Eye className="h-4 w-4 text-blue-400" />;
      default: return <Clock className="h-4 w-4 text-yellow-400" />;
    }
  };

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'high': return 'border-l-red-500';
      case 'medium': return 'border-l-yellow-500';
      default: return 'border-l-green-500';
    }
  };

  const filteredFeedback = feedbackList.filter(feedback => {
    const sentimentMatch = filter === 'all' || feedback.sentiment === filter;
    const typeMatch = typeFilter === 'all' || feedback.feedbackType === typeFilter;
    const statusMatch = statusFilter === 'all' || feedback.status === statusFilter;
    return sentimentMatch && typeMatch && statusMatch;
  });

  const updateStatus = (id: string, newStatus: 'pending' | 'reviewed' | 'resolved') => {
    setFeedbackList(prev => 
      prev.map(item => 
        item.id === id ? { ...item, status: newStatus } : item
      )
    );
  };

  const formatTimeAgo = (date: Date) => {
    const now = new Date();
    const diffInHours = Math.floor((now.getTime() - date.getTime()) / (1000 * 60 * 60));
    
    if (diffInHours < 1) return 'Just now';
    if (diffInHours < 24) return `${diffInHours}h ago`;
    const diffInDays = Math.floor(diffInHours / 24);
    return `${diffInDays}d ago`;
  };

  const stats = {
    total: feedbackList.length,
    pending: feedbackList.filter(f => f.status === 'pending').length,
    highPriority: feedbackList.filter(f => f.priority === 'high').length,
    bugs: feedbackList.filter(f => f.feedbackType === 'bug').length
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">
            📥 Feedback Dashboard
          </h1>
          <p className="text-gray-600 dark:text-gray-400">
            Monitor and respond to user feedback and bug reports
          </p>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <div className="bg-white dark:bg-gray-800 rounded-xl p-6 border border-gray-200 dark:border-gray-700">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600 dark:text-gray-400">Total Feedback</p>
                <p className="text-2xl font-bold text-gray-900 dark:text-white">{stats.total}</p>
              </div>
              <MessageSquare className="h-8 w-8 text-blue-400" />
            </div>
          </div>
          <div className="bg-white dark:bg-gray-800 rounded-xl p-6 border border-gray-200 dark:border-gray-700">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600 dark:text-gray-400">Pending</p>
                <p className="text-2xl font-bold text-gray-900 dark:text-white">{stats.pending}</p>
              </div>
              <Clock className="h-8 w-8 text-yellow-400" />
            </div>
          </div>
          <div className="bg-white dark:bg-gray-800 rounded-xl p-6 border border-gray-200 dark:border-gray-700">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600 dark:text-gray-400">High Priority</p>
                <p className="text-2xl font-bold text-gray-900 dark:text-white">{stats.highPriority}</p>
              </div>
              <AlertTriangle className="h-8 w-8 text-red-400" />
            </div>
          </div>
          <div className="bg-white dark:bg-gray-800 rounded-xl p-6 border border-gray-200 dark:border-gray-700">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600 dark:text-gray-400">Bug Reports</p>
                <p className="text-2xl font-bold text-gray-900 dark:text-white">{stats.bugs}</p>
              </div>
              <Bug className="h-8 w-8 text-orange-400" />
            </div>
          </div>
        </div>

        {/* Filters */}
        <div className="bg-white dark:bg-gray-800 rounded-xl p-6 border border-gray-200 dark:border-gray-700 mb-6">
          <div className="flex items-center space-x-4 mb-4">
            <Filter className="h-5 w-5 text-gray-400" />
            <span className="font-medium text-gray-900 dark:text-white">Filters</span>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                Sentiment
              </label>
              <select
                value={filter}
                onChange={(e) => setFilter(e.target.value as any)}
                className="w-full px-3 py-2 bg-gray-50 dark:bg-gray-700 border border-gray-300 dark:border-gray-600 rounded-lg text-gray-900 dark:text-white"
              >
                <option value="all">All Sentiments</option>
                <option value="happy">😊 Happy</option>
                <option value="neutral">😐 Neutral</option>
                <option value="angry">😠 Frustrated</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                Type
              </label>
              <select
                value={typeFilter}
                onChange={(e) => setTypeFilter(e.target.value as any)}
                className="w-full px-3 py-2 bg-gray-50 dark:bg-gray-700 border border-gray-300 dark:border-gray-600 rounded-lg text-gray-900 dark:text-white"
              >
                <option value="all">All Types</option>
                <option value="general">General</option>
                <option value="bug">Bug Report</option>
                <option value="suggestion">Suggestion</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                Status
              </label>
              <select
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value as any)}
                className="w-full px-3 py-2 bg-gray-50 dark:bg-gray-700 border border-gray-300 dark:border-gray-600 rounded-lg text-gray-900 dark:text-white"
              >
                <option value="all">All Status</option>
                <option value="pending">Pending</option>
                <option value="reviewed">Reviewed</option>
                <option value="resolved">Resolved</option>
              </select>
            </div>
            <div className="flex items-end">
              <button className="w-full bg-cyan-500 text-white px-4 py-2 rounded-lg hover:bg-cyan-400 transition-colors flex items-center justify-center space-x-2">
                <Download className="h-4 w-4" />
                <span>Export CSV</span>
              </button>
            </div>
          </div>
        </div>

        {/* Feedback List */}
        <div className="space-y-4">
          {filteredFeedback.map((feedback) => (
            <div
              key={feedback.id}
              className={`bg-white dark:bg-gray-800 rounded-xl p-6 border-l-4 ${getPriorityColor(feedback.priority)} border-t border-r border-b border-gray-200 dark:border-gray-700 hover:shadow-lg transition-all duration-300`}
            >
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-center space-x-4">
                  <div className={`px-3 py-1 rounded-full text-sm font-medium ${getSentimentColor(feedback.sentiment)}`}>
                    {getSentimentIcon(feedback.sentiment)} {feedback.sentiment}
                  </div>
                  <div className="flex items-center space-x-2 text-gray-600 dark:text-gray-400">
                    {getTypeIcon(feedback.feedbackType)}
                    <span className="text-sm capitalize">{feedback.feedbackType}</span>
                  </div>
                  <div className="flex items-center space-x-2 text-gray-600 dark:text-gray-400">
                    {getStatusIcon(feedback.status)}
                    <span className="text-sm capitalize">{feedback.status}</span>
                  </div>
                </div>
                <div className="text-sm text-gray-500 dark:text-gray-400">
                  {formatTimeAgo(feedback.timestamp)}
                </div>
              </div>

              <p className="text-gray-900 dark:text-white mb-4 leading-relaxed">
                {feedback.message}
              </p>

              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-2 text-sm text-gray-600 dark:text-gray-400">
                  <User className="h-4 w-4" />
                  <span>{feedback.userName}</span>
                  <span>•</span>
                  <Calendar className="h-4 w-4" />
                  <span>{feedback.timestamp.toLocaleDateString()}</span>
                </div>
                <div className="flex items-center space-x-2">
                  {feedback.status === 'pending' && (
                    <button
                      onClick={() => updateStatus(feedback.id, 'reviewed')}
                      className="px-3 py-1 bg-blue-500 text-white rounded-lg hover:bg-blue-400 transition-colors text-sm"
                    >
                      Mark Reviewed
                    </button>
                  )}
                  {feedback.status === 'reviewed' && (
                    <button
                      onClick={() => updateStatus(feedback.id, 'resolved')}
                      className="px-3 py-1 bg-green-500 text-white rounded-lg hover:bg-green-400 transition-colors text-sm"
                    >
                      Mark Resolved
                    </button>
                  )}
                  <button
                    onClick={() => setSelectedFeedback(feedback)}
                    className="px-3 py-1 border border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors text-sm"
                  >
                    View Details
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {filteredFeedback.length === 0 && (
          <div className="text-center py-12">
            <MessageSquare className="h-12 w-12 text-gray-400 mx-auto mb-4" />
            <p className="text-gray-500 dark:text-gray-400">
              No feedback matches your current filters.
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

export default AdminFeedback;