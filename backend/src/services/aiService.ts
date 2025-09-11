import OpenAI from 'openai';
import dotenv from 'dotenv';

dotenv.config();

// AI Provider Configuration
type AIProvider = 'openai' | 'google' | 'local';

interface AIConfig {
  provider: AIProvider;
  model: string;
  maxTokens: number;
  temperature: number;
}

export class AIService {
  private openai: OpenAI | null = null;
  private config: AIConfig;

  constructor() {
    this.config = {
      provider: (process.env.AI_PROVIDER as AIProvider) || 'openai',
      model: process.env.AI_MODEL || 'gpt-3.5-turbo',
      maxTokens: parseInt(process.env.AI_MAX_TOKENS || '1000'),
      temperature: parseFloat(process.env.AI_TEMPERATURE || '0.3')
    };

    if (this.config.provider === 'openai' && process.env.OPENAI_API_KEY) {
      this.openai = new OpenAI({
        apiKey: process.env.OPENAI_API_KEY,
      });
    }
  }

  async analyzeSymptoms(symptoms: string, patientAge: number, gender: string) {
    try {
      // Try Google Cloud AI first (free)
      if (this.config.provider === 'google' && process.env.GOOGLE_API_KEY) {
        return await this.analyzeWithGoogle(symptoms, patientAge, gender);
      }

      // Fallback to OpenAI if available
      if (this.openai) {
        return await this.analyzeWithOpenAI(symptoms, patientAge, gender);
      }

      // Final fallback
      return this.getFallbackResponse(symptoms, patientAge, gender);
    } catch (error) {
      console.error('AI service error:', error);
      return this.getFallbackResponse(symptoms, patientAge, gender);
    }
  }

  private async analyzeWithGoogle(symptoms: string, age: number, gender: string) {
    const prompt = `Analyze these symptoms for a ${gender}, ${age} year old patient: ${symptoms}. 
    Provide: urgency level, possible conditions, next steps, and when to seek immediate care. 
    Format as JSON with keys: urgency, conditions, nextSteps, immediateAttention.`;

    console.log('Making Google API call with prompt:', prompt);
    console.log('API Key present:', !!process.env.GOOGLE_API_KEY);

    const response = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent?key=${process.env.GOOGLE_API_KEY}`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        contents: [{
          parts: [{
            text: prompt
          }]
        }]
      })
    });

    console.log('Google API response status:', response.status);
    const data = await response.json() as any;
    console.log('Google API response data:', JSON.stringify(data, null, 2));
    
    const aiResponse = data.candidates?.[0]?.content?.parts?.[0]?.text || '{}';
    console.log('Extracted AI response:', aiResponse);
    
    try {
      // Remove markdown code blocks if present
      let cleanResponse = aiResponse;
      if (cleanResponse.includes('```json')) {
        cleanResponse = cleanResponse.replace(/```json\n?/g, '').replace(/```\n?/g, '');
      }
      if (cleanResponse.includes('```')) {
        cleanResponse = cleanResponse.replace(/```\n?/g, '');
      }
      
      console.log('Cleaned AI response:', cleanResponse);
      return JSON.parse(cleanResponse);
    } catch (error) {
      console.log('Failed to parse AI response as JSON, using fallback');
      console.log('Parse error:', error);
      return this.getFallbackResponse(symptoms, age, gender);
    }
  }

  private async analyzeWithOpenAI(symptoms: string, age: number, gender: string) {
    const prompt = `Analyze these symptoms for a ${gender}, ${age} year old patient: ${symptoms}. 
    Provide: urgency level, possible conditions, next steps, and when to seek immediate care. 
    Format as JSON with keys: urgency, conditions, nextSteps, immediateAttention.`;

    const completion = await this.openai!.chat.completions.create({
      model: this.config.model,
      messages: [
        {
          role: "system",
          content: "You are a medical AI assistant. Always recommend professional consultation. Never provide definitive diagnoses."
        },
        {
          role: "user",
          content: prompt
        }
      ],
      temperature: this.config.temperature,
      max_tokens: this.config.maxTokens
    });

    const response = completion.choices[0]?.message?.content;
    return JSON.parse(response || '{}');
  }

  // Fallback response when AI is not available
  private getFallbackResponse(symptoms: string, age: number, gender: string) {
    return {
      urgency: "Medium",
      conditions: ["General symptoms - requires professional evaluation"],
      nextSteps: [
        "Schedule an appointment with a healthcare provider",
        "Monitor symptoms for changes",
        "Keep a symptom diary"
      ],
      immediateAttention: "Seek immediate care if symptoms worsen or become severe",
      note: "AI analysis temporarily unavailable - please consult a healthcare professional"
    };
  }

  // Get current AI configuration
  getConfig() {
    return {
      ...this.config,
      hasOpenAI: !!this.openai,
      hasGoogle: !!(this.config.provider === 'google' && process.env.GOOGLE_API_KEY),
      provider: this.config.provider
    };
  }

  // Update AI configuration (useful for switching providers)
  updateConfig(newConfig: Partial<AIConfig>) {
    this.config = { ...this.config, ...newConfig };
    
    // Reinitialize OpenAI if switching to it
    if (this.config.provider === 'openai' && process.env.OPENAI_API_KEY) {
      this.openai = new OpenAI({
        apiKey: process.env.OPENAI_API_KEY,
      });
    }
  }
}

