document.addEventListener('DOMContentLoaded', () => {
    const addProductForm = document.getElementById('add-product-form');
    const adminProductListContainer = document.getElementById('admin-product-list');
    const adminNoProductsMessage = document.getElementById('admin-no-products-message');
    const colorVariantsContainer = document.getElementById('color-variants-container');
    const addColorVariantBtn = document.getElementById('add-color-variant-btn');
    const productCategorySelect = document.getElementById('product-category');

    // Function to populate category dropdown
    function renderCategoryOptions() {
        // Clear existing options, except for the default disabled one if present
        while (productCategorySelect.children.length > 1) { // Keep the default "Select Category"
            productCategorySelect.removeChild(productCategorySelect.lastChild);
        }
        const allCategories = getUniqueCategories();
        allCategories.forEach(category => {
            const option = document.createElement('option');
            option.value = category;
            option.textContent = categoryDisplayNames[category] || category.replace(/-/g, ' ').split(' ').map(word => word.charAt(0).toUpperCase() + word.slice(1)).join(' ');
            productCategorySelect.appendChild(option);
        });
        // Set initial selected to the default placeholder
        productCategorySelect.value = ""; 
    }

    // Call on load
    renderCategoryOptions();

    // Function to add a new color variant input group
    function addColorInputGroup(color = {}) {
        const colorGroup = document.createElement('div');
        colorGroup.classList.add('color-variant-group');
        colorGroup.innerHTML = `
            <button type="button" class="remove-variant-btn magnetic-btn"><i class="fas fa-times"></i></button>
            <div class="form-group">
                <label>Color Name:</label>
                <input type="text" class="subtle-input color-name-input" value="${color.name || ''}" placeholder="e.g., Red" required>
            </div>
            <div class="form-group">
                <label>Hex Code:</label>
                <input type="text" class="subtle-input color-hex-input" value="${color.hex || ''}" placeholder="e.g., #FF0000" required>
            </div>
            <div class="form-group">
                <label>Image URL (optional):</label>
                <input type="url" class="subtle-input color-image-input" value="${color.image || ''}" placeholder="e.g., https://example.com/red-product.jpg">
            </div>
        `;
        colorVariantsContainer.appendChild(colorGroup);
        // Re-initialize magnetic buttons for newly added elements
        initMagneticButtons('.magnetic-btn'); // Pass a broader selector or target specific buttons if needed
    }

    // Add initial empty color variant input group on page load
    addColorInputGroup();

    // Event listener for "Add Color Variant" button
    addColorVariantBtn.addEventListener('click', () => addColorInputGroup());

    // Event delegation for removing color variant groups
    colorVariantsContainer.addEventListener('click', (e) => {
        if (e.target.closest('.remove-variant-btn')) {
            e.target.closest('.color-variant-group').remove();
        }
    });


    if (addProductForm) {
        addProductForm.addEventListener('submit', (e) => {
            e.preventDefault();

            const name = document.getElementById('product-name').value;
            const description = document.getElementById('product-description').value;
            const price = parseFloat(document.getElementById('product-price').value);
            const image = document.getElementById('product-image').value;
            const category = document.getElementById('product-category').value;
            const featured = document.getElementById('product-featured').checked;
            
            let details = {};
            try {
                const detailsInput = document.getElementById('product-details').value;
                if (detailsInput) {
                    details = JSON.parse(detailsInput);
                }
            } catch (error) {
                alert('Invalid JSON for Additional Details. Please check your syntax.');
                return;
            }

            let gallery = [image]; // Start with the main image
            try {
                const galleryInput = document.getElementById('product-gallery').value;
                if (galleryInput) {
                    const parsedGallery = JSON.parse(galleryInput);
                    if (Array.isArray(parsedGallery) && parsedGallery.every(url => typeof url === 'string')) {
                        gallery = parsedGallery;
                    } else {
                        throw new Error("Gallery must be a JSON array of strings.");
                    }
                }
            } catch (error) {
                alert(`Invalid JSON for Gallery Images. Please check your syntax. Error: ${error.message}`);
                return;
            }

            const newVariants = { colors: [], sizes: [] };

            // Process sizes
            const sizesInput = document.getElementById('product-sizes').value.trim();
            if (sizesInput) {
                newVariants.sizes = sizesInput.split(',').map(s => s.trim()).filter(s => s !== '');
            }

            // Process colors from dynamic inputs
            const colorGroups = colorVariantsContainer.querySelectorAll('.color-variant-group');
            colorGroups.forEach(group => {
                const colorName = group.querySelector('.color-name-input').value.trim();
                const colorHex = group.querySelector('.color-hex-input').value.trim();
                const colorImage = group.querySelector('.color-image-input').value.trim();

                if (colorName && colorHex) { // Only add if name and hex are provided
                    const colorVariant = { name: colorName, hex: colorHex };
                    if (colorImage) {
                        colorVariant.image = colorImage;
                    }
                    newVariants.colors.push(colorVariant);
                }
            });
            
            // Check if selected category is empty
            if (!category) {
                alert('Please select a category for the product.');
                return;
            }

            // Generate a simple unique ID for the new product
            const newProductId = `p${Date.now()}`;

            const newProduct = {
                id: newProductId,
                name,
                description,
                price,
                image,
                category,
                featured,
                details,
                gallery,
                variants: newVariants // Use the parsed newVariants
            };

            addDynamicProduct(newProduct);
            alert('Product added successfully! It will be visible on the shop pages.');
            addProductForm.reset();
            colorVariantsContainer.innerHTML = ''; // Clear dynamic color inputs
            addColorInputGroup(); // Add one empty input for the next product
            renderAdminProducts(); // Re-render the list after adding
            renderCategoryOptions(); // Re-render categories dropdown to include any new ones
        });
    }

    // Function to render all products in the admin panel
    window.renderAdminProducts = function() {
        adminProductListContainer.innerHTML = '';
        const allProducts = getAllProducts(); // Get both static and dynamic products

        if (allProducts.length === 0) {
            adminNoProductsMessage.style.display = 'block';
            return;
        } else {
            adminNoProductsMessage.style.display = 'none';
        }

        allProducts.forEach(product => {
            const productCard = document.createElement('div');
            productCard.classList.add('product-card', 'subtle-border', 'tilt-effect', 'scroll-animate', 'fade-in-up'); // Added animation classes
            
            // Check if it's a static product to apply different styling/behavior
            const isStatic = staticProducts.some(p => p.id === product.id);
            if (isStatic) {
                productCard.classList.add('static-product');
            }

            productCard.innerHTML = `
                <a href="product-detail.html?id=${product.id}">
                    <img src="${product.image}" alt="${product.name}">
                    <h3>${product.name}</h3>
                </a>
                <p class="product-category">${categoryDisplayNames[product.category] || product.category.replace(/-/g, ' ').split(' ').map(word => word.charAt(0).toUpperCase() + word.slice(1)).join(' ')}</p>
                <p class="product-price">₹${product.price.toFixed(2)}</p>
                <button class="btn btn-danger btn-remove-product magnetic-btn" data-id="${product.id}" ${isStatic ? 'disabled' : ''}>
                    ${isStatic ? 'Static Product (Cannot Remove)' : 'Remove Product <i class="fas fa-trash-alt"></i>'}
                </button>
            `;
            adminProductListContainer.appendChild(productCard);
        });

        initMagneticButtons('.magnetic-btn'); // Re-init for all magnetic buttons, including new remove buttons
        initTiltEffects(); // Re-init for all tilt effects, including new product cards
        initScrollAnimations(); // Re-init scroll animations for all scroll-animated elements
    };

    // Event listener for removing products
    adminProductListContainer.addEventListener('click', (e) => {
        const removeBtn = e.target.closest('.btn-remove-product');
        if (removeBtn && !removeBtn.disabled) {
            const productId = removeBtn.dataset.id;
            if (confirm(`Are you sure you want to remove "${productId}"? This cannot be undone.`)) {
                removeDynamicProduct(productId);
                renderAdminProducts(); // Re-render the list after removing
                // Also update categories if the removed product had a unique category
                renderCategoryOptions();
            }
        }
    });
});