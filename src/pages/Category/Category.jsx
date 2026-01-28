/**
 * =============================================================================
 * CATEGORY PAGE
 * =============================================================================
 * 
 * Category listing page layout:
 * - Category header with icon and description
 * - Calculator lists grouped by subcategory
 * - Inline ad placements
 * 
 * WHY THIS STRUCTURE:
 * - Matches OmniCalculator's category pages
 * - Subcategory grouping improves findability
 * - Inline ads respect content flow
 */

import { useParams } from 'react-router-dom';
import { getCategoryById } from '../../data/categories';
import { getCalculatorsGroupedBySubcategory } from '../../data/calculators';
import * as LucideIcons from 'lucide-react';
import Breadcrumb from '../../components/Breadcrumb/Breadcrumb';
import CalculatorCard from '../../components/CalculatorCard/CalculatorCard';
import AdPlaceholder from '../../components/AdPlaceholder/AdPlaceholder';
import './Category.css';

const Category = () => {
    const { categoryId } = useParams();
    const category = getCategoryById(categoryId);
    const calculatorsBySubcategory = getCalculatorsGroupedBySubcategory(categoryId);
    const subcategories = Object.keys(calculatorsBySubcategory);

    // Handle category not found
    if (!category) {
        return (
            <main className="category-page">
                <div className="container">
                    <h1>Category not found</h1>
                    <p>The category you're looking for doesn't exist.</p>
                </div>
            </main>
        );
    }

    // Get icon component
    const IconComponent = LucideIcons[category.icon] || LucideIcons.Calculator;

    // Breadcrumb items
    const breadcrumbItems = [
        { label: category.name, path: `/category/${category.id}` }
    ];

    return (
        <main className="category-page">
            {/* Breadcrumb navigation */}
            <div className="container">
                <Breadcrumb items={breadcrumbItems} />
            </div>

            {/* 
        =========================================================================
        CATEGORY HEADER
        =========================================================================
        WHY HEADER DESIGN:
        - Icon reinforces category identity
        - Calculator count sets expectations
        - Description explains what user will find
      */}
            <section className="category-header">
                <div className="container">
                    <div className="category-header__content">
                        <div className="category-header__icon-wrapper">
                            <IconComponent className="category-header__icon" />
                        </div>

                        <div className="category-header__text">
                            <h1 className="category-header__title">
                                {category.name} Calculators
                            </h1>
                            <span className="category-header__count">
                                {category.calculatorCount} calculators
                            </span>
                        </div>
                    </div>

                    <p className="category-header__description">
                        {category.description}
                    </p>
                </div>
            </section>

            {/* 
        =========================================================================
        AD PLACEMENT - Top of calculator list
        =========================================================================
        WHY HERE:
        - Premium placement after header
        - Guaranteed visibility before browsing
      */}
            <AdPlaceholder variant="leaderboard" />

            {/* 
        =========================================================================
        CALCULATOR LISTS BY SUBCATEGORY
        =========================================================================
        WHY GROUPED:
        - Improves organization for large categories
        - User can scan to find relevant section
        - Matches OmniCalculator's structure
      */}
            <section className="section calculator-lists">
                <div className="container">
                    {subcategories.map((subcategory, index) => (
                        <div key={subcategory} className="subcategory-section">
                            {/* Subcategory heading */}
                            <h2 className="subcategory-section__title">
                                {subcategory} calculators
                            </h2>

                            {/* Calculator links in 2-column grid */}
                            <div className="calculator-list">
                                {calculatorsBySubcategory[subcategory].map((calc) => (
                                    <CalculatorCard key={calc.id} calculator={calc} />
                                ))}
                            </div>

                            {/* 
                Inline ad after every other subcategory
                WHY INLINE PLACEMENT:
                - Captures attention during scroll
                - Doesn't break single subcategory flow
                - Natural break between sections
              */}
                            {index % 2 === 0 && index < subcategories.length - 1 && (
                                <AdPlaceholder variant="inline" />
                            )}
                        </div>
                    ))}
                </div>
            </section>

            {/* Bottom ad */}
            <AdPlaceholder variant="banner" />
        </main>
    );
};

export default Category;
