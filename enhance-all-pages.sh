#!/bin/bash
# Enhanced NeuroNex Website Enhancement Script

echo "🚀 Starting comprehensive website enhancement..."

# Enhance all HTML pages with new loader and CSS
PAGES=("about.html" "contact.html" "faq.html" "privacy-policy.html" "roadmap.html" "sitemap.html" "terms-conditions.html")

for page in "${PAGES[@]}"; do
    if [ -f "$page" ]; then
        echo "🔄 Enhancing $page..."
        
        # Add enhanced CSS
        sed -i '14a\
    <link rel="stylesheet" href="assets/css/enhanced-loader.css">\
    <link rel="stylesheet" href="assets/css/enhanced-animations.css">' "$page"
        
        # Replace loader
        sed -i '21,25c\
    <!-- Enhanced Premium Loader -->\
    <div class="enhanced-loader">\
        <div class="loader-container">\
            <div class="neural-loader">\
                <div class="loader-ring"></div>\
                <div class="loader-ring"></div>\
                <div class="loader-ring"></div>\
                <div class="loader-center"></div>\
                <div class="loader-particles">\
                    <div class="loader-particle"></div>\
                    <div class="loader-particle"></div>\
                    <div class="loader-particle"></div>\
                    <div class="loader-particle"></div>\
                </div>\
            </div>\
        </div>\
        <p class="loading-text">INITIALIZING SYSTEM<span class="loading-dots"><span></span><span></span><span></span></span></p>\
        <div class="progress-bar">\
            <div class="progress-fill"></div>\
        </div>\
    </div>' "$page"
        
        # Update scripts
        sed -i 's|    <script src="assets/js/robotic-animations.js"></script>|    <script src="assets/js/enhanced-animations.js"></script>\n    <script src="assets/js/robotic-animations.js"></script>|' "$page"
        
        echo "✅ $page enhanced successfully"
    fi
done

echo "🎉 All pages enhanced with premium features!"
echo "🌟 Enhanced features include:"
echo "   • Premium loader with animations"
echo "   • Enhanced CSS with animations"
echo "   • Reduced card sizes"
echo "   • Interactive hover effects"
echo "   • Smooth transitions"
echo "   • Responsive design"
echo ""
echo "📂 Enhanced website ready at: enhanced-website/NeuroNex/"