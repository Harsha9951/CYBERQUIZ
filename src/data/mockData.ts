import { User, Quiz, Badge, LeaderboardEntry } from '../types';
import { cybersecurityQuestions } from './quizQuestions';

export const mockUser: User = {
  id: '1',
  email: 'user@example.com',
  name: 'Alex Chen',
  avatar: 'https://images.pexels.com/photos/2379004/pexels-photo-2379004.jpeg?auto=compress&cs=tinysrgb&w=150',
  level: 12,
  xp: 2850,
  streak: 7,
  badges: ['phishing-fighter', 'password-master', 'social-sleuth'],
  abilityScore: 1650,
  cyberRiskProfile: {
    overallRisk: 'medium',
    strengths: ['Network Security', 'Password Security'],
    weaknesses: ['Social Engineering', 'Malware Detection'],
    recommendations: [
      'Practice identifying social engineering tactics',
      'Complete the Advanced Malware Detection course',
      'Take more phishing simulation exercises'
    ],
    categoryScores: {
      'Network Security': 85,
      'Password Security': 92,
      'Phishing': 78,
      'Social Engineering': 45,
      'Malware Detection': 52
    },
    lastUpdated: new Date()
  },
  completedQuizzes: ['phishing-basics', 'password-security'],
  role: 'user',
  createdAt: new Date('2024-01-15'),
  lastActive: new Date()
};

// Create comprehensive quizzes from the question database
const createQuizFromQuestions = (category: string, title: string, description: string, difficulty: 'easy' | 'medium' | 'hard', questionCount: number = 10) => {
  const categoryQuestions = cybersecurityQuestions.filter(q => 
    q.category === category && q.difficulty === difficulty
  ).slice(0, questionCount);
  
  return {
    id: category.toLowerCase().replace(/\s+/g, '-') + '-' + difficulty,
    title,
    description,
    category,
    difficulty,
    questions: categoryQuestions.map(q => ({
      id: q.id,
      question: q.question,
      options: q.options,
      correctAnswer: q.correctAnswer,
      explanation: q.explanation,
      difficulty: q.difficulty
    })),
    timeLimit: questionCount * 60, // 1 minute per question
    xpReward: questionCount * (difficulty === 'easy' ? 10 : difficulty === 'medium' ? 15 : 20),
    createdAt: new Date(),
    updatedAt: new Date()
  };
};

export const mockQuizzes: Quiz[] = [
  // Generate quizzes from the comprehensive question database
  createQuizFromQuestions('General Awareness', 'Cybersecurity Fundamentals', 'Master the basics of cybersecurity awareness', 'easy', 10),
  createQuizFromQuestions('Network Security', 'Network Security Essentials', 'Learn to secure networks and connections', 'medium', 10),
  createQuizFromQuestions('Malware & Threats', 'Threat Detection & Response', 'Identify and respond to cyber threats', 'medium', 10),
  createQuizFromQuestions('Safe Practices', 'Cybersecurity Best Practices', 'Implement security best practices', 'easy', 10),
  createQuizFromQuestions('Laws & Regulations', 'Cyber Laws & Compliance', 'Understand legal aspects of cybersecurity', 'hard', 10),
  
  // Mixed difficulty comprehensive quiz
  {
    id: 'comprehensive-assessment',
    title: 'Comprehensive Cybersecurity Assessment',
    description: 'Test your knowledge across all cybersecurity domains',
    category: 'Comprehensive',
    difficulty: 'medium',
    questions: [
      ...cybersecurityQuestions.filter(q => q.difficulty === 'easy').slice(0, 5),
      ...cybersecurityQuestions.filter(q => q.difficulty === 'medium').slice(0, 10),
      ...cybersecurityQuestions.filter(q => q.difficulty === 'hard').slice(0, 5)
    ].map(q => ({
      id: q.id,
      question: q.question,
      options: q.options,
      correctAnswer: q.correctAnswer,
      explanation: q.explanation,
      difficulty: q.difficulty
    })),
    timeLimit: 1200, // 20 minutes
    xpReward: 300,
    createdAt: new Date(),
    updatedAt: new Date()
  }
];

