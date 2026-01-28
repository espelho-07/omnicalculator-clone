/**
 * =============================================================================
 * SEARCH BAR COMPONENT
 * =============================================================================
 * 
 * Search component with instant filtering capability.
 * Two variants:
 * - "hero": Large, prominent search for homepage
 * - "compact": Smaller search for header integration
 * 
 * WHY DEBOUNCING:
 * - Prevents excessive filtering on every keystroke
 * - Smooths the user experience
 * - Reduces computational overhead
 */

import { useState, useCallback, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Search, X } from 'lucide-react';
import { searchCalculators } from '../../data/calculators';
import './SearchBar.css';

const SearchBar = ({ variant = 'hero' }) => {
    const [query, setQuery] = useState('');
    const [results, setResults] = useState([]);
    const [isOpen, setIsOpen] = useState(false);
    const navigate = useNavigate();

    /**
     * Debounced search effect
     * WHY 200ms: Fast enough to feel instant, slow enough to prevent jank
     */
    useEffect(() => {
        if (query.trim().length < 2) {
            setResults([]);
            setIsOpen(false);
            return;
        }

        const timer = setTimeout(() => {
            const searchResults = searchCalculators(query);
            setResults(searchResults.slice(0, 8)); // Limit to 8 results for UX
            setIsOpen(true);
        }, 200);

        return () => clearTimeout(timer);
    }, [query]);

    /**
     * Handle result click - navigate to calculator
     */
    const handleResultClick = (calc) => {
        navigate(`/calculator/${calc.id}`);
        setQuery('');
        setIsOpen(false);
    };

    /**
     * Handle clear button
     */
    const handleClear = () => {
        setQuery('');
        setResults([]);
        setIsOpen(false);
    };

    /**
     * Close dropdown when clicking outside
     */
    const handleBlur = useCallback(() => {
        // Delay to allow click events on results
        setTimeout(() => setIsOpen(false), 200);
    }, []);

    return (
        <div className={`search-bar search-bar--${variant}`}>
            {/* Search input container */}
            <div className="search-bar__input-wrapper">
                <Search className="search-bar__icon" />
                <input
                    type="text"
                    className="search-bar__input"
                    placeholder="Search calculators..."
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    onFocus={() => query.length >= 2 && setIsOpen(true)}
                    onBlur={handleBlur}
                    aria-label="Search calculators"
                    aria-expanded={isOpen}
                    aria-controls="search-results"
                />
                {query && (
                    <button
                        className="search-bar__clear"
                        onClick={handleClear}
                        aria-label="Clear search"
                    >
                        <X />
                    </button>
                )}
            </div>

            {/* 
        Search results dropdown
        WHY ABSOLUTE POSITIONING:
        - Overlays content without pushing layout
        - Matches common search pattern expectations
      */}
            {isOpen && results.length > 0 && (
                <div className="search-bar__results" id="search-results" role="listbox">
                    {results.map((calc) => (
                        <button
                            key={calc.id}
                            className="search-bar__result"
                            onClick={() => handleResultClick(calc)}
                            role="option"
                        >
                            <span className="search-bar__result-name">{calc.name}</span>
                            <span className="search-bar__result-category">{calc.categoryId}</span>
                        </button>
                    ))}
                </div>
            )}

            {/* No results message */}
            {isOpen && query.length >= 2 && results.length === 0 && (
                <div className="search-bar__results">
                    <div className="search-bar__no-results">
                        No calculators found for "{query}"
                    </div>
                </div>
            )}
        </div>
    );
};

export default SearchBar;
