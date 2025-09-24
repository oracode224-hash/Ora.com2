// js/particles.js
// إنشاء الجسيمات المتحركة في الخلفية
function createParticles() {
    const container = document.getElementById('particles');
    if (!container) return;
    
    const particleCount = 50;
    
    for (let i = 0; i < particleCount; i++) {
        const particle = document.createElement('div');
        particle.classList.add('particle');
        
        // أحجام عشوائية
        const size = Math.random() * 5 + 2;
        particle.style.width = `${size}px`;
        particle.style.height = `${size}px`;
        
        // مواقع عشوائية
        const posX = Math.random() * 100;
        particle.style.left = `${posX}%`;
        
        // تأخيرات عشوائية
        const delay = Math.random() * 20;
        particle.style.animationDelay = `${delay}s`;
        
        // مدة عشوائية
        const duration = Math.random() * 10 + 15;
        particle.style.animationDuration = `${duration}s`;
        
        // ألوان عشوائية
        const colors = ['rgba(0, 180, 219, 0.5)', 'rgba(255, 138, 0, 0.5)', 'rgba(255, 255, 255, 0.3)'];
        const randomColor = colors[Math.floor(Math.random() * colors.length)];
        particle.style.background = randomColor;
        
        // إضافة الجسيم
        container.appendChild(particle);
    }
}

// تهيئة تأثيرات الجسيمات عند تحميل الصفحة
window.addEventListener('DOMContentLoaded', () => {
    createParticles();
});