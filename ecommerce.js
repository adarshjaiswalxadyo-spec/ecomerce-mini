class Product {
    constructor(id, name, category, price, originalPrice, rating, image, badge) {
        this.id = id;
        this.name = name;
        this.category = category;
        this.price = price;
        this.originalPrice = originalPrice;
        this.rating = rating;
        this.image = image;
        this.badge = badge;
    }
}

const products = [
    new Product(1, "Wireless Headphones Pro", "electronics", 299.99, 399.99, 4.5, "assets/products/Wireless Headphones Pro.png", "Best Seller"),
    new Product(2, "Smart Watch Ultra", "electronics", 449.99, 599.99, 4.8, "assets/products/Smart Watch Ultra.png", "New"),
    new Product(3, "Designer Leather Jacket", "clothing", 599.99, 799.99, 4.7, "assets/products/Designer Leather Jacket.png", "Premium"),
    new Product(4, "Running Shoes Elite", "shoes", 189.99, 249.99, 4.6, "assets/products/Running Shoes Elite.png", "Hot"),
    new Product(5, "Laptop Stand Pro", "accessories", 79.99, 99.99, 4.4, "assets/products/Laptop Stand Pro.png", "Sale"),
    new Product(6, "Wireless Mouse", "electronics", 49.99, 69.99, 4.3, "assets/products/Wireless Mouse.png", "Budget"),
    new Product(7, "Cotton T-Shirt Premium", "clothing", 39.99, 59.99, 4.5, "assets/products/Cotton T-Shirt Premium.png", "Basic"),
    new Product(8, "Sneakers Comfort", "shoes", 129.99, 179.99, 4.7, "assets/products/Sneakers Comfort.png", "Trending"),
    new Product(9, "Backpack Travel", "accessories", 89.99, 119.99, 4.6, "assets/products/Backpack Travel.png", "Travel"),
    new Product(10, "Tablet Pro 12", "electronics", 899.99, 1099.99, 4.8, "assets/products/Tablet Pro 12.png", "Pro"),
    new Product(11, "Denim Jeans Classic", "clothing", 79.99, 109.99, 4.4, "assets/products/Denim Jeans Classic.png", "Classic"),
    new Product(12, "Sports Shoes Pro", "shoes", 159.99, 209.99, 4.7, "assets/products/Sports Shoes Pro.png", "Athletic")
];

class ParticleBackground {
    constructor() {
        this.canvas = document.getElementById('particles-canvas');
        this.ctx = this.canvas.getContext('2d');
        this.particles = [];
        this.mouseX = 0;
        this.mouseY = 0;
        this.init();
    }

    init() {
        this.resize();
        this.createParticles();
        this.animate();
        
        window.addEventListener('resize', () => this.resize());
        window.addEventListener('mousemove', (e) => {
            this.mouseX = e.clientX;
            this.mouseY = e.clientY;
        });
    }

    resize() {
        this.canvas.width = window.innerWidth;
        this.canvas.height = window.innerHeight;
    }

    createParticles() {
        const particleCount = Math.floor((this.canvas.width * this.canvas.height) / 20000);
        
        for (let i = 0; i < particleCount; i++) {
            this.particles.push({
                x: Math.random() * this.canvas.width,
                y: Math.random() * this.canvas.height,
                size: Math.random() * 2 + 1,
                speedX: (Math.random() - 0.5) * 0.3,
                speedY: (Math.random() - 0.5) * 0.3,
                opacity: Math.random() * 0.3 + 0.1
            });
        }
    }

    animate() {
        this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);
        
        this.particles.forEach(particle => {
            particle.x += particle.speedX;
            particle.y += particle.speedY;
            
            if (particle.x < 0 || particle.x > this.canvas.width) particle.speedX *= -1;
            if (particle.y < 0 || particle.y > this.canvas.height) particle.speedY *= -1;
            
            const dx = this.mouseX - particle.x;
            const dy = this.mouseY - particle.y;
            const distance = Math.sqrt(dx * dx + dy * dy);
            
            if (distance < 100) {
                const force = (100 - distance) / 100;
                particle.x -= dx * force * 0.02;
                particle.y -= dy * force * 0.02;
            }
            
            this.ctx.beginPath();
            this.ctx.arc(particle.x, particle.y, particle.size, 0, Math.PI * 2);
            this.ctx.fillStyle = `rgba(99, 102, 241, ${particle.opacity})`;
            this.ctx.fill();
        });
        
