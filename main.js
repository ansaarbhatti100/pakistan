// Dummy Product Data
const products = [
    {
        id: 1,
        title: "Sony WH-1000XM5 Wireless Headphones",
        category: "Electronics",
        price: 348.00,
        oldPrice: 399.00,
        rating: 4.8,
        reviews: 245,
        image: "https://images.unsplash.com/photo-1618366712010-f4ae9c647dcb?auto=format&fit=crop&w=400&q=80",
        flashSale: true,
        featured: true,
        filter: "tech"
    },
    {
        id: 2,
        title: "Apple Watch Series 9",
        category: "Electronics",
        price: 399.00,
        oldPrice: null,
        rating: 4.9,
        reviews: 128,
        image: "https://images.unsplash.com/photo-1434493789847-2f02b0c16912?auto=format&fit=crop&w=400&q=80",
        flashSale: false,
        featured: true,
        filter: "tech"
    },
    {
        id: 3,
        title: "Minimalist Men's Watch",
        category: "Fashion",
        price: 120.00,
        oldPrice: 150.00,
        rating: 4.5,
        reviews: 89,
        image: "https://images.unsplash.com/photo-1524592094714-0f0654e20314?auto=format&fit=crop&w=400&q=80",
        flashSale: true,
        featured: true,
        filter: "fashion"
    },
    {
        id: 4,
        title: "Premium Leather Backpack",
        category: "Fashion",
        price: 85.00,
        oldPrice: null,
        rating: 4.7,
        reviews: 56,
        image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&w=400&q=80",
        flashSale: false,
        featured: true,
        filter: "fashion"
    },
    {
        id: 5,
        title: "Mechanical Gaming Keyboard",
        category: "Gaming",
        price: 145.00,
        oldPrice: 180.00,
        rating: 4.6,
        reviews: 312,
        image: "https://images.unsplash.com/photo-1595225476474-87563907a212?auto=format&fit=crop&w=400&q=80",
        flashSale: true,
        featured: true,
        filter: "tech"
    },
    {
        id: 6,
        title: "Polaroid Instant Camera",
        category: "Photography",
        price: 99.00,
        oldPrice: null,
        rating: 4.4,
        reviews: 178,
        image: "https://images.unsplash.com/photo-1526170375885-4d8ecf77b99f?auto=format&fit=crop&w=400&q=80",
        flashSale: false,
        featured: true,
        filter: "tech"
    },
    {
        id: 7,
        title: "Unisex Cotton T-Shirt",
        category: "Fashion",
        price: 25.00,
        oldPrice: 35.00,
        rating: 4.2,
        reviews: 430,
        image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&w=400&q=80",
        flashSale: false,
        featured: true,
        filter: "fashion"
    },
    {
        id: 8,
        title: "Wireless Ergonomic Mouse",
        category: "Electronics",
        price: 45.00,
        oldPrice: null,
        rating: 4.8,
        reviews: 156,
        image: "https://images.unsplash.com/photo-1527864550417-7fd11eb4c5dd?auto=format&fit=crop&w=400&q=80",
        flashSale: true,
        featured: true,
        filter: "tech"
    }
];

// Shopping Cart state
let cart = [];
let wishlist = new Set();

// Wait for DOM to load
document.addEventListener('DOMContentLoaded', () => {
    initHeader();
    initSlider();
    initCountdown();
    renderProducts();
    initFilters();
    initSearch();
});

// ==========================================
// Header & Navigation
// ==========================================
function initHeader() {
    const header = document.getElementById('header');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    });

    // Close mobile nav on resize
    window.addEventListener('resize', () => {
        if (window.innerWidth > 992) {
            document.getElementById('mobileNav').classList.remove('active');
        }
    });
}

function toggleMobileMenu() {
    const mobileNav = document.getElementById('mobileNav');
    mobileNav.classList.toggle('active');
}

// ==========================================
// Hero Slider
// ==========================================
let currentSlide = 0;
let slideInterval;

function initSlider() {
    startSlider();
}

