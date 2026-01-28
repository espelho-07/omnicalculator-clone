/**
 * =============================================================================
 * APP COMPONENT
 * =============================================================================
 * 
 * Main application component with:
 * - React Router setup for navigation
 * - Common layout (Header, Footer)
 * - Page routing
 * 
 * WHY THIS STRUCTURE:
 * - Centralized routing configuration
 * - Header/Footer wrap all pages consistently
 * - Clean URL structure matching OmniCalculator
 *   - / - Homepage
 *   - /category/:categoryId - Category listing
 *   - /calculator/:calculatorId - Calculator detail
 */

import { Routes, Route } from 'react-router-dom';

// Layout components
import Header from './components/Header/Header';
import Footer from './components/Footer/Footer';

// Page components
import Home from './pages/Home/Home';
import Category from './pages/Category/Category';
import Calculator from './pages/Calculator/Calculator';

// App-level styles
import './App.css';

function App() {
  return (
    <div className="app">
      {/* 
        Global header - sticky navigation
        Appears on all pages
      */}
      <Header />

      {/* 
        Main content area
        Flex-grow ensures footer stays at bottom
      */}
      <div className="app__content">
        <Routes>
          {/* Homepage */}
          <Route path="/" element={<Home />} />

          {/* Category listing page */}
          <Route path="/category/:categoryId" element={<Category />} />

          {/* Calculator detail page */}
          <Route path="/calculator/:calculatorId" element={<Calculator />} />

          {/* 404 fallback */}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </div>

      {/* 
        Global footer - minimal informational footer
        Appears on all pages
      */}
      <Footer />
    </div>
  );
}

/**
 * Simple 404 component
 * WHY INLINE:
 * - Very simple component
 * - Only used for unmatched routes
 */
function NotFound() {
  return (
    <main className="not-found">
      <div className="container">
        <h1>404 - Page Not Found</h1>
        <p>The page you're looking for doesn't exist.</p>
        <a href="/" className="btn btn--primary">Go Home</a>
      </div>
    </main>
  );
}

export default App;
