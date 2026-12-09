// ======================================
// 1. HIDE PRELOADER IMMEDIATELY & SAFELY
// ======================================
function hidePageLoader() {
    const loader = document.getElementById("pageLoader");
    if (loader && !loader.classList.contains("hidden")) {
        loader.classList.add("hidden");
        setTimeout(() => {
            loader.style.display = "none";
        }, 800);
    }
}

if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", () => setTimeout(hidePageLoader, 1100));
} else {
    setTimeout(hidePageLoader, 1100);
}
setTimeout(hidePageLoader, 2500);

try {
    localStorage.removeItem("alRayedTheme");
} catch (_) {}

// ======================================
// 2. AL RAYED STORE - PRODUCTS & DEALS DATA
// ======================================
const products = [
    // --- البوكس الأساسي + عروض إضافية ---
    {
        id: 99,
        name: "بوكس التمور الملكية والعسل (عرض خاص)",
        category: "dates",
        categoryName: "عروض حصرية",
        price: 119,
        oldPrice: 155,
        isDeal: true,
        dealLabel: "عرض البوكس",
        image: "assets/Gemini_Generated_Image_n1teven1teven1te.png"
    },
    {
        id: 101,
        name: "عرض 2 كجم تمر مجدول فاخر",
        category: "dates",
        categoryName: "عروض التمور",
        price: 74,
        oldPrice: 90,
        isDeal: true,
        dealLabel: "خصم 18%",
        image: "[https://cdn.salla.sa/bvYXx/MVjVJcdTBmyxcb2pK56EfAZ4YtLqdkWkkXroSWmF.jpg](https://cdn.salla.sa/bvYXx/MVjVJcdTBmyxcb2pK56EfAZ4YtLqdkWkkXroSWmF.jpg)"
    },
    {
        id: 102,
        name: "عرض عبوتين عسل طبيعي صافي",
        category: "food",
        categoryName: "عروض العسل",
        price: 58,
        oldPrice: 70,
        isDeal: true,
        dealLabel: "وفر 12 ر.س",
        image: "[https://i.ebayimg.com/images/g/XrkAAOSwvkdl9i02/s-l1600.webp](https://i.ebayimg.com/images/g/XrkAAOSwvkdl9i02/s-l1600.webp)"
    },
    {
        id: 103,
        name: "سلة الفواكه الموسمية الطازجة",
        category: "fruits",
        categoryName: "عروض الطازج",
        price: 24,
        oldPrice: 30,
        isDeal: true,
        dealLabel: "خصم 20%",
        image: "[https://images.unsplash.com/photo-1464965911861-746a04b4bca6?w=600](https://images.unsplash.com/photo-1464965911861-746a04b4bca6?w=600)"
    },
    {
        id: 104,
        name: "عرض زيت زيتون بكر + أرز بسمتي 5 كجم",
        category: "food",
        categoryName: "عروض المطبخ",
        price: 54,
        oldPrice: 66,
        isDeal: true,
        dealLabel: "وفر 12 ر.س",
        image: "[https://images.unsplash.com/photo-1474979266404-7eaacbcd87c5?w=600](https://images.unsplash.com/photo-1474979266404-7eaacbcd87c5?w=600)"
    },

    // --- خضروات ---
    {
        id: 1,
        name: "طماطم طازجة",
        category: "vegetables",
        categoryName: "خضروات",
        price: 4.5,
        image: "[https://images.unsplash.com/photo-1546094096-0df4bcaaa337?w=600](https://images.unsplash.com/photo-1546094096-0df4bcaaa337?w=600)"
    },
    {
        id: 2,
        name: "خيار طازج",
        category: "vegetables",
        categoryName: "خضروات",
        price: 5,
        image: "[https://images.unsplash.com/photo-1604977042946-1eecc30f269e?w=600](https://images.unsplash.com/photo-1604977042946-1eecc30f269e?w=600)"
    },
    {
        id: 3,
        name: "جزر طازج",
        category: "vegetables",
        categoryName: "خضروات",
        price: 6,
        image: "[https://images.unsplash.com/photo-1445282768818-728615cc910a?w=600](https://images.unsplash.com/photo-1445282768818-728615cc910a?w=600)"
    },
    {
        id: 12,
        name: "بروكلي",
        category: "vegetables",
        categoryName: "خضروات",
        price: 8,
        image: "[https://images.unsplash.com/photo-1459411621453-7b03977f4bfc?w=600](https://images.unsplash.com/photo-1459411621453-7b03977f4bfc?w=600)"
    },

    // --- فواكه ---
    {
        id: 4,
        name: "تفاح أحمر",
        category: "fruits",
        categoryName: "فواكه",
        price: 9,
        image: "[https://images.unsplash.com/photo-1560806887-1e4cd0b6cbd6?w=600](https://images.unsplash.com/photo-1560806887-1e4cd0b6cbd6?w=600)"
    },
    {
        id: 5,
        name: "موز طازج",
        category: "fruits",
        categoryName: "فواكه",
        price: 7,
        image: "[https://images.unsplash.com/photo-1571771894821-ce9b6c11b08e?w=600](https://images.unsplash.com/photo-1571771894821-ce9b6c11b08e?w=600)"
    },
    {
        id: 6,
        name: "برتقال",
        category: "fruits",
        categoryName: "فواكه",
        price: 6.5,
        image: "[https://images.unsplash.com/photo-1547514701-42782101795e?w=600](https://images.unsplash.com/photo-1547514701-42782101795e?w=600)"
    },
    {
        id: 11,
        name: "فراولة طازجة",
        category: "fruits",
        categoryName: "فواكه",
        price: 12,
        image: "[https://images.unsplash.com/photo-1464965911861-746a04b4bca6?w=600](https://images.unsplash.com/photo-1464965911861-746a04b4bca6?w=600)"
    },

    // --- تمور سعودية فاخرة ---
    {
        id: 7,
        name: "تمر سكري ملكي (1 كجم)",
        category: "dates",
        categoryName: "تمور",
        price: 28,
        image: "[https://i.ebayimg.com/images/g/Na8AAOSwqCpmOn42/s-l1600.webp](https://i.ebayimg.com/images/g/Na8AAOSwqCpmOn42/s-l1600.webp)"
    },
    {
        id: 8,
        name: "تمر مجدول فاخر (1 كجم)",
        category: "dates",
        categoryName: "تمور",
        price: 45,
        image: "[https://cdn.salla.sa/bvYXx/MVjVJcdTBmyxcb2pK56EfAZ4YtLqdkWkkXroSWmF.jpg](https://cdn.salla.sa/bvYXx/MVjVJcdTBmyxcb2pK56EfAZ4YtLqdkWkkXroSWmF.jpg)"
    },
    {
        id: 21,
        name: "تمر عجوة المدينة (500 جم)",
        category: "dates",
        categoryName: "تمور",
        price: 55,
        image: "[https://m.media-amazon.com/images/I/91j2btmiJ+L.jpg](https://m.media-amazon.com/images/I/91j2btmiJ+L.jpg)"
    },
    {
        id: 22,
        name: "تمر خلاص الأحساء مكنوز (1 كجم)",
        category: "dates",
        categoryName: "تمور",
        price: 22,
        image: "[https://cdn.mafrservices.com/sys-master-root/h14/h06/11148243337246/571066_main.jpg?im=Resize=376](https://cdn.mafrservices.com/sys-master-root/h14/h06/11148243337246/571066_main.jpg?im=Resize=376)"
    },
    {
        id: 23,
        name: "تمر صقعي فاخر (1 كجم)",
        category: "dates",
        categoryName: "تمور",
        price: 34,
        image: "[https://i.ebayimg.com/images/g/eqMAAOSwloJlNNtL/s-l1600.webp](https://i.ebayimg.com/images/g/eqMAAOSwloJlNNtL/s-l1600.webp)"
    },

    // --- مواد غذائية ---
    {
        id: 9,
        name: "عسل طبيعي",
        category: "food",
        categoryName: "مواد غذائية",
        price: 35,
        image: "[https://i.ebayimg.com/images/g/XrkAAOSwvkdl9i02/s-l1600.webp](https://i.ebayimg.com/images/g/XrkAAOSwvkdl9i02/s-l1600.webp)"
    },
    {
        id: 10,
        name: "زيت زيتون بكر",
        category: "food",
        categoryName: "مواد غذائية",
        price: 28,
        image: "[https://images.unsplash.com/photo-1474979266404-7eaacbcd87c5?w=600](https://images.unsplash.com/photo-1474979266404-7eaacbcd87c5?w=600)"
    },
    {
        id: 13,
        name: "أرز بسمتي هندي (5 كجم)",
        category: "food",
        categoryName: "مواد غذائية",
        price: 38,
        image: "[https://images.unsplash.com/photo-1586201375761-83865001e31c?w=600](https://images.unsplash.com/photo-1586201375761-83865001e31c?w=600)"
    },
    {
        id: 14,
        name: "سكر أبيض ناعم (2 كجم)",
        category: "food",
        categoryName: "مواد غذائية",
        price: 9.5,
        image: "[https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRHf073WoZH3FkDhOSjzbDjwiS39hS-7cfqimNbPoT1TQ&s=10](https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRHf073WoZH3FkDhOSjzbDjwiS39hS-7cfqimNbPoT1TQ&s=10)"
    },
    {
        id: 15,
        name: "زيت طبخ نباتي (1.5 لتر)",
        category: "food",
        categoryName: "مواد غذائية",
        price: 16,
        image: "[https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS6vqvQTB33nvQrG3pBuJYMuKt9LYv8AF7eA5VptvQIcg&s=10](https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS6vqvQTB33nvQrG3pBuJYMuKt9LYv8AF7eA5VptvQIcg&s=10)"
    },
    {
        id: 16,
        name: "مكرونة إيطالية",
        category: "food",
        categoryName: "مواد غذائية",
        price: 6,
        image: "[https://images.unsplash.com/photo-1551462147-ff29053bfc14?w=600](https://images.unsplash.com/photo-1551462147-ff29053bfc14?w=600)"
    },

    // --- سناكس وعصائر ---
    {
        id: 17,
        name: "شيبسي بطاطس بالملح والخل",
        category: "snacks",
        categoryName: "سناكس ومشروبات",
        price: 5.5,
        image: "[https://images.unsplash.com/photo-1566478989037-eec170784d0b?w=600](https://images.unsplash.com/photo-1566478989037-eec170784d0b?w=600)"
    },
    {
        id: 18,
        name: "شيبسي بالجبنة المتبلة",
        category: "snacks",
        categoryName: "سناكس ومشروبات",
        price: 5.5,
        image: "[https://images.unsplash.com/photo-1621447504864-d8686e12698c?w=600](https://images.unsplash.com/photo-1621447504864-d8686e12698c?w=600)"
    },
    {
        id: 19,
        name: "عصير برتقال طبيعي (1 لتر)",
        category: "snacks",
        categoryName: "سناكس ومشروبات",
        price: 8,
        image: "[https://images.unsplash.com/photo-1600271886742-f049cd451bba?w=600](https://images.unsplash.com/photo-1600271886742-f049cd451bba?w=600)"
    },
    {
        id: 20,
        name: "عصير مانجو طازج (1 لتر)",
        category: "snacks",
        categoryName: "سناكس ومشروبات",
        price: 9,
        image: "[https://images.unsplash.com/photo-1546173159-315724a31696?w=600](https://images.unsplash.com/photo-1546173159-315724a31696?w=600)"
    }
];

