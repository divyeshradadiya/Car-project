import { useState, useEffect } from 'react';
import { UploadScreen } from './components/UploadScreen';
import { ProcessingScreen } from './components/ProcessingScreen';
import { AIConfigModal } from './components/AIConfigModal';
import { createAIService, AIService } from './services/aiService';
import type { ProcessingRow } from './types';
import './App.css';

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

export default function App() {
  const [csvData, setCsvData] = useState<ProcessingRow[]>([]);
  const [isProcessingMode, setIsProcessingMode] = useState(false);
  const [aiService, setAiService] = useState<AIService | null>(null);
  const [isConfigModalOpen, setIsConfigModalOpen] = useState(false);
  
  // Get API key from environment variable or localStorage
  const apiKey = import.meta.env.VITE_OPENROUTER_API_KEY ||
    localStorage.getItem('ai_api_key') ||
    '';
  
  const [systemPrompt, setSystemPrompt] = useState(() =>
    localStorage.getItem('ai_system_prompt') || DEFAULT_SYSTEM_PROMPT
  );

  // Initialize AI service when API key changes
  useEffect(() => {
    if (apiKey.trim()) {
      const service = createAIService(apiKey);
      service.setSystemPrompt(systemPrompt);
      setAiService(service);
    } else {
      setAiService(null);
    }
  }, [apiKey, systemPrompt]);

  const handleDataLoaded = (data: ProcessingRow[]) => {
    setCsvData(data);
    setIsProcessingMode(true);
  };

  const handleSaveAIConfig = (newSystemPrompt: string) => {
    setSystemPrompt(newSystemPrompt);
    localStorage.setItem('ai_system_prompt', newSystemPrompt);
  };

  const handleRowsUpdate = (updatedRows: ProcessingRow[]) => {
    setCsvData(updatedRows);
  };

  return (
    <div className="bg-gray-50 min-h-screen">
      {!isProcessingMode ? (
        <UploadScreen onDataLoaded={handleDataLoaded} isLoading={false} />
      ) : (
        <>
          <ProcessingScreen
            rows={csvData}
            onRowsUpdate={handleRowsUpdate}
            aiService={aiService}
            onConfigOpen={() => setIsConfigModalOpen(true)}
          />
          <AIConfigModal
            isOpen={isConfigModalOpen}
            onClose={() => setIsConfigModalOpen(false)}
            onSave={handleSaveAIConfig}
            currentSystemPrompt={systemPrompt}
          />
        </>
      )}
    </div>
  );
}
