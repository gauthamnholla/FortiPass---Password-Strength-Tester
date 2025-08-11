import zxcvbn from 'zxcvbn';

export interface PasswordAnalysis {
  score: number; // 0-4 (Very Weak to Very Strong)
  crackTime: number; // in seconds
  feedback: {
    warning: string;
    suggestions: string[];
  };
  guesses: number;
  guessesLog10: number;
}

export function analyzePassword(password: string): PasswordAnalysis {
  if (!password) {
    return {
      score: 0,
      crackTime: 0,
      feedback: {
        warning: '',
        suggestions: [],
      },
      guesses: 0,
      guessesLog10: 0,
    };
  }

  const result = zxcvbn(password);
  
  return {
    score: result.score,
    crackTime: result.crack_times_seconds.offline_slow_hashing_1e4_per_second,
    feedback: {
      warning: result.feedback.warning || '',
      suggestions: result.feedback.suggestions || [],
    },
    guesses: result.guesses,
    guessesLog10: result.guesses_log10,
  };
}

// Additional utility functions for password analysis
export function getPasswordStrengthLabel(score: number): string {
  const labels = ['Very Weak', 'Weak', 'Fair', 'Good', 'Very Strong'];
  return labels[score] || 'Unknown';
}

export function getPasswordStrengthColor(score: number): string {
  const colors = ['red', 'orange', 'yellow', 'blue', 'green'];
  return colors[score] || 'gray';
}