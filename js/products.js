document.addEventListener('DOMContentLoaded', () => {
    const productListContainer = document.getElementById('product-list');
    const categoryList = document.getElementById('category-list');
    const sortBySelect = document.getElementById('sort-by');
    const minPriceInput = document.getElementById('min-price');
    const maxPriceInput = document.getElementById('max-price');
    const applyPriceFilterBtn = document.getElementById('apply-price-filter');
    const liveSearchInput = document.getElementById('live-search-input');

    let currentCategory = 'all';
    let currentMinPrice = parseFloat(minPriceInput.value);
    let currentMaxPrice = parseFloat(maxPriceInput.value);
    let currentSort = 'default';
    let currentSearchTerm = '';

    // Populate categories in the sidebar
    // Use the combined set of categories from data.js
    const allCategories = getUniqueCategories();
    categoryList.innerHTML = '<li><a href="#" data-category="all" class="active hover-effect category-item-anim">All Categories</a></li>'; // Reset to include All Categories
    allCategories.forEach(category => {
        const li = document.createElement('li');
        const a = document.createElement('a');
        a.href = "#";
        a.dataset.category = category;
        a.textContent = categoryDisplayNames[category] || category.replace(/-/g, ' ').split(' ').map(word => word.charAt(0).toUpperCase() + word.slice(1)).join(' ');
        a.classList.add('hover-effect', 'category-item-anim');
        li.appendChild(a);
        categoryList.appendChild(li);
    });

    // Handle category filter clicks
    categoryList.addEventListener('click', (e) => {
        if (e.target.tagName === 'A') {
            e.preventDefault();
            categoryList.querySelectorAll('a').forEach(link => link.classList.remove('active'));
            e.target.classList.add('active');
            currentCategory = e.target.dataset.category;
            renderProducts();
        }
    });

    // Handle price filter application
    applyPriceFilterBtn.addEventListener('click', () => {
        currentMinPrice = parseFloat(minPriceInput.value) || 0;
        currentMaxPrice = parseFloat(maxPriceInput.value) || Infinity;
        renderProducts();
    });

    // Handle sort change
    sortBySelect.addEventListener('change', (e) => {
        currentSort = e.target.value;
        renderProducts();
    });

    // Handle live search input
    liveSearchInput.addEventListener('input', (e) => {
        currentSearchTerm = e.target.value.toLowerCase();
        renderProducts();
    });

    // Check URL for search focus or category on page load
    const urlParams = new URLSearchParams(window.location.search);
    const urlCategory = urlParams.get('category');
    const focusSearch = urlParams.get('focusSearch');

    if (urlCategory) {
        currentCategory = urlCategory;
        const activeLink = categoryList.querySelector(`a[data-category="${urlCategory}"]`);
        if (activeLink) {
            categoryList.querySelectorAll('a').forEach(link => link.classList.remove('active'));
            activeLink.classList.add('active');
        }
    }

    if (focusSearch === 'true' && liveSearchInput) {
        liveSearchInput.focus();
        const newUrl = new URL(window.location.href);
        newUrl.searchParams.delete('focusSearch');
        window.history.replaceState({}, document.title, newUrl.toString());
    }


    function renderProducts() {
        // Use getAllProducts() to get all static and dynamic products
        let filteredProducts = [...getAllProducts()];

        // 1. Filter by category
        if (currentCategory !== 'all') {
            filteredProducts = filteredProducts.filter(product => product.category === currentCategory);
        }

        // 2. Filter by price
        filteredProducts = filteredProducts.filter(product => 
            product.price >= currentMinPrice && product.price <= currentMaxPrice
        );

        // 3. Filter by search term
        if (currentSearchTerm) {
            filteredProducts = filteredProducts.filter(product => 
                product.name.toLowerCase().includes(currentSearchTerm) ||
                product.description.toLowerCase().includes(currentSearchTerm) ||
                (categoryDisplayNames[product.category] || product.category).toLowerCase().includes(currentSearchTerm)
            );
        }

        // 4. Sort products
        switch (currentSort) {
            case 'price-asc':
                filteredProducts.sort((a, b) => a.price - b.price);
                break;
            case 'price-desc':
                filteredProducts.sort((a, b) => b.price - a.price);
                break;
            case 'name-asc':
                filteredProducts.sort((a, b) => a.name.localeCompare(b.name));
                break;
            case 'name-desc':
                filteredProducts.sort((a, b) => b.name.localeCompare(a.name));
                break;
            case 'default':
            default:
                break;
        }

        productListContainer.innerHTML = '';

        if (filteredProducts.length === 0) {
            productListContainer.innerHTML = '<p class="text-center">No products found matching your criteria. Try adjusting your filters!</p>';
            return;
        }

        filteredProducts.forEach(product => {
            const productCard = document.createElement('div');
            productCard.classList.add('product-card', 'subtle-border', 'tilt-effect', 'scroll-animate', 'fade-in-up');
            productCard.innerHTML = `
                <a href="product-detail.html?id=${product.id}">
                    <img src="${product.image}" alt="${product.name}">
                    <h3>${product.name}</h3>
                </a>
                <p class="product-category">${categoryDisplayNames[product.category] || product.category.replace(/-/g, ' ').split(' ').map(word => word.charAt(0).toUpperCase() + word.slice(1)).join(' ')}</p>
                <p class="product-price">₹${product.price.toFixed(2)}</p>
                <button class="btn btn-primary btn-add-to-cart magnetic-btn" data-id="${product.id}">Add to Cart <i class="fas fa-cart-plus"></i></button>
            `;
            productListContainer.appendChild(productCard);
        });

        initMagneticButtons();
        initTiltEffects();
        initScrollAnimations();
    }

    renderProducts();
});