        requestAnimationFrame(() => this.animate());
    }
}

class ThemeManager {
    constructor() {
        this.themeToggle = document.getElementById('theme-icon');
        this.currentTheme = localStorage.getItem('theme') || 'light';
        this.init();
    }

    init() {
        this.applyTheme(this.currentTheme);
        this.themeToggle.addEventListener('click', () => this.toggleTheme());
    }

    toggleTheme() {
        this.currentTheme = this.currentTheme === 'light' ? 'dark' : 'light';
        this.applyTheme(this.currentTheme);
        localStorage.setItem('theme', this.currentTheme);
    }

    applyTheme(theme) {
        document.documentElement.setAttribute('data-theme', theme);
        this.themeToggle.className = theme === 'light' ? 'fas fa-moon' : 'fas fa-sun';
    }
}

class ShoppingCart {
    constructor() {
        this.cart = JSON.parse(localStorage.getItem('cart')) || [];
        this.cartBtn = document.getElementById('cart-btn');
        this.cartSidebar = document.getElementById('cart-sidebar');
        this.cartItems = document.getElementById('cart-items');
        this.cartCount = document.getElementById('cart-count');
        this.cartSubtotal = document.getElementById('cart-subtotal');
        this.cartTax = document.getElementById('cart-tax');
        this.cartTotal = document.getElementById('cart-total');
        this.closeCart = document.getElementById('close-cart');
        this.checkoutBtn = document.getElementById('checkout-btn');
        this.init();
    }

    init() {
        this.cartBtn.addEventListener('click', () => this.openCart());
        this.closeCart.addEventListener('click', () => this.closeCartSidebar());
        this.checkoutBtn.addEventListener('click', () => this.openCheckout());
        this.updateCartUI();
    }

    addToCart(product, quantity = 1) {
        const existingItem = this.cart.find(item => item.id === product.id);
        
        if (existingItem) {
            existingItem.quantity += quantity;
        } else {
            this.cart.push({ ...product, quantity });
        }
        
        this.saveCart();
        this.updateCartUI();
        this.animateCartButton();
        this.showNotification('Product added to cart!', 'success');
    }

    removeFromCart(productId) {
        this.cart = this.cart.filter(item => item.id !== productId);
        this.saveCart();
        this.updateCartUI();
        this.showNotification('Product removed from cart', 'warning');
    }

    updateQuantity(productId, change) {
        const item = this.cart.find(item => item.id === productId);
        if (item) {
            item.quantity += change;
            if (item.quantity <= 0) {
                this.removeFromCart(productId);
            } else {
                this.saveCart();
                this.updateCartUI();
            }
        }
    }

    saveCart() {
        localStorage.setItem('cart', JSON.stringify(this.cart));
    }

    updateCartUI() {
        this.updateCartCount();
        this.renderCartItems();
        this.updateCartSummary();
    }

    updateCartCount() {
        const count = this.cart.reduce((total, item) => total + item.quantity, 0);
        this.cartCount.textContent = count;
    }

    renderCartItems() {
        if (this.cart.length === 0) {
            this.cartItems.innerHTML = '<p style="text-align: center; color: var(--text-secondary);">Your cart is empty</p>';
            return;
        }

        this.cartItems.innerHTML = this.cart.map(item => `
            <div class="cart-item">
                <div class="item-image">
                    <img src="${item.image}" alt="${item.name}">
                </div>
                <div class="item-details">
                    <div class="item-name">${item.name}</div>
                    <div class="item-price">$${item.price.toFixed(2)}</div>
                    <div class="item-quantity">
                        <button class="quantity-btn" onclick="shoppingCart.updateQuantity(${item.id}, -1)">
                            <i class="fas fa-minus"></i>
                        </button>
                        <span>${item.quantity}</span>
                        <button class="quantity-btn" onclick="shoppingCart.updateQuantity(${item.id}, 1)">
                            <i class="fas fa-plus"></i>
                        </button>
                    </div>
                </div>
                <button class="item-remove" onclick="shoppingCart.removeFromCart(${item.id})">
                    <i class="fas fa-trash"></i>
                </button>
            </div>
        `).join('');
    }

