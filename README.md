# دوائي | Dawaya - Smart Medicine Platform 🏥✨

![License](https://img.shields.io/badge/License-MIT-blue.svg)
![React](https://img.shields.io/badge/Frontend-React%2018%20%7C%20Vite%20%7C%20Tailwind-blue)
![Node](https://img.shields.io/badge/Backend-Node.js%20%7C%20Express%20%7C%20MongoDB-green)

**دوائي | Dawaya** is an enterprise-grade, Apple-level UI smart medicine ecosystem and full-stack bilingual healthcare platform.

It connects patients, verified pharmacies, and AI healthcare assistants seamlessly in one unified platform with instant price comparisons, live pharmacy location maps, AI prescription OCR scanning, shortage prediction, and dosage reminders.

---

## ✨ Features

- 🎨 **Apple-Level Glassmorphic UI**: Custom HSL color tokens (`#1E88E5`, `#43A047`, `#00BCD4`), smooth Framer Motion micro-interactions, dark/light theme switching.
- 🌐 **Bilingual (Arabic RTL / English LTR)**: Dynamic direction switching (`dir="rtl"` / `dir="ltr"`).
- 👥 **3 Systems / User Portals**:
  - **Patient Portal**: Search medicines, compare pharmacy prices, upload prescriptions, dosage reminders, order delivery or reserve at pharmacy.
  - **Pharmacist System**: Stock management, live quantity updates, order & reservation approvals, customer chat.
  - **Admin System**: Financial stats, platform revenue, pharmacy verification, shortage radar.
- 🤖 **AI-Powered Ecosystem**:
  - **Smart Medicine Alternatives**: Find bioequivalent substitutes matching active ingredients.
  - **AI Health & Pill Assistant**: Instant answers for medicine usage, dosage, and side effects.
  - **Prescription OCR Scanning**: Extract medicines from hand-written prescription photos.
  - **AI Medicine Shortage Predictor**: Supply chain risk monitoring & shortage score alerts.
- 🗺️ **Interactive Pharmacy Maps**: Powered by Leaflet maps with live status markers and distance indicators.

---

## 🛠️ Tech Stack

- **Frontend**: React 18, Vite, Tailwind CSS, Framer Motion, React Router DOM, Axios, TanStack Query, React Hot Toast, Lucide React Icons, i18next, Leaflet.
- **Backend**: Node.js, Express.js, MongoDB Atlas (Mongoose), JWT Authentication, bcryptjs, Multer, Socket.io, Helmet, CORS.

---

## 🚀 Quick Start

### 1. Clone Repository
```bash
git clone https://github.com/mostafa9000855/Dawaya.git
cd Dawaya
```

### 2. Run Backend Server
```bash
cd Server
npm install
npm run seed   # Populate realistic demo dataset
npm start
```
*Backend runs on `http://localhost:5000`*

### 3. Run Frontend Web App
```bash
cd Client
npm install
npm run dev
```
*Frontend runs on `http://localhost:5173`*

---

## 📄 License

Distributed under the MIT License.