const extraOffers = [
    {
        id: 101,
        title: "عرض 2 كجم تمر مجدول فاخر",
        sub: "حبات مختارة بعناية وتغليف محكم يحفظ الطراوة.",
        tag: "عروض التمور",
        badge: "خصم 18%",
        price: 74,
        oldPrice: 90,
        image: "[https://cdn.salla.sa/bvYXx/MVjVJcdTBmyxcb2pK56EfAZ4YtLqdkWkkXroSWmF.jpg](https://cdn.salla.sa/bvYXx/MVjVJcdTBmyxcb2pK56EfAZ4YtLqdkWkkXroSWmF.jpg)"
    },
    {
        id: 102,
        title: "عرض عبوتين عسل طبيعي",
        sub: "مناسب للعائلة أو الهدايا بسعر توفير مميز.",
        tag: "عروض العسل",
        badge: "وفر 12 ر.س",
        price: 58,
        oldPrice: 70,
        image: "[https://i.ebayimg.com/images/g/XrkAAOSwvkdl9i02/s-l1600.webp](https://i.ebayimg.com/images/g/XrkAAOSwvkdl9i02/s-l1600.webp)"
    },
    {
        id: 103,
        title: "سلة الفواكه الطازجة اليومية",
        sub: "تشكيلة فواكه مختارة من أفضل المزارع يومياً.",
        tag: "عروض الطازج",
        badge: "خصم 20%",
        price: 24,
        oldPrice: 30,
        image: "[https://images.unsplash.com/photo-1464965911861-746a04b4bca6?w=600](https://images.unsplash.com/photo-1464965911861-746a04b4bca6?w=600)"
    },
    {
        id: 104,
        title: "باقة زيت الزيتون + أرز بسمتي",
        sub: "تجهيز متكامل للمطبخ اليومي بسعر مخفض.",
        tag: "عروض المطبخ",
        badge: "وفر 12 ر.س",
        price: 54,
        oldPrice: 66,
        image: "[https://images.unsplash.com/photo-1474979266404-7eaacbcd87c5?w=600](https://images.unsplash.com/photo-1474979266404-7eaacbcd87c5?w=600)"
    }
];

// ======================================
// 3. ELEMENTS & CONFIG
// ======================================
const STORE_WHATSAPP = "966597098044";
const FREE_SHIPPING_GOAL = 100;

const productsGrid = document.getElementById("productsGrid");
const categories = document.getElementById("categories");
const searchInput = document.getElementById("searchInput");
const searchBtn = document.getElementById("searchBtn");

const cartToggle = document.getElementById("cartToggle");
const cartDrawer = document.getElementById("cartDrawer");
const cartOverlay = document.getElementById("cartOverlay");
const closeCart = document.getElementById("closeCart");
const continueShopping = document.getElementById("continueShopping");

const cartItems = document.getElementById("cartItems");
const cartTotal = document.getElementById("cartTotal");
const cartCount = document.getElementById("cartCount");
const productsTotal = document.getElementById("productsTotal");
const toast = document.getElementById("toast");
const checkoutBtn = document.getElementById("checkoutBtn");

// ======================================
// 4. STATE
// ======================================
let selectedCategory = "all";
let searchTerm = "";
let cart = [];
let wishlist = JSON.parse(localStorage.getItem("alRayedWishlist") || "[]");
let activeDiscountPercent = 0;

try {
    const savedCart = JSON.parse(localStorage.getItem("alRayedCart") || "[]");
    if (Array.isArray(savedCart)) {
        cart = savedCart.filter(item =>
            products.some(p => p.id === item.id) &&
            Number.isInteger(item.quantity) &&
            item.quantity > 0
        );
    }
} catch (error) {
    cart = [];
}

function formatPrice(price) {
    return price.toFixed(2) + " ر.س";
}

// ======================================
// 5. NOTIFICATION (TOAST)
// ======================================
let toastTimer;
function showToast(message) {
    if (!toast) return;
    toast.textContent = message;
    toast.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
        toast.classList.remove("show");
    }, 2500);
}

// ======================================
// 6. SCROLL REVEAL OBSERVER (CLEAR STAGGER)
// ======================================
const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add("active");
        }
    });
}, { threshold: 0.1, rootMargin: "0px 0px -30px 0px" });

function applyScrollAnimations() {
    document.querySelectorAll(".section-heading, .category-index, .footer-column, .deal-card, .grid-mega-offer-box").forEach(sec => {
        sec.classList.add("reveal");
        revealObserver.observe(sec);
    });

    document.querySelectorAll(".product-card").forEach((card, index) => {
        card.classList.add("reveal");
        card.style.transitionDelay = `${(index % 4) * 0.09}s`;
        revealObserver.observe(card);
    });
}

// ======================================
// 7. RENDER EXTRA DEALS CARDS IN #deals
// ======================================
function renderExtraOffers() {
    const dealsSection = document.getElementById("deals");
    const dealsContainer = document.querySelector(".deals-container");
    if (!dealsSection || !dealsContainer) return;

    let showcase = dealsSection.querySelector(".deals-extra-wrapper");
    if (!showcase) {
        showcase = document.createElement("div");
        showcase.className = "deals-extra-wrapper";
        showcase.innerHTML = `
            <div class="deals-showcase-header">
                <div>
                    <span>SPECIAL BUNDLES & OFFERS</span>
                    <h3>عروض إضافية لفترة محدودة</h3>
                </div>
            </div>
            <div class="deals-grid" id="dealsGrid"></div>
        `;
        dealsContainer.after(showcase);
    }

    const dealsGrid = document.getElementById("dealsGrid");
    if (!dealsGrid) return;

    dealsGrid.innerHTML = extraOffers.map((offer, idx) => `
        <article class="deal-card" style="transition-delay: ${idx * 0.08}s;">
            <div class="deal-card-top">
                <span class="deal-off-badge">${offer.badge}</span>
                <span class="deal-tag-text">${offer.tag}</span>
            </div>
            <div class="deal-card-img">
                <img src="${offer.image}" alt="${offer.title}" loading="lazy">
            </div>
            <h4 class="deal-card-title">${offer.title}</h4>
            <p class="deal-card-sub">${offer.sub}</p>
            <div class="deal-card-footer">
                <div class="deal-prices">
                    <strong>${offer.price.toFixed(2)} ر.س</strong>
                    <del>${offer.oldPrice.toFixed(2)} ر.س</del>
                </div>
                <button type="button" class="deal-card-btn" data-deal-id="${offer.id}">
                    أضف العرض
                </button>
            </div>
        </article>
    `).join("");

    dealsGrid.querySelectorAll(".deal-card-btn").forEach(btn => {
        btn.addEventListener("click", () => {
            const dealId = Number(btn.dataset.dealId);
            addToCart(dealId);
            openCart();
        });
    });
}

