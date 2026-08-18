# Changelog

All notable changes to this project will be documented in this file.

## [1.0.0] - 2026-06-14
### Refactor
- Reorganized project structure into `gas/` (server) and `views/` (client).
- Split large `Script.html` into specialized fragments: `language.js.html`, `render.js.html`, and `print.js.html`.
- Updated template paths and inclusion logic in `Code.gs` and `Index.html`.
### Security
- Masked sensitive personal information (Email, Phone, Address).
- Replaced hardcoded admin emails with a configurable array placeholder.

## [0.9.0] - 2026-06-14
### Added
- This `CHANGELOG.md` file.