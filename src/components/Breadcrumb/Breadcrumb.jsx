/**
 * =============================================================================
 * BREADCRUMB COMPONENT
 * =============================================================================
 * 
 * Navigation breadcrumbs for internal pages.
 * Shows user's location: Home > Category > Calculator
 * 
 * WHY BREADCRUMBS:
 * - Improves navigation for deep pages
 * - SEO benefit (structured navigation)
 * - Matches OmniCalculator's pattern
 */

import { Link } from 'react-router-dom';
import { ChevronRight, Home } from 'lucide-react';
import './Breadcrumb.css';

const Breadcrumb = ({ items }) => {
    return (
        <nav className="breadcrumb" aria-label="Breadcrumb">
            <ol className="breadcrumb__list">
                {/* Home link - always first */}
                <li className="breadcrumb__item">
                    <Link to="/" className="breadcrumb__link">
                        <Home className="breadcrumb__home-icon" />
                        <span className="sr-only">Home</span>
                    </Link>
                </li>

                {/* Dynamic breadcrumb items */}
                {items.map((item, index) => (
                    <li key={item.path || index} className="breadcrumb__item">
                        <ChevronRight className="breadcrumb__separator" />

                        {/* Last item is not a link (current page) */}
                        {index === items.length - 1 ? (
                            <span className="breadcrumb__current" aria-current="page">
                                {item.label}
                            </span>
                        ) : (
                            <Link to={item.path} className="breadcrumb__link">
                                {item.label}
                            </Link>
                        )}
                    </li>
                ))}
            </ol>
        </nav>
    );
};

export default Breadcrumb;
