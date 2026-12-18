
// 1. Product data
const products = [
    { id: 1, name: "iPhone 15", price: 59999 },
    { id: 2, name: "Samsung Galaxy S24", price: 49999 },
    { id: 3, name: "Headphones", price: 1499 },
    { id: 4, name: "Smart Watch", price: 2499 },
    { id: 5, name: "HP Laptop", price: 45999 },
    { id: 6, name: "Boat Speaker", price: 1999 },
    { id: 7, name: "Canon Camera", price: 39999 },
    { id: 8, name: "Wireless Mouse", price: 799 }
];

// 2. Select HTML elements
const cartItems = document.getElementById("cartItems");
const cartTotal = document.getElementById("cartTotal");
const cartCount = document.getElementById("cartCount");
const clearCartBtn = document.getElementById("clearCart");
const searchInput = document.getElementById("search");

// 3. Load cart from Local Storage safely
let cart = [];

try {
    cart = JSON.parse(localStorage.getItem("cart")) || [];
} catch (error) {
    cart = [];
    localStorage.removeItem("cart");
}

// 4. Display cart
function displayCart() {
    cartItems.innerHTML = "";

    cart.forEach(item => {
        const cartProduct = document.createElement("div");

        cartProduct.className = "cart-product";

        cartProduct.innerHTML = `
            <h3>${item.name}</h3>

            <p>Price: ₹${item.price.toLocaleString("en-IN")}</p>

            <div class="quantity-controls">
                <button onclick="decreaseQuantity(${item.id})">-</button>

                <span>${item.quantity}</span>

                <button onclick="increaseQuantity(${item.id})">+</button>
            </div>

            <p>
                Subtotal: ₹${(item.price * item.quantity).toLocaleString("en-IN")}
            </p>

            <button onclick="removeFromCart(${item.id})">
                Remove
            </button>
        `;

        cartItems.appendChild(cartProduct);
    });

    calculateTotal();
    updateCartCount();
}

// 5. Add product to cart
function addToCart(productId) {
    const existingProduct = cart.find(item => item.id === productId);

    if (existingProduct) {
        existingProduct.quantity++;
    } else {
        const product = products.find(item => item.id === productId);

        if (!product) return;

        cart.push({
            ...product,
            quantity: 1
        });
    }

    saveCart();
    displayCart();
}

// 6. Connect Add to Cart buttons
document.querySelectorAll(".add-cart-btn").forEach(button => {
    button.addEventListener("click", function() {
        const productId = Number(this.dataset.id);
        addToCart(productId);
    });
});

// 7. Increase quantity
function increaseQuantity(productId) {
    const product = cart.find(item => item.id === productId);

    if (product) {
        product.quantity++;
    }

    saveCart();
    displayCart();
}

// 8. Decrease quantity
function decreaseQuantity(productId) {
    const product = cart.find(item => item.id === productId);

    if (product) {
        product.quantity--;

        if (product.quantity <= 0) {
            removeFromCart(productId);
            return;
        }
    }

    saveCart();
    displayCart();
}

// 9. Remove product
function removeFromCart(productId) {
    cart = cart.filter(item => item.id !== productId);

    saveCart();
    displayCart();
}

// 10. Calculate total
function calculateTotal() {
    const total = cart.reduce((sum, item) => {
        return sum + item.price * item.quantity;
    }, 0);

    cartTotal.textContent =
        `Total: ₹${total.toLocaleString("en-IN")}`;
}

// 11. Update cart count
function updateCartCount() {
    const totalItems = cart.reduce((sum, item) => {
        return sum + item.quantity;
    }, 0);

    cartCount.textContent = totalItems;
}

// 12. Clear cart
clearCartBtn.addEventListener("click", function() {
    cart = [];

    saveCart();
    displayCart();
});

// 13. Search products
searchInput.addEventListener("input", function() {
    const searchValue = this.value.toLowerCase();

    document.querySelectorAll(".product-card").forEach(card => {
        const productName = card.querySelector("h3").textContent.toLowerCase();

        card.style.display = productName.includes(searchValue)
            ? ""
            : "none";
    });
});

// 14. Save cart in Local Storage
function saveCart() {
    localStorage.setItem("cart", JSON.stringify(cart));
}

// 15. Initial display
displayCart();