    updateCartSummary() {
        const subtotal = this.cart.reduce((total, item) => total + (item.price * item.quantity), 0);
        const tax = subtotal * 0.08;
        const total = subtotal + tax;

        this.cartSubtotal.textContent = `$${subtotal.toFixed(2)}`;
        this.cartTax.textContent = `$${tax.toFixed(2)}`;
        this.cartTotal.textContent = `$${total.toFixed(2)}`;
    }

    openCart() {
        this.cartSidebar.classList.add('active');
    }

    closeCartSidebar() {
        this.cartSidebar.classList.remove('active');
    }

    openCheckout() {
        this.closeCartSidebar();
        checkoutModal.open();
    }

    animateCartButton() {
        this.cartBtn.classList.add('cart-bounce');
        setTimeout(() => {
            this.cartBtn.classList.remove('cart-bounce');
        }, 600);
    }

    showNotification(message, type = 'success') {
        const notification = document.createElement('div');
        notification.className = `notification ${type}`;
        notification.innerHTML = `
            <div class="notification-icon">
                <i class="fas fa-${type === 'success' ? 'check-circle' : type === 'warning' ? 'exclamation-triangle' : 'times-circle'}"></i>
            </div>
            <div class="notification-content">
                <div class="notification-title">${type === 'success' ? 'Success' : type === 'warning' ? 'Warning' : 'Error'}</div>
                <div class="notification-message">${message}</div>
            </div>
        `;
        
        document.getElementById('notification-container').appendChild(notification);
        
        setTimeout(() => {
            notification.style.animation = 'notificationSlide 0.3s ease reverse';
            setTimeout(() => notification.remove(), 300);
        }, 3000);
    }
}

class Wishlist {
    constructor() {
        this.wishlist = JSON.parse(localStorage.getItem('wishlist')) || [];
        this.wishlistBtn = document.getElementById('wishlist-btn');
        this.wishlistSidebar = document.getElementById('wishlist-sidebar');
        this.wishlistItems = document.getElementById('wishlist-items');
        this.wishlistCount = document.getElementById('wishlist-count');
        this.closeWishlist = document.getElementById('close-wishlist');
        this.init();
    }

    init() {
        this.wishlistBtn.addEventListener('click', () => this.openWishlist());
        this.closeWishlist.addEventListener('click', () => this.closeWishlistSidebar());
        this.updateWishlistUI();
    }

    toggleWishlist(product) {
        const index = this.wishlist.findIndex(item => item.id === product.id);
        
        if (index > -1) {
            this.wishlist.splice(index, 1);
            this.showNotification('Product removed from wishlist', 'warning');
        } else {
            this.wishlist.push(product);
            this.showNotification('Product added to wishlist!', 'success');
            this.animateHeart();
        }
        
        this.saveWishlist();
        this.updateWishlistUI();
    }

    isInWishlist(productId) {
        return this.wishlist.some(item => item.id === productId);
    }

    removeFromWishlist(productId) {
        this.wishlist = this.wishlist.filter(item => item.id !== productId);
        this.saveWishlist();
        this.updateWishlistUI();
        this.showNotification('Product removed from wishlist', 'warning');
    }

    saveWishlist() {
        localStorage.setItem('wishlist', JSON.stringify(this.wishlist));
    }

    updateWishlistUI() {
        this.updateWishlistCount();
        this.renderWishlistItems();
    }

    updateWishlistCount() {
        this.wishlistCount.textContent = this.wishlist.length;
    }

