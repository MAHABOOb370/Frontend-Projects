
// Job Data
const jobs = [
    {
        id: 1,
        title: "Python Developer",
        company: "Infosys",
        location: "Bangalore",
        category: "IT",
        type: "Full Time",
        salary: "₹3 - 5 LPA",
        experience: "Fresher",
        description: "Work with Python, Django and SQL to develop backend applications."
    },
    {
        id: 2,
        title: "Frontend Developer",
        company: "TCS",
        location: "Hyderabad",
        category: "IT",
        type: "Full Time",
        salary: "₹3 - 4.5 LPA",
        experience: "Fresher",
        description: "Build responsive websites using HTML, CSS and JavaScript."
    },
    {
        id: 3,
        title: "React Developer",
        company: "Wipro",
        location: "Chennai",
        category: "IT",
        type: "Full Time",
        salary: "₹4 - 6 LPA",
        experience: "0-1 Years",
        description: "Develop modern user interfaces using React.js."
    },
    {
        id: 4,
        title: "Java Developer",
        company: "IBM",
        location: "Bangalore",
        category: "IT",
        type: "Full Time",
        salary: "₹4 - 7 LPA",
        experience: "Fresher",
        description: "Develop and maintain Java-based software applications."
    },
    {
        id: 5,
        title: "Full Stack Developer",
        company: "Accenture",
        location: "Hyderabad",
        category: "IT",
        type: "Full Time",
        salary: "₹4 - 6 LPA",
        experience: "0-1 Years",
        description: "Work on frontend and backend technologies to build web applications."
    },
    {
        id: 6,
        title: "UI/UX Designer",
        company: "Adobe",
        location: "Remote",
        category: "Design",
        type: "Full Time",
        salary: "₹4 - 6 LPA",
        experience: "0-2 Years",
        description: "Design user-friendly interfaces and improve user experiences."
    },
    {
        id: 7,
        title: "Data Analyst",
        company: "Capgemini",
        location: "Bangalore",
        category: "Data",
        type: "Full Time",
        salary: "₹3 - 5 LPA",
        experience: "Fresher",
        description: "Analyze data using SQL, Excel and Python."
    },
    {
        id: 8,
        title: "Digital Marketing Executive",
        company: "Flipkart",
        location: "Chennai",
        category: "Marketing",
        type: "Full Time",
        salary: "₹2.5 - 4 LPA",
        experience: "Fresher",
        description: "Plan and execute digital marketing campaigns."
    },
    {
        id: 9,
        title: "Software Engineer",
        company: "Microsoft",
        location: "Remote",
        category: "IT",
        type: "Full Time",
        salary: "₹5 - 8 LPA",
        experience: "Fresher",
        description: "Build, test and maintain software applications."
    }
];

// HTML Elements
const jobContainer = document.getElementById("jobContainer");
const searchInput = document.getElementById("searchInput");
const locationFilter = document.getElementById("locationFilter");
const categoryFilter = document.getElementById("categoryFilter");
const searchBtn = document.getElementById("searchBtn");
const jobCount = document.getElementById("jobCount");

const applicationContainer = document.getElementById("applicationContainer");

const jobModal = document.getElementById("jobModal");
const jobDetails = document.getElementById("jobDetails");
const closeModal = document.getElementById("closeModal");

// Load applications from Local Storage
let applications = JSON.parse(localStorage.getItem("jobApplications")) || [];

// Display Jobs
function displayJobs(jobArray) {

    jobContainer.innerHTML = "";

    jobCount.textContent = `${jobArray.length} jobs found`;

    if (jobArray.length === 0) {
        jobContainer.innerHTML =
            `<p class="no-jobs">No jobs found. Try another search.</p>`;
        return;
    }

    jobArray.forEach(job => {

        const alreadyApplied = applications.some(
            application => application.id === job.id
        );

        const card = document.createElement("div");

        card.className = "job-card";

        card.innerHTML = `
            <div class="company-logo">${job.company.charAt(0)}</div>

            <h3>${job.title}</h3>

            <p class="company-name">${job.company}</p>

            <div class="job-meta">
                <span>📍 ${job.location}</span>
                <span>${job.type}</span>
                <span>${job.experience}</span>
            </div>

            <p class="salary">${job.salary}</p>

            <div class="job-buttons">
                <button class="view-btn" onclick="viewJob(${job.id})">
                    View Details
                </button>

                <button
                    class="${alreadyApplied ? "applied-btn" : "apply-btn"}"
                    onclick="applyJob(${job.id})"
                    ${alreadyApplied ? "disabled" : ""}
                >
                    ${alreadyApplied ? "Applied" : "Apply Now"}
                </button>
            </div>
        `;

        jobContainer.appendChild(card);
    });
}

