// SEMINAR DATA
const seminars = [
    {
        id: 1,
        title: "Introduction to Artificial Intelligence",
        category: "Technology",
        icon: "🤖",
        description: "Explore AI, machine learning and the future of intelligent technology.",
        speaker: "Dr. Arun Kumar",
        days: 3,
        time: "10:00 AM - 12:00 PM",
        color: "linear-gradient(135deg,#e5ddff,#c9c1ff)"
    },
    {
        id: 2,
        title: "VLSI and Chip Design",
        category: "Electronics",
        icon: "💻",
        description: "Discover semiconductor technology and modern chip design concepts.",
        speaker: "Prof. Meena",
        days: 5,
        time: "11:00 AM - 1:00 PM",
        color: "linear-gradient(135deg,#d7edff,#b8dcff)"
    },
    {
        id: 3,
        title: "Career Guidance and Placement",
        category: "Career",
        icon: "🚀",
        description: "Learn interview skills, resume building and career opportunities.",
        speaker: "Mr. Rajesh",
        days: 7,
        time: "2:00 PM - 4:00 PM",
        color: "linear-gradient(135deg,#ffe6d5,#ffd0bd)"
    },
    {
        id: 4,
        title: "Internet of Things (IoT)",
        category: "Technology",
        icon: "🌐",
        description: "Understand smart devices, sensors and connected technologies.",
        speaker: "Dr. Priya",
        days: 10,
        time: "10:00 AM - 12:00 PM",
        color: "linear-gradient(135deg,#d8f7ed,#b4e9d7)"
    },
    {
        id: 5,
        title: "Innovation and Entrepreneurship",
        category: "Innovation",
        icon: "💡",
        description: "Turn creative ideas into practical solutions and innovations.",
        speaker: "Mr. Karthik",
        days: 12,
        time: "1:00 PM - 3:00 PM",
        color: "linear-gradient(135deg,#fff0c9,#ffe0a0)"
    },
    {
        id: 6,
        title: "Embedded Systems Workshop",
        category: "Electronics",
        icon: "⚡",
        description: "Explore microcontrollers and practical embedded system applications.",
        speaker: "Prof. Sanjay",
        days: 15,
        time: "9:30 AM - 11:30 AM",
        color: "linear-gradient(135deg,#fbdff0,#f5c6df)"
    }
];

// DATE HELPER
function getFutureDate(days) {
    const date = new Date();
    date.setDate(date.getDate() + days);

    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, "0");
    const day = String(date.getDate()).padStart(2, "0");

    return `${year}-${month}-${day}`;
}

function formatDate(dateString) {
    return new Date(dateString + "T00:00:00").toLocaleDateString(
        "en-IN",
        {
            day: "numeric",
            month: "short",
            year: "numeric"
        }
    );
}

// ADD DATES TO SEMINARS
seminars.forEach(seminar => {
    seminar.date = getFutureDate(seminar.days);
});

// DOM ELEMENTS
const seminarGrid = document.getElementById("seminarGrid");
const searchInput = document.getElementById("searchInput");
const categoryFilter = document.getElementById("categoryFilter");
const seminarSelect = document.getElementById("selectedSeminar");
const registrationForm = document.getElementById("registrationForm");
const seminarDate = document.getElementById("seminarDate");
const formMessage = document.getElementById("formMessage");
const registrationList = document.getElementById("registrationList");

// LOCAL STORAGE
let registrations = JSON.parse(
    localStorage.getItem("seminarRegistrations") || "[]"
);

// DISPLAY SEMINARS
function displaySeminars(list) {
    seminarGrid.innerHTML = "";

    document.getElementById("seminarCount").textContent =
        `${list.length} Seminars`;

    document.getElementById("emptyMessage").hidden = list.length !== 0;

    list.forEach(seminar => {
        const card = document.createElement("article");
        card.className = "seminar-card";

        const top = document.createElement("div");
        top.className = "card-top";
        top.style.background = seminar.color;
        top.textContent = seminar.icon;

        const content = document.createElement("div");
        content.className = "card-body";

        const category = document.createElement("span");
        category.className = "category";
        category.textContent = seminar.category;

        const title = document.createElement("h3");
        title.textContent = seminar.title;

        const description = document.createElement("p");
        description.textContent = seminar.description;

        const meta = document.createElement("div");
        meta.className = "card-meta";
        meta.textContent =
            `📅 ${formatDate(seminar.date)} | 🕒 ${seminar.time} | 👤 ${seminar.speaker}`;

        const button = document.createElement("button");
        button.className = "card-btn";
        button.textContent = "Register for this Seminar →";

        button.addEventListener("click", () => {
            seminarSelect.value = String(seminar.id);
            seminarDate.value = seminar.date;

            document.getElementById("register").scrollIntoView({
                behavior: "smooth"
            });
        });

        content.append(category, title, description, meta, button);
        card.append(top, content);
        seminarGrid.appendChild(card);
    });
}

// POPULATE SEMINAR DROPDOWN
function populateSeminarOptions() {
    seminars.forEach(seminar => {
        const option = document.createElement("option");
        option.value = seminar.id;
        option.textContent = seminar.title;
        seminarSelect.appendChild(option);
    });
}

