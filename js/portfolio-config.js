/**
 * Portfolio Configuration
 * Easy customization settings for the portfolio
 */
const PortfolioConfig = {
    // Data source
    dataSource: 'data/portfolio.json',
    
    // Loading settings
    loading: {
        showPreloader: true,
        preloaderDuration: 1000, // milliseconds
        fallbackContent: 'Loading...'
    },
    
    // Animation settings
    animations: {
        enableTypingEffect: true,
        typingSpeed: 100, // milliseconds per character
        enableScrollAnimations: true,
        enableHoverEffects: true
    },
    
    // Project filtering
    filtering: {
        enableIsotope: true,
        enableSmoothTransitions: true,
        defaultFilter: 'all'
    },
    
    // Contact form
    contactForm: {
        enableValidation: true,
        showSuccessMessage: true,
        successMessageDelay: 3000 // milliseconds
    },
    
    // Social links
    socialLinks: {
        showInHeader: true,
        showInProfile: true,
        openInNewTab: true
    },
    
    // Skills display
    skills: {
        showProgressBars: true,
        animateOnScroll: true,
        showPercentage: true
    },
    
    // Testimonials
    testimonials: {
        enableCarousel: true,
        autoplay: true,
        autoplayTimeout: 5000, // milliseconds
        showDots: true,
        showArrows: true
    },
    
    // Projects
    projects: {
        enableModal: true,
        enableFiltering: true,
        showTechStack: true,
        showContribution: true,
        enableLazyLoading: true
    },
    
    // Responsive settings
    responsive: {
        mobileBreakpoint: 768,
        tabletBreakpoint: 1024,
        enableMobileOptimizations: true
    },
    
    // Performance
    performance: {
        enableLazyLoading: true,
        enableImageOptimization: true,
        enableCaching: true,
        cacheExpiry: 3600000 // 1 hour in milliseconds
    },
    
    // Debug mode
    debug: {
        enabled: false,
        logLevel: 'info', // 'debug', 'info', 'warn', 'error'
        showLoadingTimes: false
    }
};

// Export for use in other modules
if (typeof module !== 'undefined' && module.exports) {
    module.exports = PortfolioConfig;
}