// ======================================
// 8. DISPLAY PRODUCTS + DEALS + MEGA BOX
// ======================================
function updateCategoryCounts() {
    const allCountEl = document.querySelector('[data-count-for="all"]');
    if (allCountEl) allCountEl.textContent = products.length;

    ["vegetables", "fruits", "dates", "food", "snacks"].forEach(cat => {
        const el = document.querySelector(`[data-count-for="${cat}"]`);
        if (el) {
            el.textContent = products.filter(p => p.category === cat).length;
        }
    });
}

function displayProducts() {
    if (!productsGrid) return;
    updateCategoryCounts();

    const filteredProducts = products.filter(product => {
        const matchesCategory = selectedCategory === "all" || product.category === selectedCategory;
        const matchesSearch = product.name.includes(searchTerm) ||
            (product.categoryName && product.categoryName.includes(searchTerm));
        return matchesCategory && matchesSearch;
    });

    if (productsTotal) {
        productsTotal.textContent = filteredProducts.length + " منتجات";
    }

    if (filteredProducts.length === 0) {
        productsGrid.innerHTML = '<div class="no-products">عذرًا، لم يتم العثور على منتجات مطابقة.</div>';
        return;
    }

    productsGrid.innerHTML = filteredProducts.map((product, index) => {
        const isLiked = wishlist.includes(product.id);
        const serialNum = String(index + 1).padStart(2, "0");

        let noteHTML = "";
        let priceInnerHTML = `<span class="product-price">${formatPrice(product.price)}</span>`;

        if (product.isDeal) {
            noteHTML = `<span class="deal-card-mark">${product.dealLabel || "عرض خاص"}</span>`;
            const oldVal = product.oldPrice
                ? product.oldPrice.toFixed(2)
                : (product.price * 1.2).toFixed(2);
            priceInnerHTML = `<span class="product-price">${product.price.toFixed(2)} ر.س</span><span class="old-price">${oldVal}</span>`;
        } else if (index % 3 === 0) {
            noteHTML = `<span class="editorial-note gold-note">الأكثر طلبًا</span>`;
            const oldVal = (product.price * 1.2).toFixed(2);
            priceInnerHTML = `<span class="product-price">${product.price.toFixed(2)} ر.س</span><span class="old-price">${oldVal}</span>`;
        } else if (index % 4 === 1) {
            noteHTML = `<span class="editorial-note">طازج اليوم</span>`;
        }

        return `
            <article class="product-card">
                <div class="card-top-meta">
                    <span class="specimen-code">#${serialNum}</span>
                    ${noteHTML}
                    <button type="button" class="wishlist-btn ${isLiked ? "liked" : ""}" data-wishlist-id="${product.id}">
                        ${isLiked ? "محفوظ" : "حفظ"}
                    </button>
                </div>

                <div class="product-image">
                    <img src="${product.image}" alt="${product.name}" loading="lazy">
                </div>

                <div class="product-info">
                    <span class="product-category">${product.categoryName}</span>
                    <h3>${product.name}</h3>
                    <div class="product-bottom">
                        <div class="product-price-box">${priceInnerHTML}</div>
                        <button type="button" class="add-cart-btn" data-id="${product.id}">
                            <span>إضافة للسلة</span>
                        </button>
                    </div>
                </div>
            </article>
        `;
    }).join("");

    // بوكس العروض الكبير بالعداد أسفل شبكة المنتجات
    const oldMegaBox = document.getElementById("gridMegaOfferBox");
    if (oldMegaBox) oldMegaBox.remove();

    const showMegaBox = selectedCategory === "all" && !searchTerm;
    if (showMegaBox && filteredProducts.length > 0) {
        const megaBox = document.createElement("div");
        megaBox.id = "gridMegaOfferBox";
        megaBox.className = "grid-mega-offer-box reveal active";

        const hEl = document.getElementById("hoursVal");
        const mEl = document.getElementById("minsVal");
        const sEl = document.getElementById("secsVal");
        const initH = hEl ? hEl.textContent : "14";
        const initM = mEl ? mEl.textContent : "45";
        const initS = sEl ? sEl.textContent : "30";

        megaBox.innerHTML = `
            <div class="grid-mega-offer-media">
                <img src="assets/Gemini_Generated_Image_n1teven1teven1te.png" alt="بوكس التمور الملكية والعسل">
            </div>
            <div class="grid-mega-offer-content">
                <span class="grid-mega-offer-badge">عرض البوكس الملكي لفترة محدودة</span>
                <h3>بوكس التمور الملكية والعسل (عرض خاص)</h3>
                <p>تشكيلة مختارة بعناية من أفخر التمور مع عسل طبيعي صافي وتغليف أنيق يناسب البيت والضيافة.</p>
                <div class="grid-mega-timer" aria-label="الوقت المتبقي للعرض">
                    <div class="grid-mega-timer-unit"><strong id="gridMegaHours">${initH}</strong><span>ساعة</span></div>
                    <div class="grid-mega-timer-unit"><strong id="gridMegaMins">${initM}</strong><span>دقيقة</span></div>
                    <div class="grid-mega-timer-unit"><strong id="gridMegaSecs">${initS}</strong><span>ثانية</span></div>
                </div>
                <div class="grid-mega-offer-footer">
                    <div class="grid-mega-prices">
                        <strong>119.00 ر.س</strong>
                        <del>155.00 ر.س</del>
                    </div>
                    <button type="button" class="grid-mega-add-btn" id="gridMegaAddBtn">أضف البوكس للسلة</button>
                </div>
            </div>
        `;

        productsGrid.appendChild(megaBox);

        const megaAddBtn = document.getElementById("gridMegaAddBtn");
        if (megaAddBtn) {
            megaAddBtn.addEventListener("click", () => {
                addToCart(99);
                openCart();
            });
        }
    }

    applyScrollAnimations();

    requestAnimationFrame(() => {
        document.querySelectorAll("#products .product-card.reveal, #gridMegaOfferBox.reveal").forEach(el => {
            el.classList.add("active");
            el.style.opacity = "1";
            el.style.transform = "none";
        });
    });
}

// ======================================
// 9. CATEGORY & SEARCH
// ======================================
if (categories) {
    categories.addEventListener("click", (event) => {
        const button = event.target.closest(".index-item");
        if (!button) return;

        document.querySelectorAll(".index-item").forEach(btn => btn.classList.remove("active"));
        button.classList.add("active");
        selectedCategory = button.dataset.category;
        displayProducts();
    });
}

function performSearch() {
    searchTerm = searchInput ? searchInput.value.trim() : "";
    displayProducts();
}

if (searchBtn) searchBtn.addEventListener("click", performSearch);
if (searchInput) {
    searchInput.addEventListener("input", performSearch);
    searchInput.addEventListener("keydown", (e) => {
        if (e.key === "Enter") performSearch();
    });
}

// ======================================
// 10. CART FUNCTIONS
// ======================================
function saveCart() {
    localStorage.setItem("alRayedCart", JSON.stringify(cart));
}

function addToCart(productId) {
    const existingItem = cart.find(item => item.id === productId);
    if (existingItem) {
        existingItem.quantity++;
    } else {
        cart.push({ id: productId, quantity: 1 });
    }

    saveCart();
    updateCart();
    showToast("تمت إضافة المنتج إلى السلة");

    if (cartToggle) {
        cartToggle.classList.remove("bump");
        void cartToggle.offsetWidth;
        cartToggle.classList.add("bump");
    }
}