function startSlider() {
    slideInterval = setInterval(() => {
        let slides = document.querySelectorAll('.slide');
        let nextSlide = (currentSlide + 1) % slides.length;
        goToSlide(nextSlide);
    }, 5000);
}

function goToSlide(index) {
    const slides = document.querySelectorAll('.slide');
    const dots = document.querySelectorAll('.slider-dot');
    
    slides[currentSlide].classList.remove('active');
    dots[currentSlide].classList.remove('active');
    
    currentSlide = index;
    
    slides[currentSlide].classList.add('active');
    dots[currentSlide].classList.add('active');
    
    // reset interval
    clearInterval(slideInterval);
    startSlider();
}

// ==========================================
// Flash Sale Countdown
// ==========================================
function initCountdown() {
    // Set a dummy end time: current time + 12 hours 45 mins 30 secs
    let endTime = new Date();
    endTime.setHours(endTime.getHours() + 12);
    endTime.setMinutes(endTime.getMinutes() + 45);
    endTime.setSeconds(endTime.getSeconds() + 30);

    const hoursEl = document.getElementById('hours');
    const minutesEl = document.getElementById('minutes');
    const secondsEl = document.getElementById('seconds');

    setInterval(() => {
        const now = new Date();
        const diff = endTime - now;

        if (diff <= 0) return;

        const h = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        const m = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
        const s = Math.floor((diff % (1000 * 60)) / 1000);

        hoursEl.innerText = h.toString().padStart(2, '0');
        minutesEl.innerText = m.toString().padStart(2, '0');
        secondsEl.innerText = s.toString().padStart(2, '0');
    }, 1000);
}

// ==========================================
// Product Rendering
// ==========================================
function renderProducts() {
    const flashSaleContainer = document.getElementById('flashSaleContainer');
    const featuredContainer = document.getElementById('featuredProductsContainer');
    
    // Clear containers
    if(flashSaleContainer) flashSaleContainer.innerHTML = '';
    if(featuredContainer) featuredContainer.innerHTML = '';

    const flashSales = products.filter(p => p.flashSale);
    
    flashSales.forEach(product => {
        flashSaleContainer.appendChild(createProductCard(product));
    });

    products.forEach(product => {
        featuredContainer.appendChild(createProductCard(product));
    });
}

function createProductCard(product) {
    const el = document.createElement('div');
    el.className = `product-card filter-item ${product.filter}`;
    
    const tagHtml = product.oldPrice ? `<div class="product-tag">Sale</div>` : '';
    const oldPriceHtml = product.oldPrice ? `<del>$${product.oldPrice.toFixed(2)}</del>` : '';
    const isWished = wishlist.has(product.id) ? 'active fas' : 'far';
    
    // Generate Stars based on rating
    let starsHtml = '';
    for(let i=1; i<=5; i++){
        if(i <= Math.floor(product.rating)){
            starsHtml += '<i class="fas fa-star"></i>';
        } else if (i === Math.ceil(product.rating)) {
            starsHtml += '<i class="fas fa-star-half-alt"></i>';
        } else {
            starsHtml += '<i class="far fa-star"></i>';
        }
    }

    el.innerHTML = `
        ${tagHtml}
        <div class="product-wishlist ${isWished}" onclick="toggleWishlist(${product.id}, this)">
            <i class="${isWished} fa-heart"></i>
        </div>
        <div class="product-img">
            <img src="${product.image}" alt="${product.title}">
            <div class="product-overlay">
                <button class="btn btn-primary" onclick="addToCart(${product.id})">Add to Cart</button>
            </div>
        </div>
        <div class="product-info">
            <div class="product-category">${product.category}</div>
            <div class="product-title">${product.title}</div>
            <div class="product-rating">
                <div class="stars">${starsHtml}</div>
                <span>(${product.reviews})</span>
            </div>
            <div class="product-bottom">
                <div class="product-price">
                    $${product.price.toFixed(2)}
                    ${oldPriceHtml}
                </div>
                <button class="btn-icon" onclick="addToCart(${product.id})"><i class="fas fa-plus"></i></button>
            </div>
        </div>
    `;
    return el;
}

