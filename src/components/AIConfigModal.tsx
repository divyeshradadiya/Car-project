import React, { useState } from 'react';
import { Button } from './ui/Button';

interface AIConfigModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: (systemPrompt: string) => void;
  currentSystemPrompt: string;
}

export const AIConfigModal: React.FC<AIConfigModalProps> = ({
  isOpen,
  onClose,
  onSave,
  currentSystemPrompt,
}) => {
  const [systemPrompt, setSystemPrompt] = useState(currentSystemPrompt);

  const handleSave = () => {
    onSave(systemPrompt);
    onClose();
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-lg shadow-xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
        {/* Header */}
        <div className="bg-linear-to-r from-blue-600 to-blue-700 text-white p-6 sticky top-0">
          <h2 className="text-2xl font-bold">Configure AI</h2>
          <p className="text-blue-100 mt-1">Customize the AI parsing behavior</p>
        </div>

        {/* Content */}
        <div className="p-6 space-y-6">
          {/* System Prompt Section */}
          <div>
            <label className="block text-sm font-semibold text-gray-900 mb-3">
              AI System Prompt
            </label>
            <p className="text-sm text-gray-600 mb-3">
              Customize how the AI parses car data. This affects the quality of data extraction.
            </p>
            <textarea
              value={systemPrompt}
              onChange={(e) => setSystemPrompt(e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent font-mono text-sm"
              rows={8}
            />
          </div>

          {/* Help Section */}
          <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
            <p className="text-sm font-semibold text-blue-900 mb-2">💡 Tips:</p>
            <ul className="text-sm text-blue-800 space-y-1">
              <li>• Use a descriptive system prompt for better AI performance</li>
              <li>• The AI model is set to "openrouter/auto" for best results</li>
              <li>• Ensure the AI returns JSON with: make, model, year, color, status</li>
            </ul>
          </div>
        </div>

        {/* Footer */}
        <div className="bg-gray-50 border-t border-gray-200 p-6 flex gap-3 sticky bottom-0">
          <Button onClick={onClose} variant="ghost" className="flex-1">
            Cancel
          </Button>
          <Button onClick={handleSave} className="flex-1">
            Save Configuration
          </Button>
        </div>
      </div>
    </div>
  );
};