function updateCart() {
    let rawTotal = 0;
    let totalQuantity = 0;

    if (cart.length === 0) {
        if (cartItems) {
            cartItems.innerHTML = `
                <div class="empty-cart">
                    <h3>السلة فارغة</h3>
                    <p>ابدأ بإضافة منتجاتك المفضلة من القائمة</p>
                </div>
            `;
        }
    } else if (cartItems) {
        cartItems.innerHTML = cart.map(item => {
            const product = products.find(p => p.id === item.id);
            if (!product) return "";
            const subtotal = product.price * item.quantity;
            rawTotal += subtotal;
            totalQuantity += item.quantity;

            return `
                <div class="cart-item">
                    <img src="${product.image}" alt="${product.name}">
                    <div class="cart-item-info">
                        <h4>${product.name}</h4>
                        <strong>${formatPrice(subtotal)}</strong>
                        <div class="quantity-controls">
                            <button data-action="increase" data-id="${product.id}">+</button>
                            <span>${item.quantity}</span>
                            <button data-action="decrease" data-id="${product.id}">-</button>
                        </div>
                    </div>
                    <button class="remove-item" data-action="remove" data-id="${product.id}" title="حذف المنتج">✕</button>
                </div>
            `;
        }).join("");
    }

    const finalTotal = (activeDiscountPercent > 0 && rawTotal > 0)
        ? rawTotal * (1 - activeDiscountPercent / 100)
        : rawTotal;

    if (cartTotal) {
        if (activeDiscountPercent > 0 && rawTotal > 0) {
            cartTotal.innerHTML = `<span style="text-decoration:line-through;color:#9CA3AF;font-size:13px;margin-left:6px;">${rawTotal.toFixed(2)}</span> ${finalTotal.toFixed(2)} ر.س`;
        } else {
            cartTotal.textContent = formatPrice(rawTotal);
        }
    }

    if (cartCount) cartCount.textContent = totalQuantity;

    const shippingText = document.getElementById("shippingText");
    const shippingProgress = document.getElementById("shippingProgress");
    if (shippingText && shippingProgress) {
        if (finalTotal >= FREE_SHIPPING_GOAL) {
            shippingText.innerHTML = "مبروك! حصلت على <strong>توصيل مجاني</strong>";
            shippingProgress.style.width = "100%";
            shippingProgress.style.backgroundColor = "#15803D";
        } else {
            const remaining = (FREE_SHIPPING_GOAL - finalTotal).toFixed(2);
            const percentage = Math.min((finalTotal / FREE_SHIPPING_GOAL) * 100, 100);
            shippingText.innerHTML = `أضف منتجات بقيمة <strong>${remaining} ر.س</strong> للحصول على توصيل مجاني`;
            shippingProgress.style.width = `${percentage}%`;
            shippingProgress.style.backgroundColor = "var(--primary-main)";
        }
    }

    saveCart();
}

// ======================================
// 11. CART CONTROLS & DRAWER OPEN/CLOSE
// ======================================
if (cartItems) {
    cartItems.addEventListener("click", (event) => {
        const button = event.target.closest("[data-action]");
        if (!button) return;

        const id = Number(button.dataset.id);
        const action = button.dataset.action;
        const item = cart.find(i => i.id === id);
        if (!item) return;

        if (action === "increase") item.quantity++;
        if (action === "decrease") {
            item.quantity--;
            if (item.quantity <= 0) cart = cart.filter(i => i.id !== id);
        }
        if (action === "remove") {
            cart = cart.filter(i => i.id !== id);
            showToast("تم حذف المنتج من السلة");
        }

        updateCart();
    });
}

let isCheckoutStep = false;
const checkoutFields = document.getElementById("checkoutFields");

function resetCheckoutState() {
    isCheckoutStep = false;
    if (checkoutFields) checkoutFields.style.display = "none";
    if (checkoutBtn) {
        checkoutBtn.textContent = "إتمام الطلب";
        checkoutBtn.style.backgroundColor = "";
    }
}

function openCart() {
    if (cartDrawer) cartDrawer.classList.add("open");
    if (cartOverlay) cartOverlay.classList.add("show");
    document.body.style.overflow = "hidden";
}

function closeCartDrawer() {
    if (cartDrawer) cartDrawer.classList.remove("open");
    if (cartOverlay) cartOverlay.classList.remove("show");
    document.body.style.overflow = "";
    resetCheckoutState();
}

if (cartToggle) {
    cartToggle.addEventListener("click", (e) => {
        e.preventDefault();
        openCart();
    });
}
if (closeCart) closeCart.addEventListener("click", closeCartDrawer);
if (continueShopping) continueShopping.addEventListener("click", closeCartDrawer);
if (cartOverlay) cartOverlay.addEventListener("click", closeCartDrawer);

// ======================================
// 12. LIVE ORDER TRACKING (5 MINUTES TIMER)
// ======================================
const orderTrackerCard = document.getElementById("orderTrackerCard");
const trackerBadge = document.getElementById("trackerBadge");
const trackerTitle = document.getElementById("trackerTitle");
const trackerDesc = document.getElementById("trackerDesc");
const trackerTimer = document.getElementById("trackerTimer");
const tLine2 = document.getElementById("tLine2");
const tStep3 = document.getElementById("tStep3");
const closeTracker = document.getElementById("closeTracker");

let trackingInterval = null;

function setOrderDispatchedState() {
    if (!orderTrackerCard) return;
    trackerBadge.textContent = "تم التجهيز";
    trackerBadge.classList.add("ready");
    trackerTitle.textContent = "الطلب خرج مع المندوب";
    trackerDesc.textContent = "مندوب متجر الرايد في الطريق إليك الآن.";
    trackerTimer.style.display = "none";
    if (tLine2) tLine2.classList.add("active");
    if (tStep3) tStep3.classList.add("active");
}

function renderOrderTracker() {
    const endTime = Number(localStorage.getItem("alRayedOrderEndTime"));
    if (!endTime || !orderTrackerCard) return;

    orderTrackerCard.style.display = "block";
    clearInterval(trackingInterval);

    function updateTrackerTick() {
        const remainingMs = endTime - Date.now();

        if (remainingMs <= 0) {
            clearInterval(trackingInterval);
            setOrderDispatchedState();
            return;
        }

        const totalSecs = Math.ceil(remainingMs / 1000);
        const mins = String(Math.floor(totalSecs / 60)).padStart(2, "0");
        const secs = String(totalSecs % 60).padStart(2, "0");

        trackerBadge.textContent = "جاري التجهيز";
        trackerBadge.classList.remove("ready");
        trackerTitle.textContent = "جاري تجهيز طلبك بعناية";
        trackerDesc.textContent = "الوقت المتبقي لجهوزية الطلب:";
        trackerTimer.style.display = "block";
        trackerTimer.textContent = `${mins}:${secs}`;
    }

    updateTrackerTick();
    trackingInterval = setInterval(updateTrackerTick, 1000);
}

function startOrderTracking() {
    const fiveMinutesFromNow = Date.now() + (5 * 60 * 1000);
    localStorage.setItem("alRayedOrderEndTime", String(fiveMinutesFromNow));
    renderOrderTracker();
}

if (closeTracker) {
    closeTracker.addEventListener("click", () => {
        orderTrackerCard.style.display = "none";
        localStorage.removeItem("alRayedOrderEndTime");
        clearInterval(trackingInterval);
    });
}

renderOrderTracker();

// ======================================
// 13. PAYMENT METHODS & WHATSAPP CHECKOUT
// ======================================
const customerName = document.getElementById("customerName");
const customerPhone = document.getElementById("customerPhone");
const customerAddress = document.getElementById("customerAddress");
const transferInfoBox = document.getElementById("transferInfoBox");
const transferDetailsText = document.getElementById("transferDetailsText");

const savedCustomer = JSON.parse(localStorage.getItem("alRayedCustomer") || "{}");
if (customerName && savedCustomer.name) customerName.value = savedCustomer.name;
if (customerPhone && savedCustomer.phone) customerPhone.value = savedCustomer.phone;
if (customerAddress && savedCustomer.address) customerAddress.value = savedCustomer.address;

document.querySelectorAll(".pay-option").forEach(option => {
    option.addEventListener("click", () => {
        document.querySelectorAll(".pay-option").forEach(o => o.classList.remove("active"));
        option.classList.add("active");
        const radio = option.querySelector("input");
        if (radio) radio.checked = true;

        if (transferInfoBox && transferDetailsText && radio) {
            if (radio.value.includes("تحويل بنكي")) {
                transferInfoBox.style.display = "block";
                transferDetailsText.innerHTML = "<strong>مصرف الراجحي:</strong> Al Rayed Store<br><strong>IBAN:</strong> SA0000000000000000000000<br><em>يرجى إرسال صورة الإيصال في واتساب بعد تأكيد الطلب.</em>";
            } else if (radio.value.includes("STC Pay")) {
                transferInfoBox.style.display = "block";
                transferDetailsText.innerHTML = "<strong>محفظة STC Pay:</strong> 0500000000<br><em>يرجى إرفاق لقطة التحويل في واتساب لتأكيد الطلب.</em>";
            } else {
                transferInfoBox.style.display = "none";
            }
        }
        if (cartDrawer) cartDrawer.scrollTop = cartDrawer.scrollHeight;
    });
});

