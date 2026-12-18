
// Get HTML elements
const bookForm = document.getElementById("bookForm");
const bookTitle = document.getElementById("bookTitle");
const authorName = document.getElementById("authorName");
const category = document.getElementById("category");
const quantity = document.getElementById("quantity");
const editBookId = document.getElementById("editBookId");

const booksTableBody = document.getElementById("booksTableBody");
const searchBooks = document.getElementById("searchBooks");

const issueForm = document.getElementById("issueForm");
const studentName = document.getElementById("studentName");
const issueBookSelect = document.getElementById("issueBookSelect");
const issueDate = document.getElementById("issueDate");
const returnDate = document.getElementById("returnDate");
const issuedTableBody = document.getElementById("issuedTableBody");

// Load data from Local Storage
let books = JSON.parse(localStorage.getItem("libraryBooks")) || [];
let issuedRecords = JSON.parse(localStorage.getItem("issuedRecords")) || [];

// Save data
function saveData() {
    localStorage.setItem("libraryBooks", JSON.stringify(books));
    localStorage.setItem("issuedRecords", JSON.stringify(issuedRecords));
}

// Dashboard
function updateDashboard() {
    const total = books.reduce((sum, book) => sum + book.quantity, 0);
    const available = books.reduce(
        (sum, book) => sum + book.availableQuantity, 0
    );
    const issued = issuedRecords.filter(
        record => record.status === "Issued"
    ).length;

    document.getElementById("totalBooks").textContent = total;
    document.getElementById("availableBooks").textContent = available;
    document.getElementById("issuedBooks").textContent = issued;
}

// Display Books
function displayBooks(list = books) {
    booksTableBody.innerHTML = "";

    if (list.length === 0) {
        booksTableBody.innerHTML =
            `<tr><td colspan="7">No books found.</td></tr>`;
        return;
    }

    list.forEach(book => {
        const row = document.createElement("tr");

        row.innerHTML = `
            <td>${book.id}</td>
            <td>${escapeHTML(book.title)}</td>
            <td>${escapeHTML(book.author)}</td>
            <td>${escapeHTML(book.category)}</td>
            <td>${book.quantity}</td>
            <td>${book.availableQuantity}</td>
            <td>
                <button class="action-btn edit-btn"
                    onclick="editBook(${book.id})">Edit</button>
                <button class="action-btn delete-btn"
                    onclick="deleteBook(${book.id})">Delete</button>
            </td>
        `;

        booksTableBody.appendChild(row);
    });
}

// Escape user-entered text before inserting it into HTML
function escapeHTML(value) {
    return String(value).replace(/[&<>"']/g, character => ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#39;"
    })[character]);
}

// Add or Update Book
bookForm.addEventListener("submit", function (event) {
    event.preventDefault();

    const title = bookTitle.value.trim();
    const author = authorName.value.trim();
    const selectedCategory = category.value;
    const totalQuantity = Number(quantity.value);
    const editingId = Number(editBookId.value);

    if (!title || !author || !selectedCategory || totalQuantity < 1) {
        alert("Please enter valid book details.");
        return;
    }

    if (editingId) {
        const book = books.find(book => book.id === editingId);

        if (!book) return;

        const alreadyIssued = book.quantity - book.availableQuantity;

        if (totalQuantity < alreadyIssued) {
            alert(`At least ${alreadyIssued} copies are currently issued.`);
            return;
        }

        book.title = title;
        book.author = author;
        book.category = selectedCategory;
        book.quantity = totalQuantity;
        book.availableQuantity = totalQuantity - alreadyIssued;

        alert("Book updated successfully!");
    } else {
        const newBook = {
            id: Date.now(),
            title: title,
            author: author,
            category: selectedCategory,
            quantity: totalQuantity,
            availableQuantity: totalQuantity
        };

        books.push(newBook);
        alert("Book added successfully!");
    }

    bookForm.reset();
    editBookId.value = "";

    document.getElementById("submitBookBtn").textContent = "Add Book";

    saveData();
    renderAll();
});

