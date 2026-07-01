
const fs = require('fs');
const path = require('path');

// We'll use xlsx package to read the file
const XLSX = require('xlsx');

try {
  const filePath = path.join(__dirname, 'google search console', 'quicktoolify.com-Performance-on-Search-2026-07-01.xlsx');
  const workbook = XLSX.readFile(filePath);

  console.log('📊 Excel File Sheets Found:');
  workbook.SheetNames.forEach((sheetName, index) => {
    console.log(`\n${index + 1}. ${sheetName}`);
    const sheet = workbook.Sheets[sheetName];
    const data = XLSX.utils.sheet_to_json(sheet);
    console.log(`   → Total rows: ${data.length}`);
    if (data.length > 0) {
      console.log('   → Sample data:');
      console.table(data.slice(0, 20)); // Show first 20 rows
    }
  });
} catch (error) {
  console.error('❌ Error reading Excel file:', error.message);
}
