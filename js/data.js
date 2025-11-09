const staticProducts = [
    {
        id: "p001",
        name: "Wireless Noise-Cancelling Headphones (Gen 3)",
        description: "Immerse yourself in pure sound with our premium wireless headphones. Featuring advanced active noise cancellation, crystal-clear audio, and a sleek, ergonomic design for ultimate comfort.",
        price: 19999.00, // Converted from $249.99
        image: "https://cdn.mos.cms.futurecdn.net/xfZ3PMzkL6MTQg8UpvpV9-2560-80.jpg",
        category: "electronics",
        featured: true,
        details: {
            brand: "AudioTech Dynamics",
            connectivity: "Bluetooth 5.2",
            batteryLife: "40 hours",
            weight: "280g"
        },
        gallery: [
            "https://media-ik.croma.com/prod/https://media.tatacroma.com/Croma%20Assets/Communication/Headphones%20and%20Earphones/Images/311488_0_qead1p.png",
            "https://m.media-amazon.com/images/I/81vX1BaN0KL._AC_UF1000,1000_QL80_.jpg",
            "https://www.aptx.com/sites/default/files/2025-07/beyerdynamic%20Aventho%20100.jpg"
        ],
        variants: {
            colors: [
                { name: "Midnight Black", hex: "#1a1a1a", image: "https://media-ik.croma.com/prod/https://media.tatacroma.com/Croma%20Assets/Communication/Headphones%20and%20Earphones/Images/311488_0_qead1p.png" },
                { name: "Cosmic White", hex: "#f0f0f0", image: "https://m.media-amazon.com/images/I/81vX1BaN0KL._AC_UF1000,1000_QL80_.jpg" },
                { name: "Quantum Silver", hex: "#c0c0c0", image: "https://www.aptx.com/sites/default/files/2025-07/beyerdynamic%20Aventho%20100.jpg" }
            ],
            sizes: [] // Headphones usually don't have sizes
        }
    },
    {
        id: "p002",
        name: "Bio-Adaptive Smart T-Shirt",
        description: "Experience unparalleled comfort with our bio-adaptive t-shirt. Made from 100% recycled polymers, it adjusts to your body temperature and wicks moisture effortlessly. Perfect for the active urban dweller.",
        price: 3999.00, // Converted from $49.99
        image: "https://5.imimg.com/data5/SELLER/Default/2021/10/LO/KB/FX/9522130/mens-branded-t-shirts-wholesale-only.jpg",
        category: "apparel",
        featured: false,
        details: {
            material: "100% Recycled Polymers"
        },
        gallery: [
            "https://www.theblisstees.in/cdn/shop/files/14_195c7488-3420-4081-8634-c4978c0dc254.webp?v=1727853191",
            "https://inspiredtees.in/cdn/shop/files/19_b2d59498-11ec-475e-88d4-864a02c6bcd1.jpg?v=1725880953&width=1946"
        ],
        variants: {
            colors: [
                { name: "Void Black", hex: "#1a1a1a", image: "https://www.theblisstees.in/cdn/shop/files/14_195c7488-3420-4081-8634-c4978c0dc254.webp?v=1727853191" },
                { name: "Cyber Grey", hex: "#555555", image: "https://inspiredtees.in/cdn/shop/files/19_b2d59498-11ec-475e-88d4-864a02c6bcd1.jpg?v=1725880953&width=1946" },
                { name: "Electric Blue", hex: "#007bff", image: "https://t3.ftcdn.net/jpg/04/81/25/71/360_F_481257173_0cM6dYjQ77T0bK5iX68aTfD5gP423m0U.jpg" } // Example new image
            ],
            sizes: ["S", "M", "L", "XL"]
        }
    },
    {
        id: "p003",
        name: "Smart Home Security Camera",
        description: "Revolutionize your home security with our autonomous AI camera. Features 4K vision, facial recognition, and silent operation. Monitor your property 24/7 with real-time alerts.",
        price: 27999.00, // Converted from $349.50
        image: "https://m.media-amazon.com/images/I/410pAbxuDuL.jpg",
        category: "electronics",
        featured: true,
        details: {
            resolution: "4K UHD",
            features: "Autonomous Patrol, Facial Recognition, Two-Way Comms",
            storage: "Cloud / 256GB SSD"
        },
        gallery: [
            "https://rukminim2.flixcart.com/image/480/640/xif0q/home-security-camera/x/i/g/1-msh-6122024-indoor-security-camera-maizic-smarthome-original-imah8uanfmawz7jp.jpeg?q=90",
            "https://m.media-amazon.com/images/I/615sUviB1wL.jpg"
        ],
        variants: {
            colors: [
                { name: "Black", hex: "#000000", image: "https://rukminim2.flixcart.com/image/480/640/xif0q/home-security-camera/x/i/g/1-msh-6122024-indoor-security-camera-maizic-smarthome-original-imah8uanfmawz7jp.jpeg?q=90" },
                { name: "White", hex: "#FFFFFF", image: "https://m.media-amazon.com/images/I/615sUviB1wL.jpg" }
            ],
            sizes: []
        }
    },
    {
        id: "p004",
        name: "Ergonomic Office Chair",
        description: "Achieve peak focus and comfort with our premium ergonomic office chair. Engineered for perfect posture, featuring adaptive support and breathable mesh for all-day comfort.",
        price: 64999.00, // Converted from $799.00
        image: "https://m.media-amazon.com/images/I/71G38bbtxoL._AC_UF894,1000_QL80_.jpg",
        category: "home-goods",
        featured: true,
        details: {
            material: "Carbon Fiber, Memory Foam",
            adjustments: "Full Body Adaptive, Heated/Cooled Zones",
            weightCapacity: "350 lbs"
        },
        gallery: [
            "https://thesleepcompany.in/cdn/shop/files/Ultron_Premium_Ergonomic_mobile_grey_1.webp?v=1758116728&width=1200",
            "https://vergo.online/cdn/shop/files/transform-classic-highback-mesh-office-chair-black.jpg?v=1758694903&width=1200"
        ],
        variants: {
            colors: [
                { name: "Charcoal Grey", hex: "#36454F", image: "https://thesleepcompany.in/cdn/shop/files/Ultron_Premium_Ergonomic_mobile_grey_1.webp?v=1758116728&width=1200" },
                { name: "Classic Black", hex: "#000000", image: "https://vergo.online/cdn/shop/files/transform-classic-highback-mesh-office-chair-black.jpg?v=1758694903&width=1200" }
            ],
            sizes: []
        }
    },
    {
        id: "p005",
        name: "Portable Bluetooth Speaker",
        description: "Immerse yourself in 360-degree high-fidelity sound. This portable Bluetooth speaker delivers rich, detailed audio with a holographic soundstage, perfect for any environment.",
        price: 12999.00, // Converted from $159.99
        image: "https://i.rtings.com/assets/pages/bKL4AtS9/best-portable-bluetooth-speakers-20231026-medium.jpg?format=auto",
        category: "electronics",
        featured: false,
        details: {
            waterResistance: "IPX8",
            batteryLife: "18 hours",
            connectivity: "Bluetooth 5.2, Wi-Fi 6"
        },
        gallery: [
            "https://images.ctfassets.net/javen7msabdh/2siQvLLagLTBTTRVUirxLF/aa51a93497694c29b2a647ca3ca3682f/emberton-iii-cream-front-desktop.jpeg?w=1200&fm=jpg&q=85",
            "https://i.rtings.com/assets/products/Ps26sYDP/marshall-willen/design-medium.jpg?format=auto"
        ],
        variants: {
            colors: [
                { name: "Cream", hex: "#F5F5DC", image: "https://images.ctfassets.net/javen7msabdh/2siQvLLagLTBTTRVUirxLF/aa51a93497694c29b2a647ca3ca3682f/emberton-iii-cream-front-desktop.jpeg?w=1200&fm=jpg&q=85" },
                { name: "Black", hex: "#000000", image: "https://i.rtings.com/assets/products/Ps26sYDP/marshall-willen/design-medium.jpg?format=auto" }
            ],
            sizes: []
        }
    },
    {
        id: "p006",
        name: "Premium Leather Wallet",
        description: "A blend of classic craftsmanship and modern design. This wallet features genuine leather, offering multiple card slots and secure RFID data shielding.",
        price: 6799.00, // Converted from $85.00
        image: "https://fancybuckets.com/cdn/shop/files/629fb0b8-36a0-41e7-8e7f-7619b46947eb_87d30481-a393-4834-8dd4-cfa9b2e46e46.jpg?v=1726901032",
        category: "accessories",
        featured: false,
        details: {
            material: "Genuine Leather, Micro-weave Fabric",
            dimensions: "4.5 x 3.5 inches",
            slots: "8 card slots, 1 cash compartment, RFID shielded"
        },
        gallery: [
            "https://5.imimg.com/data5/SELLER/Default/2024/10/456255971/PT/XF/SY/131860226/66eac9d21320a0-500x500.jpeg",
            "https://hutch.pk/cdn/shop/files/Designer_Gucci_Leather_Men_Wallet_Black_Made_In_Italy.jpg?v=1728125473"
        ],
        variants: {
            colors: [
                { name: "Brown", hex: "#8B4513", image: "https://fancybuckets.com/cdn/shop/files/629fb0b8-36a0-41e7-8e7f-7619b46947eb_87d30481-a393-4834-8dd4-cfa9b2e46e46.jpg?v=1726901032" },
                { name: "Black", hex: "#000000", image: "https://hutch.pk/cdn/shop/files/Designer_Gucci_Leather_Men_Wallet_Black_Made_In_Italy.jpg?v=1728125473" }
            ],
            sizes: []
        }
    },
    {
        id: "p007",
        name: "Gourmet Coffee Pods (20-Pack)",
        description: "Ignite your senses with our gourmet coffee pods. Our proprietary blend of ethically sourced, high-altitude coffee beans delivers a rich, aromatic experience. Compatible with all major pod machines.",
        price: 2299.00, // Converted from $28.75
        image: "https://m.media-amazon.com/images/I/61CTOQimHBL.jpg",
        category: "food-drink",
        featured: true,
        details: {
            roast: "Medium-Dark",
            origin: "Andes Blend",
            count: "20 pods"
        },
        gallery: [
            "https://m.media-amazon.com/images/I/61TkA6pmsnL._AC_UF1000,1000_QL80_.jpg",
            "https://www.jiomart.com/images/product/original/rvrmurp1km/bevzilla-96-sachets-assorted-flavoured-instant-coffee-powder-box-192gm-24-sachets-each-flavour-french-vanilla-english-butterscotch-turkish-hazelnut-colombian-gold-100-arabica-beans-no-added-preservatives-makes-96-cups-premium-coffee-product-images-orvrmurp1km-p600805089-2-202311061801.jpg?im=Resize=(420,420)"
        ],
        variants: {
            colors: [],
            sizes: []
        }
    },
    {
        id: "p008",
        name: "High-Performance Training Mat",
        description: "Engineered for peak performance, this non-slip training mat offers superior cushioning and stability. Its self-cleaning surface provides a hygienic and comfortable workout experience.",
        price: 5999.00, // Converted from $74.99
        image: "https://www.gxmmat.us/cdn/shop/products/183x366_29f88a94-17d8-4575-a02f-cf7fc7c83492.jpg?v=1666919935&width=1800",
        category: "sports-fitness",
        featured: false,
        details: {
            material: "Smart Polymer, Recycled Rubber",
            thickness: "8mm",
            dimensions: "74 x 26 inches"
        },
        gallery: [
            "https://thermoskin.com/cdn/shop/files/3_8a86ec96-b8c5-4e5a-bfc3-dec3a2fa992e_1000x.png?v=1728952307",
            "https://5.imimg.com/data5/SELLER/Default/2024/8/440038562/ZM/RR/MD/4295025/exercise-mat-price-1-500x500.jpg"
        ],
        variants: {
            colors: [
                { name: "Blue", hex: "#0000FF", image: "https://www.gxmmat.us/cdn/shop/products/183x366_29f88a94-17d8-4575-a02f-cf7fc7c83492.jpg?v=1666919935&width=1800" },
                { name: "Black", hex: "#000000", image: "https://thermoskin.com/cdn/shop/files/3_8a86ec96-b8c5-4e5a-bfc3-dec3a2fa992e_1000x.png?v=1728952307" }
            ],
            sizes: []
        }
    },
    {
        id: "p009",
        name: "Chronos Smartwatch",
        description: "The Chronos Smartwatch combines timeless elegance with cutting-edge technology. Features a durable sapphire display, biometric sensors, and seamless connectivity to your digital life.",
        price: 25999.00, // Converted from $320.00
        image: "https://www.hindustantimes.com/ht-img/img/2023/12/26/550x309/pexels-mohi-syed-518419_1703573669105_1703573678909.jpg",
        category: "accessories",
        featured: true,
        details: {
            movement: "Digital / Biometric",
            caseMaterial: "Titanium Alloy",
            strapMaterial: "Silicone (interchangeable)",
            waterResistance: "100m",
            features: "Heart Rate, GPS, Notifications"
        },
        gallery: [
            "https://www.stuff.tv/wp-content/uploads/sites/2/2021/08/lg-watch-urbane-lte.jpg",
            "https://m.media-amazon.com/images/I/5152XJRdINL._UF1000,1000_QL80_.jpg"
        ],
        variants: {
            colors: [
                { name: "Black", hex: "#000000", image: "https://www.stuff.tv/wp-content/uploads/sites/2/2021/08/lg-watch-urbane-lte.jpg" },
                { name: "Silver", hex: "#C0C0C0", image: "https://m.media-amazon.com/images/I/5152XJRdINL._UF1000,1000_QL80_.jpg" }
            ],
            sizes: []
        }
    },
    {
        id: "p010",
        name: "Aroma Diffuser with Ambient Light",
        description: "Transform your living space with our Aroma Diffuser. Utilizes advanced ultrasonic technology to disperse essential oils, enhanced by ambient light effects for a serene atmosphere.",
        price: 7199.00, // Converted from $89.99
        image: "https://m.media-amazon.com/images/I/518CsibdzXL._UF894,1000_QL80_.jpg",
        category: "home-goods",
        featured: false,
        details: {
            capacity: "500ml",
            material: "Anodized Aluminum, Glass",
            features: "Programmable Timer, Ambient Lighting, Whisper Quiet"
        },
        gallery: [
            "https://m.media-amazon.com/images/I/7149ASHaL5L.jpg",
            "https://m.media-amazon.com/images/I/81C921QJKbL.jpg"
        ],
        variants: {
            colors: [
                { name: "White", hex: "#FFFFFF", image: "https://m.media-amazon.com/images/I/518CsibdzXL._UF894,1000_QL80_.jpg" },
                { name: "Dark Wood", hex: "#6F4E37", image: "https://m.media-amazon.com/images/I/7149ASHaL5L.jpg" }
            ],
            sizes: []
        }
    }
];

