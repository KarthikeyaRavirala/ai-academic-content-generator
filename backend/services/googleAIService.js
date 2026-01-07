const { GoogleGenerativeAI } = require('@google/generative-ai');
const config = require('../config/config');

class GoogleAIService {
  constructor() {
    // Defer initialization until first use to allow env vars to load
    this.initialized = false;
    this.generativeAI = null;
    this.model = null;
  }

  async initialize() {
    if (!this.initialized) {
      if (!config.google.apiKey) {
        throw new Error('Google API key is not configured. Please set GOOGLE_API_KEY in your environment variables.');
      }
      
      this.generativeAI = new GoogleGenerativeAI(config.google.apiKey);
      this.model = this.generativeAI.getGenerativeModel({ 
        model: config.google.modelName 
      });
      this.initialized = true;
    }
  }

  async generateContent(prompt, options = {}) {
    await this.initialize(); // Ensure initialization before use
    
    try {
      const generationConfig = {
        temperature: options.temperature || config.google.temperature,
        maxOutputTokens: options.maxOutputTokens || config.google.maxOutputTokens,
      };

      const result = await this.model.generateContent({
        contents: [{
          role: 'user',
          parts: [{
            text: prompt
          }]
        }],
        generationConfig,
      });

      const response = await result.response;
      return response.text();
    } catch (error) {
      console.error('Error generating content with Google AI:', error);
      throw new Error(`Google AI API error: ${error.message}`);
    }
  }
}

module.exports = GoogleAIService;