export const mockBadges: Badge[] = [
  {
    id: 'first-quiz',
    name: 'First Steps',
    description: 'Complete your first quiz',
    icon: '🎯',
    rarity: 'common',
    xpRequired: 0
  },
  {
    id: 'phishing-fighter',
    name: 'Phishing Fighter',
    description: 'Master phishing detection',
    icon: '🎣',
    rarity: 'uncommon',
    xpRequired: 500
  },
  {
    id: 'password-master',
    name: 'Password Master',
    description: 'Expert in password security',
    icon: '🔐',
    rarity: 'rare',
    xpRequired: 1000
  },
  {
    id: 'social-sleuth',
    name: 'Social Sleuth',
    description: 'Social engineering detective',
    icon: '🕵️',
    rarity: 'rare',
    xpRequired: 1500
  },
  {
    id: 'network-ninja',
    name: 'Network Ninja',
    description: 'Network security specialist',
    icon: '🥷',
    rarity: 'epic',
    xpRequired: 2000
  },
  {
    id: 'cyber-guardian',
    name: 'Cyber Guardian',
    description: 'Ultimate cybersecurity protector',
    icon: '🛡️',
    rarity: 'legendary',
    xpRequired: 5000
  },
  {
    id: 'streak-master',
    name: 'Streak Master',
    description: 'Maintain a 30-day learning streak',
    icon: '🔥',
    rarity: 'epic',
    xpRequired: 2500
  },
  {
    id: 'quiz-champion',
    name: 'Quiz Champion',
    description: 'Complete 50 quizzes with 90%+ accuracy',
    icon: '🏆',
    rarity: 'legendary',
    xpRequired: 10000
  }
];

export const mockLeaderboard: LeaderboardEntry[] = [
  {
    userId: '1',
    userName: 'Alex Chen',
    avatar: 'https://images.pexels.com/photos/2379004/pexels-photo-2379004.jpeg?auto=compress&cs=tinysrgb&w=150',
    xp: 2850,
    level: 12,
    badges: 8,
    rank: 1,
    totalScore: 2850,
    totalQuizzes: 28,
    averageScore: 91.2
  },
  {
    userId: '2',
    userName: 'Sarah Johnson',
    avatar: 'https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg?auto=compress&cs=tinysrgb&w=150',
    xp: 2720,
    level: 11,
    badges: 7,
    rank: 2,
    totalScore: 2720,
    totalQuizzes: 25,
    averageScore: 88.5
  },
  {
    userId: '3',
    userName: 'Mike Rodriguez',
    avatar: 'https://images.pexels.com/photos/2182970/pexels-photo-2182970.jpeg?auto=compress&cs=tinysrgb&w=150',
    xp: 2650,
    level: 11,
    badges: 6,
    rank: 3,
    totalScore: 2650,
    totalQuizzes: 24,
    averageScore: 87.3
  },
  {
    userId: '4',
    userName: 'Emily Davis',
    avatar: 'https://images.pexels.com/photos/1181686/pexels-photo-1181686.jpeg?auto=compress&cs=tinysrgb&w=150',
    xp: 2480,
    level: 10,
    badges: 6,
    rank: 4,
    totalScore: 2480,
    totalQuizzes: 22,
    averageScore: 85.7
  },
  {
    userId: '5',
    userName: 'David Kim',
    avatar: 'https://images.pexels.com/photos/2379005/pexels-photo-2379005.jpeg?auto=compress&cs=tinysrgb&w=150',
    xp: 2350,
    level: 10,
    badges: 5,
    rank: 5,
    totalScore: 2350,
    totalQuizzes: 20,
    averageScore: 84.2
  }
];

