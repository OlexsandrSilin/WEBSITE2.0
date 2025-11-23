// ============================================
// JavaScript для сторінки замовлення (order.html)
// ============================================

// Функція для завантаження кошика з localStorage
function loadCart() {
    return JSON.parse(localStorage.getItem('cart')) || [];
}

// Функція для відображення товарів з кошика
function displayCartItems() {
    const cart = loadCart();
    const orderSummary = document.querySelector('.order-summary');
    
    if (!orderSummary) return;
    
    // Знаходимо або створюємо контейнер для товарів
    let itemsContainer = document.querySelector('.cart-items-container');
    if (!itemsContainer) {
        itemsContainer = document.createElement('div');
        itemsContainer.className = 'cart-items-container';
        const summaryTitle = orderSummary.querySelector('h2');
        if (summaryTitle) {
            summaryTitle.insertAdjacentElement('afterend', itemsContainer);
        }
    }
    
    // Очищаємо контейнер
    itemsContainer.innerHTML = '';
    
    if (cart.length === 0) {
        itemsContainer.innerHTML = '<p>Кошик порожній. Перейдіть до меню, щоб додати товари.</p>';
        return;
    }
    
    // Відображаємо товари з кошика
    cart.forEach(function(item, index) {
        const cartItem = document.createElement('div');
        cartItem.className = 'order-summary-item';
        cartItem.setAttribute('data-item-id', item.id);
        
        cartItem.innerHTML = `
            <img src="${item.image}" alt="${item.name}" style="width: 80px; height: 80px; object-fit: cover; border-radius: 8px;">
            <div>
                <h4>${item.name}</h4>
                <p>Quantity: <span class="item-quantity">${item.quantity}</span></p>
                <p class="item-price">$${(item.price * item.quantity).toFixed(2)}</p>
                <button type="button" class="remove-item-btn" data-item-id="${item.id}">Видалити</button>
            </div>
        `;
        
        itemsContainer.appendChild(cartItem);
    });
    
    // Додаємо обробники для кнопок видалення
    const removeButtons = itemsContainer.querySelectorAll('.remove-item-btn');
    removeButtons.forEach(function(btn) {
        btn.addEventListener('click', function() {
            const itemId = parseInt(this.getAttribute('data-item-id'));
            removeFromCart(itemId);
            displayCartItems();
            updateTotal();
        });
    });
    
    updateTotal();
}

// Функція для видалення товару з кошика
function removeFromCart(itemId) {
    let cart = loadCart();
    cart = cart.filter(function(item) {
        return item.id !== itemId;
    });
    localStorage.setItem('cart', JSON.stringify(cart));
}

// Функція для оновлення загальної суми
function updateTotal() {
    const cart = loadCart();
    let total = 0;
    
    cart.forEach(function(item) {
        total += item.price * item.quantity;
    });
    
    const totalSpan = document.querySelector('.order-total span:last-child');
    if (totalSpan) {
        totalSpan.textContent = '$' + total.toFixed(2);
    }
    
    // Оновлюємо відображення кількості
    const quantitySpan = document.querySelector('.quantity-selector span');
    if (quantitySpan) {
        const totalQuantity = cart.reduce(function(sum, item) {
            return sum + item.quantity;
        }, 0);
        quantitySpan.textContent = totalQuantity || 1;
    }
}

// Функція для оновлення зображення товару (перший товар з кошика)
function updateOrderImage() {
    const cart = loadCart();
    const orderImage = document.querySelector('.order-summary-item img');
    
    if (orderImage && cart.length > 0) {
        // Беремо зображення першого товару
        orderImage.src = cart[0].image;
        orderImage.alt = cart[0].name;
        
        // Оновлюємо назву товару
        const itemName = document.querySelector('.order-summary-item h4');
        if (itemName) {
            itemName.textContent = cart[0].name;
        }
    }
}

