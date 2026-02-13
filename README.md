# > MEMORY_LEAK_CRISIS_V1.0.5

A high-stakes, hacker-themed server defense game. Patch the memory leak, allocate fixes, and keep the system from a `SEGMENTATION_FAULT`.

![Hacker Style UI](https://img.shields.io/badge/Style-Hacker-green?style=for-the-badge&logo=terminator)
![React](https://img.shields.io/badge/React-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)
![Node.js](https://img.shields.io/badge/Node.js-339933?style=for-the-badge&logo=nodedotjs&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?style=for-the-badge&logo=typescript&logoColor=white)

## 🖥️ Core Features

- **Hacker Aesthetic**: Solid black background, neon green text, and CRT-style scanline overlays.
- **Dynamic RAM Stick Health Bar**: A custom visual indicator that literally "leaks" (shrinks) as the system health drops.
- **Network Battle Ready**: Optimized for local network play. Join from any device using the host's IP address.
- **Real-time Defense**: Monitor server HP, execute patches, and reboot the core if a crash occurs.

## 🚀 Quick Start

### 1. Prerequisites
Ensure you have **Node.js** and **npm** installed.

### 2. Installation

Clone the repository and install dependencies for both the frontend and the backend:

```bash
# Install root dependencies (Frontend)
npm install

# Install server dependencies (Backend)
cd server
npm install
cd ..
```

### 3. Launching the Crisis

Start both the frontend and the backend simultaneously using:

```bash
npm run dev:all
```

- **Frontend**: `http://localhost:5173`
- **Backend Status**: `http://localhost:3000/status`

## 🛠️ Tech Stack

- **Frontend**: React 19, Vite, TypeScript, Tailwind CSS
- **Backend**: Node.js, Express, Socket.io
- **Visuals**: Custom CSS scanlines, flicker animations, and dynamic filter effects.

## 📡 Networking

To play with friends on the same Wi-Fi:
1. Find your local IP address (e.g., `192.168.1.15`).
2. Have your friend navigate to `http://192.168.1.15:5173`.
3. The game will automatically detect your host IP and connect to the central server.

---
`> SYSTEM_LOG: SUCCESSFUL_INITIALIZATION`
