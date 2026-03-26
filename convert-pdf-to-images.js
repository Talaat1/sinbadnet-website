// Script to convert PDF pages to individual PNG images
const { pdfToPng } = require('pdf-to-png-converter');
const fs = require('fs');
const path = require('path');

async function convertPdfToImages() {
    try {
        console.log('🚀 Converting PDF to images...\n');

        const pdfPath = path.join(__dirname, 'public', '[SBN]_MENA_Gaming_Voyage_to_Success_2026_v2_Updated.pdf');
        const outputDir = path.join(__dirname, 'public', 'company-profile-slides');

        console.log(`PDF Path: ${pdfPath}`);
        console.log(`Output Dir: ${outputDir}`);

        // Create output directory if it doesn't exist - use sync to ensure it exists before pdfToPng
        if (!fs.existsSync(outputDir)) {
            fs.mkdirSync(outputDir, { recursive: true });
            console.log('Created output directory');
        }

        // Convert PDF to PNG images
        const pngPages = await pdfToPng(pdfPath, {
            disableFontFace: false,
            useSystemFonts: false,
            viewportScale: 2.0, // Higher quality
            outputFolder: outputDir,
            outputFileMask: 'slide',
            pdfFilePassword: '',
            strictPagesToProcess: false,
            verbosityLevel: 0
        });

        console.log(`✅ Successfully converted ${pngPages.length} pages!`);
        console.log(`   Images saved to: ${outputDir}\n`);

        process.exit(0);
    } catch (error) {
        console.error('❌ Failed to convert PDF:', error);
        process.exit(1);
    }
}

convertPdfToImages();