// SEARCH AND FILTER
function filterSeminars() {
    const searchText = searchInput.value.toLowerCase().trim();
    const selectedCategory = categoryFilter.value;

    const filtered = seminars.filter(seminar => {
        const matchesSearch =
            seminar.title.toLowerCase().includes(searchText) ||
            seminar.description.toLowerCase().includes(searchText) ||
            seminar.category.toLowerCase().includes(searchText);

        const matchesCategory =
            selectedCategory === "All" ||
            seminar.category === selectedCategory;

        return matchesSearch && matchesCategory;
    });

    displaySeminars(filtered);
}

searchInput.addEventListener("input", filterSeminars);
categoryFilter.addEventListener("change", filterSeminars);

// DATE VALIDATION
seminarDate.min = getFutureDate(0);

// REGISTRATION FORM
registrationForm.addEventListener("submit", function(event) {
    event.preventDefault();

    const name = document.getElementById("studentName").value.trim();
    const email = document.getElementById("studentEmail").value.trim();
    const department = document.getElementById("studentDepartment").value;
    const seminarId = Number(seminarSelect.value);
    const selectedDate = seminarDate.value;

    // Check required fields
    if (!name || !email || !department || !seminarId || !selectedDate) {
        showMessage("Please fill in all the details.", "error");
        return;
    }

    // Check that selected date is not in the past
    if (selectedDate < getFutureDate(0)) {
        showMessage("Past dates are not allowed!", "error");
        return;
    }

    const selectedSeminar = seminars.find(
        seminar => seminar.id === seminarId
    );

    if (!selectedSeminar) {
        showMessage("Please select a valid seminar.", "error");
        return;
    }

    // Prevent duplicate registration for the same email and seminar
    const duplicate = registrations.some(registration =>
        registration.email.toLowerCase() === email.toLowerCase() &&
        registration.seminarId === seminarId
    );

    if (duplicate) {
        showMessage("You have already registered for this seminar!", "error");
        return;
    }

    // Create registration
    const newRegistration = {
        id: Date.now(),
        name,
        email,
        department,
        seminarId,
        seminarTitle: selectedSeminar.title,
        date: selectedDate
    };

    registrations.push(newRegistration);

    // Save registration in browser
    localStorage.setItem(
        "seminarRegistrations",
        JSON.stringify(registrations)
    );

    showMessage(
        `🎉 Registration successful! Welcome, ${name}!`,
        "success"
    );

    registrationForm.reset();

    updateDashboard();
    displayRegistrations();

    document.getElementById("myregistrations").scrollIntoView({
        behavior: "smooth"
    });
});

// SHOW SUCCESS OR ERROR MESSAGE
function showMessage(message, type) {
    formMessage.textContent = message;
    formMessage.className =
        `form-message ${type === "success" ? "success-message" : "error-message"}`;
}

// UPDATE DASHBOARD
function updateDashboard() {
    document.getElementById("registeredCount").textContent =
        registrations.length;

    document.getElementById("heroCount").textContent =
        seminars.length;
}

// DISPLAY REGISTERED STUDENTS
function displayRegistrations() {
    registrationList.innerHTML = "";

    if (registrations.length === 0) {
        const empty = document.createElement("p");
        empty.className = "empty-message";
        empty.textContent = "You haven't registered for any seminars yet.";
        registrationList.appendChild(empty);
        return;
    }

    registrations.forEach(registration => {
        const item = document.createElement("article");
        item.className = "registration-item";

        const title = document.createElement("h3");
        title.textContent = "🎓 " + registration.seminarTitle;

        const details = document.createElement("p");
        details.textContent =
            `Student: ${registration.name} | Department: ${registration.department} | Date: ${formatDate(registration.date)} | Email: ${registration.email}`;

        const cancelButton = document.createElement("button");
        cancelButton.className = "cancel-btn";
        cancelButton.textContent = "Cancel Registration";

        cancelButton.addEventListener("click", () => {
            const confirmed = confirm(
                "Are you sure you want to cancel this registration?"
            );

            if (!confirmed) return;

            registrations = registrations.filter(
                reg => reg.id !== registration.id
            );

            localStorage.setItem(
                "seminarRegistrations",
                JSON.stringify(registrations)
            );

            displayRegistrations();
            updateDashboard();
        });

        item.append(title, details, cancelButton);
        registrationList.appendChild(item);
    });
}

// DARK / LIGHT MODE
const themeBtn = document.getElementById("themeBtn");

if (localStorage.getItem("seminarTheme") === "dark") {
    document.body.classList.add("dark");
    themeBtn.textContent = "☀️";
}

themeBtn.addEventListener("click", () => {
    document.body.classList.toggle("dark");

    const isDark = document.body.classList.contains("dark");

    themeBtn.textContent = isDark ? "☀️" : "🌙";

    localStorage.setItem(
        "seminarTheme",
        isDark ? "dark" : "light"
    );
});

// INITIALIZE WEBSITE
populateSeminarOptions();
displaySeminars(seminars);
displayRegistrations();
updateDashboard();