/**
 * =============================================================================
 * CALCULATOR CARD COMPONENT
 * =============================================================================
 * 
 * Link card for individual calculators, used in:
 * - Category listing pages
 * - Search results
 * - Featured calculators section
 * 
 * WHY SIMPLER THAN CATEGORY CARD:
 * - There are many more calculators than categories
 * - Denser layout allows scanning more options
 * - Focus on name and description, less on visuals
 */

import { Link } from 'react-router-dom';
import { ChevronRight } from 'lucide-react';
import './CalculatorCard.css';

const CalculatorCard = ({ calculator, variant = 'default' }) => {
    return (
        <Link
            to={`/calculator/${calculator.id}`}
            className={`calculator-card calculator-card--${variant}`}
        >
            <div className="calculator-card__content">
                {/* Calculator name - primary focus */}
                <h4 className="calculator-card__name">{calculator.name}</h4>

                {/* Description - only shown in 'featured' variant */}
                {variant === 'featured' && (
                    <p className="calculator-card__description">
                        {calculator.description}
                    </p>
                )}
            </div>

            {/* Arrow indicator for action affordance */}
            <ChevronRight className="calculator-card__arrow" />
        </Link>
    );
};

export default CalculatorCard;
