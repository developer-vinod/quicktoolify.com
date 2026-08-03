import fs from 'fs'
import path from 'path'
import pdf from 'pdf-parse'

const pdfDir = path.join(process.cwd(), 'faq for website')
const outputDir = path.join(process.cwd(), 'faq for website', 'extracted-text')

if (!fs.existsSync(outputDir)) {
  fs.mkdirSync(outputDir, { recursive: true })
}

async function extractAllPDFs() {
  const files = fs.readdirSync(pdfDir).filter(f => f.endsWith('.pdf'))
  
  for (const file of files) {
    console.log(`Extracting text from ${file}...`)
    const pdfPath = path.join(pdfDir, file)
    try {
      const dataBuffer = fs.readFileSync(pdfPath)
      const data = await pdf(dataBuffer)
      
      const outputPath = path.join(outputDir, file.replace('.pdf', '.txt'))
      fs.writeFileSync(outputPath, data.text)
      console.log(`✓ Saved to ${outputPath}`)
      console.log(`  Pages: ${data.numpages}`)
    } catch (err) {
      console.error(`✗ Failed to extract ${file}:`, err)
    }
  }
  
  console.log('\n✅ All PDFs processed!')
}

extractAllPDFs()
