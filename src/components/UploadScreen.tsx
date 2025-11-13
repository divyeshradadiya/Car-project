import React, { useRef } from 'react';
import { Button } from './ui/Button';
import { parseCSVFile, MOCK_CSV_DATA } from '../utils/csvParser';
import type { ProcessingRow } from '../types';

interface UploadScreenProps {
  onDataLoaded: (data: ProcessingRow[]) => void;
  isLoading: boolean;
}

export const UploadScreen: React.FC<UploadScreenProps> = ({ onDataLoaded, isLoading }) => {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [error, setError] = React.useState<string | null>(null);
  const [fileName, setFileName] = React.useState<string | null>(null);

  const handleFileSelect = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setError(null);
    setFileName(file.name);

    if (!file.name.endsWith('.csv')) {
      setError('Please select a CSV file');
      return;
    }

    try {
      const data = await parseCSVFile(file);
      if (data.length === 0) {
        setError('CSV file appears to be empty');
        return;
      }
      onDataLoaded(data);
    } catch (err) {
      setError(`Error reading file: ${(err as Error).message}`);
      setFileName(null);
    }
  };

  const handleUseMockData = () => {
    onDataLoaded(MOCK_CSV_DATA);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-blue-100 flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl shadow-xl p-12 max-w-2xl w-full">
        <div className="mb-8">
          <h1 className="text-5xl font-bold text-gray-900 mb-4">Car Inventory Tool</h1>
          <p className="text-gray-600 text-lg">Upload a CSV file to get started</p>
        </div>

        <div className="mb-6">
          <div
            className="border-2 border-dashed border-blue-300 rounded-lg p-8 text-center cursor-pointer hover:border-blue-500 transition-colors"
            onClick={() => fileInputRef.current?.click()}
          >
            <div className="mb-2">
              <svg
                className="mx-auto h-12 w-12 text-blue-400"
                stroke="currentColor"
                fill="none"
                viewBox="0 0 48 48"
              >
                <path
                  d="M28 8H12a4 4 0 00-4 4v20a4 4 0 004 4h24a4 4 0 004-4V20m-10-8l-4-4m4 4h6m-6 0l-4 4"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </div>
            <p className="text-gray-600 mb-1">
              <span className="font-semibold text-blue-600">Click to upload</span> or drag and drop
            </p>
            <p className="text-sm text-gray-500">CSV files only</p>
            {fileName && <p className="text-sm text-green-600 mt-2 font-medium">{fileName}</p>}
          </div>
          <input
            ref={fileInputRef}
            type="file"
            accept=".csv"
            onChange={handleFileSelect}
            className="hidden"
          />
        </div>

        {error && <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg mb-6">{error}</div>}

        <div className="mb-6">
          <p className="text-center text-gray-500 text-sm mb-4">or</p>
          <Button onClick={handleUseMockData} variant="secondary" className="w-full" disabled={isLoading}>
            Use Demo Data
          </Button>
        </div>

        <div className="bg-blue-50 rounded-lg p-4">
          <p className="text-sm text-gray-600">
            <span className="font-semibold text-blue-900">How it works:</span>
          </p>
          <ul className="text-xs text-gray-600 mt-2 space-y-1">
            <li>• Upload your CSV file</li>
            <li>• AI parses each row into structured data</li>
            <li>• Review and correct if needed</li>
            <li>• Submit verified data</li>
          </ul>
        </div>
      </div>
    </div>
  );
};
