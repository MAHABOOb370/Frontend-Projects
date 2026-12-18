
/* =================================
   1. INITIAL DATA
================================= */

// Users
const defaultUsers = [
    { id: 1, name: "Rahul Kumar", email: "rahul@gmail.com", role: "Admin" },
    { id: 2, name: "Priya Sharma", email: "priya@gmail.com", role: "User" },
    { id: 3, name: "Arun Kumar", email: "arun@gmail.com", role: "User" },
    { id: 4, name: "Sneha Reddy", email: "sneha@gmail.com", role: "Editor" }
];

// Products
const defaultProducts = [
    { id: 1, name: "Laptop", category: "Electronics", price: 55000 },
    { id: 2, name: "Smartphone", category: "Electronics", price: 25000 },
    { id: 3, name: "Headphones", category: "Accessories", price: 1500 },
    { id: 4, name: "Keyboard", category: "Accessories", price: 1200 }
];

// Orders
const orders = [
    { id: 101, customer: "Rahul", product: "Laptop", amount: 55000, status: "Completed" },
    { id: 102, customer: "Priya", product: "Smartphone", amount: 25000, status: "Pending" },
    { id: 103, customer: "Arun", product: "Headphones", amount: 1500, status: "Completed" },
    { id: 104, customer: "Sneha", product: "Keyboard", amount: 1200, status: "Pending" }
];


/* =================================
   2. LOAD DATA FROM LOCAL STORAGE
================================= */

function loadData(key, defaultData) {
    try {
        const savedData = localStorage.getItem(key);

        if (savedData === null) {
            return defaultData;
        }

        const parsedData = JSON.parse(savedData);

        return Array.isArray(parsedData) ? parsedData : defaultData;

    } catch (error) {
        console.error("Unable to load saved data:", error);
        return defaultData;
    }
}

let users = loadData("adminUsers", defaultUsers);
let products = loadData("adminProducts", defaultProducts);


/* =================================
   3. SELECT HTML ELEMENTS
================================= */

const totalUsers = document.getElementById("totalUsers");
const totalProducts = document.getElementById("totalProducts");
const totalOrders = document.getElementById("totalOrders");
const totalRevenue = document.getElementById("totalRevenue");

const userTableBody = document.getElementById("userTableBody");
const productTableBody = document.getElementById("productTableBody");
const orderTableBody = document.getElementById("orderTableBody");

const addUserBtn = document.getElementById("addUserBtn");
const addProductBtn = document.getElementById("addProductBtn");

const dataModal = document.getElementById("dataModal");
const modalTitle = document.getElementById("modalTitle");
const dataForm = document.getElementById("dataForm");
const formFields = document.getElementById("formFields");
const closeModal = document.getElementById("closeModal");


/* =================================
   4. SAVE DATA
================================= */

function saveData() {

    localStorage.setItem("adminUsers", JSON.stringify(users));

    localStorage.setItem("adminProducts", JSON.stringify(products));
}


/* =================================
   5. UPDATE DASHBOARD STATISTICS
================================= */

function updateDashboard() {

    totalUsers.textContent = users.length;

    totalProducts.textContent = products.length;

    totalOrders.textContent = orders.length;

    totalRevenue.textContent = "₹" +
        orders.reduce((total, order) => total + Number(order.amount), 0)
            .toLocaleString("en-IN");
}


/* =================================
   6. DISPLAY USERS
================================= */

function displayUsers() {

    userTableBody.innerHTML = "";

    users.forEach(user => {

        const row = document.createElement("tr");

        row.innerHTML = `
            <td>${user.id}</td>
            <td>${user.name}</td>
            <td>${user.email}</td>
            <td>${user.role}</td>

            <td>
                <div class="action-buttons">

                    <button class="edit-btn"
                        data-action="edit-user"
                        data-id="${user.id}">
                        Edit
                    </button>

                    <button class="delete-btn"
                        data-action="delete-user"
                        data-id="${user.id}">
                        Delete
                    </button>

                </div>
            </td>
        `;

        userTableBody.appendChild(row);
    });
}


/* =================================
   7. DISPLAY PRODUCTS
================================= */

function displayProducts() {

    productTableBody.innerHTML = "";

    products.forEach(product => {

        const row = document.createElement("tr");

        row.innerHTML = `
            <td>${product.id}</td>
            <td>${product.name}</td>
            <td>${product.category}</td>
            <td>₹${Number(product.price).toLocaleString("en-IN")}</td>

            <td>
                <div class="action-buttons">

                    <button class="edit-btn"
                        data-action="edit-product"
                        data-id="${product.id}">
                        Edit
                    </button>

                    <button class="delete-btn"
                        data-action="delete-product"
                        data-id="${product.id}">
                        Delete
                    </button>

                </div>
            </td>
        `;

        productTableBody.appendChild(row);
    });
}


/* =================================
   8. DISPLAY ORDERS
================================= */

function displayOrders() {

    orderTableBody.innerHTML = "";

    orders.forEach(order => {

        const row = document.createElement("tr");

        row.innerHTML = `
            <td>#${order.id}</td>
            <td>${order.customer}</td>
            <td>${order.product}</td>
            <td>₹${Number(order.amount).toLocaleString("en-IN")}</td>
            <td><span class="status">${order.status}</span></td>
        `;

        orderTableBody.appendChild(row);
    });
}


/* =================================
   9. OPEN USER FORM
================================= */

