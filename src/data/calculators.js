/**
 * =============================================================================
 * CALCULATORS DATA
 * =============================================================================
 * 
 * Mock data for individual calculators.
 * 
 * WHY THIS STRUCTURE:
 * - Each calculator belongs to a category (for routing/filtering)
 * - Inputs define the calculator's form fields
 * - Formula is a simple JS function for demo calculations
 * - Subcategory helps organize within category pages
 */

export const calculators = [
    // ============================================================================
    // MATHEMATICS CALCULATORS
    // ============================================================================
    {
        id: 'percentage-calculator',
        categoryId: 'mathematics',
        subcategory: 'Percentages',
        name: 'Percentage Calculator',
        description: 'Calculate percentages, percentage change, and find what percent one number is of another. Essential for everyday calculations.',
        inputs: [
            { id: 'value', label: 'Value', type: 'number', placeholder: 'Enter value', defaultValue: 100 },
            { id: 'percentage', label: 'Percentage', type: 'number', placeholder: 'Enter percentage', suffix: '%', defaultValue: 25 }
        ],
        calculate: (inputs) => {
            const result = (inputs.value * inputs.percentage) / 100;
            return { result: result, label: 'Result' };
        }
    },
    {
        id: 'fraction-calculator',
        categoryId: 'mathematics',
        subcategory: 'Percentages',
        name: 'Fraction Calculator',
        description: 'Add, subtract, multiply, and divide fractions with this easy-to-use calculator. Simplifies results automatically.',
        inputs: [
            { id: 'num1', label: 'Numerator 1', type: 'number', placeholder: '1', defaultValue: 1 },
            { id: 'den1', label: 'Denominator 1', type: 'number', placeholder: '2', defaultValue: 2 },
            { id: 'num2', label: 'Numerator 2', type: 'number', placeholder: '1', defaultValue: 1 },
            { id: 'den2', label: 'Denominator 2', type: 'number', placeholder: '4', defaultValue: 4 }
        ],
        calculate: (inputs) => {
            const result = (inputs.num1 / inputs.den1) + (inputs.num2 / inputs.den2);
            return { result: result.toFixed(4), label: 'Sum (Decimal)' };
        }
    },
    {
        id: 'quadratic-equation',
        categoryId: 'mathematics',
        subcategory: 'Algebra',
        name: 'Quadratic Equation Solver',
        description: 'Solve quadratic equations of the form ax² + bx + c = 0. Get both real and complex roots with step-by-step solutions.',
        inputs: [
            { id: 'a', label: 'Coefficient a', type: 'number', placeholder: '1', defaultValue: 1 },
            { id: 'b', label: 'Coefficient b', type: 'number', placeholder: '-5', defaultValue: -5 },
            { id: 'c', label: 'Coefficient c', type: 'number', placeholder: '6', defaultValue: 6 }
        ],
        calculate: (inputs) => {
            const { a, b, c } = inputs;
            const discriminant = b * b - 4 * a * c;
            if (discriminant >= 0) {
                const x1 = (-b + Math.sqrt(discriminant)) / (2 * a);
                const x2 = (-b - Math.sqrt(discriminant)) / (2 * a);
                return { result: `x₁ = ${x1.toFixed(2)}, x₂ = ${x2.toFixed(2)}`, label: 'Solutions' };
            }
            return { result: 'No real solutions', label: 'Solutions' };
        }
    },
    {
        id: 'pythagorean-theorem',
        categoryId: 'mathematics',
        subcategory: 'Geometry',
        name: 'Pythagorean Theorem Calculator',
        description: 'Calculate the hypotenuse or a leg of a right triangle using the Pythagorean theorem a² + b² = c².',
        inputs: [
            { id: 'sideA', label: 'Side A', type: 'number', placeholder: '3', defaultValue: 3 },
            { id: 'sideB', label: 'Side B', type: 'number', placeholder: '4', defaultValue: 4 }
        ],
        calculate: (inputs) => {
            const hypotenuse = Math.sqrt(inputs.sideA ** 2 + inputs.sideB ** 2);
            return { result: hypotenuse.toFixed(4), label: 'Hypotenuse (c)' };
        }
    },
    {
        id: 'circle-area',
        categoryId: 'mathematics',
        subcategory: 'Geometry',
        name: 'Circle Area Calculator',
        description: 'Calculate the area, circumference, and diameter of a circle given any one measurement.',
        inputs: [
            { id: 'radius', label: 'Radius', type: 'number', placeholder: '5', defaultValue: 5 }
        ],
        calculate: (inputs) => {
            const area = Math.PI * inputs.radius ** 2;
            return { result: area.toFixed(4), label: 'Area' };
        }
    },

    // ============================================================================
    // FINANCE CALCULATORS
    // ============================================================================
    {
        id: 'compound-interest',
        categoryId: 'finance',
        subcategory: 'Interest',
        name: 'Compound Interest Calculator',
        description: 'Calculate how your investment grows over time with compound interest. See the power of compounding in action.',
        inputs: [
            { id: 'principal', label: 'Principal Amount', type: 'number', prefix: '$', placeholder: '10000', defaultValue: 10000 },
            { id: 'rate', label: 'Annual Interest Rate', type: 'number', suffix: '%', placeholder: '5', defaultValue: 5 },
            { id: 'years', label: 'Time (Years)', type: 'number', placeholder: '10', defaultValue: 10 },
            { id: 'compounds', label: 'Compounds per Year', type: 'number', placeholder: '12', defaultValue: 12 }
        ],
        calculate: (inputs) => {
            const { principal, rate, years, compounds } = inputs;
            const r = rate / 100;
            const amount = principal * Math.pow(1 + r / compounds, compounds * years);
            return { result: '$' + amount.toFixed(2), label: 'Final Amount' };
        }
    },
    {
        id: 'loan-payment',
        categoryId: 'finance',
        subcategory: 'Loans',
        name: 'Loan Payment Calculator',
        description: 'Calculate your monthly loan payment, total interest paid, and amortization schedule for any loan.',
        inputs: [
            { id: 'principal', label: 'Loan Amount', type: 'number', prefix: '$', placeholder: '250000', defaultValue: 250000 },
            { id: 'rate', label: 'Annual Interest Rate', type: 'number', suffix: '%', placeholder: '6.5', defaultValue: 6.5 },
            { id: 'years', label: 'Loan Term (Years)', type: 'number', placeholder: '30', defaultValue: 30 }
        ],
        calculate: (inputs) => {
            const { principal, rate, years } = inputs;
            const monthlyRate = rate / 100 / 12;
            const numPayments = years * 12;
            const payment = principal * (monthlyRate * Math.pow(1 + monthlyRate, numPayments)) / (Math.pow(1 + monthlyRate, numPayments) - 1);
            return { result: '$' + payment.toFixed(2), label: 'Monthly Payment' };
        }
    },
    {
        id: 'savings-goal',
        categoryId: 'finance',
        subcategory: 'Savings',
        name: 'Savings Goal Calculator',
        description: 'Find out how much you need to save each month to reach your financial goal by a specific date.',
        inputs: [
            { id: 'goal', label: 'Savings Goal', type: 'number', prefix: '$', placeholder: '50000', defaultValue: 50000 },
            { id: 'current', label: 'Current Savings', type: 'number', prefix: '$', placeholder: '5000', defaultValue: 5000 },
            { id: 'months', label: 'Months to Save', type: 'number', placeholder: '36', defaultValue: 36 }
        ],
        calculate: (inputs) => {
            const { goal, current, months } = inputs;
            const needed = (goal - current) / months;
            return { result: '$' + needed.toFixed(2), label: 'Monthly Savings Needed' };
        }
    },
    {
        id: 'tip-calculator',
        categoryId: 'finance',
        subcategory: 'Everyday',
        name: 'Tip Calculator',
        description: 'Calculate the tip amount and total bill. Split the check among any number of people.',
        inputs: [
            { id: 'bill', label: 'Bill Amount', type: 'number', prefix: '$', placeholder: '85.50', defaultValue: 85.50 },
            { id: 'tipPercent', label: 'Tip Percentage', type: 'number', suffix: '%', placeholder: '18', defaultValue: 18 },
            { id: 'people', label: 'Split Between', type: 'number', placeholder: '2', defaultValue: 2 }
        ],
        calculate: (inputs) => {
            const { bill, tipPercent, people } = inputs;
            const tip = bill * (tipPercent / 100);
            const total = bill + tip;
            const perPerson = total / people;
            return { result: '$' + perPerson.toFixed(2), label: 'Per Person' };
        }
    },

    // ============================================================================
    // HEALTH CALCULATORS
    // ============================================================================
    {
        id: 'bmi-calculator',
        categoryId: 'health',
        subcategory: 'Body Metrics',
        name: 'BMI Calculator',
        description: 'Calculate your Body Mass Index (BMI) and understand what your result means for your health.',
        inputs: [
            { id: 'weight', label: 'Weight', type: 'number', suffix: 'kg', placeholder: '70', defaultValue: 70 },
            { id: 'height', label: 'Height', type: 'number', suffix: 'cm', placeholder: '175', defaultValue: 175 }
        ],
        calculate: (inputs) => {
            const heightM = inputs.height / 100;
            const bmi = inputs.weight / (heightM * heightM);
            let category = 'Normal';
            if (bmi < 18.5) category = 'Underweight';
            else if (bmi >= 25 && bmi < 30) category = 'Overweight';
            else if (bmi >= 30) category = 'Obese';
            return { result: `${bmi.toFixed(1)} (${category})`, label: 'BMI' };
        }
    },
    {
        id: 'calorie-calculator',
        categoryId: 'health',
        subcategory: 'Nutrition',
        name: 'Calorie Calculator',
        description: 'Calculate your daily calorie needs based on your age, weight, height, and activity level.',
        inputs: [
            { id: 'weight', label: 'Weight', type: 'number', suffix: 'kg', placeholder: '70', defaultValue: 70 },
            { id: 'height', label: 'Height', type: 'number', suffix: 'cm', placeholder: '175', defaultValue: 175 },
            { id: 'age', label: 'Age', type: 'number', suffix: 'years', placeholder: '30', defaultValue: 30 }
        ],
        calculate: (inputs) => {
            // Mifflin-St Jeor Equation (for men, simplified)
            const bmr = 10 * inputs.weight + 6.25 * inputs.height - 5 * inputs.age + 5;
            const maintenance = bmr * 1.55; // Moderate activity
            return { result: Math.round(maintenance), label: 'Daily Calories (Moderate Activity)' };
        }
    },
    {
        id: 'water-intake',
        categoryId: 'health',
        subcategory: 'Nutrition',
        name: 'Water Intake Calculator',
        description: 'Find out how much water you should drink daily based on your weight and activity level.',
        inputs: [
            { id: 'weight', label: 'Weight', type: 'number', suffix: 'kg', placeholder: '70', defaultValue: 70 },
            { id: 'exercise', label: 'Exercise (minutes/day)', type: 'number', placeholder: '30', defaultValue: 30 }
        ],
        calculate: (inputs) => {
            // Base: 30ml per kg, plus 350ml per 30 min exercise
            const base = inputs.weight * 30;
            const exerciseBonus = (inputs.exercise / 30) * 350;
            const total = (base + exerciseBonus) / 1000;
            return { result: total.toFixed(1) + ' L', label: 'Daily Water Intake' };
        }
    },

    // ============================================================================
    // PHYSICS CALCULATORS
    // ============================================================================
    {
        id: 'velocity-calculator',
        categoryId: 'physics',
        subcategory: 'Mechanics',
        name: 'Velocity Calculator',
        description: 'Calculate velocity, distance, or time using the fundamental physics formula v = d/t.',
        inputs: [
            { id: 'distance', label: 'Distance', type: 'number', suffix: 'm', placeholder: '100', defaultValue: 100 },
            { id: 'time', label: 'Time', type: 'number', suffix: 's', placeholder: '10', defaultValue: 10 }
        ],
        calculate: (inputs) => {
            const velocity = inputs.distance / inputs.time;
            return { result: velocity.toFixed(2) + ' m/s', label: 'Velocity' };
        }
    },
    {
        id: 'force-calculator',
        categoryId: 'physics',
        subcategory: 'Mechanics',
        name: 'Force Calculator',
        description: 'Calculate force using Newton\'s second law F = ma. Find force, mass, or acceleration.',
        inputs: [
            { id: 'mass', label: 'Mass', type: 'number', suffix: 'kg', placeholder: '50', defaultValue: 50 },
            { id: 'acceleration', label: 'Acceleration', type: 'number', suffix: 'm/s²', placeholder: '9.8', defaultValue: 9.8 }
        ],
        calculate: (inputs) => {
            const force = inputs.mass * inputs.acceleration;
            return { result: force.toFixed(2) + ' N', label: 'Force' };
        }
    },
    {
        id: 'kinetic-energy',
        categoryId: 'physics',
        subcategory: 'Energy',
        name: 'Kinetic Energy Calculator',
        description: 'Calculate the kinetic energy of a moving object using KE = ½mv².',
        inputs: [
            { id: 'mass', label: 'Mass', type: 'number', suffix: 'kg', placeholder: '1000', defaultValue: 1000 },
            { id: 'velocity', label: 'Velocity', type: 'number', suffix: 'm/s', placeholder: '20', defaultValue: 20 }
        ],
        calculate: (inputs) => {
            const ke = 0.5 * inputs.mass * inputs.velocity ** 2;
            return { result: ke.toFixed(0) + ' J', label: 'Kinetic Energy' };
        }
    },

    // ============================================================================
    // CONVERSION CALCULATORS
    // ============================================================================
    {
        id: 'temperature-converter',
        categoryId: 'conversion',
        subcategory: 'Temperature',
        name: 'Temperature Converter',
        description: 'Convert between Celsius, Fahrenheit, and Kelvin temperature scales instantly.',
        inputs: [
            { id: 'celsius', label: 'Celsius', type: 'number', suffix: '°C', placeholder: '25', defaultValue: 25 }
        ],
        calculate: (inputs) => {
            const f = (inputs.celsius * 9 / 5) + 32;
            const k = inputs.celsius + 273.15;
            return { result: `${f.toFixed(1)}°F / ${k.toFixed(1)}K`, label: 'Fahrenheit / Kelvin' };
        }
    },
    {
        id: 'length-converter',
        categoryId: 'conversion',
        subcategory: 'Length',
        name: 'Length Converter',
        description: 'Convert between meters, feet, inches, centimeters, and other length units.',
        inputs: [
            { id: 'meters', label: 'Meters', type: 'number', suffix: 'm', placeholder: '1', defaultValue: 1 }
        ],
        calculate: (inputs) => {
            const feet = inputs.meters * 3.28084;
            const inches = inputs.meters * 39.3701;
            return { result: `${feet.toFixed(2)} ft / ${inches.toFixed(2)} in`, label: 'Feet / Inches' };
        }
    },

    // ============================================================================
    // EVERYDAY LIFE CALCULATORS
    // ============================================================================
    {
        id: 'age-calculator',
        categoryId: 'everyday',
        subcategory: 'Time',
        name: 'Age Calculator',
        description: 'Calculate your exact age in years, months, and days. Find out days until your next birthday.',
        inputs: [
            { id: 'birthYear', label: 'Birth Year', type: 'number', placeholder: '1990', defaultValue: 1990 },
            { id: 'birthMonth', label: 'Birth Month', type: 'number', placeholder: '6', defaultValue: 6 },
            { id: 'birthDay', label: 'Birth Day', type: 'number', placeholder: '15', defaultValue: 15 }
        ],
        calculate: (inputs) => {
            const today = new Date();
            const birth = new Date(inputs.birthYear, inputs.birthMonth - 1, inputs.birthDay);
            const ageMs = today - birth;
            const ageYears = Math.floor(ageMs / (365.25 * 24 * 60 * 60 * 1000));
            return { result: ageYears + ' years old', label: 'Your Age' };
        }
    },
    {
        id: 'fuel-cost',
        categoryId: 'everyday',
        subcategory: 'Travel',
        name: 'Fuel Cost Calculator',
        description: 'Calculate the fuel cost for your trip based on distance, fuel efficiency, and gas price.',
        inputs: [
            { id: 'distance', label: 'Distance', type: 'number', suffix: 'km', placeholder: '500', defaultValue: 500 },
            { id: 'consumption', label: 'Fuel Consumption', type: 'number', suffix: 'L/100km', placeholder: '8', defaultValue: 8 },
            { id: 'price', label: 'Fuel Price', type: 'number', prefix: '$', suffix: '/L', placeholder: '1.50', defaultValue: 1.50 }
        ],
        calculate: (inputs) => {
            const liters = (inputs.distance / 100) * inputs.consumption;
            const cost = liters * inputs.price;
            return { result: '$' + cost.toFixed(2), label: 'Total Fuel Cost' };
        }
    }
];

