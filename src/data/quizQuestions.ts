export interface QuizQuestion {
  id: string;
  question: string;
  options: string[];
  correctAnswer: number;
  explanation: string;
  category: string;
  difficulty: 'easy' | 'medium' | 'hard';
}

export const cybersecurityQuestions: QuizQuestion[] = [
  // General Cybersecurity Awareness (Easy)
  {
    id: 'q1',
    question: 'What does the term "phishing" refer to?',
    options: [
      'Catching fish online',
      'Fraudulent attempts to obtain sensitive information',
      'A type of computer virus',
      'Secure email communication'
    ],
    correctAnswer: 1,
    explanation: 'Phishing refers to fraudulent attempts to obtain sensitive information such as usernames, passwords, and credit card details by disguising as a trustworthy entity.',
    category: 'General Awareness',
    difficulty: 'easy'
  },
  {
    id: 'q2',
    question: 'Which of these is a strong password?',
    options: [
      'password123',
      'MyP@ssw0rd2024!',
      '12345678',
      'qwerty'
    ],
    correctAnswer: 1,
    explanation: 'A strong password should be long, contain a mix of uppercase and lowercase letters, numbers, and special characters.',
    category: 'General Awareness',
    difficulty: 'easy'
  },
  {
    id: 'q3',
    question: 'What is 2FA (Two-Factor Authentication)?',
    options: [
      'Using two passwords',
      'An additional security layer requiring two forms of identification',
      'Two firewalls working together',
      'A type of encryption'
    ],
    correctAnswer: 1,
    explanation: '2FA adds an extra layer of security by requiring two different authentication factors, such as something you know (password) and something you have (phone).',
    category: 'General Awareness',
    difficulty: 'easy'
  },
  {
    id: 'q4',
    question: 'Which is safer: HTTPS or HTTP?',
    options: [
      'HTTP',
      'HTTPS',
      'Both are equally safe',
      'Neither is safe'
    ],
    correctAnswer: 1,
    explanation: 'HTTPS is safer because it encrypts data transmitted between your browser and the website, while HTTP sends data in plain text.',
    category: 'General Awareness',
    difficulty: 'easy'
  },
  {
    id: 'q5',
    question: 'What kind of attack is a DDoS?',
    options: [
      'Data theft attack',
      'Password cracking attack',
      'Distributed Denial of Service attack',
      'Virus infection attack'
    ],
    correctAnswer: 2,
    explanation: 'DDoS (Distributed Denial of Service) attacks overwhelm a target system with traffic from multiple sources, making it unavailable to legitimate users.',
    category: 'General Awareness',
    difficulty: 'easy'
  },
  {
    id: 'q6',
    question: 'What does a firewall do?',
    options: [
      'Prevents computer overheating',
      'Blocks unauthorized network access',
      'Speeds up internet connection',
      'Stores passwords securely'
    ],
    correctAnswer: 1,
    explanation: 'A firewall monitors and controls incoming and outgoing network traffic based on predetermined security rules, blocking unauthorized access.',
    category: 'General Awareness',
    difficulty: 'easy'
  },
  {
    id: 'q7',
    question: 'What is the purpose of antivirus software?',
    options: [
      'To speed up computer performance',
      'To detect and remove malicious software',
      'To manage passwords',
      'To backup files'
    ],
    correctAnswer: 1,
    explanation: 'Antivirus software is designed to detect, prevent, and remove malicious software (malware) from computer systems.',
    category: 'General Awareness',
    difficulty: 'easy'
  },
  {
    id: 'q8',
    question: 'What is ransomware?',
    options: [
      'Free security software',
      'Malware that encrypts files and demands payment',
      'A type of firewall',
      'Legitimate software licensing'
    ],
    correctAnswer: 1,
    explanation: 'Ransomware is malicious software that encrypts a victim\'s files and demands payment (ransom) for the decryption key.',
    category: 'General Awareness',
    difficulty: 'easy'
  },
  {
    id: 'q9',
    question: 'How can you identify a phishing email?',
    options: [
      'It has perfect grammar',
      'It comes from a known contact',
      'It creates urgency and asks for personal information',
      'It has a company logo'
    ],
    correctAnswer: 2,
    explanation: 'Phishing emails often create false urgency, ask for personal information, contain suspicious links, and may have poor grammar or spelling.',
    category: 'General Awareness',
    difficulty: 'easy'
  },
  {
    id: 'q10',
    question: 'Why is software updating important?',
    options: [
      'To get new features only',
      'To fix security vulnerabilities',
      'To change the interface',
      'To use more storage space'
    ],
    correctAnswer: 1,
    explanation: 'Software updates often include security patches that fix vulnerabilities that could be exploited by cybercriminals.',
    category: 'General Awareness',
    difficulty: 'easy'
  },

  // Network Security (Medium)
  {
    id: 'q11',
    question: 'What does the acronym VPN stand for?',
    options: [
      'Virtual Private Network',
      'Very Private Network',
      'Verified Protection Network',
      'Visual Private Network'
    ],
    correctAnswer: 0,
    explanation: 'VPN stands for Virtual Private Network, which creates a secure, encrypted connection over a less secure network.',
    category: 'Network Security',
    difficulty: 'medium'
  },
  {
    id: 'q12',
    question: 'Which layer of the OSI model deals with routing?',
    options: [
      'Physical Layer',
      'Data Link Layer',
      'Network Layer',
      'Transport Layer'
    ],
    correctAnswer: 2,
    explanation: 'The Network Layer (Layer 3) of the OSI model is responsible for routing packets between different networks.',
    category: 'Network Security',
    difficulty: 'medium'
  },
  {
    id: 'q13',
    question: 'What is the default port for HTTPS?',
    options: [
      '80',
      '443',
      '22',
      '21'
    ],
    correctAnswer: 1,
    explanation: 'HTTPS uses port 443 by default for secure web communications, while HTTP uses port 80.',
    category: 'Network Security',
    difficulty: 'medium'
  },
  {
    id: 'q14',
    question: 'What is the function of a DNS server?',
    options: [
      'To store files',
      'To translate domain names to IP addresses',
      'To provide internet access',
      'To block malicious websites'
    ],
    correctAnswer: 1,
    explanation: 'DNS (Domain Name System) servers translate human-readable domain names into IP addresses that computers can understand.',
    category: 'Network Security',
    difficulty: 'medium'
  },
  {
    id: 'q15',
    question: 'Which protocol is used for secure web browsing?',
    options: [
      'HTTP',
      'FTP',
      'HTTPS',
      'SMTP'
    ],
    correctAnswer: 2,
    explanation: 'HTTPS (HTTP Secure) is used for secure web browsing as it encrypts data transmitted between the browser and web server.',
    category: 'Network Security',
    difficulty: 'medium'
  },
  {
    id: 'q16',
    question: 'What is an IP address used for?',
    options: [
      'To identify devices on a network',
      'To store passwords',
      'To encrypt data',
      'To speed up internet'
    ],
    correctAnswer: 0,
    explanation: 'An IP address is a unique identifier assigned to each device connected to a network, allowing them to communicate with each other.',
    category: 'Network Security',
    difficulty: 'medium'
  },
  {
    id: 'q17',
    question: 'What device connects two different networks?',
    options: [
      'Switch',
      'Hub',
      'Router',
      'Modem'
    ],
    correctAnswer: 2,
    explanation: 'A router connects two or more networks and forwards data packets between them, often connecting a local network to the internet.',
    category: 'Network Security',
    difficulty: 'medium'
  },
  {
    id: 'q18',
    question: 'What is a subnet mask?',
    options: [
      'A type of firewall',
      'A network security protocol',
      'A way to divide IP networks into smaller networks',
      'An encryption method'
    ],
    correctAnswer: 2,
    explanation: 'A subnet mask is used to divide an IP network into smaller subnetworks (subnets) and determine which part of an IP address refers to the network and which part refers to the host.',
    category: 'Network Security',
    difficulty: 'medium'
  },
  {
    id: 'q19',
    question: 'Which command checks if a host is reachable?',
    options: [
      'ping',
      'tracert',
      'ipconfig',
      'netstat'
    ],
    correctAnswer: 0,
    explanation: 'The ping command sends packets to a target host and measures the response time to check if the host is reachable.',
    category: 'Network Security',
    difficulty: 'medium'
  },
  {
    id: 'q20',
    question: 'What is WPA3?',
    options: [
      'A web browser',
      'A Wi-Fi security protocol',
      'A type of malware',
      'A network cable'
    ],
    correctAnswer: 1,
    explanation: 'WPA3 is the latest Wi-Fi security protocol that provides stronger encryption and better protection than its predecessors.',
    category: 'Network Security',
    difficulty: 'medium'
  },

  // Malware and Threats (Medium to Hard)
  {
    id: 'q21',
    question: 'What is the goal of a brute-force attack?',
    options: [
      'To physically damage computers',
      'To guess passwords through repeated attempts',
      'To steal hardware',
      'To slow down networks'
    ],
    correctAnswer: 1,
    explanation: 'A brute-force attack attempts to crack passwords or encryption by systematically trying all possible combinations until the correct one is found.',
    category: 'Malware & Threats',
    difficulty: 'medium'
  },
  {
    id: 'q22',
    question: 'What is social engineering?',
    options: [
      'Building social networks',
      'Manipulating people to reveal confidential information',
      'Engineering social media platforms',
      'Creating user interfaces'
    ],
    correctAnswer: 1,
    explanation: 'Social engineering is the psychological manipulation of people to perform actions or divulge confidential information.',
    category: 'Malware & Threats',
    difficulty: 'medium'
  },
  {
    id: 'q23',
    question: 'What is a Trojan horse in cybersecurity?',
    options: [
      'A large wooden horse',
      'Malware disguised as legitimate software',
      'A type of firewall',
      'A secure communication method'
    ],
    correctAnswer: 1,
    explanation: 'A Trojan horse is malicious software that appears to be legitimate but contains hidden harmful functionality.',
    category: 'Malware & Threats',
    difficulty: 'medium'
  },
  {
    id: 'q24',
    question: 'Which malware self-replicates and spreads?',
    options: [
      'Trojan',
      'Spyware',
      'Worm',
      'Adware'
    ],
    correctAnswer: 2,
    explanation: 'A worm is a type of malware that can replicate itself and spread to other computers without human intervention.',
    category: 'Malware & Threats',
    difficulty: 'medium'
  },
  {
    id: 'q25',
    question: 'What does SQL injection target?',
    options: [
      'Email systems',
      'Databases',
      'Network routers',
      'Operating systems'
    ],
    correctAnswer: 1,
    explanation: 'SQL injection attacks target databases by inserting malicious SQL code into application queries to access or manipulate data.',
    category: 'Malware & Threats',
    difficulty: 'hard'
  },
  {
    id: 'q26',
    question: 'How does cross-site scripting (XSS) work?',
    options: [
      'By injecting malicious scripts into web pages',
      'By stealing passwords directly',
      'By blocking website access',
      'By encrypting web traffic'
    ],
    correctAnswer: 0,
    explanation: 'XSS attacks inject malicious scripts into web pages viewed by other users, potentially stealing cookies, session tokens, or other sensitive information.',
    category: 'Malware & Threats',
    difficulty: 'hard'
  },
  {
    id: 'q27',
    question: 'Which attack intercepts communication between two parties?',
    options: [
      'DDoS attack',
      'Man-in-the-middle attack',
      'Brute force attack',
      'SQL injection'
    ],
    correctAnswer: 1,
    explanation: 'A man-in-the-middle attack intercepts and potentially alters communication between two parties who believe they are communicating directly.',
    category: 'Malware & Threats',
    difficulty: 'hard'
  },
  {
    id: 'q28',
    question: 'What is shoulder surfing?',
    options: [
      'Surfing the internet over someone\'s shoulder',
      'Watching someone enter sensitive information',
      'A type of wave in networking',
      'Sharing computer screens'
    ],
    correctAnswer: 1,
    explanation: 'Shoulder surfing is the practice of spying on someone to obtain sensitive information such as passwords, PINs, or other confidential data.',
    category: 'Malware & Threats',
    difficulty: 'medium'
  },
  {
    id: 'q29',
    question: 'What is a zero-day exploit?',
    options: [
      'An exploit that costs zero dollars',
      'An exploit of a previously unknown vulnerability',
      'An exploit that takes zero days to execute',
      'An exploit that causes zero damage'
    ],
    correctAnswer: 1,
    explanation: 'A zero-day exploit takes advantage of a security vulnerability that is unknown to the software vendor and for which no patch exists.',
    category: 'Malware & Threats',
    difficulty: 'hard'
  },
  {
    id: 'q30',
    question: 'What is cryptojacking?',
    options: [
      'Stealing cryptocurrency',
      'Unauthorized use of someone\'s computer to mine cryptocurrency',
      'Encrypting files for ransom',
      'Hacking cryptocurrency exchanges'
    ],
    correctAnswer: 1,
    explanation: 'Cryptojacking is the unauthorized use of someone else\'s computing resources to mine cryptocurrency, often through malicious scripts.',
    category: 'Malware & Threats',
    difficulty: 'hard'
  },

  // Safe Practices (Easy to Medium)
  {
    id: 'q31',
    question: 'Which action improves password security?',
    options: [
      'Using the same password everywhere',
      'Using a password manager',
      'Writing passwords on sticky notes',
      'Sharing passwords with colleagues'
    ],
    correctAnswer: 1,
    explanation: 'A password manager helps create, store, and manage unique, strong passwords for all your accounts securely.',
    category: 'Safe Practices',
    difficulty: 'easy'
  },
  {
    id: 'q32',
    question: 'What should you do before clicking on a link in an email?',
    options: [
      'Click it immediately',
      'Verify the sender and hover over the link',
      'Forward the email first',
      'Reply to confirm'
    ],
    correctAnswer: 1,
    explanation: 'Always verify the sender\'s authenticity and hover over links to see the actual destination before clicking on them.',
    category: 'Safe Practices',
    difficulty: 'easy'
  },
  {
    id: 'q33',
    question: 'How often should you change your password?',
    options: [
      'Every day',
      'When there\'s a security breach or compromise',
      'Every 30 days',
      'Never'
    ],
    correctAnswer: 1,
    explanation: 'Modern security practices recommend changing passwords when there\'s evidence of a breach or compromise, rather than on arbitrary schedules.',
    category: 'Safe Practices',
    difficulty: 'medium'
  },
  {
    id: 'q34',
    question: 'What is the safest way to connect to public Wi-Fi?',
    options: [
      'Connect directly without protection',
      'Use a VPN',
      'Only check email',
      'Turn off all security features'
    ],
    correctAnswer: 1,
    explanation: 'Using a VPN encrypts your internet traffic, protecting your data when connected to potentially unsecure public Wi-Fi networks.',
    category: 'Safe Practices',
    difficulty: 'medium'
  },
  {
    id: 'q35',
    question: 'Why should you back up your data regularly?',
    options: [
      'To use more storage space',
      'To protect against data loss from attacks or hardware failure',
      'To slow down your computer',
      'To share files with others'
    ],
    correctAnswer: 1,
    explanation: 'Regular backups protect against data loss from ransomware attacks, hardware failures, accidental deletion, or other disasters.',
    category: 'Safe Practices',
    difficulty: 'easy'
  },
  {
    id: 'q36',
    question: 'Why is multi-factor authentication recommended?',
    options: [
      'It\'s easier to remember',
      'It provides additional security layers',
      'It\'s required by law',
      'It speeds up login'
    ],
    correctAnswer: 1,
    explanation: 'Multi-factor authentication adds extra security layers, making it much harder for attackers to gain access even if they have your password.',
    category: 'Safe Practices',
    difficulty: 'medium'
  },
  {
    id: 'q37',
    question: 'What is the benefit of using a password manager?',
    options: [
      'It makes passwords shorter',
      'It generates and stores unique passwords securely',
      'It eliminates the need for passwords',
      'It shares passwords with friends'
    ],
    correctAnswer: 1,
    explanation: 'Password managers generate unique, strong passwords for each account and store them securely, reducing the risk of password reuse.',
    category: 'Safe Practices',
    difficulty: 'medium'
  },
  {
    id: 'q38',
    question: 'What does the padlock symbol in a browser indicate?',
    options: [
      'The website is locked',
      'The connection is secure (HTTPS)',
      'The website requires payment',
      'The website is private'
    ],
    correctAnswer: 1,
    explanation: 'The padlock symbol indicates that the connection between your browser and the website is encrypted using HTTPS.',
    category: 'Safe Practices',
    difficulty: 'easy'
  },
  {
    id: 'q39',
    question: 'Why should you avoid using the same password everywhere?',
    options: [
      'It\'s too easy to remember',
      'If one account is breached, all accounts are at risk',
      'It\'s against the law',
      'It makes passwords expire faster'
    ],
    correctAnswer: 1,
    explanation: 'Using the same password across multiple accounts means that if one account is compromised, all your other accounts are also at risk.',
    category: 'Safe Practices',
    difficulty: 'easy'
  },
  {
    id: 'q40',
    question: 'What is considered a secure authentication method?',
    options: [
      'Password only',
      'Biometric authentication with backup codes',
      'Security questions only',
      'Username only'
    ],
    correctAnswer: 1,
    explanation: 'Biometric authentication combined with backup codes provides strong security while maintaining usability and recovery options.',
    category: 'Safe Practices',
    difficulty: 'medium'
  },

  // Laws and Regulations (Medium to Hard)
  {
    id: 'q41',
    question: 'What is GDPR?',
    options: [
      'General Data Protection Regulation',
      'Global Data Privacy Rules',
      'Government Data Protection Requirements',
      'General Database Protection Rules'
    ],
    correctAnswer: 0,
    explanation: 'GDPR (General Data Protection Regulation) is a comprehensive data protection law in the European Union that governs how personal data is collected, processed, and stored.',
    category: 'Laws & Regulations',
    difficulty: 'medium'
  },
  {
    id: 'q42',
    question: 'What is the IT Act 2000 in India?',
    options: [
      'A technology company',
      'Legislation governing cyber crimes and electronic commerce',
      'A software program',
      'An internet service provider'
    ],
    correctAnswer: 1,
    explanation: 'The IT Act 2000 is India\'s primary legislation dealing with cybercrime, electronic commerce, and digital governance.',
    category: 'Laws & Regulations',
    difficulty: 'medium'
  },
  {
    id: 'q43',
    question: 'What is PCI DSS?',
    options: [
      'Personal Computer Data Security Standard',
      'Payment Card Industry Data Security Standard',
      'Public Computer Information Security Standard',
      'Private Company Internet Security Standard'
    ],
    correctAnswer: 1,
    explanation: 'PCI DSS is a set of security standards designed to ensure that companies that accept, process, store, or transmit credit card information maintain a secure environment.',
    category: 'Laws & Regulations',
    difficulty: 'hard'
  },
  {
    id: 'q44',
    question: 'What is HIPAA?',
    options: [
      'Health Insurance Portability and Accountability Act',
      'Healthcare Information Privacy and Access Act',
      'Hospital Information Protection and Audit Act',
      'Health Information Processing and Analysis Act'
    ],
    correctAnswer: 0,
    explanation: 'HIPAA is a US law that provides data privacy and security provisions for safeguarding medical information.',
    category: 'Laws & Regulations',
    difficulty: 'hard'
  },
  {
    id: 'q45',
    question: 'What is the purpose of a privacy policy?',
    options: [
      'To hide company practices',
      'To inform users how their personal data is collected and used',
      'To prevent users from accessing data',
      'To comply with marketing regulations'
    ],
    correctAnswer: 1,
    explanation: 'A privacy policy explains how an organization collects, uses, stores, and protects users\' personal information.',
    category: 'Laws & Regulations',
    difficulty: 'medium'
  },
  {
    id: 'q46',
    question: 'What is the "right to be forgotten" under GDPR?',
    options: [
      'The right to forget your password',
      'The right to have personal data erased',
      'The right to forget about data breaches',
      'The right to ignore privacy policies'
    ],
    correctAnswer: 1,
    explanation: 'The right to be forgotten allows individuals to request that organizations delete their personal data under certain circumstances.',
    category: 'Laws & Regulations',
    difficulty: 'hard'
  },
  {
    id: 'q47',
    question: 'What is data classification?',
    options: [
      'Organizing data by file type',
      'Categorizing data based on sensitivity and importance',
      'Sorting data alphabetically',
      'Compressing data files'
    ],
    correctAnswer: 1,
    explanation: 'Data classification involves categorizing data based on its sensitivity, value, and criticality to help determine appropriate security controls.',
    category: 'Laws & Regulations',
    difficulty: 'medium'
  },
  {
    id: 'q48',
    question: 'What is the principle of least privilege?',
    options: [
      'Giving users minimum necessary access rights',
      'Providing maximum privileges to all users',
      'Restricting all user access',
      'Giving privileges based on seniority'
    ],
    correctAnswer: 0,
    explanation: 'The principle of least privilege means giving users only the minimum access rights necessary to perform their job functions.',
    category: 'Laws & Regulations',
    difficulty: 'medium'
  },
  {
    id: 'q49',
    question: 'What is a data breach notification requirement?',
    options: [
      'Notifying users about new features',
      'Legal obligation to report security incidents within specified timeframes',
      'Informing users about system maintenance',
      'Sending marketing notifications'
    ],
    correctAnswer: 1,
    explanation: 'Data breach notification laws require organizations to report security incidents to authorities and affected individuals within specific timeframes.',
    category: 'Laws & Regulations',
    difficulty: 'hard'
  },
  {
    id: 'q50',
    question: 'What is cybersecurity compliance?',
    options: [
      'Following cybersecurity best practices only',
      'Adhering to legal and regulatory cybersecurity requirements',
      'Installing antivirus software',
      'Using strong passwords'
    ],
    correctAnswer: 1,
    explanation: 'Cybersecurity compliance involves adhering to legal, regulatory, and industry-specific cybersecurity requirements and standards.',
    category: 'Laws & Regulations',
    difficulty: 'hard'
  }
];

export default cybersecurityQuestions;