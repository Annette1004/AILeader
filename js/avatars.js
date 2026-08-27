document.addEventListener('DOMContentLoaded', () => {
    const avatarContainers = document.querySelectorAll('[data-avatar-subject]');
    
    // Palette colors
    const colors = {
        amalfi: '#2E5AA7',
        citrus: '#FFA62B',
        sea: '#86C5FF',
        cream: '#F8E6A0',
        white: '#FFFFFF',
        darkBlue: '#1b3a72',
        lightGray: '#f1f5f9'
    };

    avatarContainers.forEach(container => {
        const subject = container.getAttribute('data-avatar-subject') || 'general';
        const name = container.getAttribute('data-avatar-name') || '';
        const initial = name ? name.charAt(0) : '';
        
        let svgContent = '';
        
        // Define SVG styles
        const bgColors = {
            video: colors.sea,
            photo: colors.cream,
            ai: '#e0e7ff', // soft indigo
            sns: '#fdf2f8', // soft pink
            design: '#f0fdf4', // soft green
            general: colors.lightGray
        };

        const currentBg = bgColors[subject] || bgColors.general;

        // Common base template for icons
        switch(subject) {
            case 'video':
                // Video camera icon
                svgContent = `
                    <rect width="100" height="100" fill="${currentBg}" />
                    <circle cx="50" cy="50" r="32" fill="${colors.white}" opacity="0.9"/>
                    <!-- Camera Body -->
                    <rect x="36" y="40" width="20" height="16" rx="3" fill="${colors.amalfi}"/>
                    <!-- Camera Lens cone -->
                    <path d="M56 43 L66 38 V58 L56 53 Z" fill="${colors.citrus}"/>
                    <!-- Details -->
                    <circle cx="41" cy="45" r="2" fill="${colors.cream}"/>
                    <circle cx="47" cy="45" r="2" fill="${colors.white}"/>
                    <text x="50" y="82" font-family="'Noto Sans KR', sans-serif" font-size="9" font-weight="900" fill="${colors.darkBlue}" text-anchor="middle">${name}</text>
                `;
                break;
            case 'photo':
                // Photo camera icon
                svgContent = `
                    <rect width="100" height="100" fill="${currentBg}" />
                    <circle cx="50" cy="50" r="32" fill="${colors.white}" opacity="0.9"/>
                    <!-- Camera Body -->
                    <rect x="34" y="38" width="32" height="22" rx="4" fill="${colors.amalfi}"/>
                    <rect x="42" y="34" width="16" height="4" rx="1" fill="${colors.darkBlue}"/>
                    <!-- Lens -->
                    <circle cx="50" cy="49" r="8" fill="${colors.citrus}" stroke="${colors.white}" stroke-width="2"/>
                    <circle cx="50" cy="49" r="4" fill="${colors.darkBlue}"/>
                    <!-- Flash/Detail -->
                    <circle cx="60" cy="43" r="1.5" fill="${colors.sea}"/>
                    <text x="50" y="82" font-family="'Noto Sans KR', sans-serif" font-size="9" font-weight="900" fill="${colors.darkBlue}" text-anchor="middle">${name}</text>
                `;
                break;
            case 'ai':
                // AI/Brain/Sparkle icon
                svgContent = `
                    <rect width="100" height="100" fill="${currentBg}" />
                    <circle cx="50" cy="50" r="32" fill="${colors.white}" opacity="0.9"/>
                    <!-- Sparks / Tech lines -->
                    <path d="M42 42 H58 V58 H42 Z" fill="none" stroke="${colors.sea}" stroke-width="1" stroke-dasharray="2 2"/>
                    <!-- AI Brain nodes -->
                    <circle cx="42" cy="42" r="3.5" fill="${colors.amalfi}"/>
                    <circle cx="58" cy="42" r="3.5" fill="${colors.amalfi}"/>
                    <circle cx="50" cy="50" r="5" fill="${colors.citrus}"/>
                    <circle cx="42" cy="58" r="3.5" fill="${colors.amalfi}"/>
                    <circle cx="58" cy="58" r="3.5" fill="${colors.amalfi}"/>
                    <!-- Connecting lines -->
                    <line x1="42" y1="42" x2="50" y2="50" stroke="${colors.amalfi}" stroke-width="1.5"/>
                    <line x1="58" y1="42" x2="50" y2="50" stroke="${colors.amalfi}" stroke-width="1.5"/>
                    <line x1="42" y1="58" x2="50" y2="50" stroke="${colors.amalfi}" stroke-width="1.5"/>
                    <line x1="58" y1="58" x2="50" y2="50" stroke="${colors.amalfi}" stroke-width="1.5"/>
                    <!-- Magic sparkle -->
                    <path d="M62 36 L64 42 L70 44 L64 46 L62 52 L60 46 L54 44 L60 42 Z" fill="${colors.citrus}"/>
                    <text x="50" y="82" font-family="'Noto Sans KR', sans-serif" font-size="9" font-weight="900" fill="${colors.darkBlue}" text-anchor="middle">${name}</text>
                `;
                break;
            case 'sns':
                // Megaphone/Global SNS icon
                svgContent = `
                    <rect width="100" height="100" fill="${currentBg}" />
                    <circle cx="50" cy="50" r="32" fill="${colors.white}" opacity="0.9"/>
                    <!-- Phone shape or Megaphone -->
                    <rect x="42" y="34" width="16" height="28" rx="3" fill="${colors.amalfi}"/>
                    <rect x="44" y="37" width="12" height="20" fill="${colors.white}"/>
                    <!-- Message Bubble or Likes -->
                    <circle cx="58" cy="38" r="7" fill="${colors.citrus}"/>
                    <path d="M58 38 L55 43 H59 Z" fill="${colors.citrus}"/>
                    <path d="M56 38 C 56 36.5, 60 36.5, 60 38" fill="none" stroke="${colors.white}" stroke-width="1.5"/>
                    <circle cx="50" cy="59" r="1.5" fill="${colors.cream}"/>
                    <text x="50" y="82" font-family="'Noto Sans KR', sans-serif" font-size="9" font-weight="900" fill="${colors.darkBlue}" text-anchor="middle">${name}</text>
                `;
                break;
            case 'design':
                // Art Palette/Brush design icon
                svgContent = `
                    <rect width="100" height="100" fill="${currentBg}" />
                    <circle cx="50" cy="50" r="32" fill="${colors.white}" opacity="0.9"/>
                    <!-- Palette Body -->
                    <path d="M36 50 C36 40 44 34 54 34 C64 34 68 40 68 46 C68 50 64 52 64 56 C64 62 56 66 46 66 C38 66 36 58 36 50 Z" fill="${colors.amalfi}"/>
                    <!-- Colors on palette -->
                    <circle cx="43" cy="42" r="3" fill="${colors.citrus}"/>
                    <circle cx="52" cy="40" r="3" fill="${colors.sea}"/>
                    <circle cx="61" cy="44" r="3" fill="${colors.cream}"/>
                    <circle cx="46" cy="52" r="3" fill="#ec4899"/> <!-- hot pink -->
                    <circle cx="55" cy="58" r="3.5" fill="${colors.white}"/>
                    <text x="50" y="82" font-family="'Noto Sans KR', sans-serif" font-size="9" font-weight="900" fill="${colors.darkBlue}" text-anchor="middle">${name}</text>
                `;
                break;
            default:
                // General default avatar with initials
                svgContent = `
                    <rect width="100" height="100" fill="${colors.sea}" />
                    <circle cx="50" cy="50" r="32" fill="${colors.white}" opacity="0.9"/>
                    <circle cx="50" cy="43" r="12" fill="${colors.amalfi}"/>
                    <path d="M30 64 C30 52 40 52 50 52 C60 52 70 52 70 64 Z" fill="${colors.amalfi}"/>
                    <text x="50" y="82" font-family="'Noto Sans KR', sans-serif" font-size="9" font-weight="900" fill="${colors.darkBlue}" text-anchor="middle">${name}</text>
                `;
        }
        
        container.innerHTML = `
            <svg viewBox="0 0 100 100" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
                ${svgContent}
            </svg>
        `;
    });
});
