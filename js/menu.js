/* 
   Spice Garden Restaurant - Menu Logic
   Handles dynamic menu card rendering, category filtering, and live text search
*/

// --- Menu Data Collection ---
const menuItems = [
    {
        id: 1,
        name: "Paneer Tikka Angare",
        category: "starters",
        price: "$12.99",
        rating: 5,
        description: "Succulent cottage cheese cubes marinated in yogurt and secret house spices, grilled over red-hot clay tandoor.",
        image: "images/menu/starter.jpg",
        diet: "veg",
        featured: false
    },
    {
        id: 2,
        name: "Crispy Samosa Chaat",
        category: "starters",
        price: "$8.99",
        rating: 4.5,
        description: "Golden pastry triangles stuffed with spiced potatoes, topped with warm chickpeas, sweet yogurt, tamarind and mint chutneys.",
        image: "images/menu/starter.jpg",
        diet: "veg",
        featured: true
    },
    {
        id: 3,
        name: "Signature Butter Chicken",
        category: "main-course",
        price: "$18.99",
        rating: 5,
        description: "Tender tandoori chicken simmered in rich, velvety tomato and butter cream sauce, finished with roasted fenugreek leaves.",
        image: "images/menu/main.jpg",
        diet: "nonveg",
        featured: true
    },
    {
        id: 4,
        name: "Kadhai Paneer Khas",
        category: "main-course",
        price: "$15.99",
        rating: 4.5,
        description: "Fresh cottage cheese cubes sautéed with crunchy bell peppers, onions, tomatoes, and ground freshly roasted handi spices.",
        image: "images/menu/main.jpg",
        diet: "veg",
        featured: false
    },
    {
        id: 5,
        name: "Spice Garden Special Biryani",
        category: "biryani",
        price: "$19.99",
        rating: 5,
        description: "Slow-cooked saffron basmati rice layered with aromatic spices, fresh mint, and marinated spring chicken in a sealed clay pot.",
        image: "images/menu/biryani.jpg",
        diet: "nonveg",
        featured: true
    },
    {
        id: 6,
        name: "Royal Subz Dum Biryani",
        category: "biryani",
        price: "$16.99",
        rating: 4.8,
        description: "Fragrant basmati rice layered with garden-fresh vegetables, slow-cooked in dum style with hints of rose water and saffron.",
        image: "images/menu/biryani.jpg",
        diet: "veg",
        featured: false
    },
    {
        id: 7,
        name: "Szechuan Chili Noodles",
        category: "chinese",
        price: "$13.99",
        rating: 4.5,
        description: "Wok-tossed noodles with colorful crunch vegetables, garlic, scallions, and a spicy homemade Szechuan chili bean paste.",
        image: "images/menu/chinese.jpg",
        diet: "veg",
        featured: false
    },
    {
        id: 8,
        name: "Dragon Fire Chili Chicken",
        category: "chinese",
        price: "$14.99",
        rating: 4.7,
        description: "Crispy chicken morsels tossed with bell peppers, red onions, hot green chilies, and a tangy, dark soy glaze.",
        image: "images/menu/chinese.jpg",
        diet: "nonveg",
        featured: false
    },
    {
        id: 9,
        name: "Saffron Gulab Jamun",
        category: "desserts",
        price: "$7.99",
        rating: 5,
        description: "Warm milk dumplings soaked in cardamom and saffron-infused sugar syrup, garnished with toasted pistachios.",
        image: "images/menu/dessert.jpg",
        diet: "veg",
        featured: false
    },
    {
        id: 10,
        name: "Mango Kulfi Supreme",
        category: "desserts",
        price: "$8.49",
        rating: 4.9,
        description: "Traditional Indian dense frozen dessert made with caramelized condensed milk and sweet Alphonso mango pulp.",
        image: "images/menu/dessert.jpg",
        diet: "veg",
        featured: false
    },
    {
        id: 11,
        name: "Classic Mango Lassi",
        category: "drinks",
        price: "$5.99",
        rating: 4.9,
        description: "Chilled, creamy sweet yogurt drink blended with fresh mango pulp, premium green cardamom, and saffron strands.",
        image: "images/menu/drink.jpg",
        diet: "veg",
        featured: false
    },
    {
        id: 12,
        name: "Spiced Mint Virgin Mojito",
        category: "drinks",
        price: "$6.49",
        rating: 4.6,
        description: "A refreshing sparkling blend of muddled mint leaves, fresh key lime, a hint of roasted cumin, topped with club soda.",
        image: "images/menu/drink.jpg",
        diet: "veg",
        featured: false
    }
];

