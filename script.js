// PRODUCT DATA
const products = [
    {
        id: 1,
        name: "Wireless Headphones",
        category: "Electronics",
        price: 2999,
        originalPrice: 4999,
        rating: "4.5★",
        emoji: "🎧",
        description: "Premium wireless headphones with noise cancellation, 30-hour battery life, and crystal clear sound quality."
    },
    {
        id: 2,
        name: "Smart Watch Pro",
        category: "Electronics",
        price: 8999,
        originalPrice: 12999,
        rating: "4.3★",
        emoji: "⌚",
        description: "Latest smartwatch with heart rate monitor, sleep tracking, and 5-day battery life."
    },
    {
        id: 3,
        name: "Cotton T-Shirt",
        category: "Fashion",
        price: 499,
        originalPrice: 999,
        rating: "4.7★",
        emoji: "👕",
        description: "100% organic cotton comfortable t-shirt, available in multiple colors and sizes."
    },
    {
        id: 4,
        name: "Running Shoes",
        category: "Fashion",
        price: 3499,
        originalPrice: 5999,
        rating: "4.6★",
        emoji: "👟",
        description: "Professional running shoes with advanced cushioning technology for maximum comfort."
    },
    {
        id: 5,
        name: "Programming Guide",
        category: "Books",
        price: 599,
        originalPrice: 899,
        rating: "4.8★",
        emoji: "📖",
        description: "Complete guide to web development with HTML, CSS, and JavaScript."
    },
    {
        id: 6,
        name: "Data Science Book",
        category: "Books",
        price: 799,
        originalPrice: 1299,
        rating: "4.4★",
        emoji: "📚",
        description: "Master machine learning and data science with practical examples."
    },
    {
        id: 7,
        name: "Desk Lamp",
        category: "Home",
        price: 1299,
        originalPrice: 1999,
        rating: "4.5★",
        emoji: "💡",
        description: "LED desk lamp with adjustable brightness and warm white light."
    },
    {
        id: 8,
        name: "Coffee Maker",
        category: "Home",
        price: 2499,
        originalPrice: 3999,
        rating: "4.6★",
        emoji: "☕",
        description: "Automatic coffee maker with programmable timer and thermal carafe."
    },
    {
        id: 9,
        name: "Football",
        category: "Sports",
        price: 799,
        originalPrice: 1499,
        rating: "4.7★",
        emoji: "⚽",
        description: "Professional grade football, perfect for practice and matches."
    },
    {
        id: 10,
        name: "Yoga Mat",
        category: "Sports",
        price: 899,
        originalPrice: 1699,
        rating: "4.5★",
        emoji: "🧘",
        description: "Premium yoga mat with non-slip surface, eco-friendly material."
    },
    {
        id: 11,
        name: "Camera",
        category: "Electronics",
        price: 24999,
        originalPrice: 34999,
        rating: "4.8★",
        emoji: "📷",
        description: "Professional DSLR camera with 24MP sensor and 4K video recording."
    },
    {
        id: 12,
        name: "Laptop Bag",
        category: "Fashion",
        price: 1499,
        originalPrice: 2499,
        rating: "4.4★",
        emoji: "👜",
        description: "Durable laptop bag with multiple compartments and ergonomic design."
    }
];

let cart = [];
let currentCategory = 'all';
let currentProductId = null;

// INITIALIZE
document.addEventListener('DOMContentLoaded', function() {
    displayProducts(products);
});

// DISPLAY PRODUCTS
function displayProducts(productsToDisplay) {
    const container = document.getElementById('productsContainer');
    container.innerHTML = '';

    productsToDisplay.forEach(product => {
        const productCard = document.createElement('div');
        productCard.className = 'product-card';
        productCard.onclick = () => openProductModal(product);

        const discount = Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100);

        productCard.innerHTML = `
            <div class="product-image">${product.emoji}</div>
            <div class="product-info">
                <div class="product-name">${product.name}</div>
                <div class="product-rating">${product.rating}</div>
                <div class="product-price">
                    ₹${product.price}
                    <span class="price-original">₹${product.originalPrice}</span>
                    <span class="price-discount">${discount}% OFF</span>
                </div>
                <button class="btn" onclick="event.stopPropagation(); addToCart(${product.id})">Add to Cart</button>
            </div>
        `;

        container.appendChild(productCard);
    });
}

// FILTER BY CATEGORY
function filterByCategory(category) {
    currentCategory = category;
    if (category === 'all') {
        displayProducts(products);
    } else {
        const filtered = products.filter(p => p.category === category);
        displayProducts(filtered);
    }
}

