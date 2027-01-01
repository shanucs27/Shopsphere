# 🛍️ ShopSphere — Modern E-Commerce Shopping Platform

<p align="center">
  <strong>A Modern, Responsive & Interactive Online Shopping Experience</strong>
</p>

<p align="center">
  ShopSphere is a feature-rich e-commerce storefront built with React and TypeScript, offering seamless product discovery, intelligent filtering, shopping cart management, and a responsive user interface.
</p>

<p align="center">
  <a href="https://shopsphere-olive-six.vercel.app/">🌐 Live Demo</a> •
  <a href="https://github.com/shanucs27/Shopsphere">💻 GitHub Repository</a>
</p>

---

## 📌 Overview

**ShopSphere** is a modern e-commerce frontend application designed to deliver a smooth and intuitive online shopping experience.

The platform allows users to explore products, search for specific items, filter products by category, sort listings, and manage their shopping cart with real-time quantity and price updates.

Built using React 18, TypeScript, Vite, Tailwind CSS v4, and Zustand, the application focuses on reusable components, efficient state management, responsive design, and a clean user experience.

## ✨ Key Features

### 🛒 Product Catalog
- Fetch product data from the DummyJSON REST API.
- Offline mock-data fallback.
- Dynamic product listing.
- Loading states for a smoother experience.

### 🔍 Product Search & Discovery
- Search products by keywords.
- Filter products by category.
- Sort products for easier discovery.
- Efficient derived-state calculations using React memoization.

### 🛍️ Shopping Cart Management
- Interactive cart drawer.
- Add and remove products.
- Increase or decrease product quantities.
- Automatic subtotal and total calculations.
- Persistent cart state using Zustand and localStorage.

### 📱 Responsive User Interface
- Modern and clean shopping interface.
- Responsive product grid supporting 1–4 columns.
- Mobile-friendly layouts.
- Dark mode support using system color preferences.

### ⚡ Performance & Code Quality
- React reusable components.
- TypeScript strict-mode support.
- Centralized state management with Zustand.
- Efficient rendering through memoized calculations.
- Organized and maintainable frontend architecture.

## 🖥️ Application Preview

<p align="center">
  <img src="public/screenshot.png" alt="ShopSphere E-Commerce Dashboard" width="100%">
</p>

*Replace `public/screenshot.png` with your actual screenshot path.*

## 🛠️ Technology Stack

| Category | Technologies |
|---|---|
| Frontend | React 18 |
| Language | TypeScript |
| Build Tool | Vite |
| Styling | Tailwind CSS v4 |
| State Management | Zustand |
| Data Source | DummyJSON REST API |
| Persistence | Browser localStorage |
| Deployment | Vercel |

## 🏗️ Project Architecture

```text
Shopsphere/
│
├── public/
│   └── assets/
│
├── src/
│   ├── components/
│   ├── ...
│
├── index.html
├── package.json
├── package-lock.json
├── tsconfig.json
├── vite.config.ts
└── README.md
```

*Simplified project structure. Refer to the repository for the complete source-code organization.*

## ⚙️ Installation & Setup

Follow these steps to run ShopSphere locally.

### 1. Clone the Repository

```bash
git clone https://github.com/shanucs27/Shopsphere.git
```

### 2. Navigate to the Project Directory

```bash
cd Shopsphere
```

### 3. Install Dependencies

```bash
npm install
```

### 4. Start the Development Server

```bash
npm run dev
```

### 5. Open the Application

Visit the local development URL displayed in your terminal, usually:

```text
http://localhost:5173
```

## 🏗️ Build for Production

To generate an optimized production build:

```bash
npm run build
```

To preview the production build locally:

```bash
npm run preview
```

## 🌐 Live Deployment

The application is deployed on Vercel.

**Live Application:** https://shopsphere-olive-six.vercel.app/

## 🎯 Learning Outcomes

Through this project, I strengthened my understanding of:

- Building scalable frontend applications using React.
- Writing type-safe applications with TypeScript.
- Managing global application state using Zustand.
- Integrating REST APIs into frontend applications.
- Implementing persistent shopping cart functionality.
- Creating responsive layouts using Tailwind CSS.
- Improving frontend performance with memoization.
- Deploying production-ready applications using Vercel.

## 🔮 Future Enhancements

- User authentication and profile management.
- Backend integration with a database.
- Secure checkout and payment gateway integration.
- Wishlist and product review functionality.
- Order history and order tracking.
- Personalized product recommendations.
- Admin dashboard for product management.

## 👨‍💻 Developer

**Shanu Kumar**

B.Tech CSE — Data Science & Big Data

- GitHub: [@shanucs27](https://github.com/shanucs27)
- Portfolio: [Personal Portfolio](https://shanu-kumar-portfolio.vercel.app/)
- Project: [ShopSphere Repository](https://github.com/shanucs27/Shopsphere)
- Live Demo: [ShopSphere](https://shopsphere-olive-six.vercel.app/)

---

<p align="center">
  ⭐ If you like this project, consider giving the repository a star!
</p>

<p align="center">
  <strong>ShopSphere — Discover. Shop. Experience.</strong>
</p>