    renderWishlistItems() {
        if (this.wishlist.length === 0) {
            this.wishlistItems.innerHTML = '<p style="text-align: center; color: var(--text-secondary);">Your wishlist is empty</p>';
            return;
        }

        this.wishlistItems.innerHTML = this.wishlist.map(item => `
            <div class="wishlist-item">
                <div class="item-image">
                    <img src="${item.image}" alt="${item.name}">
                </div>
                <div class="item-details">
                    <div class="item-name">${item.name}</div>
                    <div class="item-price">$${item.price.toFixed(2)}</div>
                    <button class="btn-primary" onclick="shoppingCart.addToCart(products.find(p => p.id === ${item.id}))">
                        Add to Cart
                    </button>
                </div>
                <button class="item-remove" onclick="wishlist.removeFromWishlist(${item.id})">
                    <i class="fas fa-times"></i>
                </button>
            </div>
        `).join('');
    }

    openWishlist() {
        this.wishlistSidebar.classList.add('active');
    }

    closeWishlistSidebar() {
        this.wishlistSidebar.classList.remove('active');
    }

    animateHeart() {
        this.wishlistBtn.classList.add('heart-animation');
        setTimeout(() => {
            this.wishlistBtn.classList.remove('heart-animation');
        }, 600);
    }

    showNotification(message, type = 'success') {
        const notification = document.createElement('div');
        notification.className = `notification ${type}`;
        notification.innerHTML = `
            <div class="notification-icon">
                <i class="fas fa-${type === 'success' ? 'check-circle' : type === 'warning' ? 'exclamation-triangle' : 'times-circle'}"></i>
            </div>
            <div class="notification-content">
                <div class="notification-title">${type === 'success' ? 'Success' : type === 'warning' ? 'Warning' : 'Error'}</div>
                <div class="notification-message">${message}</div>
            </div>
        `;
        
        document.getElementById('notification-container').appendChild(notification);
        
        setTimeout(() => {
            notification.style.animation = 'notificationSlide 0.3s ease reverse';
            setTimeout(() => notification.remove(), 300);
        }, 3000);
    }
}

class ProductGrid {
    constructor() {
        this.productsGrid = document.getElementById('products-grid');
        this.categoryFilter = document.getElementById('category-filter');
        this.sortFilter = document.getElementById('sort-filter');
        this.searchInput = document.getElementById('search-input');
        this.searchBtn = document.getElementById('search-btn');
        this.loadMoreBtn = document.getElementById('load-more-btn');
        this.displayedProducts = 8;
        this.filteredProducts = [...products];
        this.init();
    }

