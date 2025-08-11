import React, { useState, useEffect, useCallback } from 'react';
import { Eye, EyeOff, AlertTriangle, Shield, Clock, CheckCircle } from 'lucide-react';
import StrengthMeter from './StrengthMeter';
import BreachAlert from './BreachAlert';
import { analyzePassword, PasswordAnalysis } from '../utils/passwordAnalyzer';

const PasswordTester: React.FC = () => {
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [analysis, setAnalysis] = useState<PasswordAnalysis | null>(null);
  const [isCheckingBreach, setIsCheckingBreach] = useState(false);
  const [breachData, setBreachData] = useState<{
    isBreached: boolean;
    breachCount: number;
    isCommonWeak: boolean;
    message: string;
  } | null>(null);

  // Debounce breach checking to avoid excessive API calls
  const checkBreach = useCallback(
    async (passwordToCheck: string) => {
      if (!passwordToCheck) {
        setBreachData(null);
        return;
      }

      setIsCheckingBreach(true);
      try {
        const response = await fetch('http://localhost:3001/api/check-breach', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({ password: passwordToCheck }),
        });

        if (response.ok) {
          const data = await response.json();
          setBreachData(data);
        } else {
          console.error('Failed to check breach');
          setBreachData(null);
        }
      } catch (error) {
        console.error('Error checking breach:', error);
        setBreachData(null);
      } finally {
        setIsCheckingBreach(false);
      }
    },
    []
  );

  // Debounced effect for breach checking
  useEffect(() => {
    const timeoutId = setTimeout(() => {
      checkBreach(password);
    }, 500); // 500ms delay

    return () => clearTimeout(timeoutId);
  }, [password, checkBreach]);

  // Analyze password strength in real-time
  useEffect(() => {
    if (password) {
      const result = analyzePassword(password);
      setAnalysis(result);
    } else {
      setAnalysis(null);
    }
  }, [password]);

  const formatCrackTime = (seconds: number): string => {
    if (seconds < 60) return 'Less than a minute';
    if (seconds < 3600) return `${Math.round(seconds / 60)} minutes`;
    if (seconds < 86400) return `${Math.round(seconds / 3600)} hours`;
    if (seconds < 2592000) return `${Math.round(seconds / 86400)} days`;
    if (seconds < 31536000) return `${Math.round(seconds / 2592000)} months`;
    if (seconds < 31536000000) return `${Math.round(seconds / 31536000)} years`;
    return 'Centuries';
  };

  return (
    <div className="space-y-8">
      {/* Main Password Input Card */}
      <div className="bg-white/80 backdrop-blur-sm rounded-2xl shadow-xl border border-gray-200/50 p-8">
        <div className="space-y-6">
          <div className="text-center">
            <h2 className="text-2xl font-semibold text-gray-800 mb-2">
              Enter Your Password
            </h2>
            <p className="text-gray-600">
              We'll analyze its strength and security in real-time
            </p>
          </div>

          <div className="relative">
            <input
              type={showPassword ? 'text' : 'password'}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full px-4 py-4 pr-12 text-lg border-2 border-gray-300 rounded-xl focus:border-blue-500 focus:ring-4 focus:ring-blue-500/20 transition-all duration-200 bg-white/80"
              placeholder="Type your password here..."
              spellCheck={false}
              autoComplete="new-password"
            />
            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="absolute right-4 top-1/2 transform -translate-y-1/2 p-1 text-gray-500 hover:text-gray-700 transition-colors"
            >
              {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
            </button>
          </div>

          {password && (
            <div className="space-y-4">
              <StrengthMeter analysis={analysis} />
              
              {/* Breach Alert */}
              <BreachAlert 
                breachData={breachData} 
                isChecking={isCheckingBreach}
                hasPassword={!!password}
              />
            </div>
          )}
        </div>
      </div>

      {/* Analysis Results */}
      {analysis && (
        <div className="grid md:grid-cols-2 gap-6">
          {/* Time to Crack */}
          <div className="bg-white/80 backdrop-blur-sm rounded-xl shadow-lg border border-gray-200/50 p-6">
            <div className="flex items-center space-x-3 mb-4">
              <div className="p-2 bg-amber-100 rounded-lg">
                <Clock className="w-5 h-5 text-amber-600" />
              </div>
              <h3 className="text-lg font-semibold text-gray-800">Time to Crack</h3>
            </div>
            <div className="space-y-2">
              <p className="text-3xl font-bold text-gray-900">
                {formatCrackTime(analysis.crackTime)}
              </p>
              <p className="text-sm text-gray-600">
                Estimated time for a computer to crack this password
              </p>
            </div>
          </div>

          {/* Password Score */}
          <div className="bg-white/80 backdrop-blur-sm rounded-xl shadow-lg border border-gray-200/50 p-6">
            <div className="flex items-center space-x-3 mb-4">
              <div className="p-2 bg-green-100 rounded-lg">
                <Shield className="w-5 h-5 text-green-600" />
              </div>
              <h3 className="text-lg font-semibold text-gray-800">Security Score</h3>
            </div>
            <div className="space-y-2">
              <p className="text-3xl font-bold text-gray-900">
                {analysis.score + 1}/5
              </p>
              <p className="text-sm text-gray-600">
                Overall password strength rating
              </p>
            </div>
          </div>
        </div>
      )}

      {/* Feedback and Suggestions */}
      {analysis && (analysis.feedback.warning || analysis.feedback.suggestions.length > 0) && (
        <div className="bg-white/80 backdrop-blur-sm rounded-xl shadow-lg border border-gray-200/50 p-6">
          <div className="flex items-center space-x-3 mb-4">
            <div className="p-2 bg-blue-100 rounded-lg">
              <AlertTriangle className="w-5 h-5 text-blue-600" />
            </div>
            <h3 className="text-lg font-semibold text-gray-800">Improvement Suggestions</h3>
          </div>
          
          <div className="space-y-3">
            {analysis.feedback.warning && (
              <div className="flex items-start space-x-3 p-3 bg-yellow-50 rounded-lg border border-yellow-200">
                <AlertTriangle className="w-5 h-5 text-yellow-600 mt-0.5 flex-shrink-0" />
                <p className="text-yellow-800 font-medium">{analysis.feedback.warning}</p>
              </div>
            )}
            
            {analysis.feedback.suggestions.map((suggestion, index) => (
              <div key={index} className="flex items-start space-x-3 p-3 bg-blue-50 rounded-lg border border-blue-200">
                <CheckCircle className="w-5 h-5 text-blue-600 mt-0.5 flex-shrink-0" />
                <p className="text-blue-800">{suggestion}</p>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default PasswordTester;