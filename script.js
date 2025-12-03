 // PRODUCT LIST WITH IMAGES (default seed)
 const DEFAULT_PRODUCTS = [
    // ===== MEN =====
    { name: "Men Casual Shirt", price: 1500, category: "Men", image: "images/men1.jpg" },
    { name: "Men Formal Shirt", price: 2200, category: "Men", image: "images/men2.jpg" },
    { name: "Men Printed Shirt", price: 1600, category: "Men", image: "images/men5.jpg" },
{ name: "men jeans", price: 1600, category: "Men", image: "WhatsApp Image 2025-12-01 at 21.42.00_51c7b4a2.jpg" },
{ name: "Men Polo Shirt", price: 1800, category: "Men", image: "images/men3.jpg" },
    { name: "Men Slim Fit Shirt", price: 2000, category: "Men", image: "images/men4.jpg" },
    { name: "Men Printed Shirt", price: 1600, category: "Men", image: "images/men5.jpg" },

    // ===== WOMEN =====
    { name: "Women Summer Dress", price: 2500, category: "Women", image: "images/women1.jpg" },
    { name: "Women Evening Dress", price: 3000, category: "Women", image: "images/women2.jpg" },
    { name: "Women Casual Top", price: 1500, category: "Women", image: "images/women3.jpg" },
    { name: "Women Blouse", price: 1800, category: "Women", image: "images/women4.jpg" },
    { name: "Women Skirt", price: 2000, category: "Women", image: "images/women5.jpg" },

    // ===== SHORTS =====
    { name: "Men Casual Shorts", price: 1200, category: "Shorts", image: "images/shorts1.jpg" },
    { name: "Women Denim Shorts", price: 1400, category: "Shorts", image: "images/shorts2.jpg" },
    { name: "Sports Shorts", price: 1300, category: "Shorts", image: "images/shorts3.jpg" },
    { name: "Cotton Shorts", price: 1100, category: "Shorts", image: "images/shorts4.jpg" },
    { name: "Beach Shorts", price: 1000, category: "Shorts", image: "images/shorts5.jpg" },

    // ===== T-SHIRTS =====
    { name: "Men T-Shirt", price: 1200, category: "T-Shirts", image: "images/tshirt1.jpg" },
    { name: "Women Printed T-Shirt", price: 1400, category: "T-Shirts", image: "images/tshirt2.jpg" },
    { name: "Unisex Cotton T-Shirt", price: 1300, category: "T-Shirts", image: "images/tshirt3.jpg" },
    { name: "Sports T-Shirt", price: 1500, category: "T-Shirts", image: "images/tshirt4.jpg" },
    { name: "Graphic T-Shirt", price: 1600, category: "T-Shirts", image: "images/tshirt5.jpg" },

    // ===== SWEATPANTS =====
    { name: "Men Sweatpants", price: 1600, category: "Sweatpants", image: "images/sweatpants1.jpg" },
    { name: "Women Sweatpants", price: 1700, category: "Sweatpants", image: "images/sweatpants2.jpg" },
    { name: "Casual Sweatpants", price: 1500, category: "Sweatpants", image: "images/sweatpants3.jpg" },
    { name: "Fitness Sweatpants", price: 1800, category: "Sweatpants", image: "images/sweatpants4.jpg" },
    { name: "Jogger Sweatpants", price: 1900, category: "Sweatpants", image: "images/sweatpants5.jpg" },

    // ===== SHOES =====
    { name: "Men Running Shoes", price: 3000, category: "Shoes", image: "images/shoes1.jpg" },
    { name: "Women Sneakers", price: 3500, category: "Shoes", image: "images/shoes2.jpg" },
    { name: "Casual Shoes", price: 2800, category: "Shoes", image: "images/shoes3.jpg" },
    { name: "Sports Shoes", price: 3200, category: "Shoes", image: "images/shoes4.jpg" },
    { name: "Formal Shoes", price: 4000, category: "Shoes", image: "images/shoes5.jpg" },

    // ===== DRESS =====
    { name: "Women Summer Dress", price: 2500, category: "Dress", image: "WhatsApp Image 2025-12-01 at 21.42.00_07dfb267.jpg" },
    { name: "Evening Dress", price: 3000, category: "Dress", image: "images/dress2.jpg" },
    { name: "Casual Dress", price: 2000, category: "Dress", image: "images/dress3.jpg" },
    { name: "Party Dress", price: 3500, category: "Dress", image: "images/dress4.jpg" },
    { name: "Cocktail Dress", price: 4000, category: "Dress", image: "images/dress5.jpg" },

    // ===== TOPS =====
    { name: "Women Casual Top", price: 1500, category: "Tops", image: "images/tops1.jpg" },
    { name: "Hoodie Jacket", price: 1800, category: "Tops", image: "images/hoodie1.jpg" },
    { name: "Fashion Blouse", price: 1600, category: "Tops", image: "images/tops2.jpg" },
    { name: "Crop Top", price: 1400, category: "Tops", image: "images/tops3.jpg" },
    { name: "Winter Top", price: 2000, category: "Tops", image: "images/tops4.jpg" },

    // ===== FOOTWEAR =====
    { name: "Men Sneakers", price: 3500, category: "Footwear", image: "images/footwear1.jpg" },
    { name: "Women Sneakers", price: 3600, category: "Footwear", image: "images/footwear2.jpg" },
    { name: "Men Running Shoes", price: 3000, category: "Footwear", image: "images/footwear3.jpg" },
    { name: "Women Casual Shoes", price: 3200, category: "Footwear", image: "images/footwear4.jpg" },
    { name: "Men Sandals", price: 1500, category: "Footwear", image: "images/footwear5.jpg" },

    // ===== ACCESSORIES =====
    { name: "Leather Belt", price: 800, category: "Accessories", image: "images/accessory1.jpg" },
    { name: "Sunglasses", price: 1200, category: "Accessories", image: "images/accessory2.jpg" },
    { name: "Baseball Cap", price: 600, category: "Accessories", image: "images/accessory3.jpg" },
    { name: "Backpack", price: 2200, category: "Accessories", image: "images/accessory4.jpg" },
    { name: "Handbag", price: 3000, category: "Accessories", image: "images/accessory5.jpg" },

    // ===== SPORTSWEAR =====
    { name: "Gym Shorts", price: 1200, category: "Sportswear", image: "images/sports1.jpg" },
    { name: "Yoga Pants", price: 1800, category: "Sportswear", image: "images/sports2.jpg" },
    { name: "Sports T-Shirt", price: 1400, category: "Sportswear", image: "images/sports3.jpg" },
    { name: "Tank Top", price: 1300, category: "Sportswear", image: "images/sports4.jpg" },
    { name: "Running Jacket", price: 2200, category: "Sportswear", image: "images/sports5.jpg" },

    // ===== OUTERWEAR =====
    { name: "Men Jacket", price: 3000, category: "Outerwear", image: "images/outerwear1.jpg" },
    { name: "Women Jacket", price: 3200, category: "Outerwear", image: "images/outerwear2.jpg" },
    { name: "Men Coat", price: 4000, category: "Outerwear", image: "images/outerwear3.jpg" },
    { name: "Women Coat", price: 4200, category: "Outerwear", image: "images/outerwear4.jpg" },
    { name: "Hoodie", price: 1800, category: "Outerwear", image: "images/outerwear5.jpg" },

    // ===== UNDERWEAR =====
    { name: "Women Bra", price: 900, category: "Underwear", image: "images/underwear1.jpg" },
    { name: "Women Panties", price: 600, category: "Underwear", image: "images/underwear2.jpg" },
    { name: "Men Boxer Shorts", price: 800, category: "Underwear", image: "images/underwear3.jpg" },
    { name: "Men Briefs", price: 900, category: "Underwear", image: "images/underwear4.jpg" },
    { name: "Women Lingerie Set", price: 2500, category: "Underwear", image: "images/underwear5.jpg" },

    // ===== OTHERS =====
    { name: "Umbrella", price: 1200, category: "Others", image: "images/others1.jpg" },
    { name: "Face Mask", price: 500, category: "Others", image: "images/others2.jpg" },
    { name: "Water Bottle", price: 800, category: "Others", image: "images/others3.jpg" },
    { name: "Notebook", price: 600, category: "Others", image: "images/others4.jpg" },
    { name: "Keychain", price: 300, category: "Others", image: "images/others5.jpg" }
];

