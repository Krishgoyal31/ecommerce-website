// Global functionality for all pages

document.addEventListener('DOMContentLoaded', () => {
    // Set current year in footer
    const currentYearSpan = document.getElementById('current-year');
    if (currentYearSpan) {
        currentYearSpan.textContent = new Date().getFullYear();
    }

    // Initialize cart count in header
    updateCartCount(); 

    // Add to cart functionality for buttons
    document.body.addEventListener('click', (e) => {
        if (e.target.closest('.btn-add-to-cart')) {
            const btn = e.target.closest('.btn-add-to-cart');
            const productId = btn.dataset.id;
            // On index/products page, there are no variant selectors, so pass an empty variant object.
            // quantityInput is only present on product-detail page, so it will be null here.
            const quantity = 1; 
            
            addToCart(productId, quantity, {}); // Pass an empty variant object by default
            
            // Add subtle feedback animation to the button itself
            btn.classList.add('added-to-cart-feedback');
            setTimeout(() => {
                btn.classList.remove('added-to-cart-feedback');
            }, 600);
        }
    });

    // Handle header search icon click - now updated to pass theme and improve UX on products page
    const headerSearchIcon = document.getElementById('header-search-icon');
    if (headerSearchIcon) {
        headerSearchIcon.addEventListener('click', (e) => {
            e.preventDefault(); // Prevent default link behavior

            const currentPath = window.location.pathname.split('/').pop();
            const currentTheme = getCurrentTheme();

            if (currentPath === 'products.html') {
                // If already on products.html, just focus the search input
                const liveSearchInput = document.getElementById('live-search-input');
                if (liveSearchInput) {
                    liveSearchInput.focus();
                }
                // Also, remove any existing focusSearch parameter if it was there (e.g., from a previous manual URL paste)
                const newUrl = new URL(window.location.href);
                if (newUrl.searchParams.has('focusSearch')) {
                    newUrl.searchParams.delete('focusSearch');
                    window.history.replaceState({}, document.title, newUrl.toString());
                }
            } else {
                // If on another page, navigate to products.html and set focusSearch
                let targetUrl = 'products.html?focusSearch=true';
                const url = new URL(targetUrl, window.location.origin);
                url.searchParams.set('theme', currentTheme); // Ensure theme is passed
                window.location.href = url.toString();
            }
        });
    }

    // Initialize Theme Toggle
    initThemeToggle();
    // Initialize Magnetic Buttons
    initMagneticButtons();
    // Initialize 3D Tilt Effect for Product Cards
    initTiltEffects();

    // Set active class for navigation links
    setActiveNavLink();
});

// Helper to get current theme from body class
function getCurrentTheme() {
    if (document.body.classList.contains('theme-dark')) {
        return 'theme-dark';
    }
    return 'theme-light'; // Default to light if no dark theme class is present
}

// Function to update href with current theme parameter
function updateLinkWithTheme(linkElement) {
    if (!linkElement || !linkElement.href) return;

    const currentTheme = getCurrentTheme();
    const url = new URL(linkElement.href, window.location.origin); // Ensure base URL is correct
    
    // Specific logic for the header search icon: ensure it always points to products.html with focusSearch parameter
    if (linkElement.id === 'header-search-icon') {
        // If the link is for products.html and it's the search icon, add focusSearch=true
        if (url.pathname.endsWith('products.html') || url.pathname.endsWith('/')) { // Also handle root path for index.html if href is 'products.html'
            url.searchParams.set('focusSearch', 'true');
        }
    }

    // Remove existing theme param to prevent duplicates/conflicts
    url.searchParams.delete('theme'); 
    url.searchParams.set('theme', currentTheme);
    linkElement.href = url.toString();
}

function setActiveNavLink() {
    const currentPath = window.location.pathname.split('/').pop();
    const navLinks = document.querySelectorAll('.nav-links a');
    navLinks.forEach(link => {
        link.classList.remove('active');
        const linkPath = link.getAttribute('href').split('?')[0].split('/').pop(); // Remove query params for comparison
        if (currentPath === linkPath || (currentPath === '' && linkPath === 'index.html')) {
            link.classList.add('active');
        }
    });
}


