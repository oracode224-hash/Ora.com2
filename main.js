// js/main.js
// تأثيرات تفاعلية للباركود
document.addEventListener('mousemove', (e) => {
    const barcodeLines = document.querySelectorAll('.barcode-line');
    const mouseX = e.clientX / window.innerWidth;
    const mouseY = e.clientY / window.innerHeight;
    
    barcodeLines.forEach((line, index) => {
        const speed = 0.01 + (index * 0.01);
        const offsetX = (mouseX - 0.5) * 20 * speed;
        const offsetY = (mouseY - 0.5) * 20 * speed;
        
        line.style.transform = `translate(${offsetX}px, ${offsetY}px)`;
    });
    
    const floatingElements = document.querySelectorAll('.floating-element');
    floatingElements.forEach((element, index) => {
        const speed = 0.01 + (index * 0.01);
        const offsetX = (mouseX - 0.5) * 60 * speed;
        const offsetY = (mouseY - 0.5) * 60 * speed;
        
        element.style.transform = `translate(${offsetX}px, ${offsetY}px) scale(1.2)`;
    });
});

// تأثير التظليل لشريط التنقل عند التمرير
window.addEventListener('scroll', () => {
    const navbar = document.querySelector('.navbar');
    if (window.scrollY > 50) {
        navbar.style.background = 'rgba(10, 25, 41, 0.95)';
        navbar.style.boxShadow = '0 5px 15px rgba(0, 0, 0, 0.2)';
    } else {
        navbar.style.background = 'rgba(10, 25, 41, 0.8)';
        navbar.style.boxShadow = 'none';
    }
    
    // تفعيل تأثيرات الظهور عند التمرير
    const animatedElements = document.querySelectorAll('.animate-on-scroll');
    animatedElements.forEach(element => {
        const elementPosition = element.getBoundingClientRect().top;
        const screenPosition = window.innerHeight / 1.3;
        
        if (elementPosition < screenPosition) {
            element.classList.add('animated');
        }
    });
});

// إضافة تأثيرات الظهور للعناصر
document.addEventListener('DOMContentLoaded', function() {
    // جعل جميع العناصر القابلة للنقر لها مؤشر يدوي
    document.querySelectorAll('button, .card, .course-card, .nav-link, .logo').forEach(element => {
        element.style.cursor = 'pointer';
    });
    
    // إضافة تأثيرات الظهور عند التمرير
    const elementsToAnimate = document.querySelectorAll('.card, .course-card, .section-title, .stat-item');
    elementsToAnimate.forEach(element => {
        element.classList.add('animate-on-scroll');
    });
    
    // تفعيل الرسوم المتحركة للعناصر المرئية عند التحميل
    setTimeout(() => {
        const animatedElements = document.querySelectorAll('.animate-on-scroll');
        animatedElements.forEach(element => {
            const elementPosition = element.getBoundingClientRect().top;
            const screenPosition = window.innerHeight / 1.3;
            
            if (elementPosition < screenPosition) {
                element.classList.add('animated');
            }
        });
    }, 500);
});

// كشف العناصر عند التمرير
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('animated');
        }
    });
}, observerOptions);

// مراقبة العناصر للظهور
document.addEventListener('DOMContentLoaded', function() {
    document.querySelectorAll('.animate-on-scroll').forEach(element => {
        observer.observe(element);
    });
});