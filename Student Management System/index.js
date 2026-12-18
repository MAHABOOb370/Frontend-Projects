
// =====================================
// 1. GET HTML ELEMENTS
// =====================================

const studentForm = document.getElementById("studentForm");

const studentId = document.getElementById("studentId");
const studentName = document.getElementById("studentName");
const studentEmail = document.getElementById("studentEmail");
const studentPhone = document.getElementById("studentPhone");
const studentCourse = document.getElementById("studentCourse");
const studentStatus = document.getElementById("studentStatus");

const studentTableBody = document.getElementById("studentTableBody");

const totalStudents = document.getElementById("totalStudents");
const activeStudents = document.getElementById("activeStudents");
const inactiveStudents = document.getElementById("inactiveStudents");

const searchInput = document.getElementById("searchInput");

const addStudentBtn = document.getElementById("addStudentBtn");
const cancelBtn = document.getElementById("cancelBtn");

const formSection = document.getElementById("studentFormSection");
const formTitle = document.getElementById("formTitle");
const saveBtn = document.getElementById("saveBtn");


// =====================================
// 2. VARIABLES
// =====================================

// Load student records from Local Storage

let students = JSON.parse(localStorage.getItem("students")) || [];


// =====================================
// 3. SAVE DATA TO LOCAL STORAGE
// =====================================

function saveToLocalStorage() {

    localStorage.setItem("students", JSON.stringify(students));

}


// =====================================
// 4. DISPLAY STUDENTS
// =====================================

function displayStudents(studentList = students) {

    studentTableBody.innerHTML = "";

    if (studentList.length === 0) {

        studentTableBody.innerHTML = `
            <tr>
                <td colspan="7">No students found.</td>
            </tr>
        `;

        return;
    }

    studentList.forEach(function(student) {

        const row = document.createElement("tr");

        const statusClass = student.status === "Active"
            ? "active"
            : "inactive";

        row.innerHTML = `
            <td>${student.id}</td>

            <td>${student.name}</td>

            <td>${student.email}</td>

            <td>${student.phone}</td>

            <td>${student.course}</td>

            <td>
                <span class="status ${statusClass}">
                    ${student.status}
                </span>
            </td>

            <td>
                <button class="edit-btn">Edit</button>
                <button class="delete-btn">Delete</button>
            </td>
        `;

        row.querySelector(".edit-btn").addEventListener("click", function() {

            editStudent(student.id);

        });

        row.querySelector(".delete-btn").addEventListener("click", function() {

            deleteStudent(student.id);

        });

        studentTableBody.appendChild(row);

    });

}


// =====================================
// 5. UPDATE DASHBOARD
// =====================================

function updateDashboard() {

    const total = students.length;

    const active = students.filter(function(student) {

        return student.status === "Active";

    }).length;

    const inactive = students.filter(function(student) {

        return student.status === "Inactive";

    }).length;

    totalStudents.textContent = total;

    activeStudents.textContent = active;

    inactiveStudents.textContent = inactive;

}


// =====================================
// 6. ADD / UPDATE STUDENT
// =====================================

studentForm.addEventListener("submit", function(event) {

    event.preventDefault();

    const name = studentName.value.trim();

    const email = studentEmail.value.trim();

    const phone = studentPhone.value.trim();

    const course = studentCourse.value;

    const status = studentStatus.value;

    // Check for empty values

    if (!name || !email || !phone || !course || !status) {

        alert("Please fill all the fields!");

        return;

    }

    // Check phone number

    if (!/^\d{10}$/.test(phone)) {

        alert("Please enter a valid 10-digit phone number!");

        return;

    }

    // Check duplicate email

    const duplicateEmail = students.some(function(student) {

        return student.email.toLowerCase() === email.toLowerCase()
            && String(student.id) !== studentId.value;

    });

    if (duplicateEmail) {

        alert("This email is already registered!");

        return;

    }

    // Update existing student

    if (studentId.value !== "") {

        students = students.map(function(student) {

            if (String(student.id) === studentId.value) {

                return {
                    ...student,
                    name,
                    email,
                    phone,
                    course,
                    status
                };

            }

            return student;

        });

        alert("Student updated successfully!");

    }

    // Add new student

    else {

        const newStudent = {

            id: Date.now(),

            name: name,

            email: email,

            phone: phone,

            course: course,

            status: status

        };

        students.push(newStudent);

        alert("Student added successfully!");

    }

    saveToLocalStorage();

    displayStudents();

    updateDashboard();

    resetForm();

});


// =====================================
// 7. EDIT STUDENT
// =====================================

function editStudent(id) {

    const student = students.find(function(student) {

        return student.id === id;

    });

    if (!student) return;

    studentId.value = student.id;

    studentName.value = student.name;

    studentEmail.value = student.email;

    studentPhone.value = student.phone;

    studentCourse.value = student.course;

    studentStatus.value = student.status;

    formTitle.textContent = "Update Student";

    saveBtn.textContent = "Update Student";

    formSection.scrollIntoView({
        behavior: "smooth"
    });

}


// =====================================
// 8. DELETE STUDENT
// =====================================

function deleteStudent(id) {

    const confirmDelete = confirm(
        "Are you sure you want to delete this student?"
    );

    if (!confirmDelete) return;

    students = students.filter(function(student) {

        return student.id !== id;

    });

    saveToLocalStorage();

    displayStudents();

    updateDashboard();

    alert("Student deleted successfully!");

}


// =====================================
// 9. RESET FORM
// =====================================

function resetForm() {

    studentForm.reset();

    studentId.value = "";

    formTitle.textContent = "Add New Student";

    saveBtn.textContent = "Save Student";

}


// =====================================
// 10. ADD STUDENT BUTTON
// =====================================

addStudentBtn.addEventListener("click", function() {

    resetForm();

    formSection.scrollIntoView({
        behavior: "smooth"
    });

});


// =====================================
// 11. CANCEL BUTTON
// =====================================

cancelBtn.addEventListener("click", function() {

    resetForm();

});


// =====================================
// 12. SEARCH STUDENTS
// =====================================

searchInput.addEventListener("input", function() {

    const searchValue = searchInput.value.toLowerCase().trim();

    const filteredStudents = students.filter(function(student) {

        return (
            student.name.toLowerCase().includes(searchValue) ||
            student.email.toLowerCase().includes(searchValue) ||
            student.phone.includes(searchValue) ||
            student.course.toLowerCase().includes(searchValue)
        );

    });

    displayStudents(filteredStudents);

});


// =====================================
// 13. INITIAL DISPLAY
// =====================================

displayStudents();

updateDashboard();
