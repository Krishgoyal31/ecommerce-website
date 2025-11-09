document.addEventListener('DOMContentLoaded', () => {
    const urlParams = new URLSearchParams(window.location.search);
    const productId = urlParams.get('id');

    // Use getAllProducts() to find products, including dynamically added ones
    const product = getAllProducts().find(p => p.id === productId);

    if (!product) {
        document.querySelector('main').innerHTML = '<p class="text-center section-spacing">Product not found. Please check the product ID.</p>';
        document.title = 'Product Not Found | Stylish Finds';
        return;
    }

    document.getElementById('product-page-title').textContent = `${product.name} | Stylish Finds`;

    const productMainImage = document.getElementById('product-main-image');
    const productMainImageWrapper = document.getElementById('product-main-image-wrapper');
    const thumbnailGallery = document.getElementById('thumbnail-gallery');
    const additionalDetailsContainer = document.getElementById('additional-details');
    const productVariantsContainer = document.getElementById('product-variants'); // Moved up for scope

    productMainImage.src = product.image;
    productMainImage.alt = product.name;
    document.getElementById('product-name').textContent = product.name;
    document.getElementById('product-category').textContent = categoryDisplayNames[product.category] || product.category.replace(/-/g, ' ').split(' ').map(word => word.charAt(0).toUpperCase() + word.slice(1)).join(' ');
    document.getElementById('product-price').textContent = `₹${product.price.toFixed(2)}`;
    document.getElementById('product-description').textContent = product.description;
    
    document.getElementById('product-sku').textContent = `SKU${product.id.slice(1).toUpperCase()}`;

    // Populate additional details
    additionalDetailsContainer.innerHTML = '';
    if (product.details) {
        for (const key in product.details) {
            // Exclude 'colors' and 'sizes' from raw details, as they are handled by variants
            if (key === 'colors' || key === 'sizes') continue;

            const p = document.createElement('p');
            const value = Array.isArray(product.details[key]) ? product.details[key].join(', ') : product.details[key];
            p.innerHTML = `<strong>${key.charAt(0).toUpperCase() + key.slice(1).replace(/([A-Z])/g, ' $1')}:</strong> ${value}`;
            additionalDetailsContainer.appendChild(p);
        }
    }

    // Populate Thumbnail Gallery
    thumbnailGallery.innerHTML = '';
    // Use product.gallery if available, otherwise default to product.image
    const images = product.gallery && product.gallery.length > 0 ? product.gallery : [product.image];
    images.forEach((imgSrc, index) => {
        const thumb = document.createElement('img');
        thumb.src = imgSrc;
        thumb.alt = `${product.name} Thumbnail ${index + 1}`;
        thumb.classList.add('thumbnail', 'subtle-border');
        if (index === 0) {
            thumb.classList.add('active');
        }
        thumb.addEventListener('click', () => {
            productMainImage.src = imgSrc;
            thumbnailGallery.querySelectorAll('.thumbnail').forEach(t => t.classList.remove('active'));
            thumb.classList.add('active');
        });
        thumbnailGallery.appendChild(thumb);
    });

    // Handle Image Zoom
    productMainImageWrapper.addEventListener('mousemove', (e) => {
        const { left, top, width, height } = productMainImageWrapper.getBoundingClientRect();
        const x = (e.clientX - left) / width;
        const y = (e.clientY - top) / height;

        productMainImage.style.transformOrigin = `${x * 100}% ${y * 100}%`;
    });
    productMainImageWrapper.addEventListener('mouseenter', () => {
        productMainImageWrapper.classList.add('zoom-active');
    });
    productMainImageWrapper.addEventListener('mouseleave', () => {
        productMainImageWrapper.classList.remove('zoom-active');
        productMainImage.style.transformOrigin = 'center center';
    });

    // Populate Variant Selectors
    productVariantsContainer.innerHTML = '';

    // Sizes
    if (product.variants && product.variants.sizes && product.variants.sizes.length > 0) {
        const sizeGroup = document.createElement('div');
        sizeGroup.classList.add('variant-group');
        sizeGroup.innerHTML = `<label for="size-selector">Size:</label><select id="size-selector" class="subtle-input"></select>`;
        const sizeSelector = sizeGroup.querySelector('#size-selector');
        product.variants.sizes.forEach(size => {
            const option = document.createElement('option');
            option.value = size;
            option.textContent = size;
            sizeSelector.appendChild(option);
        });
        productVariantsContainer.appendChild(sizeGroup);
    }

    // Colors
    if (product.variants && product.variants.colors && product.variants.colors.length > 0) {
        const colorGroup = document.createElement('div');
        colorGroup.classList.add('variant-group');
        colorGroup.innerHTML = `<label>Color:</label><div class="color-options"></div>`;
        const colorOptionsDiv = colorGroup.querySelector('.color-options');
        
        product.variants.colors.forEach((color, index) => {
            const colorSpan = document.createElement('span');
            colorSpan.classList.add('color-option');
            if (index === 0) {
                colorSpan.classList.add('active');
            }
            colorSpan.dataset.color = color.name;
            colorSpan.style.backgroundColor = color.hex;
            colorSpan.addEventListener('click', () => {
                colorOptionsDiv.querySelectorAll('.color-option').forEach(c => c.classList.remove('active'));
                colorSpan.classList.add('active');
                if (color.image) {
                    productMainImage.src = color.image;
                    // Optionally update thumbnails if specific variant images are available for them
                    // For now, it updates the main image which is sufficient for basic variant selection feedback
                } else if (product.image) { // Fallback to main product image if variant image is not defined
                    productMainImage.src = product.image;
                }
            });
            colorOptionsDiv.appendChild(colorSpan);
        });
        productVariantsContainer.appendChild(colorGroup);
    }

    const addToCartBtn = document.getElementById('add-to-cart-btn');
    addToCartBtn.dataset.id = product.id;
    
    // Add event listener for the Add to Cart button on product detail page
    addToCartBtn.addEventListener('click', () => {
        const quantityInput = document.getElementById('quantity');
        const quantity = parseInt(quantityInput.value);

        const selectedVariant = {};

        // Get selected size if a selector exists
        const sizeSelector = document.getElementById('size-selector');
        if (sizeSelector && sizeSelector.value) {
            selectedVariant.size = sizeSelector.value;
        }

        // Get selected color if color options exist
        const activeColorOption = productVariantsContainer.querySelector('.color-option.active');
        if (activeColorOption && activeColorOption.dataset.color) {
            selectedVariant.color = activeColorOption.dataset.color;
        }
        
        // Call the global addToCart function with the selected variant
        addToCart(product.id, quantity, selectedVariant);
    });

    const relatedProductsGrid = document.getElementById('related-products-grid');
    // Use getAllProducts() for related products as well
    const allProducts = getAllProducts();
    const relatedProducts = allProducts.filter(p => p.category === product.category && p.id !== product.id).slice(0, 8);

    if (relatedProducts.length > 0) {
        relatedProducts.forEach(relatedProduct => {
            const productCard = document.createElement('div');
            productCard.classList.add('product-card', 'subtle-border', 'tilt-effect');
            productCard.innerHTML = `
                <a href="product-detail.html?id=${relatedProduct.id}">
                    <img src="${relatedProduct.image}" alt="${relatedProduct.name}">
                    <h3>${relatedProduct.name}</h3>
                </a>
                <p class="product-category">${categoryDisplayNames[relatedProduct.category] || relatedProduct.category.replace(/-/g, ' ').split(' ').map(word => word.charAt(0).toUpperCase() + word.slice(1)).join(' ')}</p>
                <p class="product-price">₹${relatedProduct.price.toFixed(2)}</p>
                <button class="btn btn-primary btn-add-to-cart magnetic-btn" data-id="${relatedProduct.id}">Add to Cart <i class="fas fa-cart-plus"></i></button>
            `;
            relatedProductsGrid.appendChild(productCard);
        });
        initCarousel(relatedProductsGrid);
        initMagneticButtons();
        initTiltEffects();
    } else {
        relatedProductsGrid.innerHTML = '<p class="text-center">No related products found.</p>';
        const carouselContainer = relatedProductsGrid.closest('.carousel-container');
        if (carouselContainer) {
            carouselContainer.querySelector('.carousel-btn.prev').style.display = 'none';
            carouselContainer.querySelector('.carousel-btn.next').style.display = 'none';
        }
    }
});