function openUserForm(user = null) {

    modalTitle.textContent = user ? "Edit User" : "Add User";

    formFields.innerHTML = `
        <div class="form-group">
            <label for="userName">User Name</label>
            <input type="text" id="userName"
                placeholder="Enter user name" required>
        </div>

        <div class="form-group">
            <label for="userEmail">Email Address</label>
            <input type="email" id="userEmail"
                placeholder="Enter email" required>
        </div>

        <div class="form-group">
            <label for="userRole">Role</label>
            <select id="userRole">
                <option value="Admin">Admin</option>
                <option value="User">User</option>
                <option value="Editor">Editor</option>
            </select>
        </div>
    `;

    if (user) {
        document.getElementById("userName").value = user.name;
        document.getElementById("userEmail").value = user.email;
        document.getElementById("userRole").value = user.role;
    }

    dataModal.style.display = "flex";
}


/* =================================
   10. OPEN PRODUCT FORM
================================= */

function openProductForm(product = null) {

    modalTitle.textContent = product ? "Edit Product" : "Add Product";

    formFields.innerHTML = `
        <div class="form-group">
            <label for="productName">Product Name</label>
            <input type="text" id="productName"
                placeholder="Enter product name" required>
        </div>

        <div class="form-group">
            <label for="productCategory">Category</label>
            <select id="productCategory">
                <option value="Electronics">Electronics</option>
                <option value="Accessories">Accessories</option>
                <option value="Clothing">Clothing</option>
                <option value="Home">Home</option>
            </select>
        </div>

        <div class="form-group">
            <label for="productPrice">Price</label>
            <input type="number" id="productPrice"
                placeholder="Enter price" min="0" required>
        </div>
    `;

    if (product) {
        document.getElementById("productName").value = product.name;
        document.getElementById("productCategory").value = product.category;
        document.getElementById("productPrice").value = product.price;
    }

    dataModal.style.display = "flex";
}


/* =================================
   11. ADD BUTTON EVENTS
================================= */

addUserBtn.addEventListener("click", function () {

    currentType = "user";
    currentId = null;

    openUserForm();
});

addProductBtn.addEventListener("click", function () {

    currentType = "product";
    currentId = null;

    openProductForm();
});


/* =================================
   12. FORM MODE
================================= */

let currentType = "";
let currentId = null;


/* =================================
   13. SAVE FORM DATA
================================= */

dataForm.addEventListener("submit", function (event) {

    event.preventDefault();

    if (currentType === "user") {

        const name = document.getElementById("userName").value.trim();
        const email = document.getElementById("userEmail").value.trim();
        const role = document.getElementById("userRole").value;

        if (!name || !email) {
            alert("Please fill all user details.");
            return;
        }

        if (users.some(user =>
            user.email.toLowerCase() === email.toLowerCase() &&
            user.id !== currentId
        )) {
            alert("This email already exists.");
            return;
        }

        if (currentId !== null) {

            const user = users.find(user => user.id === currentId);

            user.name = name;
            user.email = email;
            user.role = role;

            alert("User updated successfully!");

        } else {

            const newUser = {
                id: Date.now(),
                name: name,
                email: email,
                role: role
            };

            users.push(newUser);

            alert("User added successfully!");
        }
    }

    else if (currentType === "product") {

        const name = document.getElementById("productName").value.trim();
        const category = document.getElementById("productCategory").value;
        const price = Number(document.getElementById("productPrice").value);

        if (!name || price < 0 || !Number.isFinite(price)) {
            alert("Please enter valid product details.");
            return;
        }

        if (currentId !== null) {

            const product = products.find(
                product => product.id === currentId
            );

            product.name = name;
            product.category = category;
            product.price = price;

            alert("Product updated successfully!");

        } else {

            const newProduct = {
                id: Date.now(),
                name: name,
                category: category,
                price: price
            };

            products.push(newProduct);

            alert("Product added successfully!");
        }
    }

    saveData();

    renderDashboard();

    dataModal.style.display = "none";

    dataForm.reset();
});


/* =================================
   14. EDIT AND DELETE EVENTS
================================= */

// User table buttons
userTableBody.addEventListener("click", function (event) {

    const button = event.target.closest("button");

    if (!button) return;

    const id = Number(button.dataset.id);
    const action = button.dataset.action;

    if (action === "edit-user") {

        const user = users.find(user => user.id === id);

        if (!user) return;

        currentType = "user";
        currentId = id;

        openUserForm(user);
    }

    if (action === "delete-user") {

        const confirmDelete = confirm("Are you sure you want to delete this user?");

        if (!confirmDelete) return;

        users = users.filter(user => user.id !== id);

        saveData();

        renderDashboard();
    }
});


// Product table buttons
productTableBody.addEventListener("click", function (event) {

    const button = event.target.closest("button");

    if (!button) return;

    const id = Number(button.dataset.id);
    const action = button.dataset.action;

    if (action === "edit-product") {

        const product = products.find(product => product.id === id);

        if (!product) return;

        currentType = "product";
        currentId = id;

        openProductForm(product);
    }

    if (action === "delete-product") {

        const confirmDelete = confirm("Are you sure you want to delete this product?");

        if (!confirmDelete) return;

        products = products.filter(product => product.id !== id);

        saveData();

        renderDashboard();
    }
});


/* =================================
   15. CLOSE MODAL
================================= */

closeModal.addEventListener("click", function () {

    dataModal.style.display = "none";
    dataForm.reset();
});

dataModal.addEventListener("click", function (event) {

    if (event.target === dataModal) {
        dataModal.style.display = "none";
        dataForm.reset();
    }
});


/* =================================
   16. RENDER ALL DASHBOARD DATA
================================= */

function renderDashboard() {

    displayUsers();

    displayProducts();

    displayOrders();

    updateDashboard();
}


/* =================================
   17. INITIAL DISPLAY
================================= */

renderDashboard();
