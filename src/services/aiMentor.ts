import { Question, AIExplanation } from '../types';

export class AIMentorService {
  private static readonly API_ENDPOINT = '/api/mentor/explain';

  /**
   * Get AI explanation for a question attempt
   */
  static async getExplanation(
    questionId: string,
    selectedAnswer: number,
    question: Question,
    userContext?: any
  ): Promise<AIExplanation> {
    try {
      // In a real implementation, this would call your backend API
      // For now, we'll simulate the AI response
      return this.simulateAIExplanation(question, selectedAnswer);
    } catch (error) {
      console.error('AI Mentor error:', error);
      return this.getFallbackExplanation(question, selectedAnswer);
    }
  }

  /**
   * Simulate AI explanation (replace with real API call)
   */
  private static simulateAIExplanation(question: Question, selectedAnswer: number): AIExplanation {
    const isCorrect = selectedAnswer === question.correctAnswer;
    const correctOption = question.options[question.correctAnswer];
    const selectedOption = question.options[selectedAnswer];

    if (isCorrect) {
      return {
        explanation: `Excellent! You correctly identified that "${correctOption}" is the right answer. ${question.explanation}`,
        whyWrong: '',
        remediation: [
          'Continue practicing similar questions to reinforce this knowledge',
          'Share your knowledge with others in study groups'
        ],
        microtask: 'Try explaining this concept to someone else in your own words',
        followUps: [
          'What other indicators might help identify this type of threat?',
          'How would you explain this concept to a non-technical person?'
        ],
        confidence: 0.95
      };
    }

    // Generate contextual explanation based on question category
    const explanations = this.generateCategorySpecificExplanation(question, selectedAnswer);
    
    return {
      explanation: `The correct answer is "${correctOption}". ${question.explanation}`,
      whyWrong: `You selected "${selectedOption}", which is incorrect because ${explanations.whyWrong}`,
      remediation: explanations.remediation,
      microtask: explanations.microtask,
      followUps: explanations.followUps,
      confidence: 0.85
    };
  }

  /**
   * Generate category-specific explanations
   */
  private static generateCategorySpecificExplanation(question: Question, selectedAnswer: number) {
    const category = question.category.toLowerCase();
    
    switch (category) {
      case 'phishing':
        return {
          whyWrong: 'this option doesn\'t address the key warning signs of phishing attempts like suspicious domains, urgent language, or requests for personal information.',
          remediation: [
            'Always verify sender email addresses carefully',
            'Look for urgent or threatening language as red flags',
            'Never click suspicious links - hover to preview URLs first',
            'When in doubt, contact the organization directly through official channels'
          ],
          microtask: 'Find 3 red flags in a sample phishing email from our training library',
          followUps: [
            'What are the most common phishing email indicators?',
            'How can you verify if an email is legitimate?',
            'What should you do if you accidentally click a phishing link?'
          ]
        };

      case 'password security':
        return {
          whyWrong: 'this approach doesn\'t follow current password security best practices for strength, uniqueness, or protection.',
          remediation: [
            'Use a password manager to generate and store unique passwords',
            'Enable two-factor authentication wherever possible',
            'Create passwords with at least 12 characters including mixed case, numbers, and symbols',
            'Never reuse passwords across multiple accounts'
          ],
          microtask: 'Check if any of your passwords appear in known data breaches using a reputable service',
          followUps: [
            'What makes a password truly secure in 2024?',
            'How do password managers improve security?',
            'When should you change your passwords?'
          ]
        };

      case 'network security':
        return {
          whyWrong: 'this option doesn\'t properly address network security fundamentals like encryption, authentication, or secure protocols.',
          remediation: [
            'Always use VPN on public Wi-Fi networks',
            'Verify SSL certificates before entering sensitive information',
            'Keep your router firmware updated and use WPA3 encryption',
            'Disable unnecessary network services and ports'
          ],
          microtask: 'Check your home Wi-Fi security settings and ensure WPA3 is enabled',
          followUps: [
            'How can you tell if a Wi-Fi network is secure?',
            'What are the risks of using public Wi-Fi?',
            'How does a VPN protect your network traffic?'
          ]
        };

      case 'malware':
        return {
          whyWrong: 'this option doesn\'t correctly identify the malware type or appropriate response measures.',
          remediation: [
            'Keep antivirus software updated and run regular scans',
            'Avoid downloading software from untrusted sources',
            'Be cautious with email attachments and USB drives',
            'Regularly backup important data to secure locations'
          ],
          microtask: 'Review your computer\'s installed programs and remove any you don\'t recognize',
          followUps: [
            'What are the different types of malware?',
            'How can you prevent malware infections?',
            'What should you do if you suspect malware on your device?'
          ]
        };

      default:
        return {
          whyWrong: 'this option doesn\'t align with cybersecurity best practices and could leave you vulnerable to threats.',
          remediation: [
            'Review the fundamental concepts for this topic',
            'Practice with additional questions in this category',
            'Consult authoritative cybersecurity resources',
            'Consider taking a focused course on this subject'
          ],
          microtask: 'Research this topic further and write a brief summary of key points',
          followUps: [
            'What are the core principles of this cybersecurity domain?',
            'How does this relate to other security concepts?',
            'What real-world examples illustrate this concept?'
          ]
        };
    }
  }

  /**
   * Fallback explanation when AI service is unavailable
   */
  private static getFallbackExplanation(question: Question, selectedAnswer: number): AIExplanation {
    const isCorrect = selectedAnswer === question.correctAnswer;
    
    return {
      explanation: isCorrect 
        ? `Correct! ${question.explanation}`
        : `The correct answer is option ${String.fromCharCode(65 + question.correctAnswer)}. ${question.explanation}`,
      whyWrong: isCorrect ? '' : 'Your selected answer doesn\'t align with cybersecurity best practices.',
      remediation: [
        'Review the explanation carefully',
        'Practice similar questions to reinforce learning',
        'Consult additional cybersecurity resources'
      ],
      microtask: 'Take notes on the key concepts from this question',
      followUps: [
        'What are the key takeaways from this question?',
        'How can you apply this knowledge in real situations?'
      ],
      confidence: 0.7
    };
  }

  /**
   * Generate contextual prompts for AI mentor
   */
  static generateMentorPrompt(
    question: Question,
    selectedAnswer: number,
    userContext: any
  ): string {
    return `
You are an expert cybersecurity instructor. A student answered this question:

Question: "${question.question}"
Options: ${question.options.map((opt, i) => `${String.fromCharCode(65 + i)}: ${opt}`).join(', ')}
Student selected: ${String.fromCharCode(65 + selectedAnswer)}
Correct answer: ${String.fromCharCode(65 + question.correctAnswer)}
Category: ${question.category}

Student context:
- Ability level: ${userContext?.abilityScore || 1500}
- Recent performance: ${userContext?.recentAccuracy || 'Unknown'}
- Weak areas: ${userContext?.weaknesses?.join(', ') || 'None identified'}

Provide a structured response with:
1. Brief explanation (2-3 sentences) of why the correct answer is right
2. If incorrect, explain why the selected answer is wrong (1-2 sentences)
3. 3-4 practical remediation steps
4. One specific micro-task they can do right now (30 seconds)
5. 2-3 follow-up questions to deepen understanding

Keep explanations clear, actionable, and encouraging. Focus on building practical cybersecurity skills.
Do not provide instructions that could enable malicious activities.

Return as JSON with fields: explanation, whyWrong, remediation, microtask, followUps, confidence.
`;
  }
}