// Key for storing dynamically added products in localStorage
const DYNAMIC_PRODUCTS_KEY = 'admin_products';

// Function to get dynamic products from localStorage
function getDynamicProducts() {
    try {
        const dynamicProducts = JSON.parse(localStorage.getItem(DYNAMIC_PRODUCTS_KEY) || '[]');
        return Array.isArray(dynamicProducts) ? dynamicProducts : [];
    } catch (e) {
        console.error("Error parsing dynamic products from localStorage:", e);
        return [];
    }
}

// Function to save dynamic products to localStorage
function saveDynamicProducts(productsArray) {
    localStorage.setItem(DYNAMIC_PRODUCTS_KEY, JSON.stringify(productsArray));
}

// Function to add a single dynamic product
function addDynamicProduct(product) {
    const dynamicProducts = getDynamicProducts();
    dynamicProducts.push(product);
    saveDynamicProducts(dynamicProducts);
}

// Function to remove a dynamic product
function removeDynamicProduct(productId) {
    let dynamicProducts = getDynamicProducts();
    // Ensure we only remove if it's not a static product (simple check based on ID pattern)
    // Static IDs are like "p001", dynamic are like "p1700000000000"
    const isStatic = staticProducts.some(p => p.id === productId);
    if (isStatic) {
        console.warn(`Attempted to remove static product ${productId}. Operation aborted.`);
        return;
    }

    dynamicProducts = dynamicProducts.filter(p => p.id !== productId);
    saveDynamicProducts(dynamicProducts);
}

// Function to get all products (static + dynamic)
function getAllProducts() {
    return [...staticProducts, ...getDynamicProducts()];
}

// For display purposes, mapping categories to user-friendly names
const categoryDisplayNames = {
    "electronics": "Electronics",
    "apparel": "Apparel",
    "home-goods": "Home Goods",
    "accessories": "Accessories",
    "food-drink": "Food & Drink",
    "sports-fitness": "Sports & Fitness"
    // Add new categories here if dynamically added products introduce them, or retrieve dynamically
};

// Function to get unique categories from all products
function getUniqueCategories() {
    const allProducts = getAllProducts();
    const categoriesSet = new Set(allProducts.map(p => p.category));
    return [...categoriesSet];
}