// storage key used for persisted products (admin edits)
const PRODUCT_STORAGE_KEY = 'products_v1';

// hero storage for the homepage hero component
const HERO_STORAGE_KEY = 'hero_v1';

const DEFAULT_HERO = {
    title: 'Discover great deals\nbevery day at Hawa Dennis',
    subtitle: 'Quality fashion and accessories at affordable prices — fast delivery, easy returns.',
    image: 'WhatsApp Image 2025-12-01 at 21.42.01_c32f26da.jpg'
};

function loadHeroFromStorage() {
    try {
        const raw = localStorage.getItem(HERO_STORAGE_KEY);
        if (!raw) return Object.assign({}, DEFAULT_HERO);
        const parsed = JSON.parse(raw);
        return Object.assign({}, DEFAULT_HERO, parsed || {});
    } catch (e) { return Object.assign({}, DEFAULT_HERO); }
}

function saveHeroToStorage(hero) {
    try { localStorage.setItem(HERO_STORAGE_KEY, JSON.stringify(hero)); } catch (e) { /* ignore */ }
    // notify other windows via storage event (happens automatically on setItem)
}

function applyHeroToPage() {
    const hero = loadHeroFromStorage();
    try {
        const t = document.getElementById('hero-title');
        const s = document.getElementById('hero-sub');
        const img = document.getElementById('hero-image');
        if (t) t.innerHTML = hero.title ? hero.title.replace(/\n/g, '<br>') : '';
        if (s) s.textContent = hero.subtitle || '';
        if (img && hero.image) img.src = hero.image;
    } catch (e) { /* ignore */ }
}

// auto-apply hero on load for any page
try { applyHeroToPage(); } catch (e) { /* harmless if elements missing */ }

// keep hero in sync across tabs
window.addEventListener('storage', (e) => {
    if (e.key === HERO_STORAGE_KEY) applyHeroToPage();
});

// load products from storage or fall back to defaults
function loadProductsFromStorage() {
    try {
        const raw = localStorage.getItem(PRODUCT_STORAGE_KEY);
        if (!raw) return DEFAULT_PRODUCTS.slice();
        const saved = JSON.parse(raw);
        // if saved is an array with entries, return it
        if (Array.isArray(saved) && saved.length) return saved;
    } catch (e) {
        // ignore parse errors
    }
    return DEFAULT_PRODUCTS.slice();
}