// Edit Book
function editBook(id) {
    const book = books.find(book => book.id === id);

    if (!book) return;

    bookTitle.value = book.title;
    authorName.value = book.author;
    category.value = book.category;
    quantity.value = book.quantity;

    editBookId.value = book.id;

    document.getElementById("submitBookBtn").textContent = "Update Book";

    document.getElementById("add-book").scrollIntoView({
        behavior: "smooth"
    });
}

// Delete Book
function deleteBook(id) {
    const book = books.find(book => book.id === id);

    if (!book) return;

    if (book.availableQuantity !== book.quantity) {
        alert("You cannot delete a book while copies are issued.");
        return;
    }

    if (confirm("Are you sure you want to delete this book?")) {
        books = books.filter(book => book.id !== id);

        saveData();
        renderAll();
    }
}

// Search Books
searchBooks.addEventListener("input", function () {
    const searchValue = searchBooks.value.toLowerCase().trim();

    const filteredBooks = books.filter(book =>
        book.title.toLowerCase().includes(searchValue) ||
        book.author.toLowerCase().includes(searchValue) ||
        book.category.toLowerCase().includes(searchValue)
    );

    displayBooks(filteredBooks);
});

// Populate Book Dropdown
function populateBookDropdown() {
    issueBookSelect.innerHTML = `<option value="">Select a book</option>`;

    books.filter(book => book.availableQuantity > 0).forEach(book => {
        const option = document.createElement("option");

        option.value = book.id;
        option.textContent =
            `${book.title} (${book.availableQuantity} available)`;

        issueBookSelect.appendChild(option);
    });
}

// Issue Book
issueForm.addEventListener("submit", function (event) {
    event.preventDefault();

    const name = studentName.value.trim();
    const selectedBookId = Number(issueBookSelect.value);
    const issue = issueDate.value;
    const expectedReturn = returnDate.value;

    const book = books.find(book => book.id === selectedBookId);

    if (!name || !book || !issue || !expectedReturn) {
        alert("Please complete all fields.");
        return;
    }

    if (expectedReturn < issue) {
        alert("Return date cannot be earlier than issue date.");
        return;
    }

    if (book.availableQuantity <= 0) {
        alert("This book is not available.");
        return;
    }

    const record = {
        id: Date.now(),
        studentName: name,
        bookId: book.id,
        bookTitle: book.title,
        issueDate: issue,
        returnDate: expectedReturn,
        status: "Issued"
    };

    issuedRecords.push(record);
    book.availableQuantity--;

    issueForm.reset();

    saveData();
    renderAll();

    alert("Book issued successfully!");
});

// Display Issued Records
function displayIssuedRecords() {
    issuedTableBody.innerHTML = "";

    if (issuedRecords.length === 0) {
        issuedTableBody.innerHTML =
            `<tr><td colspan="7">No issued books found.</td></tr>`;
        return;
    }

    issuedRecords.forEach(record => {
        const row = document.createElement("tr");

        const statusClass = record.status === "Issued"
            ? "status-issued"
            : "status-returned";

        row.innerHTML = `
            <td>${record.id}</td>
            <td>${escapeHTML(record.studentName)}</td>
            <td>${escapeHTML(record.bookTitle)}</td>
            <td>${record.issueDate}</td>
            <td>${record.returnDate}</td>
            <td><span class="${statusClass}">
                ${record.status}
            </span></td>
            <td>
                ${
                    record.status === "Issued"
                    ? `<button class="action-btn return-btn"
                        onclick="returnBook(${record.id})">Return</button>`
                    : "Completed"
                }
            </td>
        `;

        issuedTableBody.appendChild(row);
    });
}

// Return Book
function returnBook(id) {
    const record = issuedRecords.find(record => record.id === id);

    if (!record || record.status === "Returned") return;

    const book = books.find(book => book.id === record.bookId);

    if (!book) {
        alert("Book record not found.");
        return;
    }

    if (confirm(`Confirm return of "${record.bookTitle}"?`)) {
        record.status = "Returned";
        book.availableQuantity++;

        saveData();
        renderAll();

        alert("Book returned successfully!");
    }
}

// Render Everything
function renderAll() {
    displayBooks();
    displayIssuedRecords();
    populateBookDropdown();
    updateDashboard();
}

// Initial Load
renderAll();