/**
 * Get calculator by ID
 * @param {string} id - Calculator ID
 * @returns {object|undefined} Calculator object
 */
export const getCalculatorById = (id) => {
    return calculators.find(calc => calc.id === id);
};

/**
 * Get calculators by category
 * @param {string} categoryId - Category ID
 * @returns {array} Array of calculators in the category
 */
export const getCalculatorsByCategory = (categoryId) => {
    return calculators.filter(calc => calc.categoryId === categoryId);
};

/**
 * Get calculators grouped by subcategory
 * @param {string} categoryId - Category ID
 * @returns {object} Object with subcategory keys and calculator arrays
 */
export const getCalculatorsGroupedBySubcategory = (categoryId) => {
    const categoryCalcs = getCalculatorsByCategory(categoryId);
    return categoryCalcs.reduce((groups, calc) => {
        const sub = calc.subcategory || 'Other';
        if (!groups[sub]) groups[sub] = [];
        groups[sub].push(calc);
        return groups;
    }, {});
};

/**
 * Search calculators by name
 * @param {string} query - Search query
 * @returns {array} Matching calculators
 */
export const searchCalculators = (query) => {
    const lowerQuery = query.toLowerCase();
    return calculators.filter(calc =>
        calc.name.toLowerCase().includes(lowerQuery) ||
        calc.description.toLowerCase().includes(lowerQuery)
    );
};
