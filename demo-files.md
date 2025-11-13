# 📊 Demo CSV Files

Three demo CSV files are included to test the Car Inventory Tool:

## 📁 Files

### `demo-cars.csv` (20 rows)
- Clean CSV format with headers
- Standard format: Make,Model,Year,Color,Status
- Perfect for testing basic functionality

### `demo-messy-cars.csv` (30 rows)
- Various unstructured formats
- Tests AI parsing capabilities
- Includes different delimiters, orders, and formats
- Real-world messy data simulation

### `demo-small.csv` (5 rows)
- Quick testing with minimal data
- Fast to process for development

## 🚀 How to Use

1. Start the app: `npm run dev`
2. Click the upload area
3. Select one of these demo files
4. Watch the AI parse different formats!

## 📋 Sample Data

### Clean Format (demo-cars.csv):
```csv
Make,Model,Year,Color,Status
Toyota,Corolla,2020,Red,Used
Honda,Civic,2019,Blue,New
```

### Messy Format (demo-messy-cars.csv):
```csv
2020 Toyota Red Corolla Used
Honda Civic 2019 Blue New
Used Ford F-150 2018 - Black
2021 Chevrolet Silverado, Silver, CPO
```

The AI handles all these formats automatically! 🤖