if (checkoutBtn) {
    checkoutBtn.addEventListener("click", async (e) => {
        e.preventDefault();

        if (cart.length === 0) {
            showToast("السلة فارغة، أضف منتجات أولًا");
            return;
        }

        if (!isCheckoutStep) {
            if (checkoutFields) checkoutFields.style.display = "flex";
            checkoutBtn.textContent = "تأكيد وإرسال الطلب عبر واتساب";
            checkoutBtn.style.backgroundColor = "#15803D";
            isCheckoutStep = true;
            if (cartDrawer) cartDrawer.scrollTop = cartDrawer.scrollHeight;
            if (customerName && !customerName.value) customerName.focus();
            return;
        }

        const name = customerName ? customerName.value.trim() : "";
        const phone = customerPhone ? customerPhone.value.trim() : "";
        const address = customerAddress ? customerAddress.value.trim() : "";
        const selectedPayment = document.querySelector('input[name="paymentMethod"]:checked')?.value || "الدفع عند الاستلام";

        if (!name || !phone || !address) {
            showToast("من فضلك أكمل الاسم ورقم الجوال والعنوان");
            return;
        }

        localStorage.setItem("alRayedCustomer", JSON.stringify({ name, phone, address }));

        let orderDetails = `*طلب جديد من متجر الرايد*\n━━━━━━━━━━━━━━\n`;
        orderDetails += `*الاسم:* ${name}\n`;
        orderDetails += `*الجوال:* ${phone}\n`;
        orderDetails += `*العنوان:* ${address}\n`;
        orderDetails += `*طريقة الدفع:* ${selectedPayment}\n`;
        orderDetails += `━━━━━━━━━━━━━━\n`;
        orderDetails += `*المنتجات المطلوبة:*\n`;

        let rawTotal = 0;
        const orderItemsList = [];

        cart.forEach((item, idx) => {
            const p = products.find(prod => prod.id === item.id);
            if (p) {
                const sub = p.price * item.quantity;
                rawTotal += sub;
                orderDetails += `${idx + 1}. ${p.name} (×${item.quantity}) = ${sub.toFixed(2)} ر.س\n`;
                orderItemsList.push({
                    name: p.name,
                    qty: item.quantity,
                    price: p.price
                });
            }
        });

        const finalTotal = activeDiscountPercent > 0
            ? rawTotal * (1 - activeDiscountPercent / 100)
            : rawTotal;

        const shippingStatus = finalTotal >= FREE_SHIPPING_GOAL ? "مجاني" : "يُحدد حسب المنطقة";
        orderDetails += `━━━━━━━━━━━━━━\n`;
        if (activeDiscountPercent > 0) {
            orderDetails += `*الخصم:* ${activeDiscountPercent}%\n`;
        }
        orderDetails += `*التوصيل:* ${shippingStatus}\n`;
        orderDetails += `*الإجمالي:* ${finalTotal.toFixed(2)} ر.س`;

        if (window.AlRayedDB && typeof window.AlRayedDB.saveOrderToCloud === "function") {
            await window.AlRayedDB.saveOrderToCloud({
                customerName: name,
                customerPhone: phone,
                customerAddress: address,
                paymentMethod: selectedPayment,
                discountPercent: activeDiscountPercent,
                items: orderItemsList,
                total: Number(finalTotal.toFixed(2))
            });
        }

        startOrderTracking();
        closeCartDrawer();

        const cleanPhone = String(STORE_WHATSAPP).replace(/\D/g, "");
        const whatsappUrl = `[https://api.whatsapp.com/send?phone=$](https://api.whatsapp.com/send?phone=$){cleanPhone}&text=${encodeURIComponent(orderDetails)}`;

        showToast("تم تأكيد طلبك، جاري فتح واتساب...");
        setTimeout(() => {
            window.location.href = whatsappUrl;
        }, 600);
    });
}

// ======================================
// 14. PRODUCT GRID CLICKS (CART, WISHLIST, QUICK VIEW)
// ======================================
const qvOverlay = document.getElementById("qvOverlay");
const closeQv = document.getElementById("closeQv");
const qvImage = document.getElementById("qvImage");
const qvCategory = document.getElementById("qvCategory");
const qvName = document.getElementById("qvName");
const qvPrice = document.getElementById("qvPrice");
const qvDesc = document.getElementById("qvDesc");
const qvQtyValue = document.getElementById("qvQtyValue");
const qvIncrease = document.getElementById("qvIncrease");
const qvDecrease = document.getElementById("qvDecrease");
const qvAddBtn = document.getElementById("qvAddBtn");

let currentQvProductId = null;
let currentQvQty = 1;

const categoryDescriptions = {
    vegetables: "خضروات طازجة تُقطف يوميًا وتُحفظ بعناية لتصلك بأعلى قيمة غذائية ونضارة تامة.",
    fruits: "فواكه موسمية طازجة منتقاة بعناية فائقة بطعم غني وجودة ممتازة لكل أفراد العائلة.",
    dates: "تمور سعودية فاخرة من أجود المزارع، مغلفة بعناية للحفاظ على طراوتها ومذاقها الأصيل.",
    food: "منتجات غذائية أساسية عالية الجودة لا غنى عنها في مطبخك اليومي.",
    snacks: "مشروبات وسناكس منعشة ولذيذة بأفضل جودة لتناسب جميع أوقاتك."
};

function openQuickView(productId) {
    const product = products.find(p => p.id === productId);
    if (!product || !qvOverlay) return;

    currentQvProductId = product.id;
    currentQvQty = 1;

    qvImage.src = product.image;
    qvImage.alt = product.name;
    qvCategory.textContent = product.categoryName;
    qvName.textContent = product.name;
    qvPrice.textContent = formatPrice(product.price);
    qvDesc.textContent = categoryDescriptions[product.category] || "منتج عالي الجودة من متجر الرايد.";
    qvQtyValue.textContent = currentQvQty;

    qvOverlay.classList.add("show");
    document.body.style.overflow = "hidden";
}

function closeQuickViewModal() {
    if (!qvOverlay) return;
    qvOverlay.classList.remove("show");
    document.body.style.overflow = "";
}

if (productsGrid) {
    productsGrid.addEventListener("click", (event) => {
        const addBtn = event.target.closest(".add-cart-btn");
        if (addBtn) {
            addToCart(Number(addBtn.dataset.id));
            return;
        }

        const wishBtn = event.target.closest(".wishlist-btn");
        if (wishBtn) {
            const id = Number(wishBtn.dataset.wishlistId);
            if (wishlist.includes(id)) {
                wishlist = wishlist.filter(w => w !== id);
                wishBtn.classList.remove("liked");
                wishBtn.textContent = "حفظ";
                showToast("تمت الإزالة من القائمة المحفوظة");
            } else {
                wishlist.push(id);
                wishBtn.classList.add("liked");
                wishBtn.textContent = "محفوظ";
                showToast("تمت الإضافة للقائمة المحفوظة");
            }
            localStorage.setItem("alRayedWishlist", JSON.stringify(wishlist));
            return;
        }

        const card = event.target.closest(".product-card");
        if (card) {
            const btn = card.querySelector(".add-cart-btn");
            if (btn) openQuickView(Number(btn.dataset.id));
        }
    });
}

if (qvOverlay) {
    if (qvIncrease) qvIncrease.addEventListener("click", () => { currentQvQty++; qvQtyValue.textContent = currentQvQty; });
    if (qvDecrease) qvDecrease.addEventListener("click", () => { if (currentQvQty > 1) { currentQvQty--; qvQtyValue.textContent = currentQvQty; } });
    if (qvAddBtn) {
        qvAddBtn.addEventListener("click", () => {
            if (!currentQvProductId) return;
            const existing = cart.find(i => i.id === currentQvProductId);
            if (existing) existing.quantity += currentQvQty;
            else cart.push({ id: currentQvProductId, quantity: currentQvQty });

            saveCart();
            updateCart();
            closeQuickViewModal();
            showToast(`تمت إضافة ${currentQvQty} إلى السلة`);
        });
    }
    if (closeQv) closeQv.addEventListener("click", closeQuickViewModal);
    qvOverlay.addEventListener("click", (e) => { if (e.target === qvOverlay) closeQuickViewModal(); });
}

// ======================================
// 15. AUTH MODAL (LOGIN / REGISTER)
// ======================================
const loginBtn = document.querySelector(".login-btn");
const authOverlay = document.getElementById("authOverlay");
const closeAuth = document.getElementById("closeAuth");
const authTabs = document.querySelectorAll(".auth-tab");
const loginForm = document.getElementById("loginForm");
const registerForm = document.getElementById("registerForm");
const authTitle = document.getElementById("authTitle");
const authSubtitle = document.getElementById("authSubtitle");

function closeAuthModal() {
    if (authOverlay) authOverlay.classList.remove("show");
    document.body.style.overflow = "";
}

if (loginBtn && authOverlay) {
    loginBtn.addEventListener("click", () => {
        authOverlay.classList.add("show");
        document.body.style.overflow = "hidden";
    });
    if (closeAuth) closeAuth.addEventListener("click", closeAuthModal);
    authOverlay.addEventListener("click", (e) => { if (e.target === authOverlay) closeAuthModal(); });

    authTabs.forEach(tab => {
        tab.addEventListener("click", () => {
            authTabs.forEach(t => t.classList.remove("active"));
            tab.classList.add("active");
            if (tab.dataset.tab === "login") {
                loginForm.classList.add("active");
                registerForm.classList.remove("active");
                authTitle.textContent = "مرحبًا بعودتك";
                authSubtitle.textContent = "سجل دخولك لمتابعة طلباتك وعروض متجر الرايد";
            } else {
                registerForm.classList.add("active");
                loginForm.classList.remove("active");
                authTitle.textContent = "انضم لعائلة الرايد";
                authSubtitle.textContent = "أنشئ حسابك في ثوانٍ واستمتع بتجربة تسوق أسهل";
            }
        });
    });

    if (loginForm) {
        loginForm.addEventListener("submit", (e) => {
            e.preventDefault();
            closeAuthModal();
            loginBtn.textContent = "حسابي";
            showToast("تم تسجيل الدخول بنجاح");
        });
    }
    if (registerForm) {
        registerForm.addEventListener("submit", (e) => {
            e.preventDefault();
            closeAuthModal();
            loginBtn.textContent = "حسابي";
            showToast("تم إنشاء حسابك بنجاح");
        });
    }
}

