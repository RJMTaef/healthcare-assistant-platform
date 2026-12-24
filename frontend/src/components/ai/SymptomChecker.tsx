import React, { useState } from 'react';
import { Button } from '../ui/Button';
import { Input } from '../ui/Input';
import { Card } from '../ui/Card';
import { Spinner } from '../ui/Spinner';
import { api } from '../../utils/api';

interface SymptomAnalysis {
  urgency: string;
  conditions: string[];
  nextSteps: string[];
  immediateAttention: string;
  note?: string;
  estimatedCost?: string;
  aiProvider?: string;
}

export const SymptomChecker: React.FC = () => {
  const [symptoms, setSymptoms] = useState('');
  const [age, setAge] = useState('');
  const [gender, setGender] = useState('');
  const [analysis, setAnalysis] = useState<SymptomAnalysis | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    setAnalysis(null);

    try {
      const response = await api.post('/ai/analyze-symptoms', {
        symptoms,
        age: parseInt(age),
        gender
      });
      setAnalysis(response.data as SymptomAnalysis);
    } catch {
      setError('Could not load the demo response. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const getUrgencyColor = (urgency: string) => {
    switch (urgency.toLowerCase()) {
      case 'emergency': return 'text-red-600 font-bold';
      case 'high': return 'text-orange-600 font-semibold';
      case 'medium': return 'text-yellow-600 font-semibold';
      case 'low': return 'text-green-600 font-semibold';
      default: return 'text-gray-600';
    }
  };

  return (
    <Card className="max-w-2xl mx-auto p-6">
      <h2 className="text-xl font-semibold mb-3">Try a fictional scenario</h2>
      
      <p className="text-sm text-gray-600 mb-5">Use fictional information only. Responses from the local demo mode are illustrative, not medical advice.</p>
      {error && <p role="alert" className="form-error mb-4">{error}</p>}
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="block text-sm font-medium mb-2">Age</label>
          <Input
            type="number"
            min={0}
            max={120}
            value={age}
            onChange={(e) => setAge(e.target.value)}
            placeholder="Fictional age"
            required
          />
        </div>

        <div>
          <label className="block text-sm font-medium mb-2">Gender</label>
          <select
            value={gender}
            onChange={(e) => setGender(e.target.value)}
            className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            required
          >
            <option value="">Select gender</option>
            <option value="male">Male</option>
            <option value="female">Female</option>
            <option value="other">Other</option>
          </select>
        </div>

        <div>
          <label className="block text-sm font-medium mb-2">Describe fictional symptoms</label>
          <textarea
            value={symptoms}
            onChange={(e) => setSymptoms(e.target.value)}
            placeholder="Describe your symptoms in detail..."
            className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            rows={4}
            required
          />
        </div>

        <Button
          type="submit"
          disabled={loading}
          className="w-full"
        >
          {loading ? <Spinner /> : 'Analyze Symptoms'}
        </Button>
      </form>

      {analysis && (
        <div className="mt-8 space-y-4">
          <h3 className="text-xl font-semibold">Analysis Results</h3>
          
          <div className="bg-gray-50 p-4 rounded-lg">
            <h4 className="font-medium mb-2">Urgency Level:</h4>
            <p className={getUrgencyColor(analysis.urgency)}>
              {analysis.urgency}
            </p>
          </div>

          <div className="bg-gray-50 p-4 rounded-lg">
            <h4 className="font-medium mb-2">Possible Conditions:</h4>
            <ul className="list-disc list-inside space-y-1">
              {analysis.conditions.map((condition, index) => (
                <li key={index}>{condition}</li>
              ))}
            </ul>
          </div>

          <div className="bg-gray-50 p-4 rounded-lg">
            <h4 className="font-medium mb-2">Recommended Next Steps:</h4>
            <ul className="list-disc list-inside space-y-1">
              {analysis.nextSteps.map((step, index) => (
                <li key={index}>{step}</li>
              ))}
            </ul>
          </div>

          <div className="bg-gray-50 p-4 rounded-lg">
            <h4 className="font-medium mb-2">When to Seek Immediate Attention:</h4>
            <p>{analysis.immediateAttention}</p>
          </div>

          {analysis.note && (
            <div className="bg-blue-50 border border-blue-200 p-4 rounded-lg">
              <p className="text-sm text-blue-800">{analysis.note}</p>
            </div>
          )}

          {analysis.estimatedCost && (
            <div className="bg-green-50 border border-green-200 p-4 rounded-lg">
              <p className="text-sm text-green-800">
                Estimated AI Cost: {analysis.estimatedCost}
              </p>
            </div>
          )}

          <div className="bg-yellow-50 border border-yellow-200 p-4 rounded-lg">
            <p className="text-sm text-yellow-800">
              ⚠️ <strong>Disclaimer:</strong> This AI analysis is for informational purposes only and should not replace professional medical advice. Always consult with a healthcare provider for proper diagnosis and treatment.
            </p>
          </div>
        </div>
      )}
    </Card>
  );
};

