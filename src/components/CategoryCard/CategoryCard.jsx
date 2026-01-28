/**
 * =============================================================================
 * CATEGORY CARD COMPONENT
 * =============================================================================
 * 
 * Card component for displaying calculator categories on the homepage.
 * Matches OmniCalculator's grid layout:
 * - Icon at top
 * - Category name (bold)
 * - Calculator count
 * - Hover effect with scale and shadow
 * 
 * WHY THIS DESIGN:
 * - Visual hierarchy guides eye from icon to name to count
 * - Hover feedback encourages interaction
 * - Consistent sizing creates clean grid
 */

import { Link } from 'react-router-dom';
import * as LucideIcons from 'lucide-react';
import { getCategoryColor } from '../../data/categories';
import './CategoryCard.css';

const CategoryCard = ({ category }) => {
    // Dynamically get the icon component from Lucide
    const IconComponent = LucideIcons[category.icon] || LucideIcons.Calculator;
    const iconColor = getCategoryColor(category.color);

    return (
        <Link
            to={`/category/${category.id}`}
            className="category-card"
            aria-label={`${category.name} - ${category.calculatorCount} calculators`}
        >
            {/* 
        Icon container with accent color
        WHY SEPARATE CONTAINER:
        - Allows icon to have colored background
        - Provides consistent sizing regardless of icon
      */}
            <div
                className="category-card__icon-wrapper"
                style={{ '--icon-color': iconColor }}
            >
                <IconComponent className="category-card__icon" />
            </div>

            {/* Category name - primary visual element */}
            <h3 className="category-card__name">{category.name}</h3>

            {/* Calculator count - secondary info */}
            <span className="category-card__count">
                {category.calculatorCount} calculators
            </span>
        </Link>
    );
};

export default CategoryCard;
