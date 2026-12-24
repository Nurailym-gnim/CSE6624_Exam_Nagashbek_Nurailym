const form = document.querySelector("form");
const messageEl = document.getElementById("form-message");
const savedContainer = document.getElementById("saved-bookings");
const STORAGE_KEY = "alatau_bookings";

document.addEventListener("DOMContentLoaded", showBookings);

form.addEventListener("submit", function (e) {
    e.preventDefault(); 

    const fullName = document.getElementById("name").value.trim();
    const phone = document.getElementById("number").value.trim();
    const ageRadio = document.querySelector('input[name="ages"]:checked');
    const eventType = document.getElementById("event").value;
    const date = document.getElementById("date").value;
    const time = document.getElementById("time").value;
    const bagRadio = document.querySelector('input[name="bags"]:checked');
    const notes = document.getElementById("add").value.trim();

    if (!fullName || !phone || !ageRadio || eventType === "--select--" || !bagRadio) {
        messageEl.textContent = "Please fill out your name, phone, age group, event type, and gear option.";
        messageEl.style.color = "lightcoral";
        return;
    }

    const newBooking = {
        fullName: fullName,
        phone: phone,
        ageGroup: ageRadio.value,
        eventType: eventType,
        date: date || "Not specified",
        time: time || "Not specified",
        gear: bagRadio.value === "bag" ? "All-Inclusive Alatau Bag" : "Own Backpack",
        notes: notes || "None"
    };

    const bookings = JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];
    bookings.push(newBooking);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(bookings));

    messageEl.textContent = `Booked! Saved reservation for ${fullName}.`;
    messageEl.style.color = "#1b4d3e";
    form.reset();
    showBookings();
});

form.addEventListener("reset", function () {
    messageEl.textContent = "Form reset.";
    messageEl.style.color = "#555";
    messageEl.textContent = "";
});

function showBookings() {
    const bookings = JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];

    if (bookings.length === 0) {
        savedContainer.innerHTML = "<p class='no-booking'>No bookings yet.</p>";
        return;
    }

    savedContainer.innerHTML = bookings
        .map(
            (b, index) => `
            <div class="booking-item">
                <strong>#${index + 1} ${b.eventType}</strong><br>
                Name: ${b.fullName}   |   Phone: ${b.phone}   |   Age: ${b.ageGroup}<br>
                Date: ${b.date}   |   Time: ${b.time}   |  Gear: ${b.gear}<br>
                Notes: ${b.notes}
                <button type="button" class="delete-btn" onclick="deleteBooking(${index})">Delete</button>
            </div>
        `
        )
        .join("<p>");
}
function deleteBooking(index) {
  const bookings = JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];
  bookings.splice(index, 1); 
  localStorage.setItem(STORAGE_KEY, JSON.stringify(bookings)); 
  showBookings(); 
}