    init() {
        this.categoryFilter.addEventListener('change', () => this.filterProducts());
        this.sortFilter.addEventListener('change', () => this.sortProducts());
        this.searchBtn.addEventListener('click', () => this.searchProducts());
        this.searchInput.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') this.searchProducts();
        });
        this.loadMoreBtn.addEventListener('click', () => this.loadMore());
        this.renderProducts();
        this.generateAISuggestions();
    }

    filterProducts() {
        const category = this.categoryFilter.value;
        
        if (category === 'all') {
            this.filteredProducts = [...products];
        } else {
            this.filteredProducts = products.filter(product => product.category === category);
        }
        
        this.displayedProducts = 8;
        this.renderProducts();
    }

    sortProducts() {
        const sortBy = this.sortFilter.value;
        
        switch (sortBy) {
            case 'price-low':
                this.filteredProducts.sort((a, b) => a.price - b.price);
                break;
            case 'price-high':
                this.filteredProducts.sort((a, b) => b.price - a.price);
                break;
            case 'rating':
                this.filteredProducts.sort((a, b) => b.rating - a.rating);
                break;
            default:
                this.filteredProducts.sort((a, b) => a.id - b.id);
        }
        
        this.renderProducts();
    }

    searchProducts() {
        const searchTerm = this.searchInput.value.toLowerCase();
        
        if (searchTerm === '') {
            this.filteredProducts = [...products];
        } else {
            this.filteredProducts = products.filter(product => 
                product.name.toLowerCase().includes(searchTerm) ||
                product.category.toLowerCase().includes(searchTerm)
            );
        }
        
        this.displayedProducts = 8;
        this.renderProducts();
    }

    loadMore() {
        this.displayedProducts += 4;
        this.renderProducts();
    }

    renderProducts() {
        const productsToShow = this.filteredProducts.slice(0, this.displayedProducts);
        
        if (productsToShow.length === 0) {
            this.productsGrid.innerHTML = '<p style="grid-column: 1/-1; text-align: center; color: var(--text-secondary);">No products found</p>';
            this.loadMoreBtn.style.display = 'none';
            return;
        }

        this.productsGrid.innerHTML = productsToShow.map(product => this.createProductCard(product)).join('');
        
        if (this.displayedProducts >= this.filteredProducts.length) {
            this.loadMoreBtn.style.display = 'none';
        } else {
            this.loadMoreBtn.style.display = 'block';
        }

        this.animateProductCards();
    }

    createProductCard(product) {
        const isInWishlist = wishlist.isInWishlist(product.id);
        const stars = this.generateStars(product.rating);
        
        return `
            <div class="product-card" data-product-id="${product.id}">
                <div class="product-image">
                    <img src="${product.image}" alt="${product.name}">
                    ${product.badge ? `<span class="product-badge">${product.badge}</span>` : ''}
                    <div class="product-actions">
                        <button class="action-btn ${isInWishlist ? 'liked' : ''}" onclick="wishlist.toggleWishlist(products.find(p => p.id === ${product.id}))">
                            <i class="${isInWishlist ? 'fas' : 'far'} fa-heart"></i>
                        </button>
                        <button class="action-btn">
                            <i class="fas fa-eye"></i>
                        </button>
                    </div>
                </div>
                <div class="product-info">
                    <div class="product-category">${product.category}</div>
                    <h3 class="product-name">${product.name}</h3>
                    <div class="product-rating">
                        <div class="stars">${stars}</div>
                        <span class="rating-count">(${Math.floor(Math.random() * 100 + 20)})</span>
                    </div>
                    <div class="product-price">
                        <span class="price-current">$${product.price.toFixed(2)}</span>
                        ${product.originalPrice ? `<span class="price-original">$${product.originalPrice.toFixed(2)}</span>` : ''}
                    </div>
                    <button class="add-to-cart-btn" onclick="shoppingCart.addToCart(products.find(p => p.id === ${product.id}))">
                        <i class="fas fa-shopping-cart"></i> Add to Cart
                    </button>
                </div>
            </div>
        `;
    }

    generateStars(rating) {
        const fullStars = Math.floor(rating);
        const hasHalfStar = rating % 1 !== 0;
        const emptyStars = 5 - fullStars - (hasHalfStar ? 1 : 0);
        
        let stars = '';
        for (let i = 0; i < fullStars; i++) {
            stars += '<i class="fas fa-star star"></i>';
        }
        if (hasHalfStar) {
            stars += '<i class="fas fa-star-half-alt star"></i>';
        }
        for (let i = 0; i < emptyStars; i++) {
            stars += '<i class="far fa-star star empty"></i>';
        }
        
        return stars;
    }

    animateProductCards() {
        const cards = this.productsGrid.querySelectorAll('.product-card');
        cards.forEach((card, index) => {
            gsap.fromTo(card,
                {
                    opacity: 0,
                    y: 30,
                    scale: 0.9
                },
                {
                    opacity: 1,
                    y: 0,
                    scale: 1,
                    duration: 0.5,
                    delay: index * 0.1,
                    ease: "back.out(1.7)"
                }
            );
        });
    }

    generateAISuggestions() {
        const suggestionsContainer = document.getElementById('ai-suggestions');
        const suggestedProducts = products.slice(0, 3);
        
        suggestionsContainer.innerHTML = suggestedProducts.map(product => `
            <div class="product-card">
                <div class="product-image">
                    <img src="${product.image}" alt="${product.name}">
                    <span class="product-badge">AI Pick</span>
                </div>
                <div class="product-info">
                    <div class="product-category">${product.category}</div>
                    <h3 class="product-name">${product.name}</h3>
                    <div class="product-rating">
                        <div class="stars">${this.generateStars(product.rating)}</div>
                    </div>
                    <div class="product-price">
                        <span class="price-current">$${product.price.toFixed(2)}</span>
                    </div>
                    <button class="add-to-cart-btn" onclick="shoppingCart.addToCart(products.find(p => p.id === ${product.id}))">
                        <i class="fas fa-shopping-cart"></i> Add to Cart
                    </button>
                </div>
            </div>
        `).join('');
    }
}