document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
        closeCartDrawer();
        closeQuickViewModal();
        closeAuthModal();
        closePolicyModal();
    }
});

// ======================================
// 16. DEALS TIMER & AMBIENT UI
// ======================================
let totalSeconds = (14 * 3600) + (45 * 60) + 30;
const hoursEl = document.getElementById("hoursVal");
const minsEl = document.getElementById("minsVal");
const secsEl = document.getElementById("secsVal");

setInterval(() => {
    if (totalSeconds <= 0) totalSeconds = 12 * 3600;
    totalSeconds--;

    const hStr = String(Math.floor(totalSeconds / 3600)).padStart(2, "0");
    const mStr = String(Math.floor((totalSeconds % 3600) / 60)).padStart(2, "0");
    const sStr = String(totalSeconds % 60).padStart(2, "0");

    if (hoursEl) hoursEl.textContent = hStr;
    if (minsEl) minsEl.textContent = mStr;
    if (secsEl) secsEl.textContent = sStr;

    const gHours = document.getElementById("gridMegaHours");
    const gMins = document.getElementById("gridMegaMins");
    const gSecs = document.getElementById("gridMegaSecs");
    if (gHours) gHours.textContent = hStr;
    if (gMins) gMins.textContent = mStr;
    if (gSecs) gSecs.textContent = sStr;
}, 1000);

const orderDealBtn = document.getElementById("orderDealBtn");
if (orderDealBtn) {
    orderDealBtn.addEventListener("click", () => {
        addToCart(99);
        openCart();
    });
}

const cursorGlow = document.createElement("div");
cursorGlow.classList.add("cursor-glow");
document.body.appendChild(cursorGlow);

let mouseX = window.innerWidth / 2, mouseY = window.innerHeight / 2;
let glowX = mouseX, glowY = mouseY;

document.addEventListener("mousemove", (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;
}, { passive: true });

function animateGlow() {
    glowX += (mouseX - glowX) * 0.08;
    glowY += (mouseY - glowY) * 0.08;
    cursorGlow.style.left = `${glowX}px`;
    cursorGlow.style.top = `${glowY}px`;
    requestAnimationFrame(animateGlow);
}
animateGlow();

const progressBar = document.createElement("div");
progressBar.classList.add("scroll-progress-bar");
document.body.appendChild(progressBar);

const backToTopBtn = document.createElement("button");
backToTopBtn.classList.add("back-to-top");
backToTopBtn.innerHTML = "↑";
backToTopBtn.setAttribute("aria-label", "العودة للأعلى");
document.body.appendChild(backToTopBtn);

const headerEl = document.querySelector(".header");

window.addEventListener("scroll", () => {
    const scrollTop = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    progressBar.style.width = docHeight > 0 ? `${(scrollTop / docHeight) * 100}%` : "0%";
    backToTopBtn.classList.toggle("show", scrollTop > 350);
    if (headerEl) headerEl.classList.toggle("scrolled", scrollTop > 40);
}, { passive: true });

backToTopBtn.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
});

const floatingWa = document.createElement("a");
floatingWa.classList.add("floating-wa");
floatingWa.href = `[https://wa.me/$](https://wa.me/$){STORE_WHATSAPP}?text=${encodeURIComponent("مرحباً متجر الرايد، أود الاستفسار عن المنتجات")}`;
floatingWa.target = "_blank";
floatingWa.rel = "noopener noreferrer";
floatingWa.innerHTML = `<span class="wa-online-dot"></span> خدمة العملاء`;
document.body.appendChild(floatingWa);

// ======================================
// 17. LEGAL POLICIES MODAL & PROMO CODE
// ======================================
const policiesContent = {
    privacy: {
        title: "سياسة الخصوصية وحماية البيانات",
        body: `
            <p>نلتزم في <strong>متجر الرايد (Al Rayed Store)</strong> بحماية خصوصية بيانات عملائنا وفق نظام حماية البيانات الشخصية في المملكة العربية السعودية.</p>
            <h4>أولاً: البيانات التي نجمعها</h4>
            <ul>
                <li>الاسم الكامل، رقم الجوال، وعنوان التوصيل لغرض تجهيز وتوصيل الطلبات فقط.</li>
                <li>سجل الطلبات المفضلة لتحسين تجربة التسوق وتقديم عروض مخصصة لك.</li>
            </ul>
            <h4>ثانياً: مشاركة البيانات</h4>
            <p>لا نقوم ببيع أو مشاركة بياناتك مع أي طرف ثالث باستثناء شركات التوصيل المعتمدة وبوابات الدفع لإتمام طلبك بأمان.</p>
        `
    },
    terms: {
        title: "الشروط والأحكام",
        body: `
            <p>باستخدامك لموقع <strong>متجر الرايد</strong> وإتمام أي طلب، فإنك توافق على الشروط التالية:</p>
            <ul>
                <li>جميع الأسعار المعروضة بالريال السعودي (ر.س) وشاملة لضريبة القيمة المضافة.</li>
                <li>يتم تأكيد الطلبات وتحديد موعد التوصيل خلال ساعات العمل الرسمية (8 صباحاً حتى 11 مساءً).</li>
                <li>يحق للمتجر تعديل الأسعار أو العروض الترويجية دون إشعار مسبق، ولا يسري التعديل على الطلبات المؤكدة مسبقاً.</li>
            </ul>
        `
    },
    refund: {
        title: "سياسة الاستبدال والاسترجاع",
        body: `
            <p>حرصاً على سلامة وصحة عملائنا، تخضع المنتجات الغذائية والتمور للضوابط التالية:</p>
            <h4>1. المنتجات الطازجة والغذائية</h4>
            <ul>
                <li>نظراً لطبيعة المنتجات الغذائية (التمور، العسل، الخضروات، والفواكه)، لا يمكن استرجاعها أو استبدالها بعد الاستلام والفتح حفاظاً على الصحة العامة.</li>
            </ul>
            <h4>2. حالات الاستبدال أو التعويض الفوري</h4>
            <ul>
                <li>في حال وصول منتج تالف أو غير مطابق للمواصفات المطلوبة، يحق للعميل طلب الاستبدال أو استرداد كامل المبلغ خلال <strong>24 ساعة</strong> من وقت الاستلام عبر التواصل معنا على واتساب.</li>
            </ul>
        `
    }
};

const policyOverlay = document.getElementById("policyOverlay");
const closePolicy = document.getElementById("closePolicy");
const policyTitle = document.getElementById("policyTitle");
const policyBody = document.getElementById("policyBody");

document.querySelectorAll("[data-policy]").forEach(link => {
    link.addEventListener("click", (e) => {
        e.preventDefault();
        const key = link.dataset.policy;
        const data = policiesContent[key];
        if (data && policyOverlay) {
            policyTitle.textContent = data.title;
            policyBody.innerHTML = data.body;
            policyOverlay.classList.add("show");
            document.body.style.overflow = "hidden";
        }
    });
});

function closePolicyModal() {
    if (policyOverlay) policyOverlay.classList.remove("show");
    document.body.style.overflow = "";
}

if (closePolicy) closePolicy.addEventListener("click", closePolicyModal);
if (policyOverlay) {
    policyOverlay.addEventListener("click", (e) => {
        if (e.target === policyOverlay) closePolicyModal();
    });
}

const promoInput = document.getElementById("promoInput");
const applyPromoBtn = document.getElementById("applyPromoBtn");
const promoMsg = document.getElementById("promoMsg");

const VALID_PROMOS = {
    "RAYED10": 10,
    "WELCOME15": 15
};

if (applyPromoBtn && promoInput) {
    applyPromoBtn.addEventListener("click", () => {
        const code = promoInput.value.trim().toUpperCase();
        if (!code) return;

        if (VALID_PROMOS[code]) {
            activeDiscountPercent = VALID_PROMOS[code];
            promoMsg.style.display = "block";
            promoMsg.className = "promo-msg success";
            promoMsg.textContent = `تم تفعيل خصم ${activeDiscountPercent}% بنجاح`;
            showToast(`تم تطبيق كود الخصم (${activeDiscountPercent}%)`);
            updateCart();
        } else {
            activeDiscountPercent = 0;
            promoMsg.style.display = "block";
            promoMsg.className = "promo-msg error";
            promoMsg.textContent = "كود الخصم غير صحيح أو منتهي الصلاحية";
            updateCart();
        }
    });
}

