# 🚀 IPO Capital Control Dashboard

> High-performance offline & cloud-synced financial dashboard for managing family IPO capital pools, multi-PAN account exposure, allotment debits, and expected refunds.

![Firebase Firestore](https://img.shields.io/badge/Database-Firebase%20Firestore-orange?style=flat-square&logo=firebase)
![Vite](https://img.shields.io/badge/Bundler-Vite-646CFF?style=flat-square&logo=vite)
![Status](https://img.shields.io/badge/Sync-Realtime%20Cloud-10B981?style=flat-square)
![License](https://img.shields.io/badge/License-MIT-blue?style=flat-square)

---

## ✨ Features

- 💰 **Master Capital Pool Setup**: Configure your master IPO capital pool and reserve/safety buffer in ₹ (INR).
- 👤 **Multi-PAN Account Management**: Easily add, rename, and track multiple account holders (e.g., family member PANs) with automatic initial avatar icons.
- 📊 **PAN Capital Exposure Matrix**: Real-time per-PAN target budget calculation, current exposure gauge progress bars, and status badges (`AVAILABLE` 🟢, `MEDIUM` 🟡, `HIGH` 🔴, `FULL` ⚪).
- 🔥 **Firebase Firestore Real-Time Sync**: Auto-syncs state changes in real time across multiple browser tabs and mobile devices using Firebase Cloud Firestore.
- ⚡ **Offline & Local Storage Protection**: Automatic `localStorage` backup ensures the app works 100% offline without losing data.
- 🔍 **Instant Search & Ledger**: Real-time search bar for filtering IPO applications by IPO name, PAN holder, priority, or status.
- 📥 **JSON Backup & Restore**: One-click data export and import for portable backup management.
- 🖨️ **Print / PDF Report**: Clean print stylesheet for generating instant physical or PDF reports.

---

## 🚀 Quick Start

### 1. Clone & Install
```bash
git clone https://github.com/150ftw/IPO-Capital-Control.git
cd IPO-Capital-Control
npm install
```

### 2. Run Local Development Server
```bash
npm run dev
```
Open [http://localhost:5173/](http://localhost:5173/) in your browser.

---

## 🔥 Firebase Firestore Setup

1. Create a project on [Firebase Console](https://console.firebase.google.com/).
2. Enable **Cloud Firestore** under *Build -> Cloud Firestore* in test mode or with the following security rule:

```javascript
rules_version = '2';

service cloud.firestore {
  match /databases/{database}/documents {
    match /{document=**} {
      allow read, write: if true;
    }
  }
}
```

3. Paste your Firebase project configuration into `src/firebase.js` or through the in-app **🔥 Firebase Setup** modal.

---

## 🛠️ Tech Stack

- **Frontend**: HTML5, Vanilla CSS3 (Glassmorphism & Radial Dark Theme), ES Modules
- **State & Database**: Firebase Firestore SDK v10 + Browser `localStorage`
- **Build Tool**: [Vite](https://vitejs.dev/)
- **Typography**: *Plus Jakarta Sans* & *JetBrains Mono*

---

## 📄 License

MIT License © 2026 [150ftw](https://github.com/150ftw)