function initCarousel(trackElement) {
    const carouselContainer = trackElement.closest('.carousel-container');
    if (!carouselContainer) return;

    const prevBtn = carouselContainer.querySelector('.carousel-btn.prev');
    const nextBtn = carouselContainer.querySelector('.carousel-btn.next');
    const slides = trackElement.children;
    const slidesCount = slides.length;
    let slideIndex = 0;
    let itemsPerView = 4;

    function updateItemsPerView() {
        if (window.innerWidth <= 992 && window.innerWidth > 768) {
            itemsPerView = 3;
        } else if (window.innerWidth <= 768 && window.innerWidth > 480) {
            itemsPerView = 2;
        } else if (window.innerWidth <= 480) {
            itemsPerView = 1;
        } else {
            itemsPerView = 4;
        }
    }

    function moveCarousel() {
        updateItemsPerView();
        if (slidesCount === 0) {
            prevBtn.style.display = 'none';
            nextBtn.style.display = 'none';
            return;
        }

        const firstSlide = slides[0];
        if (!firstSlide) return;
        const slideWidth = firstSlide.offsetWidth;
        const style = window.getComputedStyle(firstSlide);
        const marginRight = parseFloat(style.marginRight);
        const itemFullWidth = slideWidth + marginRight;

        if (slidesCount <= itemsPerView) {
            prevBtn.style.display = 'none';
            nextBtn.style.display = 'none';
            trackElement.style.transform = `translateX(0)`;
            return;
        } else {
            prevBtn.style.display = 'block';
            nextBtn.style.display = 'block';
        }

        const maxIndex = slidesCount - itemsPerView;
        if (slideIndex > maxIndex) {
            slideIndex = maxIndex;
        }
        if (slideIndex < 0) {
            slideIndex = 0;
        }

        const offset = -slideIndex * itemFullWidth;
        trackElement.style.transform = `translateX(${offset}px)`;

        prevBtn.disabled = slideIndex === 0;
        nextBtn.disabled = slideIndex >= maxIndex;
    }

    prevBtn.addEventListener('click', () => {
        slideIndex--;
        moveCarousel();
    });

    nextBtn.addEventListener('click', () => {
        slideIndex++;
        moveCarousel();
    });

    let autoSlideInterval;
    function startAutoSlide() {
        stopAutoSlide();
        if (slidesCount > itemsPerView) {
            autoSlideInterval = setInterval(() => {
                slideIndex++;
                if (slideIndex > slidesCount - itemsPerView) {
                    slideIndex = 0;
                }
                moveCarousel();
            }, 5000);
        }
    }

    function stopAutoSlide() {
        clearInterval(autoSlideInterval);
    }

    carouselContainer.addEventListener('mouseenter', stopAutoSlide);
    carouselContainer.addEventListener('mouseleave', startAutoSlide);

    window.addEventListener('resize', () => {
        stopAutoSlide();
        moveCarousel();
        startAutoSlide();
    });

    moveCarousel();
    startAutoSlide();
}