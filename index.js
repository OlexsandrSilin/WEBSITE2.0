// ============================================
// JavaScript для головної сторінки (index.html)
// ============================================

document.addEventListener('DOMContentLoaded', function() {
    console.log('Сторінка завантажена!');
    
    // Отримання об'єктів документа
    const orderBtn = document.querySelector('a.btn[href="order.html"]');
    const navLinks = document.querySelectorAll('nav a');
    const heroImage = document.querySelector('.hero-image img');
    const collectionsImages = document.querySelectorAll('.collections-grid img');
    const heroText = document.querySelector('.hero-text h1');
    
    // Обробка події кліку на кнопку "Order Now"
    if (orderBtn) {
        orderBtn.addEventListener('click', function(e) {
            e.preventDefault();
            const confirmed = confirm('Ви хочете перейти до оформлення замовлення?');
            if (confirmed) {
                window.location.href = 'order.html';
            } else {
                alert('Ви залишаєтесь на головній сторінці.');
            }
        });
    }
    
    // Обробка подій для навігаційних посилань
    navLinks.forEach(function(link) {
        link.addEventListener('click', function(e) {
            if (this.getAttribute('href') === '#') {
                e.preventDefault();
                alert('Ця сторінка знаходиться в розробці!');
            }
        });
    });
    
    // Інтерактивність для зображень колекцій
    collectionsImages.forEach(function(img, index) {
        img.addEventListener('click', function() {
            alert('Ви переглядаєте торт #' + (index + 1) + '. Перейдіть до меню, щоб замовити!');
        });
        
        // Додавання ефекту при наведенні
        img.addEventListener('mouseenter', function() {
            this.style.transform = 'scale(1.05)';
            this.style.transition = 'transform 0.3s ease';
            this.style.cursor = 'pointer';
        });
        
        img.addEventListener('mouseleave', function() {
            this.style.transform = 'scale(1)';
        });
    });
    
    // Використання циклу for для демонстрації
    const footerLinks = document.querySelectorAll('.footer-links a');
    for (let i = 0; i < footerLinks.length; i++) {
        footerLinks[i].addEventListener('click', function(e) {
            e.preventDefault();
            alert('Посилання: ' + this.textContent);
        });
    }
    
    // Використання while циклу для демонстрації
    let counter = 0;
    const socialLinks = document.querySelectorAll('.footer-socials a');
    while (counter < socialLinks.length) {
        socialLinks[counter].addEventListener('click', function(e) {
            e.preventDefault();
            const socialName = this.textContent === 'f' ? 'Facebook' : 
                              this.textContent === '🐦' ? 'Twitter' : 'Instagram';
            alert('Перехід до ' + socialName);
        });
        counter++;
    }
    
    // Демонстрація роботи з об'єктами документа
    if (heroText) {
        heroText.addEventListener('click', function() {
            const originalText = this.textContent;
            this.textContent = 'Ласкаво просимо до Sugar Atelier!';
            this.style.color = '#A88B6B';
            setTimeout(function() {
                heroText.textContent = originalText;
                heroText.style.color = '';
            }, 2000);
        });
    }
    
    // Анімація при завантаженні сторінки
    const heroSection = document.querySelector('.hero');
    if (heroSection) {
        heroSection.style.opacity = '0';
        heroSection.style.transition = 'opacity 1s ease-in';
        setTimeout(function() {
            heroSection.style.opacity = '1';
        }, 100);
    }
    
    // Додавання лічильника відвідувань (localStorage)
    let visitCount = localStorage.getItem('visitCount') || 0;
    visitCount = parseInt(visitCount) + 1;
    localStorage.setItem('visitCount', visitCount);
    console.log('Кількість відвідувань: ' + visitCount);
    
    // Динамічна зміна кольору кнопки при наведенні
    const buttons = document.querySelectorAll('.btn');
    buttons.forEach(function(btn) {
        btn.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-2px)';
            this.style.boxShadow = '0 4px 8px rgba(0,0,0,0.2)';
        });
        
        btn.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0)';
            this.style.boxShadow = '';
        });
    });
});