// ==========================================
// Product Filtering
// ==========================================
function initFilters() {
    const tabs = document.querySelectorAll('.filter-tab');
    
    tabs.forEach(tab => {
        tab.addEventListener('click', () => {
            // Remove active from all
            tabs.forEach(t => t.classList.remove('active'));
            // Add active to clicked
            tab.classList.add('active');
            
            const filterValue = tab.getAttribute('data-filter');
            filterProducts(filterValue);
        });
    });
}

function filterProducts(filter) {
    const container = document.getElementById('featuredProductsContainer');
    container.style.opacity = '0';
    
    setTimeout(() => {
        container.innerHTML = '';
        const filtered = filter === 'all' 
            ? products 
            : products.filter(p => p.filter === filter);
            
        filtered.forEach(product => {
            container.appendChild(createProductCard(product));
        });
        
        container.style.opacity = '1';
    }, 300);
}

// ==========================================
// Wishlist Logic
// ==========================================
function toggleWishlist(id, element) {
    if (wishlist.has(id)) {
        wishlist.delete(id);
        element.classList.remove('active', 'fas');
        element.classList.add('far');
        element.innerHTML = '<i class="far fa-heart"></i>';
    } else {
        wishlist.add(id);
        element.classList.remove('far');
        element.classList.add('active', 'fas');
        element.innerHTML = '<i class="fas fa-heart"></i>';
    }
    document.getElementById('wishlistCount').innerText = wishlist.size;
}

// ==========================================
// Search Logic
// ==========================================
function initSearch() {
    const searchInput = document.getElementById('searchInput');
    const searchResults = document.getElementById('searchResults');
    
    searchInput.addEventListener('input', (e) => {
        const val = e.target.value.toLowerCase();
        
        if (val.length < 2) {
            searchResults.classList.remove('active');
            return;
        }
        
        const results = products.filter(p => p.title.toLowerCase().includes(val) || p.category.toLowerCase().includes(val));
        
        searchResults.innerHTML = '';
        
        if (results.length > 0) {
            results.slice(0, 5).forEach(product => {
                const div = document.createElement('div');
                div.className = 'search-item';
                div.innerHTML = `
                    <img src="${product.image}" alt="">
                    <div>
                        <div style="font-size: 0.9rem; font-weight: 500;">${product.title}</div>
                        <div style="font-size: 0.8rem; color: var(--primary-color)">$${product.price.toFixed(2)}</div>
                    </div>
                `;
                div.onclick = () => {
                    searchResults.classList.remove('active');
                    searchInput.value = '';
                    // Here you would navigate to product page
                    alert(`Navigating to ${product.title}`);
                };
                searchResults.appendChild(div);
            });
        } else {
            searchResults.innerHTML = '<div style="padding: 15px; color: var(--text-muted); text-align:center;">No products found</div>';
        }
        
        searchResults.classList.add('active');
    });

    // Close search results when clicking outside
    document.addEventListener('click', (e) => {
        if (!e.target.closest('.search-bar')) {
            searchResults.classList.remove('active');
        }
    });
}

// ==========================================
// Cart Logic
// ==========================================
function addToCart(id) {
    const product = products.find(p => p.id === id);
    if (!product) return;

    const existingItem = cart.find(item => item.id === id);
    
    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push({
            ...product,
            quantity: 1
        });
    }

    updateCartUI();
    // Show nice feedback
    showToast(`${product.title} added to cart!`);
}

function updateQuantity(id, change) {
    const item = cart.find(i => i.id === id);
    if (!item) return;
    
    item.quantity += change;
    if (item.quantity <= 0) {
        removeFromCart(id);
    } else {
        updateCartUI();
    }
}

function removeFromCart(id) {
    cart = cart.filter(item => item.id !== id);
    updateCartUI();
}

