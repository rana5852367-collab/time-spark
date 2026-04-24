    // ============================================================
    //  WATCHES E-COMMERCE — PRODUCT DATA STRUCTURE
    //  Use this data across: Men Page & Shop All Page
    // ============================================================

    export const menWatches = [
    {
        id: "mw-001",
        name: "Chrono Storm",
        brand: "Veltore",
        category: "men",
        subCategory: "Chronograph",
        price: 299.99,
        originalPrice: 399.99,
        discount: 25,
        currency: "USD",
        sku: "VEL-CHR-001",
        inStock: true,
        stockCount: 18,
        rating: 4.8,
        reviewCount: 124,
        isFeatured: true,
        isNewArrival: false,
        isBestSeller: true,
        tags: ["chronograph", "luxury", "steel", "men", "bestseller"],

        images: {
        main: "/images/men/chrono-storm-main.jpg",
        gallery: [
            "/images/men/chrono-storm-1.jpg",
            "/images/men/chrono-storm-2.jpg",
            "/images/men/chrono-storm-3.jpg",
        ],
        thumbnail: "/images/men/chrono-storm-thumb.jpg",
        },

        specs: {
        caseDiameter: "44mm",
        caseThickness: "12mm",
        caseMaterial: "316L Stainless Steel",
        dialColor: "Midnight Black",
        crystal: "Sapphire Crystal",
        movement: "Swiss Automatic",
        powerReserve: "42 Hours",
        waterResistance: "100m / 330ft",
        strapMaterial: "Italian Leather",
        strapColor: "Dark Brown",
        buckle: "Tang Buckle",
        lug: "22mm",
        weight: "145g",
        },

        features: [
        "Chronograph Function",
        "Date Display",
        "Luminous Hands",
        "Screw-down Crown",
        "Anti-reflective Coating",
        ],

        description:
        "The Chrono Storm is built for the modern man who demands both performance and style. Swiss automatic movement inside a rugged steel case.",

        shortDescription: "Swiss automatic chronograph with sapphire crystal.",

        slug: "chrono-storm-veltore",
    },

    {
        id: "mw-002",
        name: "Obsidian Classic",
        brand: "Norvik",
        category: "men",
        subCategory: "Dress Watch",
        price: 189.99,
        originalPrice: 189.99,
        discount: 0,
        currency: "USD",
        sku: "NRV-DRS-002",
        inStock: true,
        stockCount: 34,
        rating: 4.6,
        reviewCount: 89,
        isFeatured: true,
        isNewArrival: true,
        isBestSeller: false,
        tags: ["dress", "classic", "leather", "men", "new"],

        images: {
        main: "/images/men/obsidian-classic-main.jpg",
        gallery: [
            "/images/men/obsidian-classic-1.jpg",
            "/images/men/obsidian-classic-2.jpg",
        ],
        thumbnail: "/images/men/obsidian-classic-thumb.jpg",
        },

        specs: {
        caseDiameter: "40mm",
        caseThickness: "9mm",
        caseMaterial: "Rose Gold PVD Steel",
        dialColor: "Ivory White",
        crystal: "Mineral Crystal",
        movement: "Japanese Quartz",
        powerReserve: "Battery (3 years)",
        waterResistance: "30m / 100ft",
        strapMaterial: "Genuine Leather",
        strapColor: "Cognac",
        buckle: "Deployment Clasp",
        lug: "20mm",
        weight: "98g",
        },

        features: [
        "Slim Profile Design",
        "Date Window",
        "Roman Numeral Dial",
        "Quick-release Strap",
        ],

        description:
        "A timeless dress watch with rose gold accents and an ivory dial. Perfect for formal occasions or daily office wear.",

        shortDescription: "Elegant dress watch with rose gold PVD case.",

        slug: "obsidian-classic-norvik",
    },

    {
        id: "mw-003",
        name: "Tidal Force",
        brand: "Deepmark",
        category: "men",
        subCategory: "Diver",
        price: 449.99,
        originalPrice: 549.99,
        discount: 18,
        currency: "USD",
        sku: "DPM-DIV-003",
        inStock: true,
        stockCount: 9,
        rating: 4.9,
        reviewCount: 217,
        isFeatured: true,
        isNewArrival: false,
        isBestSeller: true,
        tags: ["diver", "sport", "steel", "men", "sale"],

        images: {
        main: "/images/men/tidal-force-main.jpg",
        gallery: [
            "/images/men/tidal-force-1.jpg",
            "/images/men/tidal-force-2.jpg",
            "/images/men/tidal-force-3.jpg",
            "/images/men/tidal-force-4.jpg",
        ],
        thumbnail: "/images/men/tidal-force-thumb.jpg",
        },

        specs: {
        caseDiameter: "46mm",
        caseThickness: "14mm",
        caseMaterial: "316L Stainless Steel",
        dialColor: "Deep Blue",
        crystal: "Double-domed Sapphire",
        movement: "Automatic NH35A",
        powerReserve: "41 Hours",
        waterResistance: "300m / 1000ft",
        strapMaterial: "Rubber + Bracelet Included",
        strapColor: "Black / Steel",
        buckle: "Fold-over Clasp with Safety",
        lug: "24mm",
        weight: "210g",
        },

        features: [
        "Unidirectional Rotating Bezel",
        "Helium Escape Valve",
        "Super-LumiNova Indices",
        "Screw-down Crown",
        "200m+ Water Resistance",
        ],

        description:
        "Engineered for the deep, the Tidal Force is a professional diver's watch built to withstand the harshest underwater conditions.",

        shortDescription: "Professional diver watch — 300m water resistant.",

        slug: "tidal-force-deepmark",
    },

    {
        id: "mw-004",
        name: "Apex Pilot",
        brand: "Skyvane",
        category: "men",
        subCategory: "Pilot",
        price: 329.99,
        originalPrice: 329.99,
        discount: 0,
        currency: "USD",
        sku: "SKV-PLT-004",
        inStock: true,
        stockCount: 22,
        rating: 4.7,
        reviewCount: 156,
        isFeatured: false,
        isNewArrival: true,
        isBestSeller: false,
        tags: ["pilot", "aviator", "military", "men", "new"],

        images: {
        main: "/images/men/apex-pilot-main.jpg",
        gallery: [
            "/images/men/apex-pilot-1.jpg",
            "/images/men/apex-pilot-2.jpg",
        ],
        thumbnail: "/images/men/apex-pilot-thumb.jpg",
        },

        specs: {
        caseDiameter: "42mm",
        caseThickness: "11mm",
        caseMaterial: "Matte Black PVD Steel",
        dialColor: "Matte Black",
        crystal: "Anti-reflective Sapphire",
        movement: "Swiss Automatic",
        powerReserve: "38 Hours",
        waterResistance: "50m / 165ft",
        strapMaterial: "Calfskin Leather",
        strapColor: "Black",
        buckle: "Tang Buckle",
        lug: "22mm",
        weight: "130g",
        },

        features: [
        "Large Arabic Numerals",
        "GMT Function",
        "Anti-magnetic Case",
        "Luminous Hands & Indices",
        "Crown Protection Guards",
        ],

        description:
        "Inspired by classic aviation instruments, the Apex Pilot delivers bold legibility and precision with a military-grade aesthetic.",

        shortDescription: "Aviation-inspired automatic with GMT function.",

        slug: "apex-pilot-skyvane",
    },

    {
        id: "mw-005",
        name: "Carbon Rush",
        brand: "Veltore",
        category: "men",
        subCategory: "Sport",
        price: 219.99,
        originalPrice: 279.99,
        discount: 21,
        currency: "USD",
        sku: "VEL-SPT-005",
        inStock: false,
        stockCount: 0,
        rating: 4.5,
        reviewCount: 73,
        isFeatured: false,
        isNewArrival: false,
        isBestSeller: false,
        tags: ["sport", "carbon", "rubber", "men", "sale", "out-of-stock"],

        images: {
        main: "/images/men/carbon-rush-main.jpg",
        gallery: [
            "/images/men/carbon-rush-1.jpg",
            "/images/men/carbon-rush-2.jpg",
        ],
        thumbnail: "/images/men/carbon-rush-thumb.jpg",
        },

        specs: {
        caseDiameter: "45mm",
        caseThickness: "13mm",
        caseMaterial: "Carbon Fiber Composite",
        dialColor: "Orange & Black",
        crystal: "Hardened Mineral",
        movement: "Japanese Quartz Chronograph",
        powerReserve: "Battery (2 years)",
        waterResistance: "100m / 330ft",
        strapMaterial: "Silicone Rubber",
        strapColor: "Black",
        buckle: "Buckle Clasp",
        lug: "24mm",
        weight: "88g",
        },

        features: [
        "Chronograph Function",
        "Tachymeter Bezel",
        "Shock Resistant",
        "Lightweight Carbon Case",
        ],

        description:
        "Built for speed and endurance. The Carbon Rush combines ultra-light carbon fiber construction with a bold sport aesthetic.",

        shortDescription: "Lightweight carbon sport chronograph.",

        slug: "carbon-rush-veltore",
    },

    {
        id: "mw-006",
        name: "Meridian GMT",
        brand: "Norvik",
        category: "men",
        subCategory: "GMT",
        price: 519.99,
        originalPrice: 519.99,
        discount: 0,
        currency: "USD",
        sku: "NRV-GMT-006",
        inStock: true,
        stockCount: 7,
        rating: 4.9,
        reviewCount: 48,
        isFeatured: true,
        isNewArrival: true,
        isBestSeller: false,
        tags: ["gmt", "travel", "steel", "men", "luxury", "new"],

        images: {
        main: "/images/men/meridian-gmt-main.jpg",
        gallery: [
            "/images/men/meridian-gmt-1.jpg",
            "/images/men/meridian-gmt-2.jpg",
            "/images/men/meridian-gmt-3.jpg",
        ],
        thumbnail: "/images/men/meridian-gmt-thumb.jpg",
        },

        specs: {
        caseDiameter: "41mm",
        caseThickness: "12mm",
        caseMaterial: "Polished & Brushed Steel",
        dialColor: "Root Beer (Brown/Black Gradient)",
        crystal: "Sapphire Crystal",
        movement: "Swiss Automatic GMT",
        powerReserve: "48 Hours",
        waterResistance: "100m / 330ft",
        strapMaterial: "Oyster Bracelet",
        strapColor: "Steel",
        buckle: "Fold-over Oyster Clasp",
        lug: "20mm",
        weight: "185g",
        },

        features: [
        "Dual Time Zone",
        "24-hour GMT Hand",
        "Bidirectional Rotating Bezel",
        "Cyclops Date Lens",
        "Jubilee Bracelet Option",
        ],

        description:
        "Travel across time zones in style. The Meridian GMT is a refined travel companion with dual timezone tracking and premium finishing.",

        shortDescription: "Swiss automatic GMT for the seasoned traveller.",

        slug: "meridian-gmt-norvik",
    },
    ];

    // ============================================================
    //  FILTER & UTILITY HELPERS
    // ============================================================

    /** Get all men's watches */
    export const getMenWatches = () =>
    menWatches.filter((w) => w.category === "men");

    /** Get featured watches (for homepage or Men page hero) */
    export const getFeaturedWatches = () => menWatches.filter((w) => w.isFeatured);

    /** Get new arrivals */
    export const getNewArrivals = () => menWatches.filter((w) => w.isNewArrival);

    /** Get best sellers */
    export const getBestSellers = () => menWatches.filter((w) => w.isBestSeller);

    /** Get in-stock watches only */
    export const getInStockWatches = () => menWatches.filter((w) => w.inStock);

    /** Get watches on sale */
    export const getSaleWatches = () => menWatches.filter((w) => w.discount > 0);

    /** Filter by subCategory (e.g. "Chronograph", "Diver", "GMT") */
    export const getBySubCategory = (sub) =>
    menWatches.filter((w) => w.subCategory === sub);

    /** Filter by brand */
    export const getByBrand = (brand) =>
    menWatches.filter((w) => w.brand === brand);

    /** Get watch by slug (for product detail page) */
    export const getBySlug = (slug) => menWatches.find((w) => w.slug === slug);

    /** Get watch by id */
    export const getById = (id) => menWatches.find((w) => w.id === id);

    /** Sort: price low to high */
    export const sortByPriceLow = () =>
    [...menWatches].sort((a, b) => a.price - b.price);

    /** Sort: price high to low */
    export const sortByPriceHigh = () =>
    [...menWatches].sort((a, b) => b.price - a.price);

    /** Sort: top rated */
    export const sortByRating = () =>
    [...menWatches].sort((a, b) => b.rating - a.rating);

    // ============================================================
    //  AVAILABLE FILTER OPTIONS (for sidebar/filter UI)
    // ============================================================

    export const filterOptions = {
    brands: ["Veltore", "Norvik", "Deepmark", "Skyvane"],
    subCategories: [
        "Chronograph",
        "Dress Watch",
        "Diver",
        "Pilot",
        "Sport",
        "GMT",
    ],
    priceRanges: [
        { label: "Under $200", min: 0, max: 200 },
        { label: "$200 – $350", min: 200, max: 350 },
        { label: "$350 – $500", min: 350, max: 500 },
        { label: "Over $500", min: 500, max: Infinity },
    ],
    features: [
        "Sapphire Crystal",
        "Automatic Movement",
        "Chronograph",
        "GMT Function",
        "Water Resistant 100m+",
        "Date Display",
    ],
    };