// ======================================
// 18. CLOUD PRODUCTS SYNC (FIREBASE)
// ======================================
async function syncCloudProducts() {
    if (!window.AlRayedDB || typeof window.AlRayedDB.loadCloudProducts !== "function") return;
    const extraProducts = await window.AlRayedDB.loadCloudProducts();
    if (Array.isArray(extraProducts) && extraProducts.length > 0) {
        extraProducts.forEach(item => {
            const exists = products.some(
                p => String(p.id) === String(item.id) || p.name.trim() === String(item.name || "").trim()
            );
            if (!exists && item.name) {
                products.unshift({
                    id: Number(item.id) || Date.now() + Math.floor(Math.random() * 1000),
                    name: item.name,
                    category: item.category || "dates",
                    categoryName: item.categoryName || "منتجات مميزة",
                    price: Number(item.price) || 0,
                    oldPrice: item.oldPrice ? Number(item.oldPrice) : undefined,
                    isDeal: Boolean(item.isDeal),
                    dealLabel: item.dealLabel || "عرض خاص",
                    image: item.image || "assets/Gemini_Generated_Image_n1teven1teven1te.png"
                });
            }
        });
        displayProducts();
    }
}

window.addEventListener("alrayed-db-ready", syncCloudProducts);
window.addEventListener("load", () => {
    setTimeout(syncCloudProducts, 800);
});

// ======================================
// 19. FLOATING PRODUCE MOTION & BUTTON LEAF BURST
// ======================================
(function initProduceAndLeafEffects() {
    const ambientBg = document.querySelector(".ambient-bg");
    const isMobile = window.matchMedia("(max-width: 768px)").matches;

    if (ambientBg && !ambientBg.querySelector(".produce-field")) {
        const field = document.createElement("div");
        field.className = "produce-field";
        field.setAttribute("aria-hidden", "true");

        const items = [
            { type: "leaf-green", top: "10%", left: "7%",  size: 38, dur: "8.2s", delay: "0s",    dx: 38,  dy: 28,  r1: -20, r2: 24,  op: 0.34 },
            { type: "tomato",     top: "15%", left: "22%", size: 32, dur: "9.0s", delay: "-1.6s", dx: -30, dy: 34,  r1: -12, r2: 14,  op: 0.36 },
            { type: "leaf-gold",  top: "12%", left: "46%", size: 34, dur: "7.8s", delay: "-2.8s", dx: 34,  dy: -24, r1: 18,  r2: -22, op: 0.30 },
            { type: "greens",     top: "17%", left: "71%", size: 36, dur: "8.6s", delay: "-1.2s", dx: -36, dy: 28,  r1: -16, r2: 20,  op: 0.32 },
            { type: "leaf-green", top: "11%", left: "90%", size: 42, dur: "8.4s", delay: "-3.5s", dx: -40, dy: 30,  r1: 22,  r2: -26, op: 0.34 },

            { type: "greens",     top: "36%", left: "9%",  size: 34, dur: "8.8s", delay: "-2.0s", dx: 34,  dy: -28, r1: -14, r2: 18,  op: 0.30 },
            { type: "leaf-gold",  top: "40%", left: "31%", size: 30, dur: "7.6s", delay: "-4.0s", dx: -28, dy: 24,  r1: 16,  r2: -24, op: 0.28 },
            { type: "tomato",     top: "34%", left: "58%", size: 34, dur: "9.2s", delay: "-1.8s", dx: 36,  dy: 26,  r1: -10, r2: 12,  op: 0.32 },
            { type: "leaf-green", top: "42%", left: "85%", size: 38, dur: "8.0s", delay: "-3.0s", dx: -36, dy: -28, r1: -22, r2: 22,  op: 0.32 },

            { type: "tomato",     top: "63%", left: "8%",  size: 36, dur: "8.7s", delay: "-1.4s", dx: 38,  dy: -30, r1: -12, r2: 14,  op: 0.34 },
            { type: "leaf-green", top: "67%", left: "27%", size: 34, dur: "7.9s", delay: "-3.6s", dx: -32, dy: -24, r1: 20,  r2: -22, op: 0.30 },
            { type: "greens",     top: "61%", left: "53%", size: 32, dur: "8.5s", delay: "-2.4s", dx: 30,  dy: 28,  r1: -16, r2: 18,  op: 0.28 },
            { type: "leaf-gold",  top: "69%", left: "77%", size: 40, dur: "8.1s", delay: "-0.9s", dx: -38, dy: -28, r1: 18,  r2: -26, op: 0.32 },
            { type: "tomato",     top: "58%", left: "92%", size: 30, dur: "9.1s", delay: "-4.2s", dx: -28, dy: 24,  r1: -10, r2: 12,  op: 0.30 },

            { type: "leaf-gold",  top: "84%", left: "15%", size: 38, dur: "8.3s", delay: "-2.1s", dx: 34,  dy: -30, r1: 22,  r2: -20, op: 0.30 },
            { type: "greens",     top: "87%", left: "43%", size: 34, dur: "7.7s", delay: "-3.8s", dx: -32, dy: -26, r1: -18, r2: 20,  op: 0.28 },
            { type: "leaf-green", top: "82%", left: "69%", size: 36, dur: "8.6s", delay: "-1.5s", dx: 32,  dy: -28, r1: 16,  r2: -24, op: 0.30 },
            { type: "tomato",     top: "89%", left: "88%", size: 34, dur: "9.0s", delay: "-2.9s", dx: -34, dy: -24, r1: -12, r2: 14,  op: 0.32 }
        ];

        const list = isMobile ? items.slice(0, 8) : items;
        const fragment = document.createDocumentFragment();

        list.forEach((it) => {
            const el = document.createElement("span");
            el.className = `produce-item ${it.type}`;
            el.style.setProperty("--p-top", it.top);
            el.style.setProperty("--p-left", it.left);
            el.style.setProperty("--p-size", `${it.size}px`);
            el.style.setProperty("--p-dur", it.dur);
            el.style.setProperty("--p-delay", it.delay);
            el.style.setProperty("--p-dx", `${it.dx}px`);
            el.style.setProperty("--p-dy", `${it.dy}px`);
            el.style.setProperty("--p-r1", `${it.r1}deg`);
            el.style.setProperty("--p-r2", `${it.r2}deg`);
            el.style.setProperty("--p-op", String(it.op));
            fragment.appendChild(el);
        });

        field.appendChild(fragment);
        ambientBg.appendChild(field);
    }

    document.addEventListener("click", (e) => {
        const btn = e.target.closest("button, .shop-now-btn, .learn-more-btn, .whatsapp-btn");
        if (!btn) return;
        const rect = btn.getBoundingClientRect();
        const x = e.clientX || rect.left + rect.width / 2;
        const y = e.clientY || rect.top + rect.height / 2;
        const count = isMobile ? 4 : 7;
        const tones = ["green", "gold"];

        for (let i = 0; i < count; i++) {
            const p = document.createElement("span");
            const tone = tones[i % tones.length];
            const angle = (Math.PI * 2 * i) / count + (Math.random() * 0.4 - 0.2);
            const dist = 36 + Math.random() * 44;
            const tx = Math.cos(angle) * dist;
            const ty = Math.sin(angle) * dist - 14;
            const size = 16 + Math.round(Math.random() * 9);
            const rot = Math.round(Math.random() * 360);
            const spin = (Math.random() > 0.5 ? 1 : -1) * (110 + Math.round(Math.random() * 120));
            const dur = 680 + Math.round(Math.random() * 220);

            p.className = `click-leaf-particle ${tone}`;
            p.style.setProperty("--p-x", `${x}px`);
            p.style.setProperty("--p-y", `${y}px`);
            p.style.setProperty("--p-tx", `${tx.toFixed(1)}px`);
            p.style.setProperty("--p-ty", `${ty.toFixed(1)}px`);
            p.style.setProperty("--p-size", `${size}px`);
            p.style.setProperty("--p-rot", `${rot}deg`);
            p.style.setProperty("--p-spin", `${spin}deg`);
            p.style.setProperty("--p-dur", `${dur}ms`);

            document.body.appendChild(p);
            setTimeout(() => p.remove(), dur + 60);
        }
    });
})();

// ======================================
// 20. SEAMLESS MARQUEE & INITIAL RENDER
// ======================================
(function fixSeamlessMarquee() {
    const track = document.querySelector(".marquee-track");
    if (!track) return;

    const existingGroups = track.querySelectorAll(".marquee-group");
    let baseHTML = "";

    if (existingGroups.length > 0) {
        baseHTML = existingGroups[0].outerHTML;
    } else {
        const spans = Array.from(track.children).filter(el => el.tagName === "SPAN");
        if (!spans.length) return;
        baseHTML = `<div class="marquee-group">${spans.map(s => s.outerHTML).join("")}</div>`;
    }

    track.innerHTML = baseHTML + baseHTML;
})();

renderExtraOffers();
displayProducts();
updateCart();
applyScrollAnimations();

