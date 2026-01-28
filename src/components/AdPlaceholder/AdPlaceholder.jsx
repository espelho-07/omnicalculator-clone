/**
 * =============================================================================
 * AD PLACEHOLDER COMPONENT
 * =============================================================================
 * 
 * Placeholder component for advertisement slots.
 * 
 * WHY PLACEHOLDERS:
 * - Shows where ads will appear in production
 * - Maintains layout integrity during development
 * - Easy to replace with real ad integrations later
 * 
 * AD PLACEMENT STRATEGY (matching OmniCalculator):
 * - banner: Full-width between major sections (high visibility during scroll)
 * - sidebar: Vertical slots in side columns (always visible during tool use)
 * - inline: Within content lists (captures attention during browsing)
 * - leaderboard: Wide banner at top of pages (premium placement)
 */

import './AdPlaceholder.css';

const AdPlaceholder = ({
    variant = 'banner',
    label = 'Advertisement'
}) => {
    return (
        <div
            className={`ad-placeholder ad-placeholder--${variant}`}
            role="complementary"
            aria-label={label}
        >
            {/* 
        Label indicates this is an ad space
        WHY VISIBLE LABEL:
        - Clear for developers
        - Would be removed or styled differently in production
      */}
            <span className="ad-placeholder__label">{label}</span>

            {/* Size indicator for development */}
            <span className="ad-placeholder__size">
                {getSizeLabel(variant)}
            </span>
        </div>
    );
};

/**
 * Get human-readable size label for each variant
 * These match common ad sizes
 */
const getSizeLabel = (variant) => {
    const sizes = {
        banner: '728 × 90',
        leaderboard: '970 × 90',
        sidebar: '300 × 250',
        'sidebar-tall': '300 × 600',
        inline: '336 × 280',
        mobile: '320 × 50'
    };
    return sizes[variant] || '728 × 90';
};

export default AdPlaceholder;
