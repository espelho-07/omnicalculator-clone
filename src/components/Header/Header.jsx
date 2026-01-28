/**
 * =============================================================================
 * HEADER COMPONENT - OMNICALCULATOR EXACT MATCH
 * =============================================================================
 */

import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import { categories } from '../../data/categories';
import SearchBar from '../SearchBar/SearchBar';
import './Header.css';

const Header = () => {
    const location = useLocation();
    const isHomePage = location.pathname === '/';
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

    return (
        <header className="header">
            {/* Main header bar */}
            <div className="header__main">
                <div className="container header__container">
                    {/* Logo - Omni style horizontal logo */}
                    <Link to="/" className="header__logo">
                        <svg className="header__logo-svg" viewBox="0 0 184 18" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <text x="0" y="14" fill="#3B68FC" fontFamily="Poppins" fontSize="16" fontWeight="600">omni</text>
                            <text x="42" y="14" fill="#212427" fontFamily="Poppins" fontSize="16" fontWeight="400">calculator</text>
                        </svg>
                    </Link>

                    {/* Search bar - shown on internal pages */}
                    {!isHomePage && (
                        <div className="header__search">
                            <SearchBar variant="compact" />
                        </div>
                    )}

                    {/* Auth buttons */}
                    <nav className="header__actions">
                        <button className="header__login">Log in</button>
                        <button className="header__signup">Sign up</button>

                        <button
                            className="header__mobile-toggle"
                            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                            aria-label="Toggle menu"
                        >
                            {mobileMenuOpen ? <X /> : <Menu />}
                        </button>
                    </nav>
                </div>
            </div>

            {/* Category navigation bar */}
            <nav className={`header__nav ${mobileMenuOpen ? 'header__nav--open' : ''}`}>
                <div className="container">
                    <ul className="header__nav-list">
                        {categories.map((category) => (
                            <li key={category.id} className="header__nav-item">
                                <Link
                                    to={`/category/${category.id}`}
                                    className={`header__nav-link ${location.pathname === `/category/${category.id}` ? 'header__nav-link--active' : ''
                                        }`}
                                >
                                    {category.name}
                                </Link>
                            </li>
                        ))}
                    </ul>
                </div>
            </nav>
        </header>
    );
};

export default Header;
