# Interactive Curriculum Vitae

A professional web-based Curriculum Vitae powered by Google Apps Script, featuring dynamic content rendering, multilingual support, responsive UI, QR contact integration, and advanced A4 print optimization with selectable PDF export.

---

## Overview

Interactive Curriculum Vitae is a modern CV application designed to showcase professional experience, technical skills, achievements, and portfolio information through a clean and responsive web interface.

Unlike traditional resume templates, this project includes a dedicated print engine that optimizes content flow for A4 paper while preserving selectable text in generated PDF documents.

---

## Features

### User Experience

- Responsive desktop layout
- Multi-language support (Indonesian / English)
- Professional timeline-based achievement section
- QR Code contact integration
- Dynamic content rendering

### Print Engine

- Native browser printing (`window.print()`)
- A4 optimized layout
- Selectable PDF text output
- Dynamic section reordering before print
- Multi-column print layout
- Print-safe styling using `@media print`
- Automatic layout restoration after printing

### Google Apps Script

- Web App deployment
- Server-side HTML templating
- Email-based access control
- Lightweight architecture
- Easy maintenance and deployment

---

## Technology Stack

| Category | Technology |
|----------|------------|
| Backend | Google Apps Script |
| Frontend | HTML5 |
| Styling | CSS3 |
| Framework | Bootstrap 5 |
| Scripting | JavaScript (ES6+) |
| Library | jQuery |
| Icons | Font Awesome |

---

## Project Structure

```text
interactive-cv/
│
├── gas/
│   ├── Code.gs
│   └── appsscript.json
│
├── views/
│   ├── Index.html
│   ├── Style.html
│   ├── Script.html
│   ├── print.js.html
│   ├── language.js.html
│   └── render.js.html
│
├── docs/
│   ├── preview-desktop.png
│   ├── preview-print.png
│   └── architecture.png
│
├── LICENSE
├── CHANGELOG.md
└── README.md
```

---

## Print Layout Workflow

```text
Normal View
      │
      ▼
Before Print Event
      │
      ▼
Dynamic Section Reordering
      │
      ▼
Multi-Column Print Layout
      │
      ▼
Browser Print Engine
      │
      ▼
PDF / Printer Output
      │
      ▼
After Print Event
      │
      ▼
Restore Original Layout
```

---

## Print Section Order

When printing, the application automatically rearranges content into the following order:

1. Contact
2. Profile Summary
3. Skills
4. Applied Skills
5. Education
6. Experience
7. Achievements

This ensures a professional reading flow and optimal page utilization.

---

## Screenshots

### Desktop View

> Add screenshot here

```md
![Desktop Preview](docs/preview-desktop.png)
```

### Print Preview

> Add screenshot here

```md
![Print Preview](docs/preview-print.png)
```

---

## Deployment

### Clone Repository

```bash
git clone https://github.com/yourusername/interactive-cv.git
```

### Deploy to Google Apps Script

1. Create a new Google Apps Script project.
2. Copy all files from `/gas` and `/views`.
3. Deploy as Web App.
4. Configure access permissions.
5. Publish and share the generated URL.

---

## Future Improvements

- Dark mode support
- Additional language packs
- Portfolio gallery integration
- Dynamic CV generator from Google Sheets
- Download as PDF button
- Theme customization

---

## Author

**Aris Nur Mahendra**

Software Engineer

- LinkedIn: *https://www.linkedin.com/in/arisnurmahendra*
- Portfolio: *https://sites.google.com/view/arisnurmahendra*

---

## License

Licensed under the Apache License 2.0.

See the LICENSE file for more information.

---

## Acknowledgements

- Google Apps Script
- Bootstrap
- Font Awesome
- jQuery
- Open Source Community

---

### Version

Current Version: **v1.0.0**

Release Date: **June 2026**