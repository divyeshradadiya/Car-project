import React, { useState, useEffect } from 'react';
import { Button } from './ui/Button';
import { Input } from './ui/Input';
import { Select } from './ui/Select';
import { AIService } from '../services/aiService';
import type { ProcessingRow, CarData } from '../types';

interface ProcessingScreenProps {
  rows: ProcessingRow[];
  onRowsUpdate: (rows: ProcessingRow[]) => void;
  aiService: AIService | null;
  onConfigOpen: () => void;
}

export const ProcessingScreen: React.FC<ProcessingScreenProps> = ({ rows, onRowsUpdate, aiService, onConfigOpen }) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [formData, setFormData] = useState<CarData | null>(null);
  const [isLoadingAI, setIsLoadingAI] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [successMessage, setSuccessMessage] = useState<string | null>(null);

  const currentRow = rows[currentIndex];

  // Load AI parsed data for current row
  useEffect(() => {
    const loadAIData = async () => {
      if (!currentRow || currentRow.structuredData) {
        setFormData(currentRow?.structuredData || null);
        return;
      }

      if (!aiService) {
        setError('AI Service not configured. Please set up your API key.');
        return;
      }

      setIsLoadingAI(true);
      setError(null);
      try {
        const parsed = await aiService.parseCarData(currentRow.rawData);
        setFormData(parsed);

        // Update row with parsed data
        const updated = [...rows];
        updated[currentIndex] = {
          ...updated[currentIndex],
          structuredData: parsed,
        };
        onRowsUpdate(updated);
      } catch (err) {
        setError(`Failed to parse data: ${(err as Error).message}`);
        // Set empty form on error
        setFormData({
          make: '',
          model: '',
          year: new Date().getFullYear(),
          color: '',
          status: 'Used',
        });
      } finally {
        setIsLoadingAI(false);
      }
    };

    loadAIData();
  }, [currentIndex, currentRow?.id]);

  const handleInputChange = (field: keyof CarData, value: string | number) => {
    if (!formData) return;
    setFormData({
      ...formData,
      [field]: value,
    });

    // Mark row as edited
    const updated = [...rows];
    updated[currentIndex] = {
      ...updated[currentIndex],
      isEdited: true,
    };
    onRowsUpdate(updated);
  };

  const handleSubmit = async () => {
    if (!formData) return;

    setIsSubmitting(true);
    setError(null);
    setSuccessMessage(null);

    try {
      // Simulate API call with 1s delay
      await new Promise((resolve) => setTimeout(resolve, 1000));

      // Mark row as processed
      const updated = [...rows];
      updated[currentIndex] = {
        ...updated[currentIndex],
        structuredData: formData,
        status: 'processed',
      };
      onRowsUpdate(updated);

      setSuccessMessage('Row submitted successfully!');

      // Auto-advance to next unprocessed row
      const nextUnprocessedIndex = updated.findIndex(
        (r, idx) => idx > currentIndex && r.status === 'pending'
      );
      if (nextUnprocessedIndex >= 0) {
        setTimeout(() => {
          setCurrentIndex(nextUnprocessedIndex);
          setSuccessMessage(null);
        }, 1500);
      }
    } catch (err) {
      setError(`Submission failed: ${(err as Error).message}`);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleRetryAI = async () => {
    if (!aiService) {
      setError('AI Service not configured');
      return;
    }

    setIsLoadingAI(true);
    setError(null);
    try {
      const parsed = await aiService.parseCarData(currentRow.rawData);
      setFormData(parsed);

      const updated = [...rows];
      updated[currentIndex] = {
        ...updated[currentIndex],
        structuredData: parsed,
      };
      onRowsUpdate(updated);
    } catch (err) {
      setError(`Failed to re-parse data: ${(err as Error).message}`);
    } finally {
      setIsLoadingAI(false);
    }
  };

  const handleNavigate = (direction: 'prev' | 'next') => {
    if (direction === 'prev' && currentIndex > 0) {
      setCurrentIndex(currentIndex - 1);
      setSuccessMessage(null);
    } else if (direction === 'next' && currentIndex < rows.length - 1) {
      setCurrentIndex(currentIndex + 1);
      setSuccessMessage(null);
    }
  };

  // Keyboard shortcuts
  useEffect(() => {
    const handleKeyPress = (e: KeyboardEvent) => {
      if (e.key === 'ArrowLeft') handleNavigate('prev');
      if (e.key === 'ArrowRight') handleNavigate('next');
    };
    window.addEventListener('keydown', handleKeyPress);
    return () => window.removeEventListener('keydown', handleKeyPress);
  }, [currentIndex, rows.length]);

  const isCurrentRowProcessed = currentRow?.status === 'processed';
  const isFormDisabled = isCurrentRowProcessed || isLoadingAI || isSubmitting;

  const processedCount = rows.filter((r) => r.status === 'processed').length;

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white shadow-sm border-b border-gray-200 sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-4 py-4 flex justify-between items-center">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">Car Inventory Processing</h1>
            <p className="text-sm text-gray-600">
              Row {currentIndex + 1} of {rows.length} • Processed: {processedCount}/{rows.length}
            </p>
          </div>
          <Button onClick={onConfigOpen} variant="ghost">
            ⚙️ Configure AI
          </Button>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto p-6">
        <div className="grid grid-cols-1 xl:grid-cols-2 gap-8 min-h-[calc(100vh-120px)]">
          {/* Left Panel - Raw Data */}
          <div className="bg-white rounded-lg shadow-md p-8 flex flex-col">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-xl font-semibold text-gray-900">Raw Data (JSON)</h2>
              <div
                className={`px-3 py-1 rounded-full text-xs font-semibold ${
                  isCurrentRowProcessed
                    ? 'bg-green-100 text-green-700'
                    : 'bg-yellow-100 text-yellow-700'
                }`}
              >
                {isCurrentRowProcessed ? '✓ Processed' : '⏳ Pending'}
              </div>
            </div>

            <div className="bg-gray-100 text-gray-900 rounded-lg p-6 mb-8 font-mono text-base overflow-wrap-anywhere border flex-1 min-h-[200px] flex flex-col">
              <pre className="whitespace-pre-wrap flex-1 text-left">
                {JSON.stringify({ raw_data: currentRow?.rawData }, null, 2)}
              </pre>
            </div>

            {/* Navigation */}
            <div className="flex gap-3 justify-between">
              <Button
                onClick={() => handleNavigate('prev')}
                disabled={currentIndex === 0}
                variant="secondary"
                className="flex-1"
              >
                ← Previous
              </Button>
              <div className="flex-1 text-center text-sm text-gray-600 py-2">
                {currentIndex + 1} / {rows.length}
              </div>
              <Button
                onClick={() => handleNavigate('next')}
                disabled={currentIndex === rows.length - 1}
                variant="secondary"
                className="flex-1"
              >
                Next →
              </Button>
            </div>
          </div>

          {/* Right Panel - AI Processed Data */}
          <div className="bg-white rounded-lg shadow-md p-8 flex flex-col">
            <h2 className="text-xl font-semibold text-gray-900 mb-8">Structured Data</h2>

            {isLoadingAI && (
              <div className="text-center py-8">
                <div className="animate-spin h-8 w-8 border-4 border-blue-500 border-t-transparent rounded-full mx-auto mb-2" />
                <p className="text-gray-600">Parsing with AI...</p>
              </div>
            )}

            {error && (
              <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg mb-4">
                {error}
              </div>
            )}

            {successMessage && (
              <div className="bg-green-50 border border-green-200 text-green-700 px-4 py-3 rounded-lg mb-4">
                {successMessage}
              </div>
            )}

            {formData && !isLoadingAI && (
              <div className="flex-1 flex flex-col">
                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    handleSubmit();
                  }}
                  className="space-y-6 flex-1"
                >
                {/* Make */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1 text-left">Make</label>
                  <Input
                    type="text"
                    value={formData.make}
                    onChange={(e) => handleInputChange('make', e.target.value)}
                    disabled={isFormDisabled}
                  />
                </div>

                {/* Model */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1 text-left">Model</label>
                  <Input
                    type="text"
                    value={formData.model}
                    onChange={(e) => handleInputChange('model', e.target.value)}
                    disabled={isFormDisabled}
                  />
                </div>

                {/* Year */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1 text-left">Year</label>
                  <Input
                    type="number"
                    value={formData.year}
                    onChange={(e) => handleInputChange('year', parseInt(e.target.value))}
                    disabled={isFormDisabled}
                    min="1980"
                    max={new Date().getFullYear() + 1}
                  />
                </div>

                {/* Color */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1 text-left">Color</label>
                  <Input
                    type="text"
                    value={formData.color}
                    onChange={(e) => handleInputChange('color', e.target.value)}
                    disabled={isFormDisabled}
                  />
                </div>

                {/* Status */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1 text-left">Status</label>
                  <Select
                    value={formData.status}
                    onChange={(e) => handleInputChange('status', e.target.value as CarData['status'])}
                    disabled={isFormDisabled}
                  >
                    <option value="New">New</option>
                    <option value="Used">Used</option>
                    <option value="CPO">CPO (Certified Pre-Owned)</option>
                    <option value="Other">Other</option>
                  </Select>
                </div>

                {/* Action Buttons */}
                <div className="flex gap-3 pt-4">
                  <Button
                    onClick={handleRetryAI}
                    variant="ghost"
                    disabled={isFormDisabled}
                    className="flex-1"
                  >
                    🔄 Re-Run AI
                  </Button>
                  <Button
                    type="submit"
                    disabled={isFormDisabled}
                    isLoading={isSubmitting}
                    className="flex-1"
                  >
                    {isCurrentRowProcessed ? '✓ Submitted' : 'Submit'}
                  </Button>
                </div>
              </form>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
