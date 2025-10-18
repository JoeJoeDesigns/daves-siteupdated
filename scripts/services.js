// Services Page JavaScript
document.addEventListener('DOMContentLoaded', function() {
    // Add animation to service items on scroll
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
    
    // Observe service items
    document.querySelectorAll('.service-item').forEach(item => {
        item.style.opacity = '0';
        item.style.transform = 'translateY(20px)';
        item.style.transition = 'opacity 0.5s, transform 0.5s';
        observer.observe(item);
    });
    
    // Observe pricing tiers
    document.querySelectorAll('.pricing-tier').forEach(tier => {
        tier.style.opacity = '0';
        tier.style.transform = 'translateY(20px)';
        tier.style.transition = 'opacity 0.5s, transform 0.5s';
        observer.observe(tier);
    });
    
    // Add click animation to service categories
    document.querySelectorAll('.service-category h2').forEach(heading => {
        heading.addEventListener('click', function() {
            const content = this.nextElementSibling;
            content.classList.toggle('expanded');
        });
    });
    
    // Smooth scrolling for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;
            
            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                window.scrollTo({
                    top: targetElement.offsetTop - 80,
                    behavior: 'smooth'
                });
            }
        });
    });
});