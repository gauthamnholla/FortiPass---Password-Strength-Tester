import React from 'react';
import { Shield, Key, Eye, RefreshCw, Smartphone, AlertTriangle } from 'lucide-react';

const BestPractices: React.FC = () => {
  const practices = [
    {
      icon: Key,
      title: 'Use a Mix of Characters',
      description: 'Combine uppercase letters, lowercase letters, numbers, and special characters.',
      color: 'blue',
    },
    {
      icon: Eye,
      title: 'Make It Long',
      description: 'Aim for at least 12-16 characters. Length is more important than complexity.',
      color: 'green',
    },
    {
      icon: RefreshCw,
      title: 'Avoid Common Patterns',
      description: 'Don\'t use dictionary words, personal information, or predictable patterns.',
      color: 'purple',
    },
    {
      icon: Smartphone,
      title: 'Use a Password Manager',
      description: 'Let a trusted password manager generate and store unique passwords for each account.',
      color: 'indigo',
    },
    {
      icon: Shield,
      title: 'Enable Two-Factor Authentication',
      description: 'Add an extra layer of security with 2FA wherever possible.',
      color: 'emerald',
    },
    {
      icon: AlertTriangle,
      title: 'Never Reuse Passwords',
      description: 'Use a unique password for every account, especially important ones.',
      color: 'red',
    },
  ];

  const getColorClasses = (color: string) => {
    const colorMap: { [key: string]: string } = {
      blue: 'bg-blue-100 text-blue-600',
      green: 'bg-green-100 text-green-600',
      purple: 'bg-purple-100 text-purple-600',
      indigo: 'bg-indigo-100 text-indigo-600',
      emerald: 'bg-emerald-100 text-emerald-600',
      red: 'bg-red-100 text-red-600',
    };
    return colorMap[color] || 'bg-gray-100 text-gray-600';
  };

  return (
    <div className="bg-white/80 backdrop-blur-sm rounded-2xl shadow-xl border border-gray-200/50 p-8 mt-8">
      <div className="text-center mb-8">
        <h2 className="text-3xl font-bold text-gray-800 mb-3">
          Password Security Best Practices
        </h2>
        <p className="text-gray-600 max-w-2xl mx-auto">
          Follow these guidelines to create strong, secure passwords that protect your digital accounts
        </p>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {practices.map((practice, index) => {
          const Icon = practice.icon;
          return (
            <div
              key={index}
              className="group p-6 border border-gray-200 rounded-xl hover:shadow-lg transition-all duration-300 hover:border-gray-300 bg-white/50"
            >
              <div className="flex items-start space-x-4">
                <div className={`p-3 rounded-xl ${getColorClasses(practice.color)} group-hover:scale-110 transition-transform duration-300`}>
                  <Icon className="w-6 h-6" />
                </div>
                <div className="flex-1">
                  <h3 className="font-semibold text-gray-800 mb-2 group-hover:text-gray-900 transition-colors">
                    {practice.title}
                  </h3>
                  <p className="text-gray-600 text-sm leading-relaxed">
                    {practice.description}
                  </p>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      <div className="mt-8 p-6 bg-gradient-to-r from-blue-50 to-indigo-50 rounded-xl border border-blue-200">
        <div className="flex items-start space-x-4">
          <Shield className="w-8 h-8 text-blue-600 mt-1" />
          <div>
            <h3 className="text-lg font-semibold text-blue-900 mb-2">
              Pro Tip: Use Passphrases
            </h3>
            <p className="text-blue-800 text-sm leading-relaxed">
              Consider using a memorable passphrase made of 4-6 random words, like 
              <code className="mx-1 px-2 py-1 bg-blue-200 rounded text-blue-900 font-mono text-xs">
                correct-horse-battery-staple
              </code>. 
              They're easier to remember but still very secure when long enough.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BestPractices;