function saveProductsToStorage(list) {
    try {
        localStorage.setItem(PRODUCT_STORAGE_KEY, JSON.stringify(list));
    } catch (e) {}
}

// start with either persisted products or defaults
let products = loadProductsFromStorage();


const container = document.getElementById("product-list");

// ensure every product has a unique id (so we can reliably add to cart)
products.forEach((p, i) => {
    if (!p.id) p.id = i + 1;
    // default stock for any product without explicit stock
    if (typeof p.stock === 'undefined') p.stock = 30;
});

// admin helpers
function nextProductId() {
    const max = products.reduce((m, p) => Math.max(m, p.id || 0), 0);
    return max + 1;
}

function addProductFromAdmin(payload) {
    const p = Object.assign({}, payload);
    if (!p.name) return;
    p.id = nextProductId();
    if (typeof p.stock === 'undefined') p.stock = 30;
    if (!p.image) p.image = 'https://via.placeholder.com/420x320?text=Product';
    products.push(p);
    saveProductsToStorage(products);
    // refresh UI
    renderCart();
    if (container) applyFilters();
    showToast(`${p.name} added`);
        if (typeof window.renderAdminList === 'function') window.renderAdminList();
}

function deleteProduct(id) {
    const idx = products.findIndex(p => p.id === id);
    if (idx === -1) return;
    if (!confirm('Delete this product?')) return;
    products.splice(idx, 1);
    saveProductsToStorage(products);
    // also remove product line from cart if present
    cart = cart.filter(it => it.id !== id);
    saveCart();
    renderCart();
    if (container) applyFilters();
    if (typeof window.renderAdminList === 'function') window.renderAdminList();
}

function editProduct(id) {
    const p = products.find(x => x.id === id);
    if (!p) return;
    // if we're on the admin page and the admin form exists, prefill the form for inline edit
    const adminForm = document.getElementById('admin-form');
    if (adminForm) {
        adminForm.setAttribute('data-edit-id', String(id));
        document.getElementById('p-name').value = p.name || '';
        document.getElementById('p-price').value = p.price || 0;
        document.getElementById('p-category').value = p.category || '';
        // highlight matching pill if admin category pills exist
        try {
            const list = document.getElementById('p-category-list-top') || document.getElementById('p-category-list');
            if (list && p.category) {
                const target = Array.from(list.children).find(ch => ch.textContent && ch.textContent.trim() === p.category.trim());
                if (target) {
                    Array.from(list.children).forEach(ch => { ch.style.boxShadow = 'none'; ch.style.opacity = '1'; });
                    target.style.boxShadow = 'inset 0 0 0 2px rgba(255,255,255,0.08), 0 4px 10px rgba(0,0,0,0.12)';
                    target.style.opacity = '0.95';
                }
            }
        } catch (e) { /* ignore */ }
        document.getElementById('p-image').value = p.image || '';
        document.getElementById('p-stock').value = p.stock || 30;
        // show preview
        const preview = document.getElementById('image-preview');
        const img = document.getElementById('image-preview-img');
        if (p.image) { img.src = p.image; preview.style.display = 'block'; } else { img.src = ''; preview.style.display = 'none'; }
        document.getElementById('cancel-edit').style.display = 'inline-block';
        document.getElementById('add-product').textContent = 'Save changes';
        // clear any file input selection
        const fileIn = document.getElementById('p-image-file'); if (fileIn) fileIn.value = '';
        return;
    }

    // fallback: prompt-based edit (non-admin pages)
    const name = prompt('Product name', p.name) || p.name;
    const price = parseFloat(prompt('Price (Ksh)', p.price) || p.price) || p.price;
    const category = prompt('Category', p.category || '') || p.category;
    const image = prompt('Image URL (relative or absolute)', p.image || '') || p.image;
    const stock = parseInt(prompt('Stock', p.stock || 30), 10) || p.stock;
    p.name = name; p.price = price; p.category = category; p.image = image; p.stock = stock;
    saveProductsToStorage(products);
    renderCart();
    if (container) applyFilters();
    if (typeof window.renderAdminList === 'function') window.renderAdminList();
}

function resetProductsToDefaults() {
    products = DEFAULT_PRODUCTS.slice();
    // ensure ids/stock
    products.forEach((p, i) => { if (!p.id) p.id = i + 1; if (typeof p.stock === 'undefined') p.stock = 30; });
    saveProductsToStorage(products);
    renderCart();
    if (container) applyFilters();
    showToast('Product catalog reset to defaults');
}

// helper: available stock = product stock minus qty already in the cart
function getAvailableStock(productId) {
    const prod = products.find(p => p.id === productId);
    if (!prod) return 0;
    const inCartQty = cart.reduce((sum, it) => (it.id === productId ? sum + it.qty : sum), 0);
    return Math.max(0, (prod.stock || 0) - inCartQty);
}

let currentSort = 'default';

// Active filters
let currentCategory = 'All';
let currentSearch = '';

