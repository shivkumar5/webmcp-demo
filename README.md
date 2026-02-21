# WebMCP AI E-Commerce Demonstration 🛒🤖

A modern, responsive e-commerce web application built with **React**, **TypeScript**, and **Vite**, designed specifically to showcase the **WebMCP (Model Context Protocol) Early Preview** standard for in-browser AI Agents.

This project demonstrates how web applications can expose structured, declarative tools to AI agents using `window.navigator.modelContext`, converting standard web interfaces into seamlessly navigable autonomous workflows.

---

## 🚀 Features

- **Modern Shopping Experience:** Browse immersive product grids, dynamic cart accumulation, address entry, and payment forms.
- **Glassmorphism UI:** Fully responsive CSS layouts tailored with custom utility classes, CSS grids, dynamic variables, and automatic mobile scaling. 
- **100% Agent Coverage:** Compliant with the WebMCP IMPERATIVE API specification. Agents can independently:
  - Query available products lists
  - Add specific items to the cart
  - View cart subtotal state
  - Trigger checkout routing
  - Provide and validate address fields
  - Select payment methods and complete transactions
- **Global Store Context:** Contextual React state management decoupled cleanly from the views.

---

## 📦 Tech Stack

- **Framework:** React 18 + Vite
- **TypeScript:** Strict `verbatimModuleSyntax` enforced
- **Routing:** React Router v6
- **Styling:** Vanilla CSS (CSS Variables, Flexbox/Grid, Pseudo-classes)
- **Icons:** Lucide React

---

## 🛠️ Project Setup

### 1. Requirements
Ensure you have Node.js (v16+) installed. For the WebMCP integrations to function as an Agent, you must be using **Chrome Version 146.0.7672.0 or higher**, with the specific testing flags enabled.

1. Open Chrome and navigate to `chrome://flags/#enable-webmcp-testing`
2. Set the flag to **Enabled**.
3. Relaunch Chrome to apply.

### 2. Installation
Clone the project and install all necessary dependencies:

```bash
npm install
```

### 3. Running Locally
Spin up the Vite development server:

```bash
npm run dev
```

Visit the emitted `localhost` port in your browser.

### 4. Building for Production
Pre-build the React environment files:

```bash
npm run build
```

---

## 🤖 WebMCP Integration

This project bridges the gap between the human UI and the AI agent flow without relying on screen-scraping.

Agents interact with the app via the `src/hooks/useWebMCP.ts` hook. We utilize `window.navigator.modelContext.provideContext()` to establish the contract.

Current published tools include:
- `get-available-products`: Enumerates all items an agent can query.
- `view-cart`: Checks current checkout state.
- `add-item-to-cart`: Requires an exact string-matched item.
- `start-checkout-process`: Bootstraps checkout navigation.
- `provide-address`: Interacts securely passing in structured { name, street, city, zip }.
- `select-payment-method`: Concludes sequence routing the user to the Success landing.

---

## 🗂️ Project Structure

```text
src/
├── components/       # Shared UI components (Header, Layout, StepIndicator)
├── context/          # React Context (StoreContext handling global state)
├── data/             # Mock database / product lists
├── hooks/            # Custom hooks (useWebMCP interface)
├── pages/            # Primary Route Boundaries (Cart, Listings, etc)
├── App.tsx           # Route Registry
├── index.css         # Global Styles & Responsive Breakpoints
└── types.ts          # Strictly typed schemas
```

---

## 📫 Feedback

This is built for testing the WebMCP capabilities. If you identify implementation issues with the Chrome flag protocol inside `useWebMCP.ts`, or generic friction points across the API definitions, refer to the Dev Preview Group or file a bug at the official Chromium tracker (crbug.com).
