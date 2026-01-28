/**
 * =============================================================================
 * FOOTER COMPONENT
 * =============================================================================
 * 
 * Minimal footer matching OmniCalculator's lightweight approach.
 * 
 * WHY MINIMAL:
 * - Calculator sites focus on utility, not footer content
 * - Keeps page clean and professional
 * - Essential links only
 */

import { Link } from 'react-router-dom';
import { Calculator, Github, Twitter } from 'lucide-react';
import './Footer.css';

const Footer = () => {
    const currentYear = new Date().getFullYear();

    return (
        <footer className="footer">
            <div className="container">
                <div className="footer__content">
                    {/* Brand section */}
                    <div className="footer__brand">
                        <Link to="/" className="footer__logo">
                            <Calculator className="footer__logo-icon" />
                            <span>CalcuHub</span>
                        </Link>
                        <p className="footer__tagline">
                            Free online calculators for every need.
                        </p>
                    </div>

                    {/* Quick links */}
                    <div className="footer__links">
                        <h4 className="footer__links-title">Explore</h4>
                        <nav>
                            <ul className="footer__links-list">
                                <li><Link to="/category/mathematics">Math</Link></li>
                                <li><Link to="/category/finance">Finance</Link></li>
                                <li><Link to="/category/health">Health</Link></li>
                                <li><Link to="/category/physics">Physics</Link></li>
                            </ul>
                        </nav>
                    </div>

                    {/* Info links */}
                    <div className="footer__links">
                        <h4 className="footer__links-title">Company</h4>
                        <nav>
                            <ul className="footer__links-list">
                                <li><a href="#">About</a></li>
                                <li><a href="#">Contact</a></li>
                                <li><a href="#">Privacy</a></li>
                                <li><a href="#">Terms</a></li>
                            </ul>
                        </nav>
                    </div>
                </div>

                {/* Bottom bar with copyright */}
                <div className="footer__bottom">
                    <p className="footer__copyright">
                        © {currentYear} CalcuHub. All rights reserved.
                    </p>

                    {/* Social links */}
                    <div className="footer__social">
                        <a href="#" className="footer__social-link" aria-label="Twitter">
                            <Twitter />
                        </a>
                        <a href="#" className="footer__social-link" aria-label="GitHub">
                            <Github />
                        </a>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