// Show products
function displayProducts(list) {
    container.innerHTML = "";
    if (!list.length) {
        container.innerHTML = '<div class="no-results">No products found</div>';
        return;
    }
    list.forEach(p => {
        // simple deterministic rating for display (3..5)
        const rating = 3 + (p.id % 3);
        const stars = '★'.repeat(rating) + '☆'.repeat(5 - rating);
        const available = getAvailableStock(p.id);
        const stockText = available <= 0 ? 'Out of stock' : `${available} remaining`;
        container.innerHTML += `
            <div class="product-card" onclick="openProduct(${p.id})" role="button" tabindex="0">
                <img src="${p.image}" alt="${p.name}">
                <div class="product-name">${p.name}</div>
                <div class="product-meta">
                    <div class="product-price">Ksh ${p.price}</div>
                    <div class="product-rating">${stars}</div>
                </div>
                <div class="stock-info ${available<=0 ? 'out' : (available<=5 ? 'low' : '')}">${stockText}</div>
                        <div class="product-actions">
                            <button class="add-btn" onclick="addToCartFromCard(event, ${p.id})" ${available<=0 ? 'disabled': ''}>Add to Cart</button>
                            <button class="view-btn" onclick="(event.stopPropagation(), window.location.href='product.html?id=${p.id}')">View</button>
                            ${ (new URLSearchParams(window.location.search).get('admin') === '1') ? `<button class='view-btn' onclick="(event.stopPropagation(), window.open('admin.html?edit=${p.id}','_blank'))">Edit</button>` : '' }
                        </div>
            </div>
        `;
    });
}

// CART state
let cart = [];

function loadCart() {
    try {
        const raw = localStorage.getItem('cart_v1');
        cart = raw ? JSON.parse(raw) : [];
        // normalize older cart entries that didn't include product id
        cart = cart.map(item => {
            if (!item.id) {
                // try to find matching product by name & price
                const found = products.find(p => p.name === item.name && p.price === item.price);
                if (found) return { id: found.id, name: found.name, price: found.price, qty: item.qty || 1 };
            }
            return item;
        });
    } catch (e) {
        cart = [];
    }
}

function saveCart() {
    localStorage.setItem('cart_v1', JSON.stringify(cart));
}

function addToCart(productId) {
    const prod = products.find(x => x.id === productId);
    if (!prod) return;

    // check available stock vs current quantity in cart
    const available = getAvailableStock(productId);
    if (available <= 0) { showToast('This item is out of stock'); return; }

    // if item exists increase qty, otherwise push new
    const found = cart.find(i => i.id === prod.id || (i.name === prod.name && i.price === prod.price));
    if (found) {
        if (found.qty < prod.stock) {
            // ensure we don't exceed available stock
            if (getAvailableStock(productId) <= 0) { showToast('Not enough stock left'); return; }
            found.qty += 1;
        } else {
            showToast('Not enough stock left');
            return;
        }
    } else {
        cart.push({ id: prod.id, name: prod.name, price: prod.price, qty: 1 });
    }

    saveCart();
    renderCart();
    if (container) applyFilters();
    showToast(`${prod.name} added to cart`);
}

// handler used from product cards to stop click propagation and add to cart
function addToCartFromCard(e, productId) {
    if (e && typeof e.stopPropagation === 'function') e.stopPropagation();
    addToCart(productId);
}

// open a product — if on product page, render in place, otherwise navigate
function openProduct(productId) {
    const isProductPage = window.location.pathname && window.location.pathname.toLowerCase().includes('product.html');
    if (isProductPage && typeof window.openProductInPlace === 'function') {
        window.openProductInPlace(productId);
    } else {
        window.location.href = `product.html?id=${productId}`;
    }
}

function removeFromCart(index) {
    cart.splice(index, 1);
    saveCart();
    renderCart();
    if (container) applyFilters();
}

function changeQty(index, delta) {
    const item = cart[index];
    if (!item) return;
    // when increasing quantity, check stock
    if (delta > 0) {
        const avail = getAvailableStock(item.id);
        if (avail <= 0) { showToast('No more stock'); return; }
    }
    item.qty += delta;
    if (item.qty <= 0) {
        cart.splice(index, 1);
    }
    saveCart();
    renderCart();
    if (container) applyFilters();
}

function cartTotal() {
    return cart.reduce((s, it) => s + it.price * it.qty, 0);
}

function renderCart() {
    const list = document.getElementById('cart-list');
    const totalEl = document.getElementById('cart-total');
    if (list) list.innerHTML = '';

    if (!cart.length) {
        if (list) list.innerHTML = '<div class="cart-empty">Cart is empty</div>';
        if (totalEl) totalEl.textContent = '0';
        // still update count in header
        const countEl2 = document.getElementById('cart-count');
        if (countEl2) countEl2.textContent = '0';
        return;
    }

    cart.forEach((it, idx) => {
        // try to find product metadata if we have id
        const meta = products.find(p => p.id === it.id);
        const thumb = meta ? meta.image : null;
        const el = document.createElement('div');
        el.className = 'cart-item';
        el.innerHTML = `
            <div class="cart-item-row">
                <div class="mini-thumb" onclick="showProductFromCart(event, ${idx})" role="button" tabindex="0" title="Open ${it.name}">${thumb ? `<img src="${thumb}" alt="${it.name}">` : ''}</div>
                <div class="cart-item-body">
                    <div class="cart-item-name"><a href="#" onclick="showProductFromCart(event, ${idx})">${it.name}</a></div>
                    <div class="cart-item-controls">
                        <button onclick="changeQty(${idx}, -1)">-</button>
                        <span class="qty">${it.qty}</span>
                        <button onclick="changeQty(${idx}, 1)">+</button>
                        <div class="cart-item-price">Ksh ${it.price * it.qty}</div>
                        <button class="remove" onclick="removeFromCart(${idx})">Remove</button>
                    </div>
                </div>
            </div>
        `;
        list.appendChild(el);
    });

    if (totalEl) totalEl.textContent = cartTotal();

    // update cart count in top bar (total qty)
    const countEl = document.getElementById('cart-count');
    if (countEl) {
        const totalQty = cart.reduce((s, it) => s + it.qty, 0);
        countEl.textContent = totalQty;
    }
    // update product page stock UI (if present)
    if (typeof updatePageStockUI === 'function') updatePageStockUI();
}

