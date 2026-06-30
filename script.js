// Map old Tailwind config variables dynamically onto the runtime tailwind instance
if (typeof tailwind !== 'undefined') {
    tailwind.config = {
        darkMode: "class",
        theme: {
            extend: {
                colors: {
                    "surface-container-high": "#eae7e7",
                    "surface-container-highest": "#e4e2e1",
                    "on-tertiary-container": "#1e4e3a",
                    "tertiary-fixed": "#bbeed3",
                    "tertiary": "#396752",
                    "surface-container-lowest": "#ffffff",
                    "on-tertiary-fixed": "#002114",
                    "primary-container": "#d4af37",
                    "on-surface": "#1b1c1c",
                    "surface-dim": "#dcd9d9",
                    "secondary-fixed-dim": "#ffb3b5",
                    "primary-fixed-dim": "#e9c349",
                    "on-error-container": "#93000a",
                    "on-primary-container": "#554300",
                    "primary": "#735c00",
                    "inverse-primary": "#e9c349",
                    "on-primary-fixed": "#241a00",
                    "error": "#ba1a1a",
                    "on-surface-variant": "#4d4635",
                    "tertiary-container": "#8dbea5",
                    "surface": "#fcf9f8",
                    "on-secondary-container": "#680018",
                    "primary-fixed": "#ffe088",
                    "surface-variant": "#e4e2e1",
                    "tertiary-fixed-dim": "#a0d1b8",
                    "secondary-container": "#fd6673",
                    "surface-tint": "#735c00",
                    "on-background": "#1b1c1c",
                    "secondary-fixed": "#ffdada",
                    "inverse-on-surface": "#f3f0f0",
                    "background": "#fcf9f8",
                    "on-secondary-fixed-variant": "#8e0f28",
                    "error-container": "#ffdad6",
                    "secondary": "#af2b3e",
                    "on-error": "#ffffff",
                    "on-tertiary-fixed-variant": "#204f3c",
                    "on-secondary": "#ffffff",
                    "surface-container": "#f0eded",
                    "surface-bright": "#fcf9f8",
                    "surface-container-low": "#f6f3f2",
                    "outline": "#7f7663",
                    "outline-variant": "#d0c5af",
                    "on-primary-fixed-variant": "#574500",
                    "on-primary": "#ffffff",
                    "on-secondary-fixed": "#40000b",
                    "on-tertiary": "#ffffff",
                    "inverse-surface": "#303030"
                },
                borderRadius: {
                    "DEFAULT": "0.25rem",
                    "lg": "0.5rem",
                    "xl": "0.75rem",
                    "24": "24px",
                    "full": "9999px"
                },
                spacing: {
                    "container-max": "1280px",
                    "base": "8px",
                    "margin-desktop": "64px",
                    "margin-mobile": "16px",
                    "gutter": "24px"
                },
                fontFamily: {
                    "headline-md": ["Playfair Display"],
                    "display-lg": ["Playfair Display"],
                    "headline-sm": ["Playfair Display"],
                    "label-md": ["Inter"],
                    "display-lg-mobile": ["Playfair Display"],
                    "body-lg": ["Inter"],
                    "body-md": ["Inter"]
                },
                fontSize: {
                    "headline-md": ["32px", {"lineHeight": "1.3", "fontWeight": "600"}],
                    "display-lg": ["48px", {"lineHeight": "1.1", "letterSpacing": "-0.02em", "fontWeight": "700"}],
                    "headline-sm": ["24px", {"lineHeight": "1.4", "fontWeight": "600"}],
                    "label-md": ["14px", {"lineHeight": "1.2", "letterSpacing": "0.05em", "fontWeight": "600"}],
                    "display-lg-mobile": ["32px", {"lineHeight": "1.2", "fontWeight": "700"}],
                    "body-lg": ["18px", {"lineHeight": "1.6", "fontWeight": "400"}],
                    "body-md": ["16px", {"lineHeight": "1.5", "fontWeight": "400"}]
                }
            },
        },
    };
}

// Micro-interactions and subtle scroll reveals
document.addEventListener('DOMContentLoaded', () => {
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('opacity-100', 'translate-y-0');
                entry.target.classList.remove('opacity-0', 'translate-y-10');
            }
        });
    }, { threshold: 0.1 });

    document.querySelectorAll('.animate-fade-in-up').forEach((el) => {
        el.classList.add('transition-all', 'duration-1000', 'opacity-0', 'translate-y-10');
        observer.observe(el);
    });
});