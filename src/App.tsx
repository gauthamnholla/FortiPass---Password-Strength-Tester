import React from 'react';
import PasswordTester from './components/PasswordTester';
import Header from './components/Header';
import BestPractices from './components/BestPractices';

function App() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-100">
      <Header />
      <main className="container mx-auto px-4 py-8 max-w-4xl">
        <PasswordTester />
        <BestPractices />
      </main>
    </div>
  );
}

export default App;