import OpenAI from 'openai';
import type { CarData } from '../types';

interface AIConfig {
  apiKey: string;
  model: string;
  baseUrl: string;
}

const DEFAULT_SYSTEM_PROMPT = `You are a CSV data parsing assistant specialized in extracting car inventory information from unstructured text. 
Parse the provided raw text and extract the following fields into a structured JSON format:
- make: Car manufacturer (e.g., Toyota, Honda, Ford)
- model: Car model name (e.g., Corolla, Civic)
- year: Year of manufacture (4-digit number)
- color: Car color (e.g., Red, Blue, Black)
- status: Condition status - must be one of: "New", "Used", "CPO", or "Other"

If any field is missing or unclear, provide your best inference based on context.
Always return valid JSON in this format:
{
  "make": "string",
  "model": "string", 
  "year": number,
  "color": "string",
  "status": "New" | "Used" | "CPO" | "Other"
}`;

export class AIService {
  private client: OpenAI;
  private systemPrompt: string = DEFAULT_SYSTEM_PROMPT;

  constructor(config: AIConfig) {
    this.client = new OpenAI({
      apiKey: config.apiKey,
      baseURL: config.baseUrl,
      dangerouslyAllowBrowser: true, // Required for client-side usage
    });
  }

  setSystemPrompt(prompt: string) {
    this.systemPrompt = prompt;
  }

  getSystemPrompt(): string {
    return this.systemPrompt;
  }

  async parseCarData(rawData: string): Promise<CarData> {
    try {
      console.log('Making API call to OpenRouter with data:', rawData);
      
      const completion = await this.client.chat.completions.create({
        model: 'openrouter/auto',
        messages: [
          {
            role: 'system',
            content: this.systemPrompt,
          },
          {
            role: 'user',
            content: `Parse this car data: ${rawData}`,
          },
        ],
        temperature: 0.3,
        max_tokens: 500,
      });

      console.log('API response received:', completion);

      const content = completion.choices[0]?.message?.content;
      if (!content) {
        throw new Error('No response content from AI model');
      }

      // Extract JSON from response
      const jsonMatch = content.match(/\{[\s\S]*\}/);
      if (!jsonMatch) {
        throw new Error('Could not parse JSON from AI response');
      }

      const parsed = JSON.parse(jsonMatch[0]);

      // Validate and normalize the response
      const carData: CarData = {
        make: String(parsed.make || '').trim(),
        model: String(parsed.model || '').trim(),
        year: isNaN(parseInt(parsed.year)) ? new Date().getFullYear() : parseInt(parsed.year),
        color: String(parsed.color || '').trim(),
        status: (['New', 'Used', 'CPO', 'Other'].includes(parsed.status) ? parsed.status : 'Other') as CarData['status'],
      };

      return carData;
    } catch (error) {
      console.error('AI Service Error:', error);
      
      // Handle OpenAI SDK errors
      if (error instanceof Error) {
        // Check for specific error types
        const errorMessage = error.message.toLowerCase();
        
        if (errorMessage.includes('401') || errorMessage.includes('unauthorized') || errorMessage.includes('invalid api key')) {
          console.warn('API key invalid, falling back to manual parsing');
          return this.fallbackParseCarData(rawData);
        } else if (errorMessage.includes('429') || errorMessage.includes('rate limit')) {
          throw new Error('Rate limit exceeded. Please try again later.');
        } else if (errorMessage.includes('402') || errorMessage.includes('insufficient') || errorMessage.includes('credits')) {
          console.warn('Insufficient credits, falling back to manual parsing');
          return this.fallbackParseCarData(rawData);
        } else if (errorMessage.includes('network') || errorMessage.includes('connection')) {
          console.warn('Network error, falling back to manual parsing');
          return this.fallbackParseCarData(rawData);
        } else {
          console.warn(`API Error, falling back to manual parsing: ${error.message}`);
          return this.fallbackParseCarData(rawData);
        }
      } else {
        // Non-Error exception
        console.warn(`Unexpected error, falling back to manual parsing: ${String(error)}`);
        return this.fallbackParseCarData(rawData);
      }
    }
  }

  private fallbackParseCarData(rawData: string): CarData {
    console.log('Using fallback parsing for:', rawData);
    
    // Simple regex-based parsing as fallback
    const lowerData = rawData.toLowerCase();
    
    // Extract make
    const makePatterns = [
      /\b(toyota|honda|ford|chevrolet|bmw|mercedes|audi|nissan|hyundai|kia|volkswagen|subaru|mitsubishi|mazda|lexus|acura|infiniti|cadillac|lincoln|jeep|dodge|chrysler|ram|gmc|buick|volvo|land rover|jaguar|porsche|ferrari|lamborghini|tesla)\b/i
    ];
    
    let make = '';
    for (const pattern of makePatterns) {
      const match = rawData.match(pattern);
      if (match) {
        make = match[1];
        break;
      }
    }
    
    // Extract model (common models)
    const modelPatterns = [
      /\b(corolla|civic|camry|accord|mustang|f-150|silverado|camaro|3-series|5-series|c-class|e-class|altima|sonata|optima|jetta|golf|outback|eclipse|miata|rx|mdx|q50|escalade|navigator|wrangler|charger|300|challenger|1500|yukon|enclave|xc90|range rover|f-type|911|488|huracan|model 3|model s|model x|model y)\b/i
    ];
    
    let model = '';
    for (const pattern of modelPatterns) {
      const match = rawData.match(pattern);
      if (match) {
        model = match[1];
        break;
      }
    }
    
    // Extract year (4-digit numbers between 1900-2030)
    const yearMatch = rawData.match(/\b(19|20)\d{2}\b/);
    const year = yearMatch ? parseInt(yearMatch[0]) : new Date().getFullYear();
    
    // Extract color
    const colorPatterns = [
      /\b(white|black|silver|gray|grey|blue|red|green|yellow|orange|brown|tan|beige|gold|bronze|purple|pink)\b/i
    ];
    
    let color = '';
    for (const pattern of colorPatterns) {
      const match = rawData.match(pattern);
      if (match) {
        color = match[1];
        break;
      }
    }
    
    // Determine status
    let status: CarData['status'] = 'Other';
    if (lowerData.includes('new') || lowerData.includes('2024') || lowerData.includes('2025')) {
      status = 'New';
    } else if (lowerData.includes('used') || lowerData.includes('pre-owned')) {
      status = 'Used';
    } else if (lowerData.includes('cpo') || lowerData.includes('certified')) {
      status = 'CPO';
    }
    
    return {
      make: make || 'Unknown',
      model: model || 'Unknown', 
      year,
      color: color || 'Unknown',
      status,
    };
  }
}

export const createAIService = (apiKey: string): AIService => {
  return new AIService({
    apiKey,
    model: 'openrouter/auto',
    baseUrl: 'https://openrouter.ai/api/v1',
  });
};