// --- Card Element Helper ---
function createDishCardHTML(dish) {
    // Build rating stars
    let starsHTML = "";
    const fullStars = Math.floor(dish.rating);
    const halfStar = dish.rating % 1 !== 0;
    
    for (let i = 0; i < 5; i++) {
        if (i < fullStars) {
            starsHTML += '<i class="fa-solid fa-star"></i>';
        } else if (i === fullStars && halfStar) {
            starsHTML += '<i class="fa-solid fa-star-half-stroke"></i>';
        } else {
            starsHTML += '<i class="fa-regular fa-star"></i>';
        }
    }

    return `
        <div class="dish-card reveal reveal-scale" data-category="${dish.category}" data-name="${dish.name.toLowerCase()}">
            <div class="dish-img-wrapper">
                <img src="${dish.image}" alt="${dish.name}" class="dish-img" loading="lazy">
                <span class="dish-tag">${dish.category.replace("-", " ")}</span>
                <span class="dish-diet ${dish.diet}" title="${dish.diet === 'veg' ? 'Vegetarian' : 'Non-Vegetarian'}"></span>
            </div>
            <div class="dish-content">
                <div class="dish-meta">
                    <div class="dish-rating">${starsHTML}</div>
                    <span class="dish-price">${dish.price}</span>
                </div>
                <h3 class="dish-name">${dish.name}</h3>
                <p class="dish-desc">${dish.description}</p>
                <div class="dish-action">
                    <a href="reservation.html" class="btn-text">
                        Book Table <i class="fa-solid fa-arrow-right"></i>
                    </a>
                </div>
            </div>
        </div>
    `;
}

// --- Menu Render Controller ---
document.addEventListener("DOMContentLoaded", () => {
    const menuGrid = document.getElementById("menu-grid");
    const featuredGrid = document.getElementById("featured-grid");
    
    // 1. Featured Menu Grid Rendering (Home Page)
    if (featuredGrid) {
        const featuredItems = menuItems.filter(item => item.featured);
        featuredGrid.innerHTML = featuredItems.map(createDishCardHTML).join("");
    }
    
    // 2. Full Menu Catalog (Menu Page)
    if (menuGrid) {
        // Initial catalog render
        menuGrid.innerHTML = menuItems.map(createDishCardHTML).join("");
        
        // Setup Filter Controls
        const categoryTabs = document.querySelectorAll(".tab-btn");
        const searchInput = document.getElementById("menu-search-input");
        const noResults = document.getElementById("no-results");
        
        let currentFilter = "all";
        let searchQuery = "";
        
        const filterCatalog = () => {
            const cards = menuGrid.querySelectorAll(".dish-card");
            let visibleCount = 0;
            
            cards.forEach(card => {
                const cardCategory = card.getAttribute("data-category");
                const cardName = card.getAttribute("data-name");
                
                const matchesCategory = currentFilter === "all" || cardCategory === currentFilter;
                const matchesSearch = cardName.includes(searchQuery);
                
                if (matchesCategory && matchesSearch) {
                    card.classList.remove("hide");
                    // Re-trigger viewport reveal class animation locally
                    setTimeout(() => {
                        card.classList.add("revealed");
                    }, 50);
                    visibleCount++;
                } else {
                    card.classList.add("hide");
                    card.classList.remove("revealed");
                }
            });
            
            // Show/Hide "No Results" element
            if (visibleCount === 0) {
                noResults.style.display = "block";
            } else {
                noResults.style.display = "none";
            }
        };

        // Filter button click listener
        categoryTabs.forEach(tab => {
            tab.addEventListener("click", () => {
                // Toggle active filter button style
                categoryTabs.forEach(t => t.classList.remove("active"));
                tab.classList.add("active");
                
                currentFilter = tab.getAttribute("data-category");
                filterCatalog();
            });
        });
        
        // Search text input listener
        if (searchInput) {
            searchInput.addEventListener("input", (e) => {
                searchQuery = e.target.value.trim().toLowerCase();
                filterCatalog();
            });
        }
    }
});
