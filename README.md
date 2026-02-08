# Sentinel-X Dashboard

Sentinel-X is a modern, real-time cybersecurity dashboard built with Next.js, Tailwind CSS, and React. It features interactive 3D threat visualization, live traffic monitoring, and incident management capabilities.

## Features

- **Real-Time Dashboard**: Live monitoring of network traffic and security alerts.
- **3D Threat Map**: Interactive globe visualization of cyber attacks using `react-globe.gl`.
- **Incident Management**: Track, filter, and resolve security incidents with a Kanban-style workflow.
- **Asset Inventory**: Monitor server and endpoint health status in real-time.
- **Responsive Design**: Fully optimized for desktop and mobile viewing.

## Tech Stack

- **Framework**: [Next.js 14+](https://nextjs.org/) (App Router)
- **Styling**: [Tailwind CSS](https://tailwindcss.com/)
- **Icons**: [Lucide React](https://lucide.dev/)
- **Charts**: [Chart.js](https://www.chartjs.org/)
- **3D Visualization**: [React Globe GL](https://github.com/vasturiano/react-globe.gl) / Three.js

## Getting Started

1.  **Install Dependencies**:
    ```bash
    npm install
    ```

2.  **Run Development Server**:
    ```bash
    npm run dev
    ```
    Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

3.  **Build for Production**:
    ```bash
    npm run build
    ```

## Deployment Guide

### Option 1: Vercel (Recommended)

The easiest way to deploy this Next.js app is to use the [Vercel Platform](https://vercel.com/new).

1.  Push this code to a GitHub repository.
2.  Go to **Vercel** and sign in.
3.  Click **Add New Project** and import your repository.
4.  Vercel will automatically detect Next.js and configure the build settings.
5.  Click **Deploy**.

### Option 2: GitHub Pages

Since this application uses dynamic routing and server-side features, Vercel is recommended over GitHub Pages. However, if you need a static export:

1.  Update `next.config.mjs` to include `output: 'export'`.
2.  Run `npm run build`.
3.  Deploy the `out` directory to GitHub Pages.

*Note: Some dynamic features might not work in static export mode.*
