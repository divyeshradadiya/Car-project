# 🚗 Car Inventory Tool

An AI-powered React application that parses unstructured CSV car data and structures it into usable inventory information. Users can upload CSV files, review AI-parsed car data, make corrections if needed, and submit verified records.

## ✨ Features

- **CSV Upload**: Simple drag-and-drop interface for uploading CSV files
- **AI-Powered Parsing**: Automatically structures messy car data using OpenRouter API
- **Two-Panel Processing**: Left panel displays raw CSV data, right panel shows structured form fields
- **Form Validation**: Edit and verify AI-parsed data before submission
- **Row Navigation**: Navigate through rows with Previous/Next buttons or arrow keys (← →)
- **Status Tracking**: Track which rows are pending or processed
- **AI Configuration**: Customizable system prompt and API key management
- **Auto-Advance**: Automatically moves to next unprocessed row after submission
- **Re-Run AI**: Ability to re-parse a row if AI output needs improvement

## 🛠️ Tech Stack

- **Frontend**: React 19 + TypeScript
- **Build**: Vite
- **Styling**: Tailwind CSS v4
- **AI**: OpenRouter API
- **HTTP**: Axios

## 📋 Prerequisites

- Node.js 16+ and npm
- OpenRouter API key (free at [openrouter.io](https://openrouter.io))

## 🚀 Quick Start

### Installation

```bash
npm install
```

### Environment Configuration

Create a `.env.local` file in the frontend directory:

```bash
cp .env.example .env.local
```

Then edit `.env.local` and add your OpenRouter API key:

```env
VITE_OPENROUTER_API_KEY=sk-or-your-actual-api-key-here
```

### Development

```bash
npm run dev
# Visit http://localhost:5173
```

### Production Build

```bash
npm run build
npm run preview
```

## 🔑 Configuration

### Method 1: Environment Variables (Recommended for Development)

The simplest way to configure your API key:

1. **Get API Key**: Visit [openrouter.io](https://openrouter.io), sign up, and create an API key
2. **Create `.env.local`**:
   ```bash
   cp .env.example .env.local
   ```
3. **Add your API key**:
   ```env
   VITE_OPENROUTER_API_KEY=sk-or-your-api-key-here
   ```
4. **Restart dev server** - The key will be loaded automatically

The API key from `.env.local` will be used automatically on app startup.

### Method 2: Configure via UI (Runtime Configuration)

Alternatively, you can set the API key at runtime:

1. In the app, click "⚙️ Configure AI"
2. Paste your OpenRouter API key
3. Optionally customize the system prompt
4. Click "Save Configuration"

This saves the settings to browser LocalStorage.

**Note**: Your API key is stored locally in your browser and never sent to external servers (except OpenRouter for API calls).

### Environment File Reference

See `.env.example` for all available configuration options:
- `VITE_OPENROUTER_API_KEY` - Your OpenRouter API key (required)

## 📁 Project Structure

```
src/
├── components/          # React components
│   ├── UploadScreen.tsx
│   ├── ProcessingScreen.tsx
│   ├── AIConfigModal.tsx
│   └── ui/             # UI components
├── services/           # Business logic
│   └── aiService.ts   # OpenRouter integration
├── utils/             # Utilities
│   └── csvParser.ts
├── types/             # TypeScript types
│   └── index.ts
├── App.tsx            # Main component
└── main.tsx
```

## 🎮 How to Use

1. **Upload CSV**: Drag & drop or click to upload a CSV file
2. **Review**: See raw CSV data on left, AI-parsed data on right
3. **Edit**: Modify any field if needed
4. **Submit**: Click Submit to lock row as processed
5. **Navigate**: Use arrow keys or buttons to move between rows

## 📊 Supported CSV Formats

The app handles various formats automatically:
```
2020, Toyota, Red, Corolla, Used
Honda Civic 2019 Blue New
Used Ford F-150 2018 - Black
2021,Chevrolet,Silverado,Silver,CPO
```

No specific format required!

## 🧪 Testing

### Option 1: Use Demo Data
Click "Use Demo Data" to test with 14 sample car listings.

### Option 2: Use Demo CSV Files

Three demo CSV files are included for testing:

- **`demo-cars.csv`** - 20 rows in clean CSV format with headers
- **`demo-messy-cars.csv`** - 30 rows in various unstructured formats (perfect for testing AI parsing)
- **`demo-small.csv`** - 5 rows for quick testing

To test with these files:
1. Start the app: `npm run dev`
2. Click the upload area
3. Select one of the demo CSV files from the `frontend/` directory
4. Process the rows to see AI parsing in action

### Option 3: Create Your Own CSV

Create a CSV file with car data in any format - the AI will handle it!

## 🚢 Deployment

### Vercel

```bash
npm i -g vercel
vercel
```

### Netlify

```bash
npm run build
# Deploy the dist/ folder
```

## 📚 API Integration

The app uses OpenRouter's API for LLM-powered CSV parsing. The default model is "openrouter/auto" which automatically selects the best available model.

### Cost Considerations

- Free tier available at OpenRouter
- Pay-as-you-go pricing for production
- Each row parse = 1 API call
- Optimize system prompt for accurate parsing on first try

## 🔐 Privacy & Security

- ✅ All data processing happens locally in your browser
- ✅ CSV data never leaves your browser
- ✅ API key stored only in LocalStorage (browser)
- ✅ No server-side data storage
- ✅ Only API calls to OpenRouter are made

## 🐛 Troubleshooting

| Issue | Solution |
|-------|----------|
| "AI Service not configured" | Click Configure AI and enter your API key |
| CSV not parsing | Ensure file is CSV format; try demo data |
| AI returns invalid data | Check system prompt; try Re-Run AI button |
| Blank responses | Verify OpenRouter API key has credits |

## 🎯 Requirements Met

✅ Upload Screen with CSV support  
✅ Processing Screen with two-panel layout  
✅ AI integration via OpenRouter  
✅ Required fields: Make, Model, Year, Color, Status  
✅ Form editing and validation  
✅ Mock API submission (1s delay)  
✅ Row status management (Pending/Processed)  
✅ Bonus: Configure AI, Auto-advance, Keyboard shortcuts, Retry parsing  

## 📝 Notes

- Minimum 10-15 CSV rows recommended for testing
- AI parsing quality depends on system prompt and data clarity
- All row data persists during session
- Refresh page to reset

## 📄 License

Educational & Commercial Use

---

**Ready to streamline your car inventory data entry!**

```js
export default defineConfig([
  globalIgnores(['dist']),
  {
    files: ['**/*.{ts,tsx}'],
    extends: [
      // Other configs...

      // Remove tseslint.configs.recommended and replace with this
      tseslint.configs.recommendedTypeChecked,
      // Alternatively, use this for stricter rules
      tseslint.configs.strictTypeChecked,
      // Optionally, add this for stylistic rules
      tseslint.configs.stylisticTypeChecked,

      // Other configs...
    ],
    languageOptions: {
      parserOptions: {
        project: ['./tsconfig.node.json', './tsconfig.app.json'],
        tsconfigRootDir: import.meta.dirname,
      },
      // other options...
    },
  },
])
```

You can also install [eslint-plugin-react-x](https://github.com/Rel1cx/eslint-react/tree/main/packages/plugins/eslint-plugin-react-x) and [eslint-plugin-react-dom](https://github.com/Rel1cx/eslint-react/tree/main/packages/plugins/eslint-plugin-react-dom) for React-specific lint rules:

```js
// eslint.config.js
import reactX from 'eslint-plugin-react-x'
import reactDom from 'eslint-plugin-react-dom'

export default defineConfig([
  globalIgnores(['dist']),
  {
    files: ['**/*.{ts,tsx}'],
    extends: [
      // Other configs...
      // Enable lint rules for React
      reactX.configs['recommended-typescript'],
      // Enable lint rules for React DOM
      reactDom.configs.recommended,
    ],
    languageOptions: {
      parserOptions: {
        project: ['./tsconfig.node.json', './tsconfig.app.json'],
        tsconfigRootDir: import.meta.dirname,
      },
      // other options...
    },
  },
])
```
