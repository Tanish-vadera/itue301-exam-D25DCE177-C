const PDFDocument = require('pdfkit');
const fs = require('fs');
const path = require('path');

// Initialize PDF Document
const doc = new PDFDocument({ margin: 50 });

// Output path
const outputPath = path.join(__dirname, 'D25DCE177_SetB_Report.pdf');
const writeStream = fs.createWriteStream(outputPath);
doc.pipe(writeStream);

// --- Header Section ---
doc.font('Helvetica-Bold').fontSize(16).text('CHAROTAR UNIVERSITY OF SCIENCE AND TECHNOLOGY', { align: 'center' });
doc.fontSize(12).text('Faculty of Technology and Engineering — CSPIT-IT', { align: 'center' });
doc.fontSize(10).text('ITUE301 — Advanced Web Development Frameworks', { align: 'center' });
doc.fontSize(10).text('B.Tech. IT | Semester: 5th | AY 2026–27', { align: 'center' });
doc.moveDown(1.5);

doc.fontSize(14).text('PRACTICAL EXAMINATION REPORT - SET B', { align: 'center', underline: true });
doc.moveDown(1.5);

// --- Candidate Metadata Block ---
doc.font('Helvetica').fontSize(11);
doc.text('Student Name: ', { continued: true }).font('Helvetica-Bold').text('Tanish Patel');
doc.font('Helvetica').text('Roll Number: ', { continued: true }).font('Helvetica-Bold').text('D25DCE177');
doc.font('Helvetica').text('Batch: ', { continued: true }).font('Helvetica-Bold').text('C');
doc.font('Helvetica').text('Subject: ', { continued: true }).font('Helvetica-Bold').text('Advanced Web Development Frameworks (ITUE301)');
doc.font('Helvetica').text('GitHub Link: ', { continued: true }).font('Helvetica-Bold').text('https://github.com/Tanish-vadera/itue301-exam-D25DCE177-C');
doc.font('Helvetica').text('Commit ID (SHA): ', { continued: true }).font('Helvetica-Bold').text('9cd51a05acada296753019dce66621727f9bb18e');
doc.moveDown(2);

// --- PAGE 1: Screenshot 1 (React Frontend) ---
doc.font('Helvetica-Bold').fontSize(12).text('Screenshot 1 — React Application', { underline: true });
doc.font('Helvetica-Oblique').fontSize(9).text('Show the Library Book Management System running in the browser.');
doc.moveDown(1);

// Draw Screenshot Placeholder Box
const yPos1 = doc.y;
doc.rect(50, yPos1, 500, 260).strokeColor('#bbbbbb').lineWidth(1).stroke();
doc.font('Helvetica-Bold').fontSize(10).fillColor('#888888').text('[ PASTE SCREENSHOT 1 HERE ]', 50, yPos1 + 90, { align: 'center', width: 500 });
doc.font('Helvetica').fontSize(9).text('Capture the React landing page (http://localhost:5173/) showing the library statistics and navigation bar.', 50, yPos1 + 120, { align: 'center', width: 500 });

// --- PAGE 2: Screenshot 2 (REST API Endpoint) ---
doc.addPage();
doc.fillColor('#000000').font('Helvetica-Bold').fontSize(12).text('Screenshot 2 — REST API Verification', { underline: true });
doc.font('Helvetica-Oblique').fontSize(9).text('Show Postman/Thunder Client displaying a successful request to one of the Express endpoints.');
doc.moveDown(1);

// Draw Screenshot Placeholder Box
const yPos2 = doc.y;
doc.rect(50, yPos2, 500, 260).strokeColor('#bbbbbb').lineWidth(1).stroke();
doc.font('Helvetica-Bold').fontSize(10).fillColor('#888888').text('[ PASTE SCREENSHOT 2 HERE ]', 50, yPos2 + 90, { align: 'center', width: 500 });
doc.font('Helvetica').fontSize(9).text('Capture the Postman request displaying GET http://localhost:5000/api/v1/books returning 200 OK.', 50, yPos2 + 120, { align: 'center', width: 500 });

// --- PAGE 3: Screenshot 3 (Validation Output Showcase) ---
doc.addPage();
doc.fillColor('#000000').font('Helvetica-Bold').fontSize(12).text('Screenshot 3 — Data Schema & Validation Errors', { underline: true });
doc.font('Helvetica-Oblique').fontSize(9).text('Show validation failure return JSON or database layout logs.');
doc.moveDown(1);

// Draw Screenshot Placeholder Box
const yPos3 = doc.y;
doc.rect(50, yPos3, 500, 260).strokeColor('#bbbbbb').lineWidth(1).stroke();
doc.font('Helvetica-Bold').fontSize(10).fillColor('#888888').text('[ PASTE SCREENSHOT 3 HERE ]', 50, yPos3 + 90, { align: 'center', width: 500 });
doc.font('Helvetica').fontSize(9).text('Capture browser output of GET http://localhost:5000/api/v1/test-validation returning the 400 Bad Request JSON validation errors.', 50, yPos3 + 120, { align: 'center', width: 500 });

// Finalize
doc.end();

writeStream.on('finish', () => {
  console.log('PDF Report successfully generated as D25DCE177_SetB_Report.pdf.');
});
