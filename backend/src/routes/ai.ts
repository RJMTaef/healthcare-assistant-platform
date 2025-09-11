import express from 'express';
import { AIService } from '../services/aiService';
import authMiddleware from '../middleware/auth';

const router = express.Router();
const aiService = new AIService();

// Debug endpoint to check environment variables
router.get('/debug', (req, res) => {
  res.json({
    aiProvider: process.env.AI_PROVIDER,
    googleApiKey: process.env.GOOGLE_API_KEY ? 'Present' : 'Missing',
    googleApiKeyLength: process.env.GOOGLE_API_KEY?.length || 0,
    config: aiService.getConfig()
  });
});

// Symptom analysis with cost tracking
router.post('/analyze-symptoms', authMiddleware, async (req, res) => {
  try {
    const { symptoms, age, gender } = req.body;
    
    if (!symptoms || !age || !gender) {
      return res.status(400).json({ error: 'Missing required fields' });
    }

    const analysis = await aiService.analyzeSymptoms(symptoms, age, gender);
    
    // Add cost estimation for transparency
    const estimatedCost = aiService.getConfig().hasOpenAI ? '$0.001-0.003' : 'Free (fallback mode)';
    
    res.json({
      ...analysis,
      estimatedCost,
      aiProvider: aiService.getConfig().provider
    });
  } catch (error) {
    res.status(500).json({ error: 'Failed to analyze symptoms' });
  }
});

// Usage tracking endpoint
router.get('/usage', authMiddleware, async (req, res) => {
  const usage = {
    totalRequests: 0, // Add counter logic later
    estimatedCost: '$0.00',
    remainingCredits: 'Check OpenAI dashboard',
    recommendations: [
      'Use GPT-3.5-turbo for cost efficiency',
      'Implement request caching',
      'Set daily usage limits'
    ]
  };
  
  res.json(usage);
});

export default router;

