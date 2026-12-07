# Official Attendance Portal – BCWSP 2026

Web-based digital attendance and signature capture portal built for the **BCWSP International Conference 2026** at Universitas Mercu Buana.

## Features
- **Two-Step Responsive Form:** Clean multi-step UI for participant details and attendance verification.
- **Digital Signature Capture:** Integrated HTML5 Canvas signature pad (`Signature Pad JS`) that converts signatures to PNG and uploads them directly to Google Drive.
- **Automated Spreadsheet Logging:** Real-time submission to Google Sheets with automatic timestamps and shareable Drive links.
- **Bilingual Interface:** Indonesian and English labels/instructions for international conference participants.

## Tech Stack
- **Frontend:** HTML5, CSS3, Bootstrap 5, Vanilla JavaScript, Signature Pad JS
- **Backend & Database:** Google Apps Script, Google Sheets API, Google Drive API

## Project Structure
- `index.html` — Client-side interface, form validation, and signature canvas logic.
- `Code.gs` — Server-side Google Apps Script handling Base64 image decoding, Drive file creation, and Spreadsheet row insertion.

## Setup & Deployment
1. Create a Google Sheet with a tab named `Form` and headers: `Timestamp`, `Full Name`, `Institution`, `Country`, `Email Address`, `Phone Number`, `Participant Category`, `Attendance Mode`, `Conference Day`, `Digital Signature`.
2. Open **Extensions > Apps Script**, paste `Code.gs` and `index.html`.
3. Update the Google Drive folder ID in `Code.gs`.
4. Deploy as a **Web App** (`Execute as: Me`, `Who has access: Anyone`).