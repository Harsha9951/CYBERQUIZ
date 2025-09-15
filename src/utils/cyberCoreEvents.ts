// Event system for Cyber Sentinel Core interactions
export class CyberCoreEvents {
  /**
   * Dispatch quiz answer event to update the core
   */
  static triggerAnswerEvent(isCorrect: boolean, questionId: string) {
    const event = new CustomEvent('cybercore:event', {
      detail: {
        type: 'answer_selected',
        result: isCorrect,
        questionId,
        timestamp: Date.now()
      }
    });
    window.dispatchEvent(event);
  }

  /**
   * Trigger group study mode
   */
  static triggerGroupStudyJoined(roomId: string) {
    const event = new CustomEvent('cybercore:event', {
      detail: {
        type: 'group_study_joined',
        roomId,
        timestamp: Date.now()
      }
    });
    window.dispatchEvent(event);
  }

  /**
   * Trigger group study leave
   */
  static triggerGroupStudyLeft() {
    const event = new CustomEvent('cybercore:event', {
      detail: {
        type: 'group_study_left',
        timestamp: Date.now()
      }
    });
    window.dispatchEvent(event);
  }

  /**
   * Trigger thinking state
   */
  static triggerThinking() {
    const event = new CustomEvent('cybercore:event', {
      detail: {
        type: 'thinking',
        timestamp: Date.now()
      }
    });
    window.dispatchEvent(event);
  }

  /**
   * Trigger level up celebration
   */
  static triggerLevelUp(newLevel: number) {
    const event = new CustomEvent('cybercore:event', {
      detail: {
        type: 'level_up',
        newLevel,
        timestamp: Date.now()
      }
    });
    window.dispatchEvent(event);
  }

  /**
   * Trigger badge unlock
   */
  static triggerBadgeUnlock(badgeId: string) {
    const event = new CustomEvent('cybercore:event', {
      detail: {
        type: 'badge_unlock',
        badgeId,
        timestamp: Date.now()
      }
    });
    window.dispatchEvent(event);
  }
}