// Show product quick-view from mini-cart; idx is index in cart
function showProductFromCart(evt, idx) {
    evt.preventDefault();
    const it = cart[idx];
    if (!it) return;
    // if cart item has product id, open modal for that id - otherwise try to find by name
    let pid = it.id;
    if (!pid) {
        const p = products.find(x => x.name === it.name && x.price === it.price);
        pid = p ? p.id : null;
    }
    if (pid) {
        // if we're already on product page and there's an in-place loader available, use it
        const isProductPage = window.location.pathname && window.location.pathname.toLowerCase().includes('product.html');
        if (isProductPage && typeof window.openProductInPlace === 'function') {
            window.openProductInPlace(pid);
            return;
        }

        window.location.href = `product.html?id=${pid}`;
    }
    // keep mini-cart open — user may add quantity from modal
}

function clearCart() {
    cart = [];
    saveCart();
    renderCart();
    if (container) applyFilters();
}

function checkout() {
    if (!cart.length) {
        alert('Your cart is empty. Add items before checking out.');
        return;
    }

    // simple demo checkout flow
    const total = cartTotal();
    if (confirm(`Proceed to checkout? Total: Ksh ${total}`)) {
        // in a real app we would send this to a server — here we just clear the cart and show a message
        cart = [];
        saveCart();
        renderCart();
        if (container) applyFilters();
        showToast('Thanks! Your order has been placed (demo).');
        // close mini cart if open
        const mini = document.getElementById('mini-cart');
        if (mini) mini.setAttribute('aria-hidden', 'true');
        const toggle = document.getElementById('cart-toggle');
        if (toggle) toggle.setAttribute('aria-expanded', 'false');
        // also remove mobile open state (if present)
        document.body.classList.remove('mini-cart-open');
    }
}

// toggle mini cart dropdown in header
function toggleMiniCart() {
    const mini = document.getElementById('mini-cart');
    const toggle = document.getElementById('cart-toggle');
    if (!mini || !toggle) return;
    const open = mini.getAttribute('aria-hidden') === 'false';
    if (open) {
        mini.setAttribute('aria-hidden', 'true');
        toggle.setAttribute('aria-expanded', 'false');
        // remove mobile open state
        document.body.classList.remove('mini-cart-open');
    } else {
        mini.setAttribute('aria-hidden', 'false');
        toggle.setAttribute('aria-expanded', 'true');
        // also ensure the cart list is rendered and scrolled
        renderCart();
        setTimeout(() => { const c = document.getElementById('cart-list'); if (c) c.scrollTop = 0; }, 60);
        // on mobile/tablet, prevent background scroll while mini-cart is open
        if (window.matchMedia('(max-width: 900px)').matches) {
            document.body.classList.add('mini-cart-open');
        }
    }
}

// close mini-cart when clicking outside
document.addEventListener('click', (e) => {
    const mini = document.getElementById('mini-cart');
    const toggle = document.getElementById('cart-toggle');
    if (!mini || !toggle) return;
    const isOpen = mini.getAttribute('aria-hidden') === 'false';
    if (!isOpen) return;
    // if click is inside mini or toggle — ignore
    if (mini.contains(e.target) || toggle.contains(e.target)) return;
    mini.setAttribute('aria-hidden', 'true');
    toggle.setAttribute('aria-expanded', 'false');
    // remove any locked scroll state
    document.body.classList.remove('mini-cart-open');
});

function showToast(message, duration = 2200) {
    const t = document.getElementById('toast');
    if (!t) return;
    t.textContent = message;
    t.classList.add('show');
    setTimeout(() => t.classList.remove('show'), duration);
}

// send product-specific WhatsApp message (product page or anywhere)
function contactWhatsAppForProduct(productId) {
    const p = products.find(x => x.id === productId);
    const phone = '254715656004'; // international format without plus
    let text = 'Hello, I would like to ask about this product';
    if (p) {
        // build a proper absolute product URL so WhatsApp will show a clickable link
        const productUrl = new URL(`product.html?id=${p.id}`, location.origin).href;
        text = `Hello, I'm interested in ${p.name} - ${productUrl}`;
    }
    const url = `https://wa.me/${phone}?text=` + encodeURIComponent(text);
    window.open(url, '_blank', 'noopener');
}