// SEARCH PRODUCTS
function searchProducts() {
    const searchTerm = document.getElementById('searchInput').value.toLowerCase();
    const filtered = products.filter(p => 
        p.name.toLowerCase().includes(searchTerm) || 
        p.category.toLowerCase().includes(searchTerm)
    );
    displayProducts(filtered);
}

// OPEN PRODUCT MODAL
function openProductModal(product) {
    currentProductId = product.id;
    document.getElementById('modalProductName').textContent = product.name;
    document.getElementById('modalProductNameDetail').textContent = product.name;
    document.getElementById('modalProductImage').textContent = product.emoji;
    document.getElementById('modalProductImage').style.fontSize = '100px';
    document.getElementById('modalProductRating').textContent = `⭐ ${product.rating}`;
    document.getElementById('modalProductPrice').textContent = `₹${product.price}`;
    document.getElementById('modalProductDescription').textContent = product.description;
    document.getElementById('quantityInput').value = 1;
    document.getElementById('productModal').classList.add('show');
}

// CLOSE MODAL
function closeModal() {
    document.getElementById('productModal').classList.remove('show');
}

// ADD TO CART FROM MODAL
document.addEventListener('DOMContentLoaded', function() {
    const modalAddBtn = document.getElementById('modalAddToCart');
    if (modalAddBtn) {
        modalAddBtn.onclick = function() {
            const quantity = parseInt(document.getElementById('quantityInput').value);
            addToCart(currentProductId, quantity);
            closeModal();
        };
    }
});

// ADD TO CART
function addToCart(productId, quantity = 1) {
    const product = products.find(p => p.id === productId);
    const existingItem = cart.find(item => item.id === productId);

    if (existingItem) {
        existingItem.quantity += quantity;
    } else {
        cart.push({
            ...product,
            quantity: quantity
        });
    }

    updateCart();
    showCartNotification();
}

// SHOW CART NOTIFICATION
function showCartNotification() {
    const cartCount = document.getElementById('cartCount');
    cartCount.style.transform = 'scale(1.3)';
    setTimeout(() => {
        cartCount.style.transform = 'scale(1)';
    }, 200);
}

// UPDATE CART
function updateCart() {
    const cartItemsContainer = document.getElementById('cartItemsContainer');
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    const totalPrice = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);

    document.getElementById('cartCount').textContent = totalItems;
    document.getElementById('cartTotal').textContent = totalPrice;

    if (cart.length === 0) {
        cartItemsContainer.innerHTML = `
            <div class="empty-cart">
                <div class="empty-cart-icon">🛒</div>
                <p>Your cart is empty</p>
            </div>
        `;
    } else {
        cartItemsContainer.innerHTML = cart.map(item => `
            <div class="cart-item">
                <div class="cart-item-details">
                    <div class="cart-item-name">${item.name}</div>
                    <div class="cart-item-price">₹${item.price} × ${item.quantity}</div>
                </div>
                <div class="cart-item-qty">
                    <button onclick="updateQuantity(${item.id}, -1)">−</button>
                    <span>${item.quantity}</span>
                    <button onclick="updateQuantity(${item.id}, 1)">+</button>
                </div>
                <button class="remove-item" onclick="removeFromCart(${item.id})">🗑</button>
            </div>
        `).join('');
    }
}

// UPDATE QUANTITY
function updateQuantity(productId, change) {
    const item = cart.find(item => item.id === productId);
    if (item) {
        item.quantity += change;
        if (item.quantity <= 0) {
            removeFromCart(productId);
        } else {
            updateCart();
        }
    }
}

// REMOVE FROM CART
function removeFromCart(productId) {
    cart = cart.filter(item => item.id !== productId);
    updateCart();
}

// OPEN CART
function openCart(event) {
    event.preventDefault();
    document.getElementById('cartSidebar').classList.add('open');
}

// CLOSE CART
function closeCart() {
    document.getElementById('cartSidebar').classList.remove('open');
}

// SEARCH ON ENTER
document.addEventListener('DOMContentLoaded', function() {
    const searchInput = document.getElementById('searchInput');
    if (searchInput) {
        searchInput.addEventListener('keypress', function(event) {
            if (event.key === 'Enter') {
                searchProducts();
            }
        });
    }
});

// CLOSE CART ON OUTSIDE CLICK
document.addEventListener('click', function(event) {
    const cartSidebar = document.getElementById('cartSidebar');
    const cartIcon = event.target.closest('[onclick*="openCart"]');
    if (!cartSidebar.contains(event.target) && !cartIcon) {
        closeCart();
    }
});