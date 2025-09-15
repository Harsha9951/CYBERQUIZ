import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  MessageSquare, 
  Send, 
  User, 
  UserX, 
  CheckCircle,
  AlertTriangle,
  Bug,
  Lightbulb
} from 'lucide-react';
import { useApp } from '../context/AppContext';

const Feedback: React.FC = () => {
  const { user } = useApp();
  const navigate = useNavigate();
  const [sentiment, setSentiment] = useState<'happy' | 'neutral' | 'angry'>('neutral');
  const [feedbackType, setFeedbackType] = useState<'general' | 'bug' | 'suggestion'>('general');
  const [message, setMessage] = useState('');
  const [isAnonymous, setIsAnonymous] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const sentimentOptions = [
    { value: 'happy', emoji: '😊', label: 'Happy', color: 'text-green-400' },
    { value: 'neutral', emoji: '😐', label: 'Neutral', color: 'text-yellow-400' },
    { value: 'angry', emoji: '😠', label: 'Frustrated', color: 'text-red-400' }
  ];

  const feedbackTypes = [
    { value: 'general', icon: MessageSquare, label: 'General Feedback', color: 'text-blue-400' },
    { value: 'bug', icon: Bug, label: 'Bug Report', color: 'text-red-400' },
    { value: 'suggestion', icon: Lightbulb, label: 'Suggestion', color: 'text-green-400' }
  ];

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!message.trim()) return;

    setIsSubmitting(true);

    // Simulate API call - in real app, this would save to database
    const feedbackData = {
      id: Date.now().toString(),
      sentiment,
      feedbackType,
      message: message.trim(),
      submittedBy: isAnonymous ? 'Anonymous' : user?.email || 'Anonymous',
      userName: isAnonymous ? 'Anonymous User' : user?.name || 'Anonymous User',
      timestamp: new Date(),
      status: 'pending',
      priority: sentiment === 'angry' ? 'high' : feedbackType === 'bug' ? 'medium' : 'low'
    };

    // Mock delay
    await new Promise(resolve => setTimeout(resolve, 1000));

    console.log('Feedback submitted:', feedbackData);
    
    setSubmitted(true);
    setMessage('');
    setIsSubmitting(false);

    // Reset form after 3 seconds
    setTimeout(() => {
      setSubmitted(false);
    }, 3000);
  };

  if (submitted) {
    return (
      <div className="min-h-screen bg-gray-50 dark:bg-gray-900 py-8">
        <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white dark:bg-gray-800 rounded-2xl p-8 border border-gray-200 dark:border-gray-700 text-center">
            <CheckCircle className="h-16 w-16 text-green-400 mx-auto mb-4" />
            <h1 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">
              Thank You for Your Feedback!
            </h1>
            <p className="text-gray-600 dark:text-gray-400 mb-6">
              Your feedback has been submitted successfully. We appreciate your input and will review it shortly.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button
                onClick={() => navigate('/dashboard')}
                className="bg-gradient-to-r from-cyan-500 to-purple-500 text-white px-6 py-3 rounded-xl font-semibold hover:from-cyan-400 hover:to-purple-400 transition-all duration-300"
              >
                Back to Dashboard
              </button>
              <button
                onClick={() => setSubmitted(false)}
                className="border-2 border-cyan-400 text-cyan-400 px-6 py-3 rounded-xl font-semibold hover:bg-cyan-400 hover:text-white transition-all duration-300"
              >
                Submit Another
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 py-8">
      <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">
            📝 Share Your Feedback
          </h1>
          <p className="text-gray-600 dark:text-gray-400">
            Help us improve the Cyber Awareness Quiz Portal. Your feedback is valuable to us!
          </p>
        </div>

        <form onSubmit={handleSubmit} className="bg-white dark:bg-gray-800 rounded-2xl p-8 border border-gray-200 dark:border-gray-700 space-y-6">
          {/* Feedback Type */}
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-3">
              What type of feedback is this?
            </label>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              {feedbackTypes.map((type) => {
                const Icon = type.icon;
                return (
                  <button
                    key={type.value}
                    type="button"
                    onClick={() => setFeedbackType(type.value as any)}
                    className={`p-4 rounded-xl border-2 transition-all duration-300 ${
                      feedbackType === type.value
                        ? 'border-cyan-400 bg-cyan-50 dark:bg-cyan-800/20'
                        : 'border-gray-200 dark:border-gray-700 hover:border-cyan-400'
                    }`}
                  >
                    <Icon className={`h-6 w-6 mx-auto mb-2 ${type.color}`} />
                    <span className="text-sm font-medium text-gray-900 dark:text-white">
                      {type.label}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Sentiment */}
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-3">
              How do you feel about your experience?
            </label>
            <div className="flex justify-center space-x-8">
              {sentimentOptions.map((option) => (
                <button
                  key={option.value}
                  type="button"
                  onClick={() => setSentiment(option.value as any)}
                  className={`flex flex-col items-center p-4 rounded-xl transition-all duration-300 ${
                    sentiment === option.value
                      ? 'scale-110 bg-gray-100 dark:bg-gray-700'
                      : 'hover:scale-105 opacity-70'
                  }`}
                >
                  <span className="text-4xl mb-2">{option.emoji}</span>
                  <span className={`text-sm font-medium ${option.color}`}>
                    {option.label}
                  </span>
                </button>
              ))}
            </div>
          </div>

          {/* Message */}
          <div>
            <label htmlFor="message" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
              Your Message
            </label>
            <textarea
              id="message"
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              rows={6}
              className="w-full px-4 py-3 bg-gray-50 dark:bg-gray-700 border border-gray-300 dark:border-gray-600 rounded-xl text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 focus:border-cyan-400 focus:ring-2 focus:ring-cyan-400/20 transition-all duration-300 resize-none"
              placeholder={
                feedbackType === 'bug' 
                  ? "Please describe the bug you encountered, including steps to reproduce it..."
                  : feedbackType === 'suggestion'
                  ? "What feature or improvement would you like to see?"
                  : "Tell us about your experience with the quiz portal..."
              }
              required
            />
          </div>

          {/* Anonymous Option */}
          <div className="flex items-center space-x-3">
            <input
              type="checkbox"
              id="anonymous"
              checked={isAnonymous}
              onChange={(e) => setIsAnonymous(e.target.checked)}
              className="w-4 h-4 text-cyan-400 bg-gray-100 dark:bg-gray-700 border-gray-300 dark:border-gray-600 rounded focus:ring-cyan-400 focus:ring-2"
            />
            <label htmlFor="anonymous" className="flex items-center text-sm text-gray-700 dark:text-gray-300">
              {isAnonymous ? <UserX className="h-4 w-4 mr-2" /> : <User className="h-4 w-4 mr-2" />}
              Submit anonymously
            </label>
          </div>

          {/* Priority Alert */}
          {(sentiment === 'angry' || feedbackType === 'bug') && (
            <div className="bg-orange-50 dark:bg-orange-800/20 border border-orange-200 dark:border-orange-800 rounded-xl p-4">
              <div className="flex items-center space-x-2">
                <AlertTriangle className="h-5 w-5 text-orange-500" />
                <span className="text-sm font-medium text-orange-800 dark:text-orange-300">
                  High Priority: This feedback will be reviewed immediately by our team.
                </span>
              </div>
            </div>
          )}

          {/* Submit Button */}
          <button
            type="submit"
            disabled={isSubmitting || !message.trim()}
            className="w-full bg-gradient-to-r from-cyan-500 to-purple-500 text-white py-3 rounded-xl font-semibold hover:from-cyan-400 hover:to-purple-400 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center space-x-2"
          >
            {isSubmitting ? (
              <>
                <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white"></div>
                <span>Submitting...</span>
              </>
            ) : (
              <>
                <Send className="h-5 w-5" />
                <span>Submit Feedback</span>
              </>
            )}
          </button>
        </form>

        {/* Help Text */}
        <div className="mt-6 text-center text-sm text-gray-500 dark:text-gray-400">
          Your feedback helps us create a better learning experience for everyone.
          <br />
          We typically respond to feedback within 24-48 hours.
        </div>
      </div>
    </div>
  );
};

export default Feedback;