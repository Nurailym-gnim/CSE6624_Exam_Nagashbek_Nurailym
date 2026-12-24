# CSE6624 Exam Project
Student: Nagashbek Nurailym
ID: 090422654742
Group: CSE6624
Niche: 5 - Hiking - Weekend travel (Alatau)
Seed: Hue=rgb(22, 81, 55), Accent=rgb(229, 215, 183)
Watermark: CSE6624 | Nagashbek Nurailym | 090422654742 | niche-5

## How to run
Open home.html via Live Server (or any static server).

## AI tools used (if any)
Gemini - to write some sentence, to fill events cards and information for table

## Feature List
JavaScript functions
- `filterEvents()` (events.js): filters event cards by search text, day, age and difficulty
- `sortEvents()` (events.js): sorts event cards by price or start time
- Form submit handler (join.js): validates input and saves the booking
- Form reset handler (join.js): clears the form message
- `showBookings()` (join.js): displays saved bookings
- `deleteBooking(index)` (join.js): removes one booking
- Heart click handler (about.js): toggles a like and saves it

JavaScript methods and techniques
- DOM selection: `getElementById`, `querySelector`, `querySelectorAll`
- Events: `addEventListener`, `DOMContentLoaded`, `preventDefault`, inline `onkeyup`, `onchange`, `onclick`
- Arrays: `forEach`, `map`, `join`, `push`, `splice`, `sort`, `Array.from`
- Strings: `toLowerCase`, `includes`, `trim`, `localeCompare`, template literals
- Storage: `localStorage.getItem` / `setItem` with `JSON.parse` / `JSON.stringify`
- DOM updates: `innerHTML`, `textContent`, `appendChild`, `classList`, `style`, `getAttribute`

HTML
- Page structure elements: `header`, `nav`, `main`, `section`, `article`, `footer`
- Form controls: text, tel, date, time, radio, `select`, `textarea`, buttons
- A `table`, images with `alt` text, and `data-*` attributes for filtering and sorting

CSS
- Flexbox and Grid
- Media queries for responsive design
- `:hover` effects and transitions
- `::before` for a fixed background
- `box-shadow`, `border-radius`, `rgb`/`rgba` colors
- `overflow-x: auto` for the table, and nested selectors

Screenshots
Home page in VS Code
Mobile view in DevTools
JavaScript filter
Form error message
Successful booking
README file in VS Code