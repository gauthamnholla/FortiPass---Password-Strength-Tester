import React from 'react';
import { AlertCircle, Shield, Loader2 } from 'lucide-react';

interface BreachAlertProps {
  breachData: {
    isBreached: boolean;
    breachCount: number;
    isCommonWeak: boolean;
    message: string;
  } | null;
  isChecking: boolean;
  hasPassword: boolean;
}

const BreachAlert: React.FC<BreachAlertProps> = ({ breachData, isChecking, hasPassword }) => {
  if (!hasPassword) return null;

  if (isChecking) {
    return (
      <div className="flex items-center space-x-3 p-4 bg-blue-50 border border-blue-200 rounded-xl">
        <Loader2 className="w-5 h-5 text-blue-600 animate-spin" />
        <span className="text-blue-800 font-medium">Checking for security breaches...</span>
      </div>
    );
  }

  if (!breachData) return null;

  if (breachData.isBreached) {
    return (
      <div className="p-4 bg-red-50 border-2 border-red-200 rounded-xl">
        <div className="flex items-start space-x-3">
          <AlertCircle className="w-6 h-6 text-red-600 mt-0.5 flex-shrink-0" />
          <div className="space-y-2">
            <h4 className="font-bold text-red-800 text-lg">
              ⚠️ Security Alert: Password Found in Data Breach
            </h4>
            <p className="text-red-700 font-medium">
              {breachData.message}
            </p>
            <p className="text-red-600 text-sm">
              This password should not be used as it has been compromised in previous security breaches.
              Please choose a different, unique password.
            </p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="flex items-center space-x-3 p-4 bg-green-50 border border-green-200 rounded-xl">
      <Shield className="w-5 h-5 text-green-600" />
      <span className="text-green-800 font-medium">✅ No security breaches found for this password</span>
    </div>
  );
};

export default BreachAlert;