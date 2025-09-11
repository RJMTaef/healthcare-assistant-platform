import React from 'react';
import { SymptomChecker } from '../components/ai/SymptomChecker';

export const AI: React.FC = () => {
  return (
    <div className="p-8">
      <div className="max-w-4xl mx-auto">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">AI Healthcare Assistant</h1>
          <p className="text-gray-600">Get instant AI-powered medical analysis for your symptoms</p>
        </div>
        <SymptomChecker />
      </div>
    </div>
  );
};