// --- Theme Toggle ---
function initThemeToggle() {
    const themeToggleBtn = document.getElementById('theme-toggle');
    const body = document.body;
    const urlParams = new URLSearchParams(window.location.search);

    let activeTheme = null;

    // 1. Check URL parameter first (highest priority for navigation persistence)
    const themeFromUrl = urlParams.get('theme');
    if (themeFromUrl === 'theme-dark' || themeFromUrl === 'theme-light') {
        activeTheme = themeFromUrl;
    }

    // 2. If not from URL, check localStorage
    if (!activeTheme) {
        const savedTheme = localStorage.getItem('theme');
        if (savedTheme === 'theme-dark' || savedTheme === 'theme-light') {
            activeTheme = savedTheme;
        }
    }

    // 3. If neither, default to dark
    if (!activeTheme) {
        activeTheme = 'theme-dark';
    }

    // Apply the determined theme
    body.classList.remove('theme-dark', 'theme-light');
    body.classList.add(activeTheme);
    localStorage.setItem('theme', activeTheme); // Ensure localStorage is updated with the active theme

    // Event listener for toggle button
    if (themeToggleBtn) {
        themeToggleBtn.addEventListener('click', () => {
            const newTheme = body.classList.contains('theme-dark') ? 'theme-light' : 'theme-dark';
            body.classList.remove('theme-dark', 'theme-light');
            body.classList.add(newTheme);
            localStorage.setItem('theme', newTheme);

            // Update all relevant navigation links immediately
            document.querySelectorAll('a[href]').forEach(link => updateLinkWithTheme(link));
        });
    }

    // On initial load, ensure all navigation links reflect the current theme
    // This is crucial for theme persistence across standard navigation clicks
    document.querySelectorAll('a[href]').forEach(link => updateLinkWithTheme(link));
}


// --- Cart Management Functions ---
function getCart() {
    return JSON.parse(localStorage.getItem('cart') || '[]');
}

function saveCart(cart) {
    localStorage.setItem('cart', JSON.stringify(cart));
    updateCartCount(); // Called whenever cart state changes
}

function addToCart(productId, quantity = 1, variant = {}) {
    let cart = getCart();
    const variantString = JSON.stringify(variant || {});

    const existingItemIndex = cart.findIndex(item =>
        item.id === productId && JSON.stringify(item.variant || {}) === variantString
    );

    if (existingItemIndex > -1) {
        cart[existingItemIndex].quantity += quantity;
    } else {
        cart.push({ id: productId, quantity: quantity, variant: variant });
    }
    saveCart(cart);
}

function updateCartCount() {
    const cartCountElement = document.getElementById('cart-count-nav'); // Target the new nav cart count
    const navCartLink = document.getElementById('nav-cart-link'); // Target the entire new nav cart link
    
    if (cartCountElement && navCartLink) { // Ensure elements exist before trying to update them
        const cart = getCart();
        const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
        
        cartCountElement.textContent = totalItems; // Always set the text content
        
        // Only trigger pulse animation if an item was added and this isn't the initial page load on cart page
        const isCartPage = window.location.pathname.split('/').pop() === 'cart.html';
        if (totalItems > 0 && !navCartLink.classList.contains('cart-pulse') && !isCartPage) {
            navCartLink.classList.add('cart-pulse');
            // Remove pulse animation after it completes to allow re-triggering
            navCartLink.addEventListener('animationend', () => {
                navCartLink.classList.remove('cart-pulse');
            }, { once: true });
            cartCountElement.style.display = 'flex'; // Ensure it's visible if items > 0
        } else if (totalItems === 0) {
            cartCountElement.style.display = 'none'; // Hide if cart is empty
            navCartLink.classList.remove('cart-pulse');
        } else {
            // For updates on cart page, or if pulse already running
            cartCountElement.style.display = 'flex';
        }

        // Update the theme parameter on the cart link immediately
        updateLinkWithTheme(navCartLink);
    }
}

function removeFromCart(productId, variant = {}) {
    let cart = getCart();
    const variantString = JSON.stringify(variant || {});
    cart = cart.filter(item =>
        !(item.id === productId && JSON.stringify(item.variant || {}) === variantString)
    );
    saveCart(cart);
}

function updateCartItemQuantity(productId, newQuantity, variant = {}) {
    let cart = getCart();
    const variantString = JSON.stringify(variant || {});
    const itemIndex = cart.findIndex(item =>
        item.id === productId && JSON.stringify(item.variant || {}) === variantString
    );

    if (itemIndex > -1) {
        if (newQuantity <= 0) {
            cart.splice(itemIndex, 1);
        } else {
            cart[itemIndex].quantity = newQuantity;
        }
    }
    saveCart(cart);
}

