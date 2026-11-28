function filterEvents() {
    const searchText = document.getElementById("searchInput").value.toLowerCase();
    const selectedDay = document.getElementById("dayFilter").value.toLowerCase();
    const selectedAge = document.getElementById("ageFilter").value.toLowerCase();
    const selectedDiff = document.getElementById("difficultyFilter").value.toLowerCase();
    const cards = document.querySelectorAll(".event-card");

    cards.forEach((card) => {
        const cardText = card.innerText.toLowerCase();
        const cardDay = card.getAttribute("data-day").toLowerCase();
        const cardAge = card.getAttribute("data-age").toLowerCase();
        const cardDiff = card.getAttribute("data-difficulty").toLowerCase();

        const matchesSearch = cardText.includes(searchText);
        const matchesDay = selectedDay === "all" || cardDay.includes(selectedDay);
        const matchesAge = selectedAge === "all" || cardAge.includes(selectedAge);
        const matchesDiff = selectedDiff === "all" || cardDiff.includes(selectedDiff);

        if (matchesSearch && matchesDay && matchesAge && matchesDiff) {
            card.style.display = ""; // Show card
        } else {
            card.style.display = "none"; // Hide card
        }
    });
}

// Interactive Function 2: Sort Event Cards by Price or Start Time
function sortEvents() {
  const container = document.getElementById("events");
  const cards = Array.from(container.querySelectorAll(".event-card"));
  const sortType = document.getElementById("sortSelect").value;

  cards.sort((a, b) => {
    const priceA = Number(a.getAttribute("data-price"));
    const priceB = Number(b.getAttribute("data-price"));
    const timeA = a.getAttribute("data-time");
    const timeB = b.getAttribute("data-time");

    if (sortType === "price-asc") return priceA - priceB;
    if (sortType === "price-desc") return priceB - priceA;
    if (sortType === "time-asc") return timeA.localeCompare(timeB);
    return 0;
  });

  cards.forEach((card) => container.appendChild(card));
}