// open generic chat (header link already opens WA directly, but helper available)
function contactWhatsAppGeneral() {
    const phone = '254715656004';
    window.open(`https://wa.me/${phone}`, '_blank', 'noopener');
}

// Determine a product id if the user is currently viewing one
function getCurrentViewedProductId() {
    // priority: quick-view modal -> product page URL / history
    if (typeof modalCurrentId !== 'undefined' && modalCurrentId) return modalCurrentId;

    try {
        // check history state
        if (history.state && history.state.id) return history.state.id;
        // fallback to url query
        const search = new URLSearchParams(window.location.search);
        const idStr = search.get('id');
        if (idStr) return parseInt(idStr, 10);
    } catch (e) { /* ignore */ }

    return null;
}

// header/context-aware WhatsApp button — if viewing a product, open product chat with details
function contactWhatsAppAuto() {
    const pid = getCurrentViewedProductId();
    if (pid) return contactWhatsAppForProduct(pid);
    return contactWhatsAppGeneral();
}

// Contact popover toggle + helpers
function toggleContactPopover() {
    const pop = document.getElementById('contact-popover');
    if (!pop) return;
    const open = pop.getAttribute('aria-hidden') === 'false';
    pop.setAttribute('aria-hidden', open ? 'true' : 'false');
}

// copy phone or whatsapp number to clipboard
function copyContact(type, btnEl) {
    const phone = '0715656004';
    let text = phone;
    if (type === 'whatsapp') text = `WhatsApp: ${phone}`;
    try {
        navigator.clipboard.writeText(text).then(() => {
            showToast('Copied to clipboard');
            // show quick visual feedback on the button
            if (btnEl && btnEl.classList) {
                btnEl.classList.add('copy-ok');
                const orig = btnEl.textContent;
                btnEl.textContent = 'Copied';
                setTimeout(() => {
                    btnEl.classList.remove('copy-ok');
                    btnEl.textContent = orig;
                }, 1400);
            }
        });
    } catch (e) {
        // fallback: prompt
        window.prompt('Copy contact', text);
    }
}

// close popover when clicking outside
document.addEventListener('click', (e) => {
    const pop = document.getElementById('contact-popover');
    if (!pop) return;
    const isOpen = pop.getAttribute('aria-hidden') === 'false';
    if (!isOpen) return;
    // if click inside popover or on any contact-link, ignore
    if (pop.contains(e.target) || (e.target.closest && e.target.closest('.contact-link'))) return;
    pop.setAttribute('aria-hidden', 'true');
});

// Set the product main image (used on product page)
function setProductMainImage(url) {
    const main = document.getElementById('main-img');
    if (main) main.src = url;
    // update active thumb highlight
    const thumbs = document.querySelectorAll('.thumb');
    thumbs.forEach(t => {
        if (t.getAttribute('data-src') === url) t.classList.add('active'); else t.classList.remove('active');
    });
}

// Add multiple items to cart at once
function addMultipleToCart(productId, qty) {
    qty = parseInt(qty || 1, 10) || 1;
    // add up to available stock in a single operation
    const available = getAvailableStock(productId);
    const toAdd = Math.min(qty, available);
    if (toAdd <= 0) { showToast('This item is out of stock'); return; }

    const prod = products.find(x => x.id === productId);
    if (!prod) return;

    const found = cart.find(i => i.id === prod.id);
    if (found) {
        found.qty = Math.min(prod.stock, found.qty + toAdd);
    } else {
        cart.push({ id: prod.id, name: prod.name, price: prod.price, qty: toAdd });
    }

    saveCart();
    renderCart();
    if (container) applyFilters();
    showToast(`Added ${toAdd} item${toAdd>1?'s':''}`);
}

// update product page stock UI if visible
function updatePageStockUI() {
    try {
        const pid = getCurrentViewedProductId();
        if (!pid) return;
        const pageStockEl = document.getElementById('page-stock');
        if (pageStockEl) pageStockEl.textContent = getAvailableStock(pid);
        // update the product page add button availability
        const addBtn = document.querySelector('#product-detail .add-btn');
        if (addBtn) addBtn.disabled = getAvailableStock(pid) <= 0;
    } catch (e) { /* ignore */ }
}

// small helper to modify quantity inputs by id
function modQty(delta, inputId) {
    const el = document.getElementById(inputId);
    if (!el) return;
    let v = parseInt(el.value || '1', 10) + delta;
    if (v < 1) v = 1;
    el.value = v;
}

// Initial display
loadCart();
renderCart();
// only run product rendering/filters on pages that have a product-list container
if (container) applyFilters();

// if storefront opened with ?admin=1 show quick admin hints (category-edit icons)
try {
    const qs = new URLSearchParams(location.search);
    if (qs.get('admin') === '1') {
        const header = document.querySelector('.site-header');
        if (header) header.classList.add('admin-mode');
    }
} catch (e) { /* ignore */ }

// keep multiple tabs/windows in sync when an admin edits products
window.addEventListener('storage', (e) => {
    if (e.key === PRODUCT_STORAGE_KEY) {
        products = loadProductsFromStorage();
        // re-run filters and refresh cart UI where applicable
        if (container) applyFilters();
        renderCart();
    }
});

function sortProducts(value) {
    currentSort = value;
    applyFilters();
}

// Mobile navigation toggle
function toggleMobileNav() {
    const header = document.querySelector('.site-header');
    if (!header) return;
    header.classList.toggle('nav-open');
}

