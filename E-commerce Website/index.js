
// =====================================
// 1. PRODUCT DATA - 16 PRODUCTS
// =====================================

const products = [
    {
        id: 1,
        name: "Wireless Headphones",
        price: 1499,
        image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=600&q=80"
    },
    {
        id: 2,
        name: "Smart Watch",
        price: 2499,
        image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=600&q=80"
    },
    {
        id: 3,
        name: "Running Shoes",
        price: 1999,
        image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=600&q=80"
    },
    {
        id: 4,
        name: "Travel Backpack",
        price: 999,
        image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&w=600&q=80"
    },
    {
        id: 5,
        name: "Wireless Mouse",
        price: 699,
        image: "https://images.unsplash.com/photo-1527814050087-3793815479db?auto=format&fit=crop&w=600&q=80"
    },
    {
        id: 6,
        name: "Bluetooth Speaker",
        price: 1299,
        image: "https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?auto=format&fit=crop&w=600&q=80"
    },
    {
        id: 7,
        name: "Gaming Keyboard",
        price: 1799,
        image: "https://images.unsplash.com/photo-1587829741301-dc798b83add3?auto=format&fit=crop&w=600&q=80"
    },
    {
        id: 8,
        name: "Sunglasses",
        price: 899,
        image: "https://images.unsplash.com/photo-1511499767150-a48a237f0083?auto=format&fit=crop&w=600&q=80"
    },
    {
        id: 9,
        name: "Digital Camera",
        price: 15999,
        image: "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?auto=format&fit=crop&w=600&q=80"
    },
    {
        id: 10,
        name: "Laptop",
        price: 45999,
        image: "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?auto=format&fit=crop&w=600&q=80"
    },
    {
        id: 11,
        name: "Smartphone",
        price: 18999,
        image: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?auto=format&fit=crop&w=600&q=80"
    },
    {
        id: 12,
        name: "Coffee Maker",
        price: 3499,
        image: "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=600&q=80"
    },
    {
        id: 13,
        name: "Men's Jacket",
        price: 2299,
        image: "https://images.unsplash.com/photo-1551028719-00167b16eac5?auto=format&fit=crop&w=600&q=80"
    },
    {
        id: 14,
        name: "Sports Watch",
        price: 1899,
        image: "https://images.unsplash.com/photo-1434493789847-2f02dc6ca35d?auto=format&fit=crop&w=600&q=80"
    },
    {
        id: 15,
        name: "Perfume",
        price: 1299,
        image: "https://images.unsplash.com/photo-1541643600914-78b084683601?auto=format&fit=crop&w=600&q=80"
    },
    {
        id: 16,
        name: "Water Bottle",
        price: 499,
        image: "https://images.unsplash.com/photo-1602143407151-7111542de6e8?auto=format&fit=crop&w=600&q=80"
    }
];


// =====================================
// 2. GET HTML ELEMENTS
// =====================================

const productsContainer = document.getElementById("productsContainer");
const searchInput = document.getElementById("searchInput");

const cartCount = document.getElementById("cartCount");
const cartItems = document.getElementById("cartItems");
const cartTotal = document.getElementById("cartTotal");

const openCartBtn = document.getElementById("openCartBtn");
const closeCartBtn = document.getElementById("closeCartBtn");
const cartPopup = document.getElementById("cartPopup");
const cartOverlay = document.getElementById("cartOverlay");

const clearCartBtn = document.getElementById("clearCartBtn");

const prevBtn = document.getElementById("prevBtn");
const nextBtn = document.getElementById("nextBtn");
const pageInfo = document.getElementById("pageInfo");


// =====================================
// 3. VARIABLES
// =====================================

let cart = JSON.parse(localStorage.getItem("shoppingCart")) || [];

let currentPage = 1;

const productsPerPage = 8;

let filteredProducts = products;


// =====================================
// 4. DISPLAY PRODUCTS
// =====================================

