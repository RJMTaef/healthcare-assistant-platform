import React from 'react';
import { SymptomChecker } from '../components/ai/SymptomChecker';

export const AI: React.FC = () => {
  return (
    <div className="app-page">
      <div className="max-w-4xl mx-auto">
        <div className="page-heading flex-col">
          <h1 >Assistant prototype</h1>
          <p className="text-gray-600">Explore the symptom-checker integration with fictional scenarios. This is not a clinical tool.</p>
        </div>
        <SymptomChecker />
      </div>
    </div>
  );
};

