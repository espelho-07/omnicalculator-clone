/**
 * =============================================================================
 * CALCULATOR TOOL COMPONENT
 * =============================================================================
 * 
 * Interactive calculator widget with:
 * - Dynamic input fields based on calculator config
 * - Real-time calculation
 * - Result display
 * 
 * WHY THIS APPROACH:
 * - Generic component works with any calculator definition
 * - Inputs are rendered from calculator data
 * - Calculate function is called on input change
 * - Easy to extend with new calculator types
 */

import { useState, useEffect, useCallback } from 'react';
import './CalculatorTool.css';

const CalculatorTool = ({ calculator }) => {
    // Initialize input values from defaults
    const [inputValues, setInputValues] = useState(() => {
        const initial = {};
        calculator.inputs.forEach(input => {
            initial[input.id] = input.defaultValue || '';
        });
        return initial;
    });

    const [result, setResult] = useState(null);

    /**
     * Recalculate when inputs change
     * WHY useEffect:
     * - Automatic recalculation on any input change
     * - Provides instant feedback (no submit button needed)
     */
    useEffect(() => {
        try {
            // Only calculate if we have the calculate function
            if (calculator.calculate) {
                const calculationResult = calculator.calculate(inputValues);
                setResult(calculationResult);
            }
        } catch (error) {
            setResult({ error: 'Invalid input values' });
        }
    }, [inputValues, calculator]);

    /**
     * Handle input value changes
     */
    const handleInputChange = useCallback((inputId, value) => {
        setInputValues(prev => ({
            ...prev,
            [inputId]: value === '' ? '' : parseFloat(value) || 0
        }));
    }, []);

    /**
     * Reset all inputs to defaults
     */
    const handleReset = useCallback(() => {
        const defaults = {};
        calculator.inputs.forEach(input => {
            defaults[input.id] = input.defaultValue || '';
        });
        setInputValues(defaults);
    }, [calculator.inputs]);

    return (
        <div className="calculator-tool">
            {/* Tool header */}
            <div className="calculator-tool__header">
                <h3 className="calculator-tool__title">{calculator.name}</h3>
            </div>

            {/* Input fields */}
            <div className="calculator-tool__inputs">
                {calculator.inputs.map(input => (
                    <div key={input.id} className="calculator-tool__field">
                        <label
                            htmlFor={input.id}
                            className="calculator-tool__label"
                        >
                            {input.label}
                        </label>

                        <div className="calculator-tool__input-wrapper">
                            {/* Prefix (e.g., $ for currency) */}
                            {input.prefix && (
                                <span className="calculator-tool__prefix">{input.prefix}</span>
                            )}

                            <input
                                type="number"
                                id={input.id}
                                className="calculator-tool__input"
                                placeholder={input.placeholder}
                                value={inputValues[input.id]}
                                onChange={(e) => handleInputChange(input.id, e.target.value)}
                                step="any"
                            />

                            {/* Suffix (e.g., %, kg, m) */}
                            {input.suffix && (
                                <span className="calculator-tool__suffix">{input.suffix}</span>
                            )}
                        </div>
                    </div>
                ))}
            </div>

            {/* Result display */}
            {result && !result.error && (
                <div className="calculator-tool__result">
                    <span className="calculator-tool__result-label">{result.label}</span>
                    <span className="calculator-tool__result-value">{result.result}</span>
                </div>
            )}

            {/* Error message */}
            {result && result.error && (
                <div className="calculator-tool__error">
                    {result.error}
                </div>
            )}

            {/* Reset button */}
            <button
                type="button"
                className="calculator-tool__reset btn btn--secondary"
                onClick={handleReset}
            >
                Reset
            </button>
        </div>
    );
};

export default CalculatorTool;