export const cyberNews = [
  {
    id: '1',
    category: 'breach',
    title: 'Major Healthcare Provider Suffers Data Breach Affecting 2M Patients',
    source: 'CyberScoop',
    publishedAt: '2024-01-15T10:30:00Z',
    summary: 'Ransomware attack compromises sensitive medical records and personal information.',
    url: 'https://cyberscoop.com'
  },
  {
    id: '2',
    category: 'vulnerability',
    title: 'Critical Zero-Day Vulnerability Found in Popular VPN Software',
    source: 'The Hacker News',
    publishedAt: '2024-01-14T15:45:00Z',
    summary: 'Security researchers discover flaw that could allow remote code execution.',
    url: 'https://thehackernews.com'
  },
  {
    id: '3',
    category: 'threat',
    title: 'New Phishing Campaign Targets Financial Institutions',
    source: 'KrebsOnSecurity',
    publishedAt: '2024-01-14T09:20:00Z',
    summary: 'Sophisticated attack uses AI-generated content to bypass email filters.',
    url: 'https://krebsonsecurity.com'
  },
  {
    id: '4',
    category: 'policy',
    title: 'EU Proposes New Cybersecurity Regulations for Critical Infrastructure',
    source: 'SecurityWeek',
    publishedAt: '2024-01-13T14:15:00Z',
    summary: 'Stricter requirements for incident reporting and security measures.',
    url: 'https://securityweek.com'
  },
  {
    id: '5',
    category: 'general',
    title: 'AI-Powered Security Tools Show 40% Improvement in Threat Detection',
    source: 'Dark Reading',
    publishedAt: '2024-01-13T11:30:00Z',
    summary: 'Machine learning algorithms help identify previously unknown attack patterns and reduce false positives.',
    url: 'https://darkreading.com'
  },
  {
    id: '6',
    category: 'threat',
    title: 'Massive Botnet Targeting IoT Devices Discovered',
    source: 'BleepingComputer',
    publishedAt: '2024-01-12T16:20:00Z',
    summary: 'Researchers uncover network of 100,000+ compromised smart devices used for cryptocurrency mining.',
    url: 'https://bleepingcomputer.com'
  },
  {
    id: '7',
    category: 'policy',
    title: 'New GDPR Fines Reach Record High of €1.2 Billion',
    source: 'TechCrunch',
    publishedAt: '2024-01-12T13:45:00Z',
    summary: 'European regulators impose largest privacy penalty to date for data protection violations.',
    url: 'https://techcrunch.com'
  },
  {
    id: '8',
    category: 'breach',
    title: 'Supply Chain Attack Compromises Software Development Tools',
    source: 'Ars Technica',
    publishedAt: '2024-01-11T10:15:00Z',
    summary: 'Malicious code injected into popular development tools, affecting thousands of applications.',
    url: 'https://arstechnica.com'
  }
];

// Feedback data
export const mockFeedback = [
  {
    id: '1',
    sentiment: 'happy',
    message: 'Great quiz platform! Really helped me understand phishing attacks better.',
    submittedBy: 'user@example.com',
    timestamp: new Date('2024-01-10'),
    status: 'reviewed',
    type: 'general',
    priority: 'low'
  },
  {
    id: '2',
    sentiment: 'neutral',
    message: 'The timer could be a bit longer for complex questions.',
    submittedBy: 'Anonymous',
    timestamp: new Date('2024-01-09'),
    status: 'pending',
    type: 'suggestion',
    priority: 'medium'
  },
  {
    id: '3',
    sentiment: 'angry',
    message: 'Quiz crashed in the middle and I lost all my progress!',
    submittedBy: 'frustrated@user.com',
    timestamp: new Date('2024-01-08'),
    status: 'resolved',
    type: 'bug',
    priority: 'high'
  }
];

// Scenarios for scenario-based training
export const mockScenarios = [
  {
    id: 'email-phishing-1',
    title: 'Suspicious Bank Email',
    type: 'email',
    description: 'You receive an email claiming to be from your bank asking you to verify your account.',
    content: {
      from: 'security@bankofamerica-verify.com',
      subject: 'URGENT: Account Verification Required',
      body: 'Dear Valued Customer,\n\nWe have detected suspicious activity on your account. Please click the link below to verify your identity immediately to avoid account suspension.\n\nVerify Now: http://bankofamerica-secure.net/verify\n\nThank you,\nBank of America Security Team'
    },
    redFlags: [
      'Suspicious sender domain (bankofamerica-verify.com)',
      'Creates urgency with "URGENT" and threats',
      'Suspicious link domain (bankofamerica-secure.net)',
      'Generic greeting instead of your name',
      'Requests immediate action'
    ],
    correctAnswer: 'This is a phishing email',
    explanation: 'This email shows multiple red flags of a phishing attempt including a suspicious domain, urgency tactics, and a fake verification link.'
  },
  {
    id: 'website-fake-1',
    title: 'Fake Shopping Website',
    type: 'website',
    description: 'You find a website offering designer products at extremely low prices.',
    content: {
      url: 'amazom-deals.com',
      title: 'Amazon Deals - 90% Off Designer Items',
      description: 'Luxury brands at unbeatable prices! Limited time offer!'
    },
    redFlags: [
      'Misspelled domain (amazom instead of amazon)',
      'Unrealistic discounts (90% off)',
      'No secure connection (HTTP instead of HTTPS)',
      'Poor website design and grammar',
      'No contact information or customer service'
    ],
    correctAnswer: 'This is a fake website',
    explanation: 'This website shows classic signs of a scam including domain spoofing, unrealistic offers, and lack of security measures.'
  }
];