class CheckoutModal {
    constructor() {
        this.modal = document.getElementById('checkout-modal');
        this.closeCheckout = document.getElementById('close-checkout');
        this.checkoutForm = document.getElementById('checkout-form');
        this.nextSteps = document.querySelectorAll('.next-step');
        this.prevSteps = document.querySelectorAll('.prev-step');
        this.currentStep = 1;
        this.init();
    }

    init() {
        this.closeCheckout.addEventListener('click', () => this.close());
        this.modal.addEventListener('click', (e) => {
            if (e.target === this.modal) this.close();
        });
        
        this.nextSteps.forEach(btn => {
            btn.addEventListener('click', () => this.nextStep(parseInt(btn.dataset.next)));
        });
        
        this.prevSteps.forEach(btn => {
            btn.addEventListener('click', () => this.prevStep(parseInt(btn.dataset.prev)));
        });
        
        this.checkoutForm.addEventListener('submit', (e) => this.handleSubmit(e));
    }

    open() {
        this.modal.classList.add('active');
        this.currentStep = 1;
        this.updateStepUI();
        this.updateOrderSummary();
    }

    close() {
        this.modal.classList.remove('active');
    }

    nextStep(step) {
        if (this.validateCurrentStep()) {
            this.currentStep = step;
            this.updateStepUI();
            if (step === 3) {
                this.updateOrderSummary();
            }
        }
    }

    prevStep(step) {
        this.currentStep = step;
        this.updateStepUI();
    }

    updateStepUI() {
        document.querySelectorAll('.step').forEach(stepEl => {
            stepEl.classList.toggle('active', parseInt(stepEl.dataset.step) === this.currentStep);
        });
        
        document.querySelectorAll('.step-content').forEach(content => {
            content.style.display = 'none';
        });
        
        document.getElementById(`step-${this.currentStep}`).style.display = 'block';
    }

    validateCurrentStep() {
        const currentStepEl = document.getElementById(`step-${this.currentStep}`);
        const requiredInputs = currentStepEl.querySelectorAll('input[required]');
        
        for (let input of requiredInputs) {
            if (!input.value.trim()) {
                input.focus();
                shoppingCart.showNotification('Please fill in all required fields', 'error');
                return false;
            }
        }
        
        return true;
    }

    updateOrderSummary() {
        const orderItems = document.getElementById('order-items');
        const orderSubtotal = document.getElementById('order-subtotal');
        const orderTax = document.getElementById('order-tax');
        const orderTotal = document.getElementById('order-total');
        
        const cart = shoppingCart.cart;
        const subtotal = cart.reduce((total, item) => total + (item.price * item.quantity), 0);
        const tax = subtotal * 0.08;
        const total = subtotal + tax;
        
        orderItems.innerHTML = cart.map(item => `
            <div style="display: flex; justify-content: space-between; padding: 0.5rem 0; border-bottom: 1px solid var(--border-color);">
                <span>${item.name} x${item.quantity}</span>
                <span>$${(item.price * item.quantity).toFixed(2)}</span>
            </div>
        `).join('');
        
        orderSubtotal.textContent = `$${subtotal.toFixed(2)}`;
        orderTax.textContent = `$${tax.toFixed(2)}`;
        orderTotal.textContent = `$${total.toFixed(2)}`;
    }

    handleSubmit(e) {
        e.preventDefault();
        
        if (this.validateCurrentStep()) {
            shoppingCart.cart = [];
            shoppingCart.saveCart();
            shoppingCart.updateCartUI();
            
            shoppingCart.showNotification('Order placed successfully! Thank you for your purchase.', 'success');
            this.close();
            
            setTimeout(() => {
                shoppingCart.showNotification('Order confirmation sent to your email.', 'success');
            }, 2000);
        }
    }
}

