import type { ProcessingRow } from '../types';

export const parseCSVFile = (file: File): Promise<ProcessingRow[]> => {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();

    reader.onload = (e) => {
      try {
        const text = e.target?.result as string;
        const lines = text.split('\n').filter((line) => line.trim());

        // Skip header row if it exists
        let startIndex = 0;
        if (lines.length > 0 && looksLikeHeader(lines[0])) {
          startIndex = 1;
        }

        const rows: ProcessingRow[] = lines
          .slice(startIndex)
          .filter((line) => line.trim())
          .map((line, index) => ({
            id: `row-${index}`,
            rowNumber: index + 1,
            rawData: line,
            structuredData: null,
            status: 'pending' as const,
            isEdited: false,
          }));

        resolve(rows);
      } catch (error) {
        reject(error);
      }
    };

    reader.onerror = () => {
      reject(new Error('Failed to read file'));
    };

    reader.readAsText(file);
  });
};

const looksLikeHeader = (line: string): boolean => {
  const lowerLine = line.toLowerCase();
  const headerKeywords = ['make', 'model', 'year', 'color', 'status', 'id', 'name'];
  const matches = headerKeywords.filter((keyword) => lowerLine.includes(keyword));
  return matches.length >= 2; // Likely a header if it contains 2+ header-like words
};

// Mock CSV data for testing
export const MOCK_CSV_DATA: ProcessingRow[] = [
  {
    id: 'row-0',
    rowNumber: 1,
    rawData: '2020, Toyota, Red, Corolla, Used',
    structuredData: null,
    status: 'pending',
    isEdited: false,
  },
  {
    id: 'row-1',
    rowNumber: 2,
    rawData: 'Honda Civic 2019 Blue New',
    structuredData: null,
    status: 'pending',
    isEdited: false,
  },
  {
    id: 'row-2',
    rowNumber: 3,
    rawData: 'Used Ford F-150 2018 - Black',
    structuredData: null,
    status: 'pending',
    isEdited: false,
  },
  {
    id: 'row-3',
    rowNumber: 4,
    rawData: '2021 Chevrolet Silverado, Silver, CPO',
    structuredData: null,
    status: 'pending',
    isEdited: false,
  },
  {
    id: 'row-4',
    rowNumber: 5,
    rawData: 'BMW X5 2022 White New Condition',
    structuredData: null,
    status: 'pending',
    isEdited: false,
  },
  {
    id: 'row-5',
    rowNumber: 6,
    rawData: 'Used | 2017 | Hyundai | Elantra | Gray',
    structuredData: null,
    status: 'pending',
    isEdited: false,
  },
  {
    id: 'row-6',
    rowNumber: 7,
    rawData: 'Mazda3 Red 2019 CPO Certified Pre-Owned',
    structuredData: null,
    status: 'pending',
    isEdited: false,
  },
  {
    id: 'row-7',
    rowNumber: 8,
    rawData: '2023 Tesla Model 3 - Pearl White New',
    structuredData: null,
    status: 'pending',
    isEdited: false,
  },
  {
    id: 'row-8',
    rowNumber: 9,
    rawData: 'Subaru Outback Blue Used 2018',
    structuredData: null,
    status: 'pending',
    isEdited: false,
  },
  {
    id: 'row-9',
    rowNumber: 10,
    rawData: '2020,Nissan,Altima,Black,Used',
    structuredData: null,
    status: 'pending',
    isEdited: false,
  },
  {
    id: 'row-10',
    rowNumber: 11,
    rawData: 'Toyota Prius 2021 Silver Hybrid CPO',
    structuredData: null,
    status: 'pending',
    isEdited: false,
  },
  {
    id: 'row-11',
    rowNumber: 12,
    rawData: 'Audi A4 | 2019 | Red | Used',
    structuredData: null,
    status: 'pending',
    isEdited: false,
  },
  {
    id: 'row-12',
    rowNumber: 13,
    rawData: '2022 Volkswagen Jetta White New Condition',
    structuredData: null,
    status: 'pending',
    isEdited: false,
  },
  {
    id: 'row-13',
    rowNumber: 14,
    rawData: 'Used, Kia, Sportage, 2020, Gray',
    structuredData: null,
    status: 'pending',
    isEdited: false,
  },
];
