import React from 'react';
import { PasswordAnalysis } from '../utils/passwordAnalyzer';

interface StrengthMeterProps {
  analysis: PasswordAnalysis | null;
}

const StrengthMeter: React.FC<StrengthMeterProps> = ({ analysis }) => {
  if (!analysis) return null;

  const strengthLevels = [
    { label: 'Very Weak', color: 'bg-red-500', bgColor: 'bg-red-50', textColor: 'text-red-700' },
    { label: 'Weak', color: 'bg-orange-500', bgColor: 'bg-orange-50', textColor: 'text-orange-700' },
    { label: 'Fair', color: 'bg-yellow-500', bgColor: 'bg-yellow-50', textColor: 'text-yellow-700' },
    { label: 'Good', color: 'bg-blue-500', bgColor: 'bg-blue-50', textColor: 'text-blue-700' },
    { label: 'Very Strong', color: 'bg-green-500', bgColor: 'bg-green-50', textColor: 'text-green-700' },
  ];

  const currentStrength = strengthLevels[analysis.score];
  const fillPercentage = ((analysis.score + 1) / 5) * 100;

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <span className="text-sm font-medium text-gray-700">Password Strength</span>
        <span className={`text-sm font-semibold px-3 py-1 rounded-full ${currentStrength.bgColor} ${currentStrength.textColor}`}>
          {currentStrength.label}
        </span>
      </div>
      
      {/* Animated strength bar */}
      <div className="relative">
        <div className="h-3 bg-gray-200 rounded-full overflow-hidden">
          <div
            className={`h-full ${currentStrength.color} transition-all duration-500 ease-out relative`}
            style={{ width: `${fillPercentage}%` }}
          >
            <div className="absolute inset-0 bg-white/30 animate-pulse"></div>
          </div>
        </div>
        
        {/* Strength level indicators */}
        <div className="flex justify-between mt-2">
          {strengthLevels.map((level, index) => (
            <div key={level.label} className="flex flex-col items-center">
              <div
                className={`w-2 h-2 rounded-full transition-all duration-300 ${
                  index <= analysis.score 
                    ? level.color 
                    : 'bg-gray-300'
                }`}
              />
              <span className={`text-xs mt-1 font-medium transition-colors duration-300 ${
                index === analysis.score 
                  ? level.textColor
                  : 'text-gray-400'
              }`}>
                {level.label.split(' ')[0]}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default StrengthMeter;