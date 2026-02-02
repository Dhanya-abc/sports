const events = [
    { title: "Annual Sports Meet", date: "2026-02-02", category: "Sports", description: "Inter-department sports competition", location: "Main Ground" },
    { title: "AI Workshop", date: "2026-02-05", category: "Workshop", description: "Hands-on AI training", location: "Lab 3" },
    { title: "Cyber Security Lecture", date: "2026-02-07", category: "Guest Lecture", description: "Expert industry talk", location: "Auditorium" },
    { title: "Basketball Tournament", date: "2026-02-09", category: "Sports", description: "Inter-college matches", location: "Court A" },
    { title: "Web Development Bootcamp", date: "2026-02-11", category: "Workshop", description: "Full stack basics", location: "Lab 1" },
    { title: "Startup Seminar", date: "2026-02-12", category: "Guest Lecture", description: "Entrepreneur experience sharing", location: "Seminar Hall" }
];

const eventsContainer = document.getElementById("eventsContainer");
const searchInput = document.getElementById("searchInput");
const categoryFilter = document.getElementById("categoryFilter");
const dateFilter = document.getElementById("dateFilter");
const prevBtn = document.getElementById("prevBtn");
const nextBtn = document.getElementById("nextBtn");

let currentPage = 1;
const eventsPerPage = 5;
let filteredEvents = [...events];

function displayEvents() {
    eventsContainer.innerHTML = "";

    const start = (currentPage - 1) * eventsPerPage;
    const end = start + eventsPerPage;

    filteredEvents.slice(start, end).forEach(event => {
        const card = document.createElement("div");
        card.className = "event-card";
        card.innerHTML = `
            <h3>${event.title}</h3>
            <p><strong>Date:</strong> ${event.date}</p>
            <p><strong>Category:</strong> ${event.category}</p>
            <p>${event.description}</p>
            <p><strong>Location:</strong> ${event.location}</p>
            <button>View Details</button>
        `;
        eventsContainer.appendChild(card);
    });

    prevBtn.disabled = currentPage === 1;
    nextBtn.disabled = end >= filteredEvents.length;
}

function filterEvents() {
    const searchText = searchInput.value.toLowerCase();
    const category = categoryFilter.value;
    const dateOption = dateFilter.value;
    const today = new Date();

    filteredEvents = events.filter(event => {
        const eventDate = new Date(event.date);

        const matchSearch =
            event.title.toLowerCase().includes(searchText) ||
            event.date.includes(searchText);

        const matchCategory =
            category === "All" || event.category === category;

        let matchDate = true;
        if (dateOption === "Today") {
            matchDate = eventDate.toDateString() === today.toDateString();
        } else if (dateOption === "Week") {
            const weekEnd = new Date(today);
            weekEnd.setDate(today.getDate() + 7);
            matchDate = eventDate >= today && eventDate <= weekEnd;
        }

        return matchSearch && matchCategory && matchDate;
    });

    currentPage = 1;
    displayEvents();
}

searchInput.addEventListener("input", filterEvents);
categoryFilter.addEventListener("change", filterEvents);
dateFilter.addEventListener("change", filterEvents);

prevBtn.addEventListener("click", () => {
    currentPage--;
    displayEvents();
});

nextBtn.addEventListener("click", () => {
    currentPage++;
    displayEvents();
});

displayEvents();