// ======================================
// 21. SINGLE UNIFIED CONTROLLER:
// ONCE ENTRANCE + LIQUID GLASS + SECTION VIEW
// ======================================
(function initAlRayedUnifiedController() {
    const navLinks = Array.from(document.querySelectorAll(".header-links a"));
    const productsSection = document.getElementById("products");
    const dealsSection = document.getElementById("deals");
    const footerSection = document.getElementById("footer");

    let entranceStarted = false;
    document.body.classList.add("alrayed-enter-ready");
    const enterTargets = document.querySelectorAll(
        ".top-nav-wrapper, .hero-text, .hero-visual-frame, .category-index"
    );

    function startOnceEntrance() {
        if (entranceStarted) return;
        entranceStarted = true;

        requestAnimationFrame(() => {
            requestAnimationFrame(() => {
                document.body.classList.remove("alrayed-enter-ready");
                document.body.classList.add("alrayed-enter-active");

                setTimeout(() => {
                    document.body.classList.remove("alrayed-enter-active");
                    enterTargets.forEach((el) => {
                        el.style.opacity = "1";
                        el.style.transform = "none";
                    });
                }, 2350);
            });
        });
    }

    const baseHideLoader = typeof hidePageLoader === "function" ? hidePageLoader : null;
    if (baseHideLoader) {
        window.hidePageLoader = function wrappedHideLoader() {
            baseHideLoader();
            setTimeout(startOnceEntrance, 260);
        };
    }

    if (document.readyState === "complete") {
        setTimeout(startOnceEntrance, 750);
    } else {
        window.addEventListener("load", () => setTimeout(startOnceEntrance, 750), { once: true });
    }
    setTimeout(startOnceEntrance, 2300);

    const glassTargets = [
        document.querySelector(".header"),
        document.querySelector(".hero-visual-frame"),
        document.querySelector(".deals-container")
    ].filter(Boolean);

    glassTargets.forEach((el) => el.classList.add("liquid-glass-surface"));

    function triggerLiquidSweep(el) {
        if (!el) return;
        el.classList.add("liquid-glass-surface");
        el.classList.remove("liquid-sweep-active");
        void el.offsetWidth;
        el.classList.add("liquid-sweep-active");
        setTimeout(() => el.classList.remove("liquid-sweep-active"), 1550);
    }

    window.addEventListener("load", () => {
        setTimeout(() => {
            glassTargets.forEach((el, i) => {
                setTimeout(() => triggerLiquidSweep(el), i * 240);
            });
        }, 950);
    }, { once: true });

    function createViewBar(parent, text) {
        if (!parent || parent.querySelector(".section-view-bar")) return;
        const bar = document.createElement("div");
        bar.className = "section-view-bar";
        bar.innerHTML = `
            <span>${text}</span>
            <button type="button" class="section-show-all-btn">عرض الصفحة كاملة</button>
        `;
        bar.querySelector(".section-show-all-btn").addEventListener("click", () => {
            switchSection("#");
        });
        parent.prepend(bar);
    }

    createViewBar(productsSection, "أنت الآن في قسم المنتجات");
    createViewBar(dealsSection, "أنت الآن في قسم العروض");

    function markActiveNav(targetHref) {
        const normalized = targetHref === "#home" ? "#" : targetHref;
        navLinks.forEach((a) => {
            const linkHref = a.getAttribute("href") === "#home" ? "#" : a.getAttribute("href");
            a.classList.toggle("active-link", linkHref === normalized);
        });
    }

    function resetSectionModes() {
        document.body.classList.remove("section-mode-products", "section-mode-deals");
    }

    function focusLiquid(el) {
        if (!el) return;
        el.classList.remove("liquid-section-focus");
        void el.offsetWidth;
        el.classList.add("liquid-section-focus");

        const sweepEl = el.matches(".liquid-glass-surface")
            ? el
            : el.querySelector(".liquid-glass-surface, .deals-container, .hero-visual-frame");
        triggerLiquidSweep(sweepEl);

        setTimeout(() => el.classList.remove("liquid-section-focus"), 1100);
    }

    function switchSection(rawHref) {
        const href = !rawHref || rawHref === "#home" ? "#" : rawHref;
        resetSectionModes();
        markActiveNav(href);

        try {
            const nextUrl = href === "#" ? window.location.pathname : `${window.location.pathname}${href}`;
            window.history.replaceState(null, "", nextUrl);
        } catch (_) {}

        if (href === "#products") {
            document.body.classList.add("section-mode-products");
            if (productsSection) {
                productsSection.classList.remove("reveal");
                productsSection.classList.add("active");
                focusLiquid(productsSection);
            }
            if (typeof displayProducts === "function") displayProducts();
            window.scrollTo({ top: 0, behavior: "instant" });
            return;
        }

        if (href === "#deals") {
            document.body.classList.add("section-mode-deals");
            if (typeof renderExtraOffers === "function") {
                renderExtraOffers();
            }
            if (dealsSection) {
                dealsSection.classList.remove("reveal");
                dealsSection.classList.add("active");
                dealsSection.querySelectorAll(".deal-card, .deals-container, .deals-extra-wrapper").forEach(el => {
                    el.classList.remove("reveal");
                    el.classList.add("active");
                    el.style.opacity = "1";
                    el.style.transform = "none";
                });
                focusLiquid(dealsSection);
            }
            window.scrollTo({ top: 0, behavior: "instant" });
            return;
        }

        if (href === "#footer") {
            if (footerSection) {
                footerSection.scrollIntoView({ behavior: "smooth", block: "start" });
                focusLiquid(footerSection);
            }
            return;
        }

        window.scrollTo({ top: 0, behavior: "instant" });
        focusLiquid(document.querySelector(".hero-visual-frame"));
    }

    navLinks.forEach((link) => {
        link.addEventListener("click", (e) => {
            const href = link.getAttribute("href");
            if (!href || !href.startsWith("#")) return;
            e.preventDefault();
            switchSection(href);
        });
    });

    const shopNowBtn = document.querySelector(".shop-now-btn");
    if (shopNowBtn) {
        shopNowBtn.addEventListener("click", (e) => {
            e.preventDefault();
            switchSection("#products");
        });
    }

    markActiveNav("#");
})();
// ======================================
// 22. ENHANCED PAGE & 3D CARD ANIMATIONS
// ======================================
(function initEnhancedAnimations() {
    const isTouchDevice = window.matchMedia("(pointer: coarse)").matches;

    // 1. مراقب ظهور العناصر تدريجياً عند التمرير (Staggered Scroll Reveal)
    const enhancedObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach((entry) => {
            if (!entry.isIntersecting) return;
            const el = entry.target;
            el.classList.add("active");
            el.style.opacity = "1";
            el.style.transform = "translate3d(0, 0, 0) scale(1)";
            observer.unobserve(el);
        });
    }, {
        threshold: 0.08,
        rootMargin: "0px 0px -20px 0px"
    });

    function bindAnimationsToElements() {
        // السكاشن الرئيسية
        document.querySelectorAll(
            ".hero-text, .hero-visual-frame, .section-heading, .category-index, .deals-container, .deals-showcase-header, .grid-mega-offer-box, .footer-column"
        ).forEach((sec, idx) => {
            if (!sec.dataset.animBound) {
                sec.dataset.animBound = "1";
                sec.classList.add("reveal");
                sec.style.transitionDelay = `${Math.min(idx * 0.06, 0.3)}s`;
                enhancedObserver.observe(sec);
            }
        });

        // كروت المنتجات والعروض بتأخير متدرج (Stagger)
        document.querySelectorAll(".product-card, .deal-card").forEach((card, idx) => {
            if (!card.dataset.animBound) {
                card.dataset.animBound = "1";
                card.classList.add("reveal");
                card.style.transitionDelay = `${(idx % 4) * 0.08}s`;
                enhancedObserver.observe(card);
            }

            // تأثير 3D Tilt عند تحريك الماوس (على الديسكتوب فقط)
            if (!isTouchDevice && !card.dataset.tiltBound) {
                card.dataset.tiltBound = "1";

                card.addEventListener("mousemove", (e) => {
                    const rect = card.getBoundingClientRect();
                    const x = e.clientX - rect.left;
                    const y = e.clientY - rect.top;
                    const centerX = rect.width / 2;
                    const centerY = rect.height / 2;

                    const rotateX = ((y - centerY) / centerY) * -5;
                    const rotateY = ((x - centerX) / centerX) * 5;

                    card.style.transition = "transform 0.1s ease-out, box-shadow 0.3s ease";
                    card.style.transform = `perspective(900px) rotateX(${rotateX.toFixed(2)}deg) rotateY(${rotateY.toFixed(2)}deg) translateY(-6px)`;
                });

                card.addEventListener("mouseleave", () => {
                    card.style.transition = "transform 0.45s cubic-bezier(0.22, 1, 0.36, 1), box-shadow 0.45s ease";
                    card.style.transform = "perspective(900px) rotateX(0deg) rotateY(0deg) translateY(0)";
                });
            }
        });
    }

    // تشغيل عند تحميل الصفحة وبعد إعادة رسم المنتجات (فلترة أو بحث)
    bindAnimationsToElements();

    const gridEl = document.getElementById("productsGrid");
    if (gridEl) {
        const mutationObs = new MutationObserver(() => {
            bindAnimationsToElements();
        });
        mutationObs.observe(gridEl, { childList: true });
    }
})();