import React, { useState } from 'react';
import { 
  Wand2, 
  Save, 
  RefreshCw, 
  CheckCircle, 
  AlertCircle,
  BookOpen,
  Target,
  Zap,
  Settings
} from 'lucide-react';

interface GeneratedQuestion {
  id: string;
  question: string;
  options: string[];
  correctAnswer: number;
  explanation: string;
  category: string;
  difficulty: 'easy' | 'medium' | 'hard';
  tags: string[];
}

const QuizGenerator: React.FC = () => {
  const [topic, setTopic] = useState('Phishing');
  const [difficulty, setDifficulty] = useState<'easy' | 'medium' | 'hard'>('medium');
  const [questionType, setQuestionType] = useState<'multiple-choice' | 'true-false'>('multiple-choice');
  const [numQuestions, setNumQuestions] = useState(3);
  const [generated, setGenerated] = useState<GeneratedQuestion[]>([]);
  const [loading, setLoading] = useState(false);
  const [savedQuestions, setSavedQuestions] = useState<string[]>([]);

  const topics = [
    'Phishing',
    'Password Security',
    'Social Engineering',
    'Network Security',
    'Malware',
    'Data Privacy',
    'Mobile Security',
    'Cloud Security',
    'Incident Response',
    'Compliance & Regulations'
  ];

  const generateQuestions = async () => {
    setLoading(true);
    
    // Simulate AI generation with realistic cybersecurity questions
    const questionTemplates = {
      'Phishing': [
        {
          question: `Which of the following is the most reliable way to identify a ${topic.toLowerCase()} email?`,
          options: [
            'Check the sender\'s email address carefully',
            'Look for urgent language and threats',
            'Verify links by hovering before clicking',
            'All of the above'
          ],
          correctAnswer: 3,
          explanation: 'Identifying phishing requires multiple verification steps including checking sender authenticity, recognizing social engineering tactics, and verifying links.',
          tags: ['email-security', 'verification', 'social-engineering']
        },
        {
          question: `What should you do if you receive a suspicious ${topic.toLowerCase()} email?`,
          options: [
            'Click the link to investigate',
            'Forward it to colleagues for their opinion',
            'Report it to IT security and delete it',
            'Reply asking for verification'
          ],
          correctAnswer: 2,
          explanation: 'Suspicious emails should be reported to security teams and deleted without interaction to prevent potential compromise.',
          tags: ['incident-response', 'reporting', 'best-practices']
        },
        {
          question: `Which domain spoofing technique is commonly used in ${topic.toLowerCase()} attacks?`,
          options: [
            'Using similar-looking characters (e.g., "rn" instead of "m")',
            'Adding extra subdomains',
            'Using different top-level domains',
            'All of the above'
          ],
          correctAnswer: 3,
          explanation: 'Attackers use various domain spoofing techniques including character substitution, subdomain manipulation, and alternative TLDs to deceive users.',
          tags: ['domain-spoofing', 'deception', 'visual-tricks']
        }
      ],
      'Password Security': [
        {
          question: `What makes a password strong according to current ${topic.toLowerCase()} best practices?`,
          options: [
            'At least 8 characters with mixed case',
            'At least 12 characters with complexity',
            'Personal information with numbers',
            'Dictionary words with symbols'
          ],
          correctAnswer: 1,
          explanation: 'Modern password security requires at least 12 characters with a mix of uppercase, lowercase, numbers, and symbols for adequate protection.',
          tags: ['password-strength', 'complexity', 'best-practices']
        },
        {
          question: `Why is password reuse dangerous in ${topic.toLowerCase()}?`,
          options: [
            'It\'s harder to remember multiple passwords',
            'One breach can compromise all accounts',
            'It violates company policies',
            'Passwords expire faster'
          ],
          correctAnswer: 1,
          explanation: 'Password reuse creates a single point of failure where one compromised account can lead to widespread account takeover.',
          tags: ['password-reuse', 'credential-stuffing', 'risk-management']
        }
      ],
      'Social Engineering': [
        {
          question: `What is the primary goal of ${topic.toLowerCase()} attacks?`,
          options: [
            'To damage computer systems',
            'To manipulate people into revealing information',
            'To install malware',
            'To disrupt network services'
          ],
          correctAnswer: 1,
          explanation: 'Social engineering primarily targets human psychology to manipulate individuals into divulging confidential information or performing actions that compromise security.',
          tags: ['human-psychology', 'manipulation', 'information-disclosure']
        },
        {
          question: `Which ${topic.toLowerCase()} technique involves creating a fabricated scenario?`,
          options: [
            'Phishing',
            'Pretexting',
            'Baiting',
            'Tailgating'
          ],
          correctAnswer: 1,
          explanation: 'Pretexting involves creating a false scenario or identity to build trust and extract information from the target.',
          tags: ['pretexting', 'deception', 'trust-exploitation']
        }
      ]
    };

    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 2000));

    const templates = questionTemplates[topic as keyof typeof questionTemplates] || questionTemplates['Phishing'];
    const selectedQuestions = templates.slice(0, numQuestions).map((template, index) => ({
      id: `generated-${Date.now()}-${index}`,
      ...template,
      category: topic,
      difficulty
    }));

    setGenerated(selectedQuestions);
    setLoading(false);
  };

  const saveQuestion = async (question: GeneratedQuestion) => {
    // Simulate saving to database
    await new Promise(resolve => setTimeout(resolve, 500));
    setSavedQuestions(prev => [...prev, question.id]);
    
    // In a real app, this would make an API call to save the question
    console.log('Question saved:', question);
  };

  const editQuestion = (id: string, field: string, value: any) => {
    setGenerated(prev => 
      prev.map(q => 
        q.id === id ? { ...q, [field]: value } : q
      )
    );
  };

  const getDifficultyColor = (diff: string) => {
    switch (diff) {
      case 'easy': return 'text-green-400 bg-green-100 dark:bg-green-800/20';
      case 'medium': return 'text-yellow-400 bg-yellow-100 dark:bg-yellow-800/20';
      case 'hard': return 'text-red-400 bg-red-100 dark:bg-red-800/20';
      default: return 'text-gray-400 bg-gray-100 dark:bg-gray-800/20';
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 py-8">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">
            🤖 AI Quiz Generator
          </h1>
          <p className="text-gray-600 dark:text-gray-400">
            Generate cybersecurity quiz questions automatically using AI-powered templates
          </p>
        </div>

        {/* Generation Controls */}
        <div className="bg-white dark:bg-gray-800 rounded-2xl p-6 border border-gray-200 dark:border-gray-700 mb-8">
          <div className="flex items-center space-x-2 mb-6">
            <Settings className="h-5 w-5 text-cyan-400" />
            <h2 className="text-xl font-semibold text-gray-900 dark:text-white">
              Generation Settings
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                Topic/Category
              </label>
              <select
                value={topic}
                onChange={(e) => setTopic(e.target.value)}
                className="w-full px-3 py-2 bg-gray-50 dark:bg-gray-700 border border-gray-300 dark:border-gray-600 rounded-lg text-gray-900 dark:text-white focus:border-cyan-400 focus:ring-2 focus:ring-cyan-400/20"
              >
                {topics.map(t => (
                  <option key={t} value={t}>{t}</option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                Difficulty Level
              </label>
              <select
                value={difficulty}
                onChange={(e) => setDifficulty(e.target.value as any)}
                className="w-full px-3 py-2 bg-gray-50 dark:bg-gray-700 border border-gray-300 dark:border-gray-600 rounded-lg text-gray-900 dark:text-white focus:border-cyan-400 focus:ring-2 focus:ring-cyan-400/20"
              >
                <option value="easy">Easy</option>
                <option value="medium">Medium</option>
                <option value="hard">Hard</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                Question Type
              </label>
              <select
                value={questionType}
                onChange={(e) => setQuestionType(e.target.value as any)}
                className="w-full px-3 py-2 bg-gray-50 dark:bg-gray-700 border border-gray-300 dark:border-gray-600 rounded-lg text-gray-900 dark:text-white focus:border-cyan-400 focus:ring-2 focus:ring-cyan-400/20"
              >
                <option value="multiple-choice">Multiple Choice</option>
                <option value="true-false">True/False</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                Number of Questions
              </label>
              <select
                value={numQuestions}
                onChange={(e) => setNumQuestions(parseInt(e.target.value))}
                className="w-full px-3 py-2 bg-gray-50 dark:bg-gray-700 border border-gray-300 dark:border-gray-600 rounded-lg text-gray-900 dark:text-white focus:border-cyan-400 focus:ring-2 focus:ring-cyan-400/20"
              >
                <option value={1}>1 Question</option>
                <option value={3}>3 Questions</option>
                <option value={5}>5 Questions</option>
                <option value={10}>10 Questions</option>
              </select>
            </div>
          </div>

          <button
            onClick={generateQuestions}
            disabled={loading}
            className="mt-6 bg-gradient-to-r from-cyan-500 to-purple-500 text-white px-6 py-3 rounded-xl font-semibold hover:from-cyan-400 hover:to-purple-400 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed flex items-center space-x-2"
          >
            {loading ? (
              <>
                <RefreshCw className="h-5 w-5 animate-spin" />
                <span>Generating Questions...</span>
              </>
            ) : (
              <>
                <Wand2 className="h-5 w-5" />
                <span>Generate Quiz Questions</span>
              </>
            )}
          </button>
        </div>

        {/* Generated Questions */}
        {generated.length > 0 && (
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
                Generated Questions ({generated.length})
              </h2>
              <div className="text-sm text-gray-600 dark:text-gray-400">
                {savedQuestions.length} of {generated.length} saved
              </div>
            </div>

            {generated.map((question, index) => (
              <div
                key={question.id}
                className="bg-white dark:bg-gray-800 rounded-2xl p-6 border border-gray-200 dark:border-gray-700 shadow-sm"
              >
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center space-x-3">
                    <div className="bg-gradient-to-r from-cyan-500 to-purple-500 w-8 h-8 rounded-lg flex items-center justify-center text-white font-bold text-sm">
                      {index + 1}
                    </div>
                    <div className={`px-3 py-1 rounded-full text-xs font-medium ${getDifficultyColor(question.difficulty)}`}>
                      {question.difficulty}
                    </div>
                    <div className="text-sm text-gray-600 dark:text-gray-400">
                      {question.category}
                    </div>
                  </div>
                  <div className="flex items-center space-x-2">
                    {savedQuestions.includes(question.id) ? (
                      <div className="flex items-center space-x-1 text-green-400">
                        <CheckCircle className="h-4 w-4" />
                        <span className="text-sm">Saved</span>
                      </div>
                    ) : (
                      <button
                        onClick={() => saveQuestion(question)}
                        className="bg-cyan-500 text-white px-4 py-2 rounded-lg hover:bg-cyan-400 transition-colors flex items-center space-x-2 text-sm"
                      >
                        <Save className="h-4 w-4" />
                        <span>Save to Quiz Bank</span>
                      </button>
                    )}
                  </div>
                </div>

                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                      Question
                    </label>
                    <textarea
                      value={question.question}
                      onChange={(e) => editQuestion(question.id, 'question', e.target.value)}
                      className="w-full px-3 py-2 bg-gray-50 dark:bg-gray-700 border border-gray-300 dark:border-gray-600 rounded-lg text-gray-900 dark:text-white resize-none"
                      rows={2}
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                      Answer Options
                    </label>
                    <div className="space-y-2">
                      {question.options.map((option, optIndex) => (
                        <div key={optIndex} className="flex items-center space-x-3">
                          <div className={`w-6 h-6 rounded-full border-2 flex items-center justify-center text-xs font-bold ${
                            optIndex === question.correctAnswer
                              ? 'border-green-400 bg-green-400 text-white'
                              : 'border-gray-300 dark:border-gray-600'
                          }`}>
                            {String.fromCharCode(65 + optIndex)}
                          </div>
                          <input
                            type="text"
                            value={option}
                            onChange={(e) => {
                              const newOptions = [...question.options];
                              newOptions[optIndex] = e.target.value;
                              editQuestion(question.id, 'options', newOptions);
                            }}
                            className="flex-1 px-3 py-2 bg-gray-50 dark:bg-gray-700 border border-gray-300 dark:border-gray-600 rounded-lg text-gray-900 dark:text-white"
                          />
                          <button
                            onClick={() => editQuestion(question.id, 'correctAnswer', optIndex)}
                            className={`px-3 py-1 rounded text-xs font-medium transition-colors ${
                              optIndex === question.correctAnswer
                                ? 'bg-green-500 text-white'
                                : 'bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-300 hover:bg-green-100 dark:hover:bg-green-800/20'
                            }`}
                          >
                            {optIndex === question.correctAnswer ? 'Correct' : 'Set Correct'}
                          </button>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                      Explanation
                    </label>
                    <textarea
                      value={question.explanation}
                      onChange={(e) => editQuestion(question.id, 'explanation', e.target.value)}
                      className="w-full px-3 py-2 bg-gray-50 dark:bg-gray-700 border border-gray-300 dark:border-gray-600 rounded-lg text-gray-900 dark:text-white resize-none"
                      rows={3}
                    />
                  </div>

                  <div className="flex flex-wrap gap-2">
                    {question.tags.map((tag, tagIndex) => (
                      <span
                        key={tagIndex}
                        className="px-2 py-1 bg-blue-100 dark:bg-blue-800/20 text-blue-800 dark:text-blue-400 rounded-full text-xs"
                      >
                        #{tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Empty State */}
        {generated.length === 0 && !loading && (
          <div className="text-center py-12">
            <BookOpen className="h-16 w-16 text-gray-400 mx-auto mb-4" />
            <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-2">
              No Questions Generated Yet
            </h3>
            <p className="text-gray-600 dark:text-gray-400 mb-6">
              Configure your settings above and click "Generate Quiz Questions" to get started.
            </p>
            <div className="flex items-center justify-center space-x-6 text-sm text-gray-500 dark:text-gray-400">
              <div className="flex items-center space-x-2">
                <Target className="h-4 w-4" />
                <span>AI-Powered Generation</span>
              </div>
              <div className="flex items-center space-x-2">
                <Zap className="h-4 w-4" />
                <span>Instant Preview & Edit</span>
              </div>
              <div className="flex items-center space-x-2">
                <Save className="h-4 w-4" />
                <span>Save to Quiz Bank</span>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default QuizGenerator;