class AIChatWidget {
    constructor() {
        this.chatToggle = document.querySelector('.chat-toggle');
        this.chatContainer = document.querySelector('.chat-container');
        this.chatClose = document.querySelector('.chat-close');
        this.chatInput = document.getElementById('chat-input');
        this.chatSend = document.getElementById('chat-send');
        this.chatMessages = document.querySelector('.chat-messages');
        
        this.responses = {
            'hello': 'Hello! Welcome to ShopAI! I can help you find products, compare items, or answer questions about our store. What are you looking for today?',
            'help': 'I can help you with:\n• Finding products by category or name\n• Comparing products and prices\n• Checking your cart and wishlist\n• Answering questions about shipping and returns\n• Providing personalized recommendations',
            'products': 'We have a wide range of products including electronics, clothing, shoes, and accessories. You can use the filters to browse by category or search for specific items.',
            'shipping': 'We offer free shipping on orders over $50. Standard shipping takes 3-5 business days, while express shipping takes 1-2 business days.',
            'returns': 'We offer a 30-day return policy for all unused items in their original packaging. Simply contact our customer service to initiate a return.',
            'payment': 'We accept all major credit cards, PayPal, Apple Pay, and Google Pay. All payments are secure and encrypted.',
            'default': 'I\'m here to help! You can ask me about products, shipping, returns, or any other questions about our store. How can I assist you today?'
        };
        
        this.init();
    }

    init() {
        this.chatToggle.addEventListener('click', () => this.toggleChat());
        this.chatClose.addEventListener('click', () => this.closeChat());
        this.chatSend.addEventListener('click', () => this.sendMessage());
        this.chatInput.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') this.sendMessage();
        });
    }

    toggleChat() {
        this.chatContainer.classList.toggle('active');
        if (this.chatContainer.classList.contains('active')) {
            this.chatInput.focus();
        }
    }

    closeChat() {
        this.chatContainer.classList.remove('active');
    }

    sendMessage() {
        const message = this.chatInput.value.trim();
        if (!message) return;

        this.addMessage(message, 'user');
        this.chatInput.value = '';

        setTimeout(() => {
            const response = this.generateResponse(message);
            this.addMessage(response, 'ai');
        }, 1000);
    }

    addMessage(text, sender) {
        const messageDiv = document.createElement('div');
        messageDiv.className = `message ${sender}-message`;
        messageDiv.innerHTML = `<p>${text.replace(/\n/g, '<br>')}</p>`;
        this.chatMessages.appendChild(messageDiv);
        this.chatMessages.scrollTop = this.chatMessages.scrollHeight;
    }

    generateResponse(message) {
        const lowerMessage = message.toLowerCase();
        
        for (const [key, response] of Object.entries(this.responses)) {
            if (key !== 'default' && lowerMessage.includes(key)) {
                return response;
            }
        }
        
        return this.responses.default;
    }
}

document.addEventListener('DOMContentLoaded', () => {
    window.shoppingCart = new ShoppingCart();
    window.wishlist = new Wishlist();
    window.productGrid = new ProductGrid();
    window.checkoutModal = new CheckoutModal();
    window.aiChat = new AIChatWidget();
    
    new ParticleBackground();
    new ThemeManager();
    
    gsap.fromTo('.title-line',
        {
            opacity: 0,
            y: 50
        },
        {
            opacity: 1,
            y: 0,
            duration: 0.8,
            stagger: 0.2,
            ease: "power3.out"
        }
    );
    
    gsap.fromTo('.hero-subtitle',
        {
            opacity: 0,
            y: 30
        },
        {
            opacity: 1,
            y: 0,
            duration: 0.8,
            delay: 0.4,
            ease: "power3.out"
        }
    );
    
    gsap.fromTo('.hero-stats',
        {
            opacity: 0,
            y: 30
        },
        {
            opacity: 1,
            y: 0,
            duration: 0.8,
            delay: 0.6,
            ease: "power3.out"
        }
    );
    
    gsap.fromTo('.floating-product',
        {
            opacity: 0,
            scale: 0
        },
        {
            opacity: 0.1,
            scale: 1,
            duration: 1,
            stagger: 0.2,
            delay: 0.8,
            ease: "power2.out"
        }
    );
});