// --- Quick view modal functions ---
let modalCurrentId = null;
function showProductModal(productId) {
    const p = products.find(x => x.id === productId);
    if (!p) return;
    modalCurrentId = productId;

    const modal = document.getElementById('quick-view');
    modal.setAttribute('aria-hidden', 'false');
    // lock background scroll while modal is open
    document.body.classList.add('modal-open');

    document.getElementById('modal-image').src = p.image || 'https://via.placeholder.com/360x320?text=Product';
    document.getElementById('modal-image').alt = p.name;
    document.getElementById('modal-title').textContent = p.name;
    document.getElementById('modal-category').textContent = p.category || '';
    document.getElementById('modal-price').textContent = p.price;
    document.getElementById('modal-desc').textContent = p.description || 'Nice product from Hawa Dennis — available in multiple sizes and colors.';

    // reset qty
    const qty = document.getElementById('modal-qty');
    if (qty) qty.value = 1;

    // trap focus lightly by focusing dialog first focusable
    setTimeout(() => {
        const closeBtn = document.querySelector('.modal-close');
        if (closeBtn) closeBtn.focus();
    }, 50);
}

function closeProductModal() {
    const modal = document.getElementById('quick-view');
    if (!modal) return;
    modal.setAttribute('aria-hidden', 'true');
    modalCurrentId = null;

    // restore page scroll
    document.body.classList.remove('modal-open');
}

function modalChangeQty(delta) {
    const el = document.getElementById('modal-qty');
    if (!el) return;
    let v = parseInt(el.value || '1', 10) + delta;
    if (v < 1) v = 1;
    el.value = v;
}

function modalAddToCart() {
    const qty = parseInt(document.getElementById('modal-qty').value || '1', 10);
    if (!modalCurrentId) return;

    const prod = products.find(x => x.id === modalCurrentId);
    if (!prod) return;

    // add multiple qty with stock checks
    addMultipleToCart(prod.id, qty);
    // keep the modal open briefly then close
    setTimeout(closeProductModal, 450);
}

// close modal on Escape as well
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
        const modal = document.getElementById('quick-view');
        if (modal && modal.getAttribute('aria-hidden') === 'false') closeProductModal();
    }
});

// close mobile nav with Escape key
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
        const header = document.querySelector('.site-header');
        if (header && header.classList.contains('nav-open')) header.classList.remove('nav-open');
    }
});

// FILTER BY CATEGORY
function filterCategory(category) {
    currentCategory = category;
    applyFilters();
}

function searchProducts() {
    const q = document.getElementById('search-bar').value || '';
    currentSearch = q.trim().toLowerCase();
    applyFilters();
}

function applyFilters() {
    let filtered = products.slice();

    if (currentCategory && currentCategory !== 'All') {
        filtered = filtered.filter(p => p.category === currentCategory);
    }

    if (currentSearch) {
        filtered = filtered.filter(p => p.name.toLowerCase().includes(currentSearch) || (p.category && p.category.toLowerCase().includes(currentSearch)) );
    }

    // apply sorting
    if (currentSort === 'price-low') filtered.sort((a,b) => a.price - b.price);
    if (currentSort === 'price-high') filtered.sort((a,b) => b.price - a.price);

    displayProducts(filtered);
}

// --- User account API helpers (talk to demo server) ---
const API_BASE = (window.__API_BASE__ || 'http://localhost:4000') + '/api';

function getUserToken() {
    return localStorage.getItem('user_token') || null;
}

function setUserToken(token) {
    if (token) localStorage.setItem('user_token', token); else localStorage.removeItem('user_token');
}

async function registerUser(email, password, name) {
    const res = await fetch(`${API_BASE}/users/register`, { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ email, password, name }) });
    if (!res.ok) throw new Error((await res.json()).error || 'Registration failed');
    const json = await res.json();
    // Don't set token yet — user must verify email first
    return json;
}

async function loginUser(email, password) {
    const res = await fetch(`${API_BASE}/users/login`, { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ email, password }) });
    if (!res.ok) throw new Error((await res.json()).error || 'Login failed');
    const json = await res.json();
    setUserToken(json.token);
    return json.user;
}

async function getCurrentUserFromServer() {
    const token = getUserToken();
    if (!token) return null;
    const res = await fetch(`${API_BASE}/users/me`, { headers: { Authorization: `Bearer ${token}` } });
    if (!res.ok) { setUserToken(null); return null; }
    const json = await res.json();
    return json.user;
}

// require login before critical actions (checkout)
async function requireUserForCheckout() {
    const user = await getCurrentUserFromServer();
    if (!user) {
        // redirect to a user-facing auth page; preserve next
        const next = encodeURIComponent(location.pathname + location.search);
        window.location.href = `user-auth.html?next=${next}`;
        throw new Error('redirecting to user-auth');
    }
    return user;
}

// create order via API (requires user token)
async function createOrderOnServer(items, total) {
    const token = getUserToken();
    if (!token) throw new Error('Not authenticated');
    const res = await fetch(`${API_BASE}/orders`, { method: 'POST', headers: { 'content-type': 'application/json', Authorization: `Bearer ${token}` }, body: JSON.stringify({ items, total }) });
    if (!res.ok) throw new Error((await res.json()).error || 'Order failed');
    return await res.json();
}

