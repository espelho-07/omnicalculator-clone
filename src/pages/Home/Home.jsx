/**
 * =============================================================================
 * HOME PAGE - OMNICALCULATOR EXACT MATCH
 * =============================================================================
 */

import { categories } from '../../data/categories';
import { calculators } from '../../data/calculators';
import SearchBar from '../../components/SearchBar/SearchBar';
import CategoryCard from '../../components/CategoryCard/CategoryCard';
import CalculatorCard from '../../components/CalculatorCard/CalculatorCard';
import AdPlaceholder from '../../components/AdPlaceholder/AdPlaceholder';
import './Home.css';

const Home = () => {
    const featuredCalculators = calculators.slice(0, 6);
    const totalCalculators = categories.reduce((sum, cat) => sum + cat.calculatorCount, 0);

    return (
        <main className="home">
            {/* Hero Section - Omni exact layout: text left, search right */}
            <section className="hero">
                <div className="container hero__container">
                    {/* Left side - headline */}
                    <div className="hero__text">
                        <h1 className="hero__title">
                            <span className="hero__title-line">Your life in</span>
                            <span className="hero__title-line">
                                <span className="hero__title-number">{totalCalculators} free</span>
                                <span className="hero__title-icon">✦</span>
                            </span>
                            <span className="hero__title-line">calculators</span>
                        </h1>
                    </div>

                    {/* Right side - search */}
                    <div className="hero__search">
                        <SearchBar variant="hero" />
                    </div>
                </div>
            </section>

            {/* Category Grid - 6 columns, Omni style */}
            <section className="categories-section">
                <div className="container">
                    <div className="categories-grid">
                        {categories.map((category) => (
                            <CategoryCard key={category.id} category={category} />
                        ))}
                    </div>
                </div>
            </section>

            {/* Ad placement */}
            <AdPlaceholder variant="banner" />

            {/* Featured Calculators */}
            <section className="section featured-section">
                <div className="container">
                    <h2 className="featured-section__title">Popular Calculators</h2>
                    <p className="featured-section__subtitle">
                        Most used calculators to help with everyday tasks
                    </p>

                    <div className="featured-grid">
                        {featuredCalculators.map((calc) => (
                            <CalculatorCard key={calc.id} calculator={calc} variant="featured" />
                        ))}
                    </div>
                </div>
            </section>

            <AdPlaceholder variant="leaderboard" />

            {/* Stats section */}
            <section className="section stats-section">
                <div className="container">
                    <div className="stats-grid">
                        <div className="stat">
                            <span className="stat__number">{totalCalculators}+</span>
                            <span className="stat__label">Calculators</span>
                        </div>
                        <div className="stat">
                            <span className="stat__number">10M+</span>
                            <span className="stat__label">Calculations</span>
                        </div>
                        <div className="stat">
                            <span className="stat__number">{categories.length}</span>
                            <span className="stat__label">Categories</span>
                        </div>
                        <div className="stat">
                            <span className="stat__number">100%</span>
                            <span className="stat__label">Free to Use</span>
                        </div>
                    </div>
                </div>
            </section>
        </main>
    );
};

export default Home;