document.addEventListener('DOMContentLoaded', function() {
    console.log('Сторінка замовлення завантажена!');
    
    // Завантажуємо товари з кошика
    displayCartItems();
    updateOrderImage();
    
    // Отримання об'єктів документа
    const form = document.querySelector('form');
    const quantityButtons = document.querySelectorAll('.quantity-btn');
    const quantitySpan = document.querySelector('.quantity-selector span');
    const totalSpan = document.querySelector('.order-total span:last-child');
    const submitButton = document.querySelector('.order-summary .btn');
    
    // Обробка кнопок кількості (для загальної кількості)
    quantityButtons.forEach(function(button) {
        button.addEventListener('click', function() {
            const cart = loadCart();
            if (cart.length === 0) {
                alert('Спочатку додайте товари до кошика!');
                return;
            }
            
            // Оновлюємо кількість першого товару (для демонстрації)
            if (cart.length > 0) {
                if (this.textContent === '+') {
                    cart[0].quantity++;
                } else if (this.textContent === '-') {
                    if (cart[0].quantity > 1) {
                        cart[0].quantity--;
                    } else {
                        alert('Мінімальна кількість: 1');
                        return;
                    }
                }
                
                localStorage.setItem('cart', JSON.stringify(cart));
                displayCartItems();
                updateTotal();
            }
        });
    });
    
    // Валідація форми при відправці
    if (form) {
        form.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const cart = loadCart();
            if (cart.length === 0) {
                alert('Ваш кошик порожній! Додайте товари перед оформленням замовлення.');
                return;
            }
            
            // Отримання значень полів форми
            const fullName = document.getElementById('full-name').value.trim();
            const phone = document.getElementById('phone').value.trim();
            const email = document.getElementById('email').value.trim();
            const address = document.getElementById('address').value.trim();
            const date = document.getElementById('date').value;
            
            // Валідація полів
            let errors = [];
            
            if (!fullName) {
                errors.push('Введіть повне ім\'я');
            }
            
            if (!phone) {
                errors.push('Введіть номер телефону');
            } else if (!/^[\d\s\-\+\(\)]+$/.test(phone)) {
                errors.push('Невірний формат телефону');
            }
            
            if (!email) {
                errors.push('Введіть email адресу');
            } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
                errors.push('Невірний формат email');
            }
            
            if (!address) {
                errors.push('Введіть адресу доставки');
            }
            
            if (!date) {
                errors.push('Оберіть дату доставки');
            } else {
                // Перевірка, що дата не в минулому
                const selectedDate = new Date(date);
                const today = new Date();
                today.setHours(0, 0, 0, 0);
                
                if (selectedDate < today) {
                    errors.push('Дата доставки не може бути в минулому');
                }
            }
            
            // Використання if-else для обробки помилок
            if (errors.length > 0) {
                alert('Помилки в формі:\n' + errors.join('\n'));
                return;
            }
            
            // Формування деталей замовлення
            let orderDetails = 'Деталі замовлення:\n\n';
            orderDetails += 'Ім\'я: ' + fullName + '\n';
            orderDetails += 'Телефон: ' + phone + '\n';
            orderDetails += 'Email: ' + email + '\n';
            orderDetails += 'Адреса: ' + address + '\n';
            orderDetails += 'Дата: ' + date + '\n\n';
            orderDetails += 'Товари:\n';
            
            let total = 0;
            cart.forEach(function(item) {
                orderDetails += '- ' + item.name + ' x' + item.quantity + ' = $' + (item.price * item.quantity).toFixed(2) + '\n';
                total += item.price * item.quantity;
            });
            
            orderDetails += '\nЗагальна сума: $' + total.toFixed(2);
            
            // Використання confirm() для підтвердження замовлення
            const confirmed = confirm(orderDetails + '\n\nПідтвердити замовлення?');
            
            if (confirmed) {
                alert('Дякуємо за замовлення! Ми зв\'яжемося з вами найближчим часом.');
                
                // Очищення кошика
                localStorage.removeItem('cart');
                
                // Очищення форми
                form.reset();
                
                // Оновлення відображення
                displayCartItems();
                updateTotal();
                
                // Перенаправлення на головну сторінку через 2 секунди
                setTimeout(function() {
                    window.location.href = 'index.html';
                }, 2000);
            } else {
                alert('Замовлення скасовано.');
            }
        });
    }
    
    // Валідація в реальному часі
    const inputs = document.querySelectorAll('input[type="text"], input[type="email"], input[type="tel"]');
    inputs.forEach(function(input) {
        input.addEventListener('blur', function() {
            if (this.value.trim() === '') {
                this.style.borderColor = 'red';
                this.style.borderWidth = '2px';
            } else {
                this.style.borderColor = '';
                this.style.borderWidth = '';
            }
        });
        
        input.addEventListener('input', function() {
            this.style.borderColor = '';
            this.style.borderWidth = '';
        });
    });
    
    // Валідація дати
    const dateInput = document.getElementById('date');
    if (dateInput) {
        const today = new Date().toISOString().split('T')[0];
        dateInput.setAttribute('min', today);
        
        dateInput.addEventListener('change', function() {
            const selectedDate = new Date(this.value);
            const todayDate = new Date();
            todayDate.setHours(0, 0, 0, 0);
            
            if (selectedDate < todayDate) {
                alert('Дата доставки не може бути в минулому');
                this.value = '';
            }
        });
    }
    
    // Використання циклу for для обробки всіх полів форми
    const formGroups = document.querySelectorAll('.form-group');
    for (let i = 0; i < formGroups.length; i++) {
        const label = formGroups[i].querySelector('label');
        if (label) {
            label.addEventListener('click', function() {
                const input = this.nextElementSibling;
                if (input) {
                    input.focus();
                }
            });
        }
    }
    
    // Анімація появи форми
    const formElements = document.querySelectorAll('.form-group');
    formElements.forEach(function(element, index) {
        element.style.opacity = '0';
        element.style.transform = 'translateX(-20px)';
        setTimeout(function() {
            element.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
            element.style.opacity = '1';
            element.style.transform = 'translateX(0)';
        }, index * 100);
    });
});

