/**
 * =============================================================================
 * CALCULATOR DETAIL PAGE
 * =============================================================================
 * 
 * Calculator detail page with:
 * - Breadcrumb navigation
 * - Title and creator info
 * - Interactive calculator tool
 * - Explanation content
 * - Strategic ad placements
 * 
 * LAYOUT STRATEGY:
 * - Desktop: Two-column (content left, tool right)
 * - Mobile: Single column (tool first, then content)
 * 
 * WHY THIS LAYOUT:
 * - Tool on right is always visible during scroll (desktop)
 * - Tool first on mobile prioritizes functionality
 * - Matches OmniCalculator's calculator page pattern
 */

import { useParams } from 'react-router-dom';
import { getCalculatorById } from '../../data/calculators';
import { getCategoryById } from '../../data/categories';
import Breadcrumb from '../../components/Breadcrumb/Breadcrumb';
import CalculatorTool from '../../components/CalculatorTool/CalculatorTool';
import AdPlaceholder from '../../components/AdPlaceholder/AdPlaceholder';
import './Calculator.css';

const Calculator = () => {
    const { calculatorId } = useParams();
    const calculator = getCalculatorById(calculatorId);

    // Handle calculator not found
    if (!calculator) {
        return (
            <main className="calculator-page">
                <div className="container">
                    <h1>Calculator not found</h1>
                    <p>The calculator you're looking for doesn't exist.</p>
                </div>
            </main>
        );
    }

    const category = getCategoryById(calculator.categoryId);

    // Breadcrumb items
    const breadcrumbItems = [
        { label: category?.name || 'Category', path: `/category/${calculator.categoryId}` },
        { label: calculator.name }
    ];

    return (
        <main className="calculator-page">
            {/* Breadcrumb navigation */}
            <div className="container">
                <Breadcrumb items={breadcrumbItems} />
            </div>

            {/* 
        =========================================================================
        AD PLACEMENT - Above calculator (premium spot)
        =========================================================================
        WHY HERE:
        - Guaranteed visibility
        - User intent is high (came to use a specific tool)
        - Premium placement commands higher CPM
      */}
            <AdPlaceholder variant="leaderboard" />

            {/* Main content area */}
            <div className="container">
                <div className="calculator-page__layout">
                    {/* 
            =========================================================================
            LEFT COLUMN - Content
            =========================================================================
            Contains title, description, and explanation text
            Scrolls independently on desktop
          */}
                    <div className="calculator-page__content">
                        {/* Title section */}
                        <header className="calculator-page__header">
                            <h1 className="calculator-page__title">{calculator.name}</h1>

                            {/* Creator info (demo placeholder) */}
                            <div className="calculator-page__meta">
                                <div className="calculator-page__creators">
                                    <span className="calculator-page__creators-label">Created by</span>
                                    <span className="calculator-page__creators-names">
                                        CalcuHub Team
                                    </span>
                                </div>
                                <div className="calculator-page__reviews">
                                    <span className="calculator-page__review-count">
                                        ⭐ 4.8 (1,234 reviews)
                                    </span>
                                </div>
                            </div>
                        </header>

                        {/* Short description */}
                        <p className="calculator-page__description">
                            {calculator.description}
                        </p>

                        {/* 
              =========================================================================
              AD PLACEMENT - Between description and explanation
              =========================================================================
              WHY HERE:
              - Natural break in content
              - User has read intro, decides to continue or use tool
              - High visibility during content scan
            */}
                        <AdPlaceholder variant="inline" />

                        {/* 
              =========================================================================
              EXPLANATION SECTION
              =========================================================================
              Demo content explaining how the calculator works
              In production, this would be real educational content
            */}
                        <section className="calculator-page__explanation">
                            <h2>How to use this calculator</h2>
                            <p>
                                This calculator helps you quickly and accurately perform
                                calculations. Simply enter your values in the input fields
                                on the right (or above on mobile), and the result will be
                                calculated automatically.
                            </p>

                            <h3>Understanding the inputs</h3>
                            <p>
                                Each input field accepts numerical values. Some fields may have
                                units displayed (like %, kg, or m) to indicate what type of
                                value is expected. The calculator will update the result
                                instantly as you type.
                            </p>

                            <h3>About the formula</h3>
                            <p>
                                The calculation uses standard mathematical formulas that are
                                widely accepted in the field. Our calculators are designed to
                                be accurate and reliable for everyday use.
                            </p>

                            <h3>Tips for accurate results</h3>
                            <ul>
                                <li>Double-check your input values before relying on the result</li>
                                <li>Use the reset button to clear all fields and start over</li>
                                <li>Results are calculated in real-time as you type</li>
                                <li>This calculator is for educational and informational purposes</li>
                            </ul>
                        </section>

                        {/* Bottom ad */}
                        <AdPlaceholder variant="banner" />
                    </div>

                    {/* 
            =========================================================================
            RIGHT COLUMN - Calculator Tool
            =========================================================================
            Sticky on desktop so it's always visible
            Contains the interactive calculator widget
          */}
                    <aside className="calculator-page__sidebar">
                        <div className="calculator-page__tool-wrapper">
                            <CalculatorTool calculator={calculator} />
                        </div>

                        {/* 
              Sidebar ad below calculator
              WHY HERE:
              - Visible during tool use
              - Doesn't obstruct the calculator
              - Monetizes extended time on page
            */}
                        <AdPlaceholder variant="sidebar" />
                    </aside>
                </div>
            </div>
        </main>
    );
};

export default Calculator;
