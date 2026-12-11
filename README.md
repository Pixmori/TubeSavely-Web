<div align="center">

<img src="https://raw.githubusercontent.com/Pixmori/TubeSavely/dev/assets/images/ic_logo.png" width="96" alt="TubeSavely Logo"/>

# TubeSavely-Web

**The official TubeSavely web client for free, responsive multi-platform media parsing and downloads, built with Vue 3, TypeScript, and Vite.**

English | [简体中文](./README.zh-CN.md)

[![Vue 3](https://img.shields.io/badge/Vue-3.x-4FC08D?logo=vuedotjs)](https://vuejs.org/)
[![Vite](https://img.shields.io/badge/Vite-6.x-646CFF?logo=vite)](https://vitejs.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.x-3178C6?logo=typescript)](https://www.typescriptlang.org/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-38B2AC?logo=tailwind-css)](https://tailwindcss.com/)
[![Website](https://img.shields.io/badge/Demo-Vercel-black?logo=vercel)](https://tubesavely.com)
[![Stars](https://img.shields.io/github/stars/Pixmori/TubeSavely-Web?style=social)](https://github.com/Pixmori/TubeSavely-Web)

</div>

---

> ⚠️ **Responsible use**. Download only media you own, have permission to download, or that is in the public domain. Follow platform terms and local laws.

---

## 🌐 TubeSavely Ecosystem

TubeSavely consists of three projects for parsing and downloading media across platforms.

| Project | Stack | Role | Repository | Demo or downloads |
| :--- | :--- | :--- | :--- | :--- |
| **TubeSavely** | Flutter 3 + Dart | iOS / Android / Windows / macOS / Linux native client with desktop conversion and compression | [![GitHub](https://img.shields.io/badge/GitHub-TubeSavely-02569B?logo=flutter)](https://github.com/Pixmori/TubeSavely) | [Releases](https://github.com/Pixmori/TubeSavely/releases) |
| **TubeSavely-Web** (this repository) | Vue 3 + TypeScript + Vite | Responsive web client for parsing, format selection, and downloads | [![GitHub](https://img.shields.io/badge/GitHub-TubeSavely--Web-4FC08D?logo=vuedotjs)](https://github.com/Pixmori/TubeSavely-Web) | [Live web app](https://tubesavely.com) |
| **TubeSavely-Backend** | Python 3 + FastAPI + yt-dlp | Media extraction, task queue, payments, credits, and download API | [![GitHub](https://img.shields.io/badge/GitHub-TubeSavely--Backend-3776AB?logo=python)](https://github.com/Pixmori/TubeSavely-Backend) | [Swagger API docs](https://tubesavely-server.vercel.app/docs) |

---

## ✨ Features

- 🔗 **Multi-platform parsing**. Paste a video URL to find available audio, video, and resolution options.
- 📥 **Flexible downloads**. Choose HD video (1080p, 2K, or 4K) or extract audio only.
- 👤 **Accounts and authentication**. Register, sign in with JWT or OAuth, and manage your profile.
- 🆓 **Free to use**. No credits, paid plans, or checkout flow for media parsing and downloads.
- 🗂️ **Download history**. Sign in to keep your activity associated with your account.
- 🌓 **Responsive themes**. Switch between light and dark modes on mobile and desktop.

---

## 🛠️ Technology Stack

- **Framework** — Vue 3 + Composition API
- **Build tools** — Vite 6 + `@vitejs/plugin-vue`
- **Language** — TypeScript 5.x
- **State management** — Pinia
- **Routing** — Vue Router 4
- **UI and styling** — Tailwind CSS + Headless UI + Iconify
- **HTTP client** — Axios

---

## 🚀 Quick Start

### 🛠️ Prerequisites
- Node.js 20.x or later
- pnpm 12.8.1
- Access to a [TubeSavely-Backend](https://github.com/Pixmori/TubeSavely-Backend) API

### 💻 Run Locally
```bash
# 1. Clone the repository
git clone https://github.com/Pixmori/TubeSavely-Web.git TubeSavely-Web
cd TubeSavely-Web

# 2. Install dependencies
pnpm install

# 3. Configure local environment variables
cp .env.example .env.development

# 4. Start the development server
pnpm dev
```
The development server is available at `http://localhost:5173`.

---

## ⚙️ Environment Variables

Create `.env.development` or `.env.production` in the project root.

| Variable | Required | Default | Description |
| :--- | :---: | :--- | :--- |
| `VITE_API_BASE_URL` | No | `https://tubesavely-server.vercel.app/api/v1` | Backend API base URL |

> Variables prefixed with `VITE_` are bundled into the frontend. Keep database connection strings, payment secrets, and private keys out of these variables.

---

## 🛠️ Development Commands

```bash
# Start the development server with hot reload
pnpm dev

# Type-check TypeScript and Vue single-file components
pnpm typecheck

# Build production assets into dist/
pnpm build

# Preview the production build locally
pnpm preview
```

---

## 📁 Project Structure

```text
src/
├── assets/        # Static assets and styles
├── components/    # Shared components, layouts, and dialogs
├── composables/   # Vue composables
├── router/        # Routes and navigation guards
├── services/      # API clients and Axios interceptors
├── stores/        # Pinia stores for accounts, downloads, and payments
├── types/         # TypeScript definitions
├── utils/         # Shared utilities and formatters
└── views/         # Page components
```

---

## 📄 License

This project is licensed under the [MIT License](LICENSE).

### Video Formats and Downloads

Format options combine alternate URLs with the same quality, bitrate, and codec. Four options are shown by default. Use **Show all** and **Show fewer** to expand or collapse the list. Unknown resolutions appear as **Original**, and TikTok posts without captions use the creator's name as the title.

Downloads use the Python backend's authenticated streaming endpoint with the original URL and the parsed format ID. Parsing and downloads are free; no credit deduction is required. The client handles JSON and HTML error responses separately from media files.

Local checks include `pnpm run typecheck`, `pnpm run test`, and `pnpm run build`.
