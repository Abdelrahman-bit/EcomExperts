# Wyze Security System Bundle Builder

A React + TypeScript + Vite interactive web application for configuring a custom security system bundle.

---

## 🚀 Run Instructions

Follow these instructions to install dependencies and run the project from a clean clone:

### Prerequisites
Make sure you have [Node.js](https://nodejs.org/) installed (version 18+ is recommended).

### 1. Install Dependencies
Navigate to the project root directory and install npm packages:
```bash
npm install
```

### 2. Start Local Development Server
Run the local dev server using Vite:
```bash
npm run dev
```
The application will launch and be accessible at `http://localhost:5173/` (or the first available port).

### 3. Build for Production
Generate the production-ready optimized assets under the `dist` directory:
```bash
npm run build
```

---

## 🛠️ Architectural & Design Decisions

### State Management & Performance Optimization
- **Context Splitting**: Used a split React Context setup (`BundleStateContext` and `BundleDispatchContext`) to decouple state reading from dispatching actions. This prevents components that only dispatch actions (e.g., variant selectors, quantity selectors) from triggering unnecessary renders when the main bundle state updates.
- **Local Persistence**: Integrated `localStorage` state persistence inside `BundleProvider` to auto-restore selection choices and current progress across page refreshes.

### Widescreen Layout Support (Frame 1736)
- **Fluid Layout transition**: Implemented a responsive media query breakpoint at `1736px` to change the two-column side-by-side layout (builder left, review right) into a stacked layout (builder top, review bottom).
- **Horizontal Product Row**: Configured product card grids to arrange all cards in a horizontal line on widescreen viewports, adapting the cards from horizontal layouts to vertical columns with centered imagery.
- **Split Summary Container**: Adjusted the review panel on widescreen viewports to distribute content into two columns:
  - **Left Section**: Selection categories (cams, sensors, extras), items, and shipping badge.
  - **Right Section**: 100% satisfaction badge with returns text, pricing block, savings message, and checkout button.

---

## ⚖️ Tradeoffs & Unfinished Items

- **Breakpoint Testing**: The widescreen layout is configured at the target breakpoint of `1736px`. During development, it was temporarily set to `1400px` to test responsiveness inside smaller virtual browser viewports and verify correct grid-wrapping behavior.
- **Card Heights**: On widescreen, cards use CSS flexbox column structures so that the pricing and button row always align at the bottom of the card, regardless of the differing product description lengths.
