# 📌 Barcode Scanner & Generator App

## 📖 Overview

This is a **Next.js application** that provides two main features side-by-side on a single page:

1. **Barcode Scanner** – Uses the device’s camera (via [`html5-qrcode`](https://github.com/mebjas/html5-qrcode)) to scan barcodes/QR codes in real time.

   * Detects available cameras and lets the user switch between them.
   * Allows opening/closing the scanner dynamically.
   * Responsive and works across desktop & mobile devices.

2. **Barcode Generator** – Generates random **8-digit alphanumeric codes** and displays them as barcodes (via [`react-barcode`](https://github.com/kciter/react-barcode)).

   * Each generated barcode can be **downloaded as a PNG image** using [`html2canvas`](https://github.com/niklasvh/html2canvas).
   * Provides a clean UI with TailwindCSS styling.

---

## ⚡ Tech Stack

* **Next.js 13+** with `use client` components
* **React Hooks** (`useState`, `useEffect`, `useRef`)
* **TailwindCSS** for responsive UI
* **Libraries Used**:

  * `html5-qrcode` → camera access & barcode scanning
  * `react-barcode` → barcode rendering
  * `html2canvas` → export barcode as PNG

---

## 🖥️ Features

* 📷 **Camera-based Scanner**: Select front/rear camera, start/stop scanning.
* 🔑 **Random Code Generator**: Secure 8-digit alphanumeric codes.
* 🖼️ **Barcode Download**: Save generated barcodes as PNG files.
* 📱 **Responsive Layout**:

  * **Desktop** → Scanner and Generator appear **side by side**.
  * **Mobile** → Components stack **vertically** for better usability.
* 🎨 **Minimal UI** with Tailwind: Clean cards, spacing, and shadows.

---

## 🚀 Usage

* Open the app in your browser.
* Choose **Scanner** to scan barcodes/QR codes using your camera.
* Use the **Generator** to create random barcodes and download them.
* Works smoothly on **both mobile and desktop devices**.

---
