// Car Inventory Types
export interface CarData {
  make: string;
  model: string;
  year: number | string;
  color: string;
  status: 'New' | 'Used' | 'CPO' | 'Other';
}

export interface ProcessingRow {
  id: string;
  rowNumber: number;
  rawData: string;
  structuredData: CarData | null;
  status: 'pending' | 'processed';
  isEdited: boolean;
}

export interface AppState {
  csvData: ProcessingRow[];
  currentRowIndex: number;
  isProcessingMode: boolean;
  aiConfig: {
    apiKey: string;
    model: string;
    baseUrl: string;
  };
}