// --- Magnetic Buttons Effect ---
function initMagneticButtons(selector = '.magnetic-btn') {
    const magneticButtons = document.querySelectorAll(selector);

    magneticButtons.forEach(button => {
        const strength = 0.3; // Reduced strength for professionalism
        let bounds;
        let centerX, centerY;

        // Store event handlers to allow proper removal
        if (!button._magneticMouseMoveHandler) {
            button._magneticMouseMoveHandler = (e) => {
                const mouseX = e.clientX;
                const mouseY = e.clientY;

                const offsetX = (mouseX - centerX) * strength;
                const offsetY = (mouseY - centerY) * strength;

                button.style.transform = `translate(${offsetX}px, ${offsetY}px)`;
            };
        }

        if (!button._magneticMouseLeaveHandler) {
            button._magneticMouseLeaveHandler = () => {
                button.style.transform = `translate(0px, 0px)`;
            };
        }
        
        // Remove existing listeners to prevent duplicates if initMagneticButtons is called multiple times
        button.removeEventListener('mousemove', button._magneticMouseMoveHandler);
        button.removeEventListener('mouseleave', button._magneticMouseLeaveHandler);

        // Add listeners
        button.addEventListener('mousemove', button._magneticMouseMoveHandler);
        button.addEventListener('mouseleave', button._magneticMouseLeaveHandler);

        // Initial setup and re-calc on resize/scroll
        const updateBounds = () => {
            bounds = button.getBoundingClientRect();
            centerX = bounds.left + bounds.width / 2;
            centerY = bounds.top + bounds.height / 2;
        };
        updateBounds();
        window.addEventListener('resize', updateBounds);
        
        let rAF;
        window.addEventListener('scroll', () => {
            cancelAnimationFrame(rAF);
            rAF = requestAnimationFrame(updateBounds);
        });
    });
}


// --- 3D Tilt Effect for Product Cards ---
function initTiltEffects() {
    const tiltElements = document.querySelectorAll('.tilt-effect');

    tiltElements.forEach(element => {
        const maxTilt = 5; // Reduced max tilt for professionalism
        const hoverScale = 1.01; // Reduced hover scale

        // Store event handlers to allow proper removal
        if (!element._tiltMouseMoveHandler) {
            element._tiltMouseMoveHandler = (e) => {
                const bounds = element.getBoundingClientRect();
                const x = e.clientX - bounds.left;
                const y = e.clientY - bounds.top;

                const xAxis = (bounds.height / 2 - y) / bounds.height * maxTilt;
                const yAxis = (x - bounds.width / 2) / bounds.width * maxTilt;

                element.style.transform = `perspective(1000px) rotateX(${xAxis}deg) rotateY(${yAxis}deg) scale(${hoverScale})`;
                element.style.boxShadow = `var(--shadow-medium), var(--hover-shadow-subtle)`; /* Use subtle hover shadow */
            };
        }
        if (!element._tiltMouseLeaveHandler) {
            element._tiltMouseLeaveHandler = () => {
                element.style.transform = `perspective(1000px) rotateX(0deg) rotateY(0deg) scale(1)`;
                element.style.boxShadow = `var(--shadow-medium)`;
            };
        }
        
        // Remove existing listeners to prevent duplicates
        element.removeEventListener('mousemove', element._tiltMouseMoveHandler);
        element.removeEventListener('mouseleave', element._tiltMouseLeaveHandler);

        // Add listeners
        element.addEventListener('mousemove', element._tiltMouseMoveHandler);
        element.addEventListener('mouseleave', element._tiltMouseLeaveHandler);
    });
}


// --- Scroll-Triggered Animations ---
// Global observer instance for scroll animations
let scrollAnimationObserver;

function initScrollAnimations() {
    // Disconnect existing observer if it exists
    if (scrollAnimationObserver) {
        scrollAnimationObserver.disconnect();
    }

    const animateElements = document.querySelectorAll('.scroll-animate');

    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.1
    };

    scrollAnimationObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animate');
                // Only unobserve if it's not a repeating animation
                // For simplicity, we unobserve all once they animate on screen.
                observer.unobserve(entry.target); 
            }
        });
    }, observerOptions);

    animateElements.forEach(element => {
        // Ensure element does not already have 'animate' class before observing
        // This prevents elements that are already animated from being reset
        if (!element.classList.contains('animate')) {
            scrollAnimationObserver.observe(element);
        }
    });
}

