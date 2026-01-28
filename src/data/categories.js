/**
 * =============================================================================
 * CATEGORIES DATA
 * =============================================================================
 * 
 * Mock data for calculator categories.
 * 
 * WHY THIS STRUCTURE:
 * - Each category has a unique ID for routing
 * - Icon name references Lucide React icons
 * - Calculator count shown on category cards
 * - Description used on category listing pages
 * - Color accent for visual differentiation
 */

export const categories = [
  {
    id: 'mathematics',
    name: 'Mathematics',
    icon: 'Calculator',
    calculatorCount: 127,
    color: 'blue',
    description: 'From basic arithmetic to advanced calculus, our math calculators help you solve equations, understand concepts, and check your work with step-by-step explanations.'
  },
  {
    id: 'finance',
    name: 'Finance',
    icon: 'DollarSign',
    calculatorCount: 89,
    color: 'green',
    description: 'Plan your financial future with calculators for loans, investments, mortgages, savings, and more. Make informed decisions with accurate calculations.'
  },
  {
    id: 'health',
    name: 'Health',
    icon: 'Heart',
    calculatorCount: 76,
    color: 'pink',
    description: 'Track your wellness journey with BMI calculators, calorie counters, pregnancy trackers, and other health-related tools designed for everyday use.'
  },
  {
    id: 'physics',
    name: 'Physics',
    icon: 'Atom',
    calculatorCount: 94,
    color: 'purple',
    description: 'Explore the laws of the universe with calculators for mechanics, thermodynamics, optics, electricity, and quantum physics concepts.'
  },
  {
    id: 'chemistry',
    name: 'Chemistry',
    icon: 'FlaskConical',
    calculatorCount: 65,
    color: 'teal',
    description: 'Balance equations, calculate molar masses, and solve stoichiometry problems with our comprehensive chemistry calculator collection.'
  },
  {
    id: 'construction',
    name: 'Construction',
    icon: 'Hammer',
    calculatorCount: 52,
    color: 'orange',
    description: 'Plan your building projects with calculators for materials, measurements, structural loads, and construction cost estimates.'
  },
  {
    id: 'conversion',
    name: 'Conversion',
    icon: 'ArrowLeftRight',
    calculatorCount: 41,
    color: 'blue',
    description: 'Convert between units of length, weight, volume, temperature, and more. Quick and accurate unit conversions for any situation.'
  },
  {
    id: 'everyday',
    name: 'Everyday Life',
    icon: 'Coffee',
    calculatorCount: 68,
    color: 'orange',
    description: 'Practical calculators for daily tasks like tip splitting, age calculation, time zones, and other common everyday calculations.'
  },
  {
    id: 'ecology',
    name: 'Ecology',
    icon: 'Leaf',
    calculatorCount: 34,
    color: 'green',
    description: 'Calculate your environmental impact, carbon footprint, energy consumption, and learn about sustainable living practices.'
  },
  {
    id: 'food',
    name: 'Food',
    icon: 'UtensilsCrossed',
    calculatorCount: 45,
    color: 'orange',
    description: 'Recipe scaling, nutrition facts, cooking conversions, and meal planning calculators for home cooks and professional chefs.'
  },
  {
    id: 'sports',
    name: 'Sports',
    icon: 'Trophy',
    calculatorCount: 38,
    color: 'blue',
    description: 'Track your athletic performance with pace calculators, score predictors, training zone finders, and sport-specific tools.'
  },
  {
    id: 'statistics',
    name: 'Statistics',
    icon: 'BarChart3',
    calculatorCount: 56,
    color: 'purple',
    description: 'Analyze data with mean, median, mode calculators, probability tools, regression analysis, and hypothesis testing utilities.'
  }
];

/**
 * Get category by ID
 * @param {string} id - Category ID
 * @returns {object|undefined} Category object or undefined
 */
export const getCategoryById = (id) => {
  return categories.find(cat => cat.id === id);
};

/**
 * Get category color CSS variable
 * @param {string} color - Color name
 * @returns {string} CSS variable reference
 */
export const getCategoryColor = (color) => {
  const colorMap = {
    blue: 'var(--color-accent-blue)',
    green: 'var(--color-accent-green)',
    purple: 'var(--color-accent-purple)',
    orange: 'var(--color-accent-orange)',
    pink: 'var(--color-accent-pink)',
    teal: 'var(--color-accent-teal)'
  };
  return colorMap[color] || colorMap.blue;
};
