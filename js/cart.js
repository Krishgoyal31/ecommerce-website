document.addEventListener('DOMContentLoaded', () => {
    const cartTableBody = document.getElementById('cart-table-body');
    const cartTable = document.getElementById('cart-table');
    const emptyCartMessage = document.getElementById('empty-cart-message');
    const cartSummary = document.getElementById('cart-summary');
    const cartSubtotalSpan = document.getElementById('cart-subtotal');
    const cartTotalSpan = document.getElementById('cart-total');
    const cartItemsTotalDisplay = document.getElementById('cart-items-total-display'); // New element

    function renderCart() {
        const cart = getCart();
        cartTableBody.innerHTML = '';
        let subtotal = 0;
        let totalItems = 0; // Initialize total items for the new display

        if (cart.length === 0) {
            emptyCartMessage.style.display = 'block';
            cartTable.style.display = 'none';
            cartSummary.style.display = 'none';
            cartItemsTotalDisplay.style.display = 'none'; // Hide the total items display
        } else {
            emptyCartMessage.style.display = 'none';
            cartTable.style.display = 'table';
            cartSummary.style.display = 'block';
            cartItemsTotalDisplay.style.display = 'block'; // Show the total items display

            cart.forEach(item => {
                // Use getAllProducts() to find products, including dynamically added ones
                const product = getAllProducts().find(p => p.id === item.id);
                if (product) {
                    const itemTotal = product.price * item.quantity;
                    subtotal += itemTotal;
                    totalItems += item.quantity; // Accumulate total items

                    const row = document.createElement('tr');
                    // Store product ID and stringified variant in data attributes for easy retrieval
                    row.dataset.productId = product.id;
                    row.dataset.variant = JSON.stringify(item.variant || {});

                    // Display variant information
                    let variantInfo = '';
                    if (item.variant && Object.keys(item.variant).length > 0) {
                        variantInfo = Object.entries(item.variant)
                            .map(([key, value]) => `${key.charAt(0).toUpperCase() + key.slice(1)}: ${value}`)
                            .join(', ');
                        variantInfo = `<p class="product-variant-info">${variantInfo}</p>`;
                    }

                    row.innerHTML = `
                        <td>
                            <div class="cart-item-info">
                                <a href="product-detail.html?id=${product.id}">
                                    <img src="${product.image}" alt="${product.name}">
                                </a>
                                <div class="cart-item-details">
                                    <h4><a href="product-detail.html?id=${product.id}" class="hover-effect">${product.name}</a></h4>
                                    <p>${categoryDisplayNames[product.category] || product.category.replace(/-/g, ' ').split(' ').map(word => word.charAt(0).toUpperCase() + word.slice(1)).join(' ')}</p>
                                    ${variantInfo}
                                </div>
                            </div>
                        </td>
                        <td>₹${product.price.toFixed(2)}</td>
                        <td>
                            <div class="cart-quantity-selector">
                                <button data-action="decrease" class="magnetic-btn">-</button>
                                <input type="number" value="${item.quantity}" min="1" class="quantity-input subtle-input">
                                <button data-action="increase" class="magnetic-btn">+</button>
                            </div>
                        </td>
                        <td>₹${itemTotal.toFixed(2)}</td>
                        <td>
                            <button class="btn btn-danger btn-small magnetic-btn" data-action="remove">Remove</button>
                        </td>
                    `;
                    cartTableBody.appendChild(row);
                }
            });
            cartSubtotalSpan.textContent = `₹${subtotal.toFixed(2)}`;
            cartTotalSpan.textContent = `₹${subtotal.toFixed(2)}`;
            cartItemsTotalDisplay.textContent = `You have ${totalItems} item${totalItems !== 1 ? 's' : ''} in your cart.`; // Update the new display
        }
        updateCartCount();
        initMagneticButtons();
    }

    cartTableBody.addEventListener('click', (e) => {
        const targetBtn = e.target.closest('button');
        if (!targetBtn) return;

        const row = targetBtn.closest('tr');
        if (!row) return; // Should not happen if button is inside a row

        const productId = row.dataset.productId;
        const variant = JSON.parse(row.dataset.variant); // Parse variant back to object
        const action = targetBtn.dataset.action;
        const quantityInput = row.querySelector('.quantity-input');
        let currentQuantity = parseInt(quantityInput.value);

        if (action === 'increase') {
            updateCartItemQuantity(productId, currentQuantity + 1, variant); // Pass variant
            renderCart();
        } else if (action === 'decrease') {
            updateCartItemQuantity(productId, currentQuantity - 1, variant); // Pass variant
            renderCart();
        } else if (action === 'remove') {
            removeFromCart(productId, variant); // Pass variant
            renderCart();
        }
    });

    cartTableBody.addEventListener('change', (e) => {
        if (e.target.classList.contains('quantity-input')) {
            const quantityInput = e.target;
            const row = quantityInput.closest('tr');
            if (!row) return;

            const productId = row.dataset.productId;
            const variant = JSON.parse(row.dataset.variant);
            const newQuantity = parseInt(quantityInput.value);

            updateCartItemQuantity(productId, newQuantity, variant); // Pass variant
            renderCart();
        }
    });

    renderCart();
});