// --- Floating UI Elements (e.g., search bar) ---
function initFloatingUI(elementId, strength = 0.03) {
    const element = document.getElementById(elementId);
    if (!element) return;

    let bounds;
    let centerX, centerY;

    // Store event handlers to allow proper removal
    if (!element._floatingMouseMoveHandler) {
        element._floatingMouseMoveHandler = (e) => {
            const mouseX = e.clientX;
            const mouseY = e.clientY;

            const offsetX = (mouseX - centerX) * strength;
            const offsetY = (mouseY - centerY) * strength;

            element.style.transform = `translate(${offsetX}px, ${offsetY}px)`;
        };
    }
    if (!element._floatingMouseLeaveHandler) {
        element._floatingMouseLeaveHandler = () => {
            element.style.transform = `translate(0px, 0px)`;
        };
    }

    // Remove existing listeners to prevent duplicates if initFloatingUI is called multiple times
    element.removeEventListener('mousemove', element._floatingMouseMoveHandler);
    element.removeEventListener('mouseleave', element._floatingMouseLeaveHandler);

    // Add listeners
    element.addEventListener('mousemove', element._floatingMouseMoveHandler);
    element.addEventListener('mouseleave', element._floatingMouseLeaveHandler);


    // Initial setup and re-calc on resize/scroll
    const updateBounds = () => {
        bounds = element.getBoundingClientRect();
        centerX = bounds.left + bounds.width / 2;
        centerY = bounds.top + bounds.height / 2;
    };
    updateBounds();
    window.addEventListener('resize', updateBounds);
    
    let rAF;
    window.addEventListener('scroll', () => {
        cancelAnimationFrame(rAF);
        rAF = requestAnimationFrame(updateBounds);
    });
}


// --- Particle Background for Hero Section ---
function initParticles(canvasId) {
    const canvas = document.getElementById(canvasId);
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    let particles = [];
    const particleCount = 40; // Reduced particle count
    const colors = ['#4A90E2', '#E0E0EB']; // Muted colors for particles

    function resizeCanvas() {
        canvas.width = canvas.offsetWidth;
        canvas.height = canvas.offsetHeight;
        particles = [];
        createParticles();
    }

    class Particle {
        constructor(x, y, color) {
            this.x = x;
            this.y = y;
            this.size = Math.random() * 1.5 + 0.5; // Smaller particles
            this.speedX = Math.random() * 0.4 - 0.2; // Slower speed
            this.speedY = Math.random() * 0.4 - 0.2;
            this.color = color;
            this.opacity = Math.random() * 0.5 + 0.1; // More subtle opacity
            this.lifetime = Math.random() * 80 + 40;
            this.currentLife = 0;
        }

        update() {
            this.x += this.speedX;
            this.y += this.speedY;
            this.currentLife++;

            this.opacity -= 0.005;

            if (this.opacity <= 0 || this.currentLife >= this.lifetime || this.x < -this.size || this.x > canvas.width + this.size || this.y < -this.size || this.y > canvas.height + this.size) {
                this.reset();
            }
        }

        draw() {
            ctx.globalAlpha = this.opacity;
            ctx.fillStyle = this.color;
            ctx.shadowBlur = this.size * 2; // Subtle shadow
            ctx.shadowColor = this.color;
            ctx.beginPath();
            ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
            ctx.fill();
            ctx.globalAlpha = 1;
            ctx.shadowBlur = 0;
        }

        reset() {
            this.x = Math.random() * canvas.width;
            this.y = Math.random() * canvas.height;
            this.size = Math.random() * 1.5 + 0.5;
            this.speedX = Math.random() * 0.4 - 0.2;
            this.speedY = Math.random() * 0.4 - 0.2;
            this.color = colors[Math.floor(Math.random() * colors.length)];
            this.opacity = Math.random() * 0.5 + 0.1;
            this.lifetime = Math.random() * 80 + 40;
            this.currentLife = 0;
        }
    }

    function createParticles() {
        for (let i = 0; i < particleCount; i++) {
            particles.push(new Particle(
                Math.random() * canvas.width,
                Math.random() * canvas.height,
                colors[Math.floor(Math.random() * colors.length)]
            ));
        }
    }

    function animateParticles() {
        requestAnimationFrame(animateParticles);
        ctx.clearRect(0, 0, canvas.width, canvas.height);

        for (let i = 0; i < particles.length; i++) {
            particles[i].update();
            particles[i].draw();
        }
    }

    window.addEventListener('resize', resizeCanvas);
    resizeCanvas();
    animateParticles();
}