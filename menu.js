// ============================================
// JavaScript для сторінки меню (menu.html)
// ============================================

// Об'єкт для зберігання кошика
let cart = JSON.parse(localStorage.getItem('cart')) || [];

// Функція для збереження кошика в localStorage
function saveCart() {
    localStorage.setItem('cart', JSON.stringify(cart));
}

// Функція для додавання товару до кошика
function addToCart(itemName, itemImage, itemPrice) {
    const cartItem = {
        name: itemName,
        image: itemImage,
        price: itemPrice,
        quantity: 1,
        id: Date.now() // Унікальний ID
    };
    
    cart.push(cartItem);
    saveCart();
    updateCartBadge();
    return cartItem;
}

// Функція для оновлення бейджа кошика
function updateCartBadge() {
    const badge = document.querySelector('.cart-badge');
    if (badge) {
        badge.textContent = cart.length;
        badge.style.display = cart.length > 0 ? 'block' : 'none';
    }
}

// Функція для фільтрації меню
function filterMenu(category) {
    const menuItems = document.querySelectorAll('.menu-item');
    
    menuItems.forEach(function(item) {
        const itemCategory = item.getAttribute('data-category');
        
        if (category === 'all' || itemCategory === category) {
            item.style.display = 'block';
            item.style.animation = 'fadeIn 0.5s ease-in';
        } else {
            item.style.display = 'none';
        }
    });
}

document.addEventListener('DOMContentLoaded', function() {
    console.log('Сторінка меню завантажена!');
    
    // Отримання об'єктів документа
    const filterButtons = document.querySelectorAll('.filter-btn');
    const menuItems = document.querySelectorAll('.menu-item');
    const addToCartButtons = document.querySelectorAll('.btn-add-cart');
    
    // Додавання data-атрибутів для категорій (якщо їх немає)
    menuItems.forEach(function(item) {
        const itemName = item.querySelector('h4').textContent.toLowerCase();
        let category = 'all';
        
        if (itemName.includes('cupcake')) {
            category = 'cupcake';
        } else if (itemName.includes('macaron')) {
            category = 'macaron';
        } else if (itemName.includes('cake') || itemName.includes('wedding') || 
                   itemName.includes('brown') || itemName.includes('rose') || 
                   itemName.includes('sharm') || itemName.includes('boom')) {
            category = 'cakes';
        } else if (itemName.includes('sweet')) {
            category = 'sweets';
        }
        
        item.setAttribute('data-category', category);
    });
    
    // Фільтрація меню - використання циклу forEach
    filterButtons.forEach(function(button) {
        button.addEventListener('click', function() {
            const filterText = this.textContent.trim();
            let category = 'all';
            
            // Визначення категорії
            if (filterText === 'All Desserts') {
                category = 'all';
            } else if (filterText === 'Cakes') {
                category = 'cakes';
            } else if (filterText === 'CupCake') {
                category = 'cupcake';
            } else if (filterText === 'Macaron') {
                category = 'macaron';
            } else if (filterText === 'Sweets') {
                category = 'sweets';
            }
            
            // Видалення активного класу з усіх кнопок
            filterButtons.forEach(function(btn) {
                btn.classList.remove('active');
            });
            
            // Додавання активного класу до натиснутої кнопки
            this.classList.add('active');
            
            // Фільтрація елементів меню
            filterMenu(category);
            
            // Показ повідомлення
            const message = category === 'all' ? 'Всі десерти' : filterText;
            console.log('Обрано категорію: ' + message);
        });
    });
    
    // Обробка події додавання до кошика
    addToCartButtons.forEach(function(button) {
        button.addEventListener('click', function(e) {
            e.preventDefault();
            
            const menuItem = this.closest('.menu-item');
            const itemName = menuItem.querySelector('h4').textContent;
            const itemImage = menuItem.querySelector('img').src;
            const itemPrice = 200.00; // Можна додати data-price атрибут
            
            // Використання confirm() для підтвердження
            const confirmed = confirm('Додати "' + itemName + '" до кошика?');
            
            if (confirmed) {
                addToCart(itemName, itemImage, itemPrice);
                alert('"' + itemName + '" додано до кошика!');
                
                // Візуальний ефект
                button.textContent = '✓ Додано';
                button.style.backgroundColor = '#4CAF50';
                setTimeout(function() {
                    button.textContent = 'Add to cart';
                    button.style.backgroundColor = '';
                }, 2000);
            } else {
                alert('Операцію скасовано.');
            }
        });
    });
    
    // Використання циклу for для обробки зображень
    const menuImages = document.querySelectorAll('.menu-item img');
    for (let i = 0; i < menuImages.length; i++) {
        menuImages[i].addEventListener('click', function() {
            const itemName = this.closest('.menu-item').querySelector('h4').textContent;
            alert('Ви переглядаєте: ' + itemName);
        });
        
        // Ефект при наведенні
        menuImages[i].addEventListener('mouseenter', function() {
            this.style.transform = 'scale(1.05)';
            this.style.transition = 'transform 0.3s ease';
            this.style.cursor = 'pointer';
        });
        
        menuImages[i].addEventListener('mouseleave', function() {
            this.style.transform = 'scale(1)';
        });
    }
    
    // Використання while циклу для демонстрації
    let counter = 0;
    const footerLinks = document.querySelectorAll('.footer-links a');
    while (counter < footerLinks.length) {
        footerLinks[counter].addEventListener('click', function(e) {
            e.preventDefault();
            alert('Посилання: ' + this.textContent);
        });
        counter++;
    }
    
    // Демонстрація використання if-else та switch
    const heroButton = document.querySelector('.hero .btn');
    if (heroButton) {
        heroButton.addEventListener('click', function(e) {
            e.preventDefault();
            const action = this.textContent;
            
            // Використання switch для різних дій
            switch(action) {
                case 'Our Menu':
                    const menuSection = document.getElementById('menu-grid');
                    if (menuSection) {
                        menuSection.scrollIntoView({ behavior: 'smooth' });
                    }
                    break;
                default:
                    alert('Перехід до меню');
            }
        });
    }
    
    // Ініціалізація бейджа кошика
    updateCartBadge();
    
    // Анімація появи елементів меню
    menuItems.forEach(function(item, index) {
        item.style.opacity = '0';
        item.style.transform = 'translateY(20px)';
        setTimeout(function() {
            item.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
            item.style.opacity = '1';
            item.style.transform = 'translateY(0)';
        }, index * 100);
    });
});

// Додавання CSS анімації через JavaScript
const style = document.createElement('style');
style.textContent = `
    @keyframes fadeIn {
        from {
            opacity: 0;
            transform: translateY(10px);
        }
        to {
            opacity: 1;
            transform: translateY(0);
        }
    }
`;
document.head.appendChild(style);

