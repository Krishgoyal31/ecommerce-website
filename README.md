# StylishFinds E-commerce Website - Cyberpunk Edition

Welcome to StylishFinds, a multi-page e-commerce website reimagined with a cinematic, futuristic, and ultra-smooth dark theme, reminiscent of shopping inside a sci-fi movie. This project demonstrates a hyper-modern UI with neon glow effects, dynamic animations, and an immersive user experience, all built with HTML, CSS, and vanilla JavaScript.

## Features

*   **Next-Gen Dark Theme:** Dominated by deep black backgrounds, electric blue, and purple gradients, enhanced with vibrant neon glows.
*   **Dynamic Homepage:**
    *   **3D-Style Hero Banner:** Features animated background particles, subtly floating product cards, and interactive hover motion effects.
    *   **Magnetic Buttons:** Buttons subtly attract the cursor for a tactile, responsive feel.
    *   **Glassy Navigation Bar:** Translucent, blurred navigation for a sleek, futuristic look, with a subtle outline for better visibility.
    *   **Animated Category Transitions:** Smooth visual feedback on category interaction.
*   **Interactive Product Display:**
    *   **Product Cards:** Each card features a 3D tilt effect on hover, soft glowing borders, and animated "Add to Cart" feedback.
    *   **Cart Count Pulse:** The cart count in the navigation subtly pulses with a neon glow whenever an item is added, providing immediate visual confirmation.
*   **Multi-Page Experience:**
    *   **Home, Shop, About, Contact, Cart, and Checkout pages:** All consistently styled in the futuristic dark theme.
    *   **Live Search & Filter Animations:** On the Shop page, products can be searched in real-time and filtered with smooth visual transitions.
    *   **Floating UI Elements:** Key interactive elements respond subtly to cursor movement, adding to the immersive feel.
*   **Smooth Animations & Interactivity:**
    *   **Scroll-Triggered Animations:** Elements gracefully fade in and scale up as they enter the viewport.
    *   **Dark/Light Mode Switch:** A sleek, minimal toggle switch for theme toggling, which now reliably preserves theme across page reloads using URL parameters as a fallback.
    *   **Product Details Page:** Includes animated image zoom on hover, interactive variant selectors, and a "You Might Also Like" carousel that auto-slides with easing effects.
*   **Responsive Design:** Adapts seamlessly to various screen sizes, maintaining the immersive experience across devices.

## Project Structure

```
e-commerce-site/
├── index.html              # Homepage with animated hero and featured products
├── products.html           # Product listing page with filters and live search
├── product-detail.html     # Individual product detail page with zoom and carousel
├── cart.html               # Shopping cart page with dynamic updates
├── checkout.html           # Checkout page for shipping and payment
├── css/
│   └── style.css           # All project-wide CSS styles, themes, and animations
└── js/
    ├── data.js             # Sample product data (simulated backend)
    ├── main.js             # Global JavaScript functionalities (cart, theme, magnetic buttons, scroll animations, tilt effects)
    ├── products.js         # JavaScript for product listing page (filters, sorting, search, rendering)
    ├── product-detail.js   # JavaScript for product detail page (loading data, image zoom, carousel, variant selectors)
    └── cart.js             # JavaScript for shopping cart page (rendering, quantity updates, removal)
```

## How to Run

1.  **Clone the repository (or download the files):**
    ```bash
    git clone <repository-url>
    cd e-commerce-site
    ```
2.  **Open `index.html` in your web browser.**
    **IMPORTANT:** For the best experience and to ensure features like theme persistence work correctly, **use a local development server** (e.g., VS Code's Live Server extension, `http-server` npm package, or Python's `SimpleHTTPServer`). Opening `file:///` paths directly may cause issues with `localStorage` and other browser security policies.

## Technologies Used

*   **HTML5:** For structuring the web content.
*   **CSS3:** For extensive styling, gradients, neon effects, transitions, and keyframe animations.
*   **JavaScript (ES6+):** For interactive elements, dynamic content loading, client-side logic (e.g., cart management using `localStorage` and URL parameters), scroll animations (`IntersectionObserver`), mousemove effects, and carousel control.
*   **Font Awesome:** For futuristic icons.
*   **Google Fonts (Orbitron & Montserrat):** For typography that enhances the sci-fi aesthetic.

## Customization

*   **`js/data.js`:** Modify the `products` array to add, edit, or remove products. Extend product details for more variant options.
*   **`css/style.css`:** Adjust color variables, gradient mixes, neon glow intensities, and animation timings to fine-tune the visual style.
*   **HTML files:** Update content, add more pages, or integrate new sections to further enhance the futuristic theme.
*   **`js/main.js`:** Modify animation triggers, magnetic strength, or tilt intensity.

This project aims to provide an immersive, high-fidelity e-commerce experience purely through front-end technologies, pushing the boundaries of vanilla HTML, CSS, and JavaScript.