function displayProducts() {

    productsContainer.innerHTML = "";

    const startIndex = (currentPage - 1) * productsPerPage;

    const endIndex = startIndex + productsPerPage;

    const currentProducts = filteredProducts.slice(startIndex, endIndex);

    if (currentProducts.length === 0) {

        productsContainer.innerHTML = "<p>No products found!</p>";

        updatePagination();

        return;
    }

    currentProducts.forEach(function(product) {

        const productCard = document.createElement("div");

        productCard.className = "product-card";

        productCard.innerHTML = `
            <img src="${product.image}" alt="${product.name}" loading="lazy">

            <h3>${product.name}</h3>

            <p class="price">
                ₹${product.price.toLocaleString("en-IN")}
            </p>

            <button class="add-btn">
                Add to Cart
            </button>
        `;

        productCard.querySelector(".add-btn").addEventListener("click", function() {

            addToCart(product.id);

        });

        productsContainer.appendChild(productCard);

    });

    updatePagination();
}


// =====================================
// 5. PAGINATION
// =====================================

function updatePagination() {

    const totalPages = Math.max(
        1,
        Math.ceil(filteredProducts.length / productsPerPage)
    );

    pageInfo.textContent = `Page ${currentPage} of ${totalPages}`;

    prevBtn.disabled = currentPage === 1;

    nextBtn.disabled = currentPage === totalPages;

}


// Next Page
nextBtn.addEventListener("click", function() {

    const totalPages = Math.ceil(filteredProducts.length / productsPerPage);

    if (currentPage < totalPages) {

        currentPage++;

        displayProducts();

        document.getElementById("products").scrollIntoView({
            behavior: "smooth"
        });

    }

});


// Previous Page
prevBtn.addEventListener("click", function() {

    if (currentPage > 1) {

        currentPage--;

        displayProducts();

        document.getElementById("products").scrollIntoView({
            behavior: "smooth"
        });

    }

});


// =====================================
// 6. ADD TO CART
// =====================================

function addToCart(productId) {

    const selectedProduct = products.find(function(product) {

        return product.id === productId;

    });

    if (!selectedProduct) return;

    cart.push(selectedProduct);

    updateCart();

}


// =====================================
// 7. DISPLAY CART ITEMS
// =====================================

function displayCart() {

    cartItems.innerHTML = "";

    if (cart.length === 0) {

        cartItems.innerHTML = `
            <p class="empty-cart">
                Your cart is empty!
            </p>
        `;

        return;
    }

    cart.forEach(function(product, index) {

        const item = document.createElement("div");

        item.className = "cart-item";

        item.innerHTML = `
            <div>
                <h3>${product.name}</h3>

                <p>
                    ₹${product.price.toLocaleString("en-IN")}
                </p>
            </div>

            <button class="remove-btn">
                Remove
            </button>
        `;

        item.querySelector(".remove-btn").addEventListener("click", function() {

            removeFromCart(index);

        });

        cartItems.appendChild(item);

    });

}


// =====================================
// 8. REMOVE FROM CART
// =====================================

function removeFromCart(index) {

    cart.splice(index, 1);

    updateCart();

}


// =====================================
// 9. UPDATE CART TOTAL
// =====================================

function updateCart() {

    // Save cart in Local Storage
    localStorage.setItem("shoppingCart", JSON.stringify(cart));

    // Update cart count
    cartCount.textContent = cart.length;

    // Calculate total price
    let total = 0;

    cart.forEach(function(product) {
        total += product.price;
    });

    cartTotal.textContent = total.toLocaleString("en-IN");

    // Display cart items
    displayCart();
}


// =====================================
// 10. OPEN CART POPUP
// =====================================

function openCart() {

    cartPopup.classList.add("active");

    cartOverlay.classList.add("active");

}

openCartBtn.addEventListener("click", openCart);


// =====================================
// 11. CLOSE CART POPUP
// =====================================

function closeCart() {

    cartPopup.classList.remove("active");

    cartOverlay.classList.remove("active");

}

closeCartBtn.addEventListener("click", closeCart);

cartOverlay.addEventListener("click", closeCart);


// =====================================
// 12. CLEAR CART
// =====================================

clearCartBtn.addEventListener("click", function() {

    cart = [];

    updateCart();

});


// =====================================
// 13. SEARCH PRODUCTS
// =====================================

searchInput.addEventListener("input", function() {

    const searchValue = searchInput.value.toLowerCase().trim();

    filteredProducts = products.filter(function(product) {

        return product.name.toLowerCase().includes(searchValue);

    });

    currentPage = 1;

    displayProducts();

});


// =====================================
// 14. INITIAL DISPLAY
// =====================================

displayProducts();

updateCart();
