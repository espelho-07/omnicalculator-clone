/**
 * =============================================================================
 * MAIN ENTRY POINT
 * =============================================================================
 * 
 * React application entry point.
 * Imports global styles and renders the App component.
 */

import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';

// Import global styles
import './styles/global.css';

// Import main App component
import App from './App.jsx';

/**
 * WHY StrictMode:
 * - Highlights potential problems in development
 * - Double-invokes lifecycle methods to detect side effects
 * - Removed in production for performance
 * 
 * WHY BrowserRouter:
 * - Enables clean URL routing (e.g., /category/math, /calculator/bmi)
 * - SEO-friendly URLs matching OmniCalculator's structure
 */
createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </StrictMode>
);
