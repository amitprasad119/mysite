// Smooth scrolling function
function scrollToSection(sectionId) {
    const section = document.getElementById(sectionId);
    if (section) {
        section.scrollIntoView({ behavior: 'smooth' });
    }
}

// Set current year in footer
document.addEventListener('DOMContentLoaded', function() {
    const yearElement = document.getElementById('currentYear');
    if (yearElement) {
        yearElement.textContent = new Date().getFullYear();
    }
    
    // Handle image loading errors - show placeholder if images don't exist
    const profilePhoto = document.getElementById('profilePhoto');
    const certBadge1 = document.getElementById('certBadge1');
    const certBadge2 = document.getElementById('certBadge2');
    
    // Create placeholder SVG for profile photo
    profilePhoto.onerror = function() {
        this.style.display = 'none';
        const placeholder = document.createElement('div');
        placeholder.style.cssText = 'width: 8rem; height: 8rem; border-radius: 50%; background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); display: flex; align-items: center; justify-content: center; color: white; font-size: 3rem; font-weight: bold; margin: 0 auto 2rem; border: 4px solid rgba(255,255,255,0.2);';
        placeholder.textContent = 'AP';
        this.parentNode.insertBefore(placeholder, this);
    };
    
    // Create placeholder for certification badges
    if (certBadge1) {
        certBadge1.onerror = function() {
            this.src = 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMTI4IiBoZWlnaHQ9IjEyOCIgdmlld0JveD0iMCAwIDEyOCAxMjgiIGZpbGw9Im5vbmUiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+CjxyZWN0IHdpZHRoPSIxMjgiIGhlaWdodD0iMTI4IiBmaWxsPSIjRkY2RjAwIi8+CjxwYXRoIGQ9Ik02NCA5NkM4MS42NzMxIDk2IDk2IDgxLjY3MzEgOTYgNjRDOTYgNDYuMzI2OSA4MS42NzMxIDMyIDY0IDMyQzQ2LjMyNjkgMzIgMzIgNDYuMzI2OSAzMiA2NEMzMiA4MS42NzMxIDQ2LjMyNjkgOTYgNjQgOTZaIiBmaWxsPSJ3aGl0ZSIvPgo8cGF0aCBkPSJNNTYgNjRMNjAgNjhMNzIgNTYiIHN0cm9rZT0iI0ZGNkYwMCIgc3Ryb2tlLXdpZHRoPSI0IiBzdHJva2UtbGluZWNhcD0icm91bmQiIHN0cm9rZS1saW5lam9pbj0icm91bmQiLz4KPC9zdmc+';
        };
    }
    
    if (certBadge2) {
        certBadge2.onerror = function() {
            this.src = 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMTI4IiBoZWlnaHQ9IjEyOCIgdmlld0JveD0iMCAwIDEyOCAxMjgiIGZpbGw9Im5vbmUiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+CjxyZWN0IHdpZHRoPSIxMjgiIGhlaWdodD0iMTI4IiBmaWxsPSIjOEM1MURBIi8+CjxwYXRoIGQ9Ik02NCA5NkM4MS42NzMxIDk2IDk2IDgxLjY3MzEgOTYgNjRDOTYgNDYuMzI2OSA4MS42NzMxIDMyIDY0IDMyQzQ2LjMyNjkgMzIgMzIgNDYuMzI2OSAzMiA2NEMzMiA4MS42NzMxIDQ2LjMyNjkgOTYgNjQgOTZaIiBmaWxsPSJ3aGl0ZSIvPgo8cGF0aCBkPSJNNTYgNjRMNjAgNjhMNzIgNTYiIHN0cm9rZT0iIzhDNTFEQSIgc3Ryb2tlLXdpZHRoPSI0IiBzdHJva2UtbGluZWNhcD0icm91bmQiIHN0cm9rZS1saW5lam9pbj0icm91bmQiLz4KPC9zdmc+';
        };
    }
    
    // Add scroll animation effect
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);
    
    // Observe cards for animation
    document.querySelectorAll('.card, .timeline-item').forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(20px)';
        el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(el);
    });
});

// Add parallax effect to hero section
window.addEventListener('scroll', function() {
    const scrolled = window.pageYOffset;
    const hero = document.querySelector('.hero');
    if (hero) {
        hero.style.backgroundPositionY = scrolled * 0.5 + 'px';
    }
});
