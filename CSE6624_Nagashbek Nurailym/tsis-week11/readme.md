Which DOM method did you use to update the page?
    I used document.querySelector() to select the form, input, list, status text, and erase button, document.createElement() and appendChild() to add each <li> task to the list, addEventListener() to handle adding, crossing off, and erasing tasks, and textContent / style.textDecoration to update the text and strikethrough on the page.
What happens if localStorage is disabled?
    Reading or writing localStorage can throw an error or fail to persist across page refreshes, so wrapping localStorage calls in try / catch prevents the script from crashing, shows a status message, and still lets you use the task list during the current session.
How is your feature different from a classmate's?
    It is a task checklist where clicking a task toggles a strikethrough line and an Erase All button clears both the list and localStorage, using my own element structure and storage key (myTasks).