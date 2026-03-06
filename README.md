# 📸 Instagram Full-Stack Clone

<div align="center">
  <a href="https://reactnative.dev/">
    <img src="https://img.shields.io/badge/React_Native-0.81-20232A?logo=react" alt="React Native" />
  </a>
  <a href="https://expo.dev/">
    <img src="https://img.shields.io/badge/Expo-54-000020?logo=expo" alt="Expo" />
  </a>
  <a href="https://www.typescriptlang.org/">
    <img src="https://img.shields.io/badge/TypeScript-5-007ACC?logo=typescript" alt="TypeScript" />
  </a>
  <a href="https://www.convex.dev/">
    <img src="https://img.shields.io/badge/Convex-1.27-272626?logo=data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNCAyNCI+PHBhdGggZmlsbD0id2hpdGUiIGQ9Ik0xMiAyTDQgNnYxMmw4IDQgOC00VjZMMTIgMnpNMTAuNSAxNy41bC0zLjUtMy41IDEuNC0xLjQgMi4xIDIuMSA0LjgtNC44IDEuNCAxLjQtNi4yIDYuMnoiLz48L3N2Zz4" alt="Convex" />
  </a>
  <a href="https://clerk.com/">
    <img src="https://img.shields.io/badge/Clerk-2-6C47FF?logo=clerk" alt="Clerk" />
  </a>
</div>

---

A highly performant, real-time social media mobile application built with **React Native (Expo)** and **Convex**. This project demonstrates engineering best practices in modern mobile development, including real-time data synchronization, a denormalized database schema for read optimization, and secure serverless backend operations.

## 🚀 Key Features

- **Real-time Feed**: Instant updates for new posts, likes, and comments using Convex's reactive engine.
- **Advanced Media Handling**: Integrated image picker and optimized storage for high-resolution images.
- **Interactive Social Features**: Likable posts, threaded comments, and a live notification system.
- **Smart Bookmarking**: Save and organize favorite posts for later viewing.
- **Robust Authentication**: Identity management powered by **Clerk**, featuring multi-provider OAuth support.
- **Profile Customization**: Dynamic user bios and real-time social stats (followings/followers/posts).

## 🛠️ The Technology Stack

| Stage | Tooling |
| :--- | :--- |
| **Frontend** | React Native, Expo |
| **Logic** | TypeScript |
| **Backend** | Convex |
| **Identity** | Clerk |
| **Animations** | Reanimated |
| **Routing** | Expo Router |

## 🏗️ Architectural Deep Dive

### 1. Data Schema & Performance Optimization
To ensure **$O(1)$ read performance** for user profiles and feeds, the project implements a **denormalized data model**:
- **Counter Cache Pattern**: Post, follower, and following counts are stored directly on the `users` table and updated via server-side atomic mutations. This eliminates the need for expensive aggregation queries on the UI thread.
- **Relational Integrity**: Uses `v.id()` for strong foreign key enforcement between users, posts, and interactions.

### 2. Reactive State Management
Leveraging Convex's **Real-time Subscriptions**, the application eliminates traditional state management boilerplate (like Redux). The UI automatically re-renders as the cloud-side data changes.

### 3. Server-Side Security
Authorization is enforced at the database level:
- **Authenticated Queries**: All core queries verify identity using Clerk session tokens.
- **Atomic Mutations**: Social interactions are handled as atomic transactions to ensure data consistency.

## 📦 Getting Started

### 📋 Prerequisites
- [Node.js](https://nodejs.org/) (v18+)
- [Expo Go](https://expo.dev/client) app on your device or an emulator.

### 🔨 Installation

1. **Clone the repository:**
   ```bash
   git clone https://github.com/your-username/instagram-clone.git
   cd instagram-clone
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Configure Environment Variables:**
   Create a `.env.local` file with your Clerk and Convex keys:
   ```env
   EXPO_PUBLIC_CLERK_PUBLISHABLE_KEY=pk_test_...
   CONVEX_DEPLOYMENT_URL=https://...
   ```

4. **Start the development server:**
   ```bash
   # Terminal 1: Backend
   npx convex dev 
   
   # Terminal 2: Frontend
   npx expo start
   ```

## 📈 Future Roadmap

-  **Stories Integration**: Temporary media sharing with 24-hour expiration.
- **Direct Messaging**: Real-time 1-on-1 chat using Convex triggers.
- **Discovery Engine**: Content recommendation based on user interaction graph.

---
### License
MIT License. Created by [Zeyong Jiang](https://github.com/zeyong-jiang).