// password reset helpers
async function requestPasswordReset(email) {
    const res = await fetch(`${API_BASE}/users/forgot-password`, { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ email }) });
    if (!res.ok) throw new Error((await res.json()).error || 'Request failed');
    return await res.json();
}

async function verifyResetToken(token) {
    const res = await fetch(`${API_BASE}/users/reset-password/${token}`);
    if (!res.ok) throw new Error((await res.json()).error || 'Token invalid');
    return await res.json();
}

async function resetPasswordWithToken(token, newPassword) {
    const res = await fetch(`${API_BASE}/users/reset-password/${token}`, { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ password: newPassword }) });
    if (!res.ok) throw new Error((await res.json()).error || 'Reset failed');
    return await res.json();
}

// email verification helpers
async function verifyEmail(token) {
    const res = await fetch(`${API_BASE}/users/verify/${token}`, { method: 'POST', headers: { 'content-type': 'application/json' } });
    if (!res.ok) throw new Error((await res.json()).error || 'Verification failed');
    return await res.json();
}


// --- Admin authentication helpers (client-side, demo only) ---
const ADMIN_STORAGE_KEY = 'admins_v1';
const ADMIN_SESSION_KEY = 'admin_session_v1';
const ADMIN_MAX = 4; // maximum admin accounts allowed

async function hashPassword(password) {
    try {
        const data = new TextEncoder().encode(password || '');
        const hashBuffer = await crypto.subtle.digest('SHA-256', data);
        const hashArray = Array.from(new Uint8Array(hashBuffer));
        return hashArray.map(b => b.toString(16).padStart(2, '0')).join('');
    } catch (e) {
        // fallback (not secure) if subtle not available
        let s = String(password || '');
        let h = 0;
        for (let i = 0; i < s.length; i++) h = ((h << 5) - h) + s.charCodeAt(i) | 0;
        return String(h >>> 0);
    }
}

function getAdmins() {
    try {
        const raw = localStorage.getItem(ADMIN_STORAGE_KEY);
        if (!raw) return [];
        return JSON.parse(raw) || [];
    } catch (e) { return []; }
}

function saveAdmins(list) {
    try { localStorage.setItem(ADMIN_STORAGE_KEY, JSON.stringify(list || [])); } catch (e) { }
}

function makeSessionToken() {
    const arr = new Uint8Array(16);
    try { crypto.getRandomValues(arr); } catch (e) { for (let i=0;i<arr.length;i++) arr[i]=Math.floor(Math.random()*256); }
    return Array.from(arr).map(b => b.toString(16).padStart(2,'0')).join('');
}

function createSession(email) {
    const token = makeSessionToken();
    const obj = { email, token, createdAt: Date.now() };
    try { localStorage.setItem(ADMIN_SESSION_KEY, JSON.stringify(obj)); } catch (e) {}
    return obj;
}

function getCurrentAdmin() {
    try {
        const raw = localStorage.getItem(ADMIN_SESSION_KEY);
        if (!raw) return null;
        return JSON.parse(raw);
    } catch (e) { return null; }
}

function logoutAdmin() {
    try { localStorage.removeItem(ADMIN_SESSION_KEY); } catch (e) {}
}

async function registerAdmin(email, password, options = {}) {
    email = String(email || '').trim().toLowerCase();
    if (!email || !password) throw new Error('Email and password required');
    const admins = getAdmins();
    const exists = admins.find(a => a.email === email);
    if (exists) throw new Error('An account with that email already exists');
    if (admins.length >= ADMIN_MAX && !options.force) throw new Error('Maximum admin accounts reached');
    const hash = await hashPassword(password);
    admins.push({ email, passwordHash: hash, createdAt: Date.now() });
    saveAdmins(admins);
    return true;
}

async function deleteAdmin(email) {
    email = String(email || '').trim().toLowerCase();
    const admins = getAdmins();
    const idx = admins.findIndex(a => a.email === email);
    if (idx === -1) throw new Error('Account not found');
    admins.splice(idx, 1);
    saveAdmins(admins);
    // if removing current session user, also logout
    const cur = getCurrentAdmin();
    if (cur && cur.email === email) logoutAdmin();
    return true;
}

async function loginAdmin(email, password) {
    email = String(email || '').trim().toLowerCase();
    const admins = getAdmins();
    const found = admins.find(a => a.email === email);
    if (!found) return false;
    const hash = await hashPassword(password);
    if (hash !== found.passwordHash) return false;
    createSession(email);
    return true;
}

function requireAdminLogin() {
    const cur = getCurrentAdmin();
    if (!cur || !cur.email) {
        // redirect to login and preserve current path as next
        const next = encodeURIComponent(location.pathname + location.search);
        window.location.href = `login.html?next=${next}`;
        throw new Error('redirecting to login');
    }
    return cur;
}

// keep admin session and admin list visible to other tabs (noop here, just an event hook)
window.addEventListener('storage', (e) => {
    if (e.key === ADMIN_STORAGE_KEY || e.key === ADMIN_SESSION_KEY) {
        // callers (pages) may re-query getAdmins()/getCurrentAdmin() as needed
        try { if (typeof window.onAdminStorageChange === 'function') window.onAdminStorageChange(); } catch (e) {}
    }
});