function updateCartUI() {
    const container = document.getElementById('cartItemsContainer');
    const countEl = document.getElementById('cartCount');
    const headerCountEl = document.getElementById('headerCartCount');
    const totalEl = document.getElementById('cartTotalPrice');
    
    // Total count
    const totalCount = cart.reduce((sum, item) => sum + item.quantity, 0);
    countEl.innerText = totalCount;
    headerCountEl.innerText = totalCount;
    
    // Total price
    const totalPrice = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    totalEl.innerText = `$${totalPrice.toFixed(2)}`;
    
    if (cart.length === 0) {
        container.innerHTML = '<div class="empty-cart-message">Your cart is currently empty.</div>';
        return;
    }
    
    container.innerHTML = '';
    
    cart.forEach(item => {
        const div = document.createElement('div');
        div.className = 'cart-item';
        div.innerHTML = `
            <div class="cart-item-img">
                <img src="${item.image}" alt="${item.title}">
            </div>
            <div class="cart-item-info">
                <div>
                    <div class="cart-item-title">${item.title}</div>
                    <div class="cart-item-remove" onclick="removeFromCart(${item.id})">Remove</div>
                </div>
                <div class="cart-item-bottom">
                    <div class="qty-control">
                        <div class="qty-btn" onclick="updateQuantity(${item.id}, -1)">-</div>
                        <div class="qty-val">${item.quantity}</div>
                        <div class="qty-btn" onclick="updateQuantity(${item.id}, 1)">+</div>
                    </div>
                    <div class="cart-item-price">$${(item.price * item.quantity).toFixed(2)}</div>
                </div>
            </div>
        `;
        container.appendChild(div);
    });
}

function toggleCart() {
    document.getElementById('cartSidebar').classList.toggle('active');
    document.getElementById('overlay').classList.toggle('active');
}

// ==========================================
// Modals View Logic
// ==========================================
function closeModals() {
    document.querySelectorAll('.modal').forEach(m => m.classList.remove('active'));
    document.getElementById('cartSidebar').classList.remove('active');
    document.getElementById('overlay').classList.remove('active');
}

document.getElementById('overlay').addEventListener('click', closeModals);

function openLogin() {
    closeModals();
    document.getElementById('loginModal').classList.add('active');
    document.getElementById('overlay').classList.add('active');
}

function openCheckout() {
    if(cart.length === 0) {
        alert("Your cart is empty!");
        return;
    }
    closeModals();
    document.getElementById('checkoutModal').classList.add('active');
    document.getElementById('overlay').classList.add('active');
}

// Handle Form Submissions via JS
document.getElementById('loginForm').addEventListener('submit', (e) => {
    e.preventDefault();
    alert('Logged in successfully (Demo)');
    closeModals();
});

document.getElementById('checkoutForm').addEventListener('submit', (e) => {
    e.preventDefault();
    alert('Order placed successfully! Thank you for shopping with NovaMart.');
    cart = [];
    updateCartUI();
    closeModals();
});

// Simple Toast Notification
function showToast(message) {
    const toast = document.createElement('div');
    toast.style.position = 'fixed';
    toast.style.bottom = '20px';
    toast.style.right = '20px';
    toast.style.background = 'var(--text-main)';
    toast.style.color = 'white';
    toast.style.padding = '15px 25px';
    toast.style.borderRadius = 'var(--radius-md)';
    toast.style.boxShadow = 'var(--shadow-lg)';
    toast.style.zIndex = '9999';
    toast.style.transform = 'translateY(100px)';
    toast.style.opacity = '0';
    toast.style.transition = 'all 0.3s ease';
    toast.innerText = message;
    
    document.body.appendChild(toast);
    
    setTimeout(() => {
        toast.style.transform = 'translateY(0)';
        toast.style.opacity = '1';
    }, 100);
    
    setTimeout(() => {
        toast.style.transform = 'translateY(100px)';
        toast.style.opacity = '0';
        setTimeout(() => toast.remove(), 300);
    }, 3000);
}
