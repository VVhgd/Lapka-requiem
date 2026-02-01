function playSound(soundFile) {
    const audio = new Audio(soundFile);
    audio.volume = 0.8;
    audio.play().catch(e => console.log('Не вдалось включити звук:', e));
}

document.addEventListener('DOMContentLoaded', () => {
    // Create global cart instance first
    class Cart {
        constructor() {
            this.items = this.loadFromLocalStorage() || [];
        }

        loadFromLocalStorage() {
            try {
                const saved = localStorage.getItem('cartItems');
                return saved ? JSON.parse(saved) : [];
            } catch (e) {
                console.error('Error loading cart:', e);
                return [];
            }
        }

        saveToLocalStorage() {
            try {
                localStorage.setItem('cartItems', JSON.stringify(this.items));
            } catch (e) {
                console.error('Error saving cart:', e);
            }
        }

        addItem(product) {
            const existing = this.items.find(item => item.name === product.name);
            if (existing) {
                existing.quantity += 1;
            } else {
                const copy = Object.assign({}, product);
                copy.quantity = 1;
                this.items.push(copy);
            }
            this.saveToLocalStorage();
            this.updateCartUI();
            this.updateCartBadge();
        }

        removeItem(index) {
            this.items.splice(index, 1);
            this.saveToLocalStorage();
            this.updateCartUI();
            this.updateCartBadge();
        }

        updateQuantity(index, quantity) {
            if (quantity <= 0) {
                this.removeItem(index);
            } else {
                this.items[index].quantity = quantity;
                this.saveToLocalStorage();
                this.updateCartUI();
                this.updateCartBadge();
            }
        }

        getTotalPrice() {
            return this.items.reduce((sum, item) => sum + (item.price * item.quantity), 0);
        }

        getTotalQuantity() {
            return this.items.reduce((sum, item) => sum + item.quantity, 0);
        }

        updateCartUI() {
            const cartItemsList = document.querySelector('.cart-items-list');
            const emptyMessage = document.querySelector('.empty-cart-message');
            const cartCount = document.querySelector('.cart-count');
            const summaryTotalItems = document.querySelector('.summary-total-items');
            const summaryTotalPrice = document.querySelector('.summary-total-price');

            if (!cartItemsList) return;

            cartItemsList.innerHTML = '';

            const totalQty = this.getTotalQuantity();
            const totalPrice = this.getTotalPrice();

            if (cartCount) cartCount.textContent = totalQty;
            if (summaryTotalItems) summaryTotalItems.textContent = totalQty;
            if (summaryTotalPrice) summaryTotalPrice.textContent = `$${totalPrice.toFixed(2)}`;

            if (this.items.length === 0) {
                if (emptyMessage) emptyMessage.classList.add('show');
                return;
            }

            if (emptyMessage) emptyMessage.classList.remove('show');

            this.items.forEach((item, index) => {
                const cartItem = document.createElement('div');
                cartItem.className = 'cart-item';
                cartItem.innerHTML = `
                    <img src="${item.image || 'https://via.placeholder.com/80'}" alt="${item.name}" class="cart-item-image">
                    <div class="cart-item-info">
                        <div class="cart-item-name">${item.name}</div>
                        <div class="cart-item-price">$${item.price}</div>
                        <div class="cart-item-qty">Кількість: ${item.quantity}</div>
                    </div>
                    <button class="cart-item-remove" data-index="${index}">×</button>
                `;

                const removeBtn = cartItem.querySelector('.cart-item-remove');
                removeBtn.addEventListener('click', () => this.removeItem(index));

                cartItemsList.appendChild(cartItem);
            });
        }

        updateCartBadge() {
            const totalQty = this.getTotalQuantity();
            // Remove old badges
            document.querySelectorAll('.cart-badge').forEach(badge => badge.remove());

            // Add new badge if items exist
            if (totalQty > 0) {
                const headerBtns = document.querySelectorAll('.cart-link, .cart-btn');
                headerBtns.forEach(btn => {
                    const badge = document.createElement('span');
                    badge.className = 'cart-badge';
                    badge.textContent = totalQty;
                    btn.appendChild(badge);
                });
            }
        }
    }

    const cart_instance = new Cart();
    window.cart_instance = cart_instance;

    // Initialize cart UI on page load
    cart_instance.updateCartUI();
    cart_instance.updateCartBadge();

    // Checkout button
    const checkoutBtn = document.querySelector('.btn-checkout');
    if (checkoutBtn) {
        checkoutBtn.addEventListener('click', () => {
            if (cart_instance.items.length === 0) {
                alert('Кошик порожній!');
                return;
            }
            const totalQty = cart_instance.getTotalQuantity();
            const totalPrice = cart_instance.getTotalPrice();
            if (confirm(`Купити ${totalQty} товарів на суму $${totalPrice.toFixed(2)}?`)) {
                alert(`✅ Дякуємо за замовлення!\n\nВаше замовлення прийнято!\nТовари: ${totalQty}\nСума: $${totalPrice.toFixed(2)}\n\nМи зв\'яжемося з вами найскоріше!`);
                cart_instance.items = [];
                cart_instance.saveToLocalStorage();
                cart_instance.updateCartUI();
                cart_instance.updateCartBadge();
            }
        });
    }

    // Product class
    class Product {
        constructor(image, name, desc, price, name_en, desc_en, category = 'other') {
            this.image = image;
            this.name = name;
            this.desc = desc;
            this.price = parseFloat(price);
            this.name_en = name_en || name;
            this.desc_en = desc_en || desc;
            this.category = category;
        }

        pushToSite() {
            const product_section = document.querySelector('.products-grid');
            if (!product_section) return;
            const product = document.createElement('div');
            product.classList.add('product-card');
            product.setAttribute('data-category', this.category.toLowerCase());
            product.innerHTML = `
                <div class="product-image"><img src="${this.image}" alt=""></div>
                <div class="product-category">${this.category}</div>
                <div class="product-title"><h3 data-uk="${this.name}" data-en="${this.name_en}">${this.name}</h3></div>
                <div class="product-desc"><p data-uk="${this.desc}" data-en="${this.desc_en}">${this.desc}</p></div>
                <div class="product-footer"><span class="price">$${this.price}</span>
                <button class="buy-btn" data-uk="Купити" data-en="Buy">Купити</button></div>`;

            const buy_btn = product.querySelector('.buy-btn');
            buy_btn.addEventListener('click', () => {
                playSound('sound/oplata.mp3');
                cart_instance.addItem({ name: this.name, price: this.price, image: this.image });
            });
            product_section.appendChild(product);
        }
    }

    // Products list
    const products = [
        new Product('https://images.unsplash.com/photo-1568152950566-c1bf43f0a86d?w=250&h=350&fit=crop', 'Корм для собак (2кг)', 'Висококалорійний корм для дорослих собак. Містить всі необхідні вітаміни і мінерали для здоров\'я тваринки.', '24.99', 'Dog Food (2kg)', 'High-calorie food for adult dogs. Contains all necessary vitamins and minerals.', '🍖 Корм'),
        new Product('https://images.unsplash.com/photo-1596854407944-bf87f6fdd49e?w=250&h=350&fit=crop', 'Корм для котів (1кг)', 'Спеціалізований корм для котів з куркою та рибою. Покращує здоров\'я шерсті та травлення.', '18.99', 'Cat Food (1kg)', 'Specialized food for cats with chicken and fish. Improves coat health and digestion.', '🍖 Корм'),
        new Product('https://images.unsplash.com/photo-1610003228941-e5fb7f9fa4bc?w=250&h=350&fit=crop', 'Іграшка для собак', 'Міцна гумова іграшка для гри та тренування собак. Розвиває інтелект та активність.', '12.99', 'Dog Toy', 'Durable rubber toy for playing and training dogs. Develops intelligence and activity.', '🎾 Іграшки'),
        new Product('https://images.unsplash.com/photo-1610003228941-e5fb7f9fa4bc?w=250&h=350&fit=crop', 'Іграшка для котів', 'Набір іграшок з пір\'ячками та м\'ячиками для розваги вашого кота. Сприяє активності.', '9.99', 'Cat Toys Set', 'Set of toys with feathers and balls for your cat. Promotes physical activity.', '🎾 Іграшки'),
        new Product('https://images.unsplash.com/photo-1590004053442-32940efd57b0?w=250&h=350&fit=crop', 'Лежак для собак', 'М\'яка і тепла лежак розміром 80x60см. Ідеальне місце для відпочинку вашої собаки.', '34.99', 'Dog Bed', 'Soft and warm bed 80x60cm. Perfect place for your dog to rest.', '🛏️ Лежаки'),
        new Product('https://images.unsplash.com/photo-1487180144351-b8472da7d491?w=250&h=350&fit=crop', 'Лежак для котів', 'Компактна полиця для котів з м\'якою подушкою. Кіт зможе спати і спостерігати.', '28.99', 'Cat Bed', 'Compact shelf for cats with soft pillow. Cat can sleep and observe the room.', '🛏️ Лежаки'),
        new Product('https://images.unsplash.com/photo-1552053831-71594a27c62d?w=250&h=350&fit=crop', 'Поводок для собак', 'Міцний поводок довжиною 2м. Безпечний та зручний для прогулянок.', '14.99', 'Dog Leash', 'Sturdy leash 2m long. Safe and comfortable for walks.', '📍 Аксесуари'),
        new Product('https://images.unsplash.com/photo-1587300411107-ec8b6eae0e71?w=250&h=350&fit=crop', 'Мушля для кота', 'Декоративна мушля для кота. Служить як укриття та місце гри.', '16.99', 'Cat Shell House', 'Decorative shell for cat. Serves as shelter and play area.', '🛏️ Лежаки'),
        new Product('https://images.unsplash.com/photo-1610003228941-e5fb7f9fa4bc?w=250&h=350&fit=crop', 'Ошійник для собак', 'Регульований шкіряний ошійник. Включає ідентифікаційну бирку.', '19.99', 'Dog Collar', 'Adjustable leather collar. Includes ID tag.', '📍 Аксесуари'),
        new Product('https://images.unsplash.com/photo-1558788353-f76d92427f16?w=250&h=350&fit=crop', 'Туалет для кота', 'Закритий туалет з фільтром. Утримує запах і збереження чистоти.', '42.99', 'Cat Toilet', 'Closed toilet with filter. Keeps odor and maintains cleanliness.', '🚻 Гігієна'),
        new Product('https://images.unsplash.com/photo-1610003228941-e5fb7f9fa4bc?w=250&h=350&fit=crop', 'Миска для їжі (набір)', 'Набір з 2 мисок - для їжі та води. Нержавіюча сталь, легко мити.', '11.99', 'Food Bowls Set', 'Set of 2 bowls for food and water. Stainless steel, easy to clean.', '🍽️ Посуд'),
        new Product('https://images.unsplash.com/photo-1568839293231-cd62c5e7f0a4?w=250&h=350&fit=crop', 'Лакомства для собак', 'Смачні ласощі в упаковці. Відмінно для тренування та заохочення.', '8.99', 'Dog Treats', 'Tasty treats in package. Great for training and rewards.', '🍖 Корм'),
        new Product('https://images.unsplash.com/photo-1574115177098-24ec42ed204d?w=250&h=350&fit=crop', 'Лакомства для котів', 'Дієтичні лакомства для котів. Сприяють здоров\'ю зубів.', '7.99', 'Cat Treats', 'Diet treats for cats. Promote dental health.', '🍖 Корм'),
        new Product('https://images.unsplash.com/photo-1590003228941-e5fb7f9fa4bc?w=250&h=350&fit=crop', 'Щітка для собак', 'Спеціальна щітка для вичісування шерсті. Зменшує линяння.', '13.99', 'Dog Brush', 'Special brush for grooming. Reduces shedding.', '✨ Гігієна'),
        new Product('https://images.unsplash.com/photo-1610003228941-e5fb7f9fa4bc?w=250&h=350&fit=crop', 'Щітка для котів', 'М\'яка щітка для розчісування котів. Сприяє здоров\'ю шерсті.', '10.99', 'Cat Brush', 'Soft brush for grooming cats. Promotes coat health.', '✨ Гігієна'),
        new Product('https://images.unsplash.com/photo-1617161881830-4be841ba211e?w=250&h=350&fit=crop', 'Шампунь для собак', 'Гіпоалергенний шампунь. Очищає та захищає шкіру собаки.', '15.99', 'Dog Shampoo', 'Hypoallergenic shampoo. Cleanses and protects dog skin.', '✨ Гігієна'),
        new Product('https://images.unsplash.com/photo-1610003228941-e5fb7f9fa4bc?w=250&h=350&fit=crop', 'Шампунь для котів', 'М\'яких і ніжний шампунь для котів. Не дратує очі та шкіру.', '13.99', 'Cat Shampoo', 'Soft and gentle shampoo for cats. Doesn\'t irritate eyes or skin.', '✨ Гігієна'),
        new Product('https://images.unsplash.com/photo-1594360629468-70549f3b9f2a?w=250&h=350&fit=crop', 'Будинок для собак (вул.)', 'Просторий зовнішній будинок для собак. Захист від погоди та вітру.', '89.99', 'Dog House (Outdoor)', 'Spacious outdoor dog house. Protection from weather and wind.', '🏠 Укриття'),
        new Product('https://images.unsplash.com/photo-1610003228941-e5fb7f9fa4bc?w=250&h=350&fit=crop', 'Кігтередка для котів', 'Кігтередка для стирання кігтів котів. Монтується на стіну.', '22.99', 'Cat Scratcher', 'Nail scratcher for cats. Wall mounted.', '🛏️ Лежаки'),
        new Product('https://images.unsplash.com/photo-1552053831-71594a27c62d?w=250&h=350&fit=crop', 'Повідець-рулетка', 'Автоматичний повідець довжиною 5м. Безпечний та зручний контроль.', '21.99', 'Retractable Leash', 'Automatic leash 5m long. Safe and convenient control.', '📍 Аксесуари'),
        new Product('https://images.unsplash.com/photo-1545823552-5ff21e01c0e1?w=250&h=350&fit=crop', 'Сумка для транспортування', 'Зручна сумка для перевезення котів та дрібних собак. Дихаючий матеріал.', '26.99', 'Pet Carrier Bag', 'Convenient bag for transporting cats and small dogs. Breathable material.', '📍 Аксесуари'),
        new Product('https://images.unsplash.com/photo-1567427052141-ba9dc8e45f14?w=250&h=350&fit=crop', 'Витаміни для собак', 'Комплекс вітамінів для міцних кісток та суглобів. Забезпечує здоров\'я.', '19.99', 'Dog Vitamins', 'Vitamin complex for strong bones and joints. Ensures health.', '💊 Добавки'),
        new Product('https://images.unsplash.com/photo-1610003228941-e5fb7f9fa4bc?w=250&h=350&fit=crop', 'Витаміни для котів', 'Вітамінізований комплекс для котів. Покращує імунітет та енергію.', '17.99', 'Cat Vitamins', 'Vitamin complex for cats. Improves immunity and energy.', '💊 Добавки'),
        new Product('https://images.unsplash.com/photo-1610003228941-e5fb7f9fa4bc?w=250&h=350&fit=crop', 'Іграшка м\'яч зі звуком', 'М\'яч з пищавкою для собак. Розвивав активність та гру.', '11.99', 'Ball with Sound', 'Squeaky ball for dogs. Develops activity and play.', '🎾 Іграшки'),
        new Product('https://images.unsplash.com/photo-1584514250112-96fc13833122?w=250&h=350&fit=crop', 'Коврик для їжі', 'Нековзний коврик для зменшення розсипання їжі та води.', '9.99', 'Non-slip Food Mat', 'Non-slip mat to reduce spilling of food and water.', '🍽️ Посуд'),
        new Product('https://images.unsplash.com/photo-1610003228941-e5fb7f9fa4bc?w=250&h=350&fit=crop', 'Намордник для собак', 'Сітчастий намордник для безпеки. Дозволяє дихати та п\'ять.', '14.99', 'Dog Muzzle', 'Mesh muzzle for safety. Allows breathing and drinking.', '📍 Аксесуари'),
        new Product('https://images.unsplash.com/photo-1610003228941-e5fb7f9fa4bc?w=250&h=350&fit=crop', 'Кігтеріз для домашніх тварин', 'Безпечна кігтеріз з упором. Для собак і котів.', '12.99', 'Pet Nail Clipper', 'Safe nail clipper with guard. For dogs and cats.', '✨ Гігієна'),
        new Product('https://images.unsplash.com/photo-1487180144351-b8472da7d491?w=250&h=350&fit=crop', 'Килимок-пелюстка для кота', 'Миниатюрне крісло для кота. М\'яке та затишне.', '24.99', 'Cat Pod Bed', 'Miniature chair for cat. Soft and cozy.', '🛏️ Лежаки'),
        new Product('https://images.unsplash.com/photo-1610003228941-e5fb7f9fa4bc?w=250&h=350&fit=crop', 'Набір іграшок для кота (10 шт)', 'Великий набір із 10 різних іграшок для кота. Годинник розваги.', '19.99', 'Cat Toys Bundle (10pcs)', 'Large set of 10 different cat toys. Hours of entertainment.', '🎾 Іграшки'),
        new Product('https://images.unsplash.com/photo-1552053831-71594a27c62d?w=250&h=350&fit=crop', 'Лижник для собак', 'Захист лап від солі й снігу. Дихаючий матеріал.', '23.99', 'Dog Paw Protector', 'Protects paws from salt and snow. Breathable material.', '📍 Аксесуари')
    ];
    products.forEach(p => p.pushToSite());
});

