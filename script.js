document.addEventListener('DOMContentLoaded', () => {
    const productsGrid = document.getElementById('productsGrid');
    const filterBtns = document.querySelectorAll('.filter-btn');
    const cartToggle = document.getElementById('cartToggle');
    const cartSidebar = document.getElementById('cartSidebar');
    const closeCart = document.getElementById('closeCart');
    const overlay = document.getElementById('overlay');
    const cartItemsContainer = document.getElementById('cartItems');
    const cartCount = document.querySelector('.cart-count');
    const cartTotalValue = document.getElementById('cartTotalValue');
    const searchInput = document.getElementById('searchInput');
    const checkoutBtn = document.getElementById('checkoutBtn');

    let cart = [];
    let currentFilter = 'all';
    let searchQuery = '';

    // Render Products
    function renderProducts() {
        productsGrid.innerHTML = '';
        const filtered = ebookData.filter(p => {
            const matchesFilter = currentFilter === 'all' || p.category === currentFilter;
            const matchesSearch = p.title.toLowerCase().includes(searchQuery.toLowerCase());
            return matchesFilter && matchesSearch;
        });

        if (filtered.length === 0) {
            productsGrid.innerHTML = '<div style="grid-column: 1/-1; text-align: center; padding: 5rem; color: var(--text-muted);">Tidak ada ebook yang ditemukan.</div>';
            return;
        }

        filtered.forEach(product => {
            const card = document.createElement('div');
            card.className = 'product-card';
            card.innerHTML = `
                <div class="product-img">
                    <img src="${product.image}" alt="${product.title}">
                    ${product.badge ? `<span class="product-badge">${product.badge}</span>` : ''}
                </div>
                <div class="product-content">
                    <div class="product-category">${product.category}</div>
                    <h3>${product.title}</h3>
                    <div class="product-footer">
                        <span class="price">Rp ${product.price.toLocaleString('id-ID')}</span>
                        <button class="btn btn-primary add-to-cart" data-id="${product.id}">
                            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z"/><path d="M3 6h18"/><path d="M16 10a4 4 0 0 1-8 0"/></svg>
                        </button>
                    </div>
                </div>
            `;
            productsGrid.appendChild(card);
        });

        // Add event listeners to buttons
        document.querySelectorAll('.add-to-cart').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const id = parseInt(e.currentTarget.dataset.id);
                addToCart(id);
            });
        });
    }

    // Filter Logic
    filterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            filterBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            currentFilter = btn.dataset.filter;
            renderProducts();
        });
    });

    // Search Logic
    searchInput.addEventListener('input', (e) => {
        searchQuery = e.target.value;
        renderProducts();
    });

    // Cart Logic
    function addToCart(id) {
        const product = ebookData.find(p => p.id === id);
        const exists = cart.find(item => item.id === id);

        if (exists) {
            exists.quantity++;
        } else {
            cart.push({ ...product, quantity: 1 });
        }

        updateCartUI();
        openCartSidebar();
    }

    function updateCartUI() {
        cartCount.textContent = cart.reduce((acc, item) => acc + item.quantity, 0);

        if (cart.length === 0) {
            cartItemsContainer.innerHTML = '<div class="cart-empty">Keranjang kosong</div>';
        } else {
            cartItemsContainer.innerHTML = cart.map(item => `
                <div class="cart-item">
                    <img src="${item.image}" alt="${item.title}">
                    <div class="cart-item-info">
                        <h4>${item.title}</h4>
                        <div class="p">Rp ${item.price.toLocaleString('id-ID')} x ${item.quantity}</div>
                    </div>
                </div>
            `).join('');
        }

        const total = cart.reduce((acc, item) => acc + (item.price * item.quantity), 0);
        cartTotalValue.textContent = `Rp ${total.toLocaleString('id-ID')}`;
    }

    function openCartSidebar() {
        cartSidebar.classList.add('active');
        overlay.classList.add('active');
    }

    function closeCartSidebar() {
        cartSidebar.classList.remove('active');
        overlay.classList.remove('active');
    }

    cartToggle.addEventListener('click', openCartSidebar);
    closeCart.addEventListener('click', closeCartSidebar);
    overlay.addEventListener('click', closeCartSidebar);

    // Checkout via WhatsApp
    checkoutBtn.addEventListener('click', () => {
        if (cart.length === 0) return alert('Keranjang masih kosong!');

        const phoneNumber = "628123456789"; // Replace with real number
        let message = "Halo silverai.com, saya ingin membeli ebook berikut:\n\n";

        cart.forEach((item, index) => {
            message += `${index + 1}. ${item.title} (x${item.quantity}) - Rp ${(item.price * item.quantity).toLocaleString('id-ID')}\n`;
        });

        const total = cart.reduce((acc, item) => acc + (item.price * item.quantity), 0);
        message += `\n*Total: Rp ${total.toLocaleString('id-ID')}*`;

        const url = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;
        window.open(url, '_blank');
    });

    // Initial render
    renderProducts();
});