// Search and Filter Jobs
function filterJobs() {

    const searchText = searchInput.value.toLowerCase().trim();
    const selectedLocation = locationFilter.value;
    const selectedCategory = categoryFilter.value;

    const filteredJobs = jobs.filter(job => {

        const matchesSearch =
            job.title.toLowerCase().includes(searchText) ||
            job.company.toLowerCase().includes(searchText);

        const matchesLocation =
            selectedLocation === "All" ||
            job.location === selectedLocation;

        const matchesCategory =
            selectedCategory === "All" ||
            job.category === selectedCategory;

        return matchesSearch && matchesLocation && matchesCategory;
    });

    displayJobs(filteredJobs);
}

// Search Button
searchBtn.addEventListener("click", filterJobs);

// Search while typing
searchInput.addEventListener("input", filterJobs);

// Location Filter
locationFilter.addEventListener("change", filterJobs);

// Category Filter
categoryFilter.addEventListener("change", filterJobs);

// View Job Details
function viewJob(jobId) {

    const job = jobs.find(item => item.id === jobId);

    if (!job) return;

    const alreadyApplied = applications.some(
        application => application.id === job.id
    );

    jobDetails.innerHTML = `
        <h2>${job.title}</h2>

        <h3>${job.company}</h3>

        <p>📍 Location: ${job.location}</p>

        <p>💼 Job Type: ${job.type}</p>

        <p>💰 Salary: ${job.salary}</p>

        <p>Experience: ${job.experience}</p>

        <p>Category: ${job.category}</p>

        <p><strong>Job Description:</strong><br>
        ${job.description}</p>

        <button
            class="modal-apply-btn"
            onclick="applyJob(${job.id})"
            ${alreadyApplied ? "disabled" : ""}
        >
            ${alreadyApplied ? "Already Applied" : "Apply Now"}
        </button>
    `;

    jobModal.style.display = "flex";
}

// Apply for Job
function applyJob(jobId) {

    const job = jobs.find(item => item.id === jobId);

    if (!job) return;

    const alreadyApplied = applications.some(
        application => application.id === jobId
    );

    if (alreadyApplied) {
        alert("You have already applied for this job!");
        return;
    }

    applications.push(job);

    saveApplications();

    displayJobs(getFilteredJobs());

    displayApplications();

    jobModal.style.display = "none";

    alert("Application submitted successfully!");
}

// Get currently filtered jobs
function getFilteredJobs() {

    const searchText = searchInput.value.toLowerCase().trim();

    return jobs.filter(job => {

        const matchesSearch =
            job.title.toLowerCase().includes(searchText) ||
            job.company.toLowerCase().includes(searchText);

        const matchesLocation =
            locationFilter.value === "All" ||
            job.location === locationFilter.value;

        const matchesCategory =
            categoryFilter.value === "All" ||
            job.category === categoryFilter.value;

        return matchesSearch && matchesLocation && matchesCategory;
    });
}

// Save Applications
function saveApplications() {

    localStorage.setItem(
        "jobApplications",
        JSON.stringify(applications)
    );
}

// Display My Applications
function displayApplications() {

    applicationContainer.innerHTML = "";

    if (applications.length === 0) {

        applicationContainer.innerHTML =
            `<p class="empty-message">You haven't applied for any jobs yet.</p>`;

        return;
    }

    applications.forEach(job => {

        const card = document.createElement("div");

        card.className = "application-card";

        card.innerHTML = `
            <h3>${job.title}</h3>

            <p>Company: ${job.company}</p>

            <p>Location: ${job.location}</p>

            <p>Salary: ${job.salary}</p>

            <p>Status: <strong>Applied</strong></p>
        `;

        applicationContainer.appendChild(card);
    });
}

// Close Modal
closeModal.addEventListener("click", function () {
    jobModal.style.display = "none";
});

// Close modal by clicking outside
jobModal.addEventListener("click", function (event) {

    if (event.target === jobModal) {
        jobModal.style.display = "none";
    }
});

// Login Button (Demo)
document.getElementById("loginBtn").addEventListener("click", function () {
    alert("Login functionality can be added in the next version.");
});

// Initial Display
displayJobs(jobs);
displayApplications();
