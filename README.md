# SEBA-AUTOMATION

Project automation testing menggunakan CodeceptJS untuk website SEBA.

## Deskripsi

Project ini berisi automated testing untuk berbagai halaman website SEBA menggunakan CodeceptJS framework.

## Fitur yang Di-test

- Homepage
- About Us
- Downloads
- Events
- Jobs & Career
- News
- Products
- Projects
- Services

## Prerequisites

- Node.js (versi 14 atau lebih tinggi)
- npm atau yarn

## Instalasi

1. Clone repository ini:
```bash
git clone <repository-url>
cd seba-automation
```

2. Install dependencies:
```bash
npm install
```

## Konfigurasi

File konfigurasi utama berada di `codecept.conf.js`. Pastikan semua setting sudah sesuai dengan environment yang akan di-test.

## Menjalankan Test

Untuk menjalankan semua test:
```bash
npx codeceptjs run
```

Untuk menjalankan test tertentu:
```bash
npx codeceptjs run --steps
```

Untuk menjalankan test dengan browser yang terlihat:
```bash
npx codeceptjs run --steps --verbose
```

## Struktur Project

```
seba-automation/
├── features/           # Feature files (Gherkin)
├── step_definitions/   # Step definitions
├── pages/             # Page Object Models
├── output/            # Test output dan screenshots
├── codecept.conf.js   # Konfigurasi CodeceptJS
└── package.json       # Dependencies
```

## Dependencies

- CodeceptJS
- WebDriverIO
- Puppeteer (opsional)

## Contributing

1. Fork project ini
2. Buat feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit changes (`git commit -m 'Add some AmazingFeature'`)
4. Push ke branch (`git push origin feature/AmazingFeature`)
5. Buat Pull Request

## License

Project ini menggunakan license yang sesuai dengan kebijakan perusahaan.
