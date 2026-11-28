const form = document.querySelector("#taskForm");
const input = document.querySelector("#taskInput");
const list = document.querySelector("#taskList");
const status = document.querySelector("#status");
const eraseBtn = document.querySelector("#eraseBtn");

let tasks = [];

try {
  tasks = JSON.parse(localStorage.getItem("myTasks")) || [];
} catch {
  status.textContent = "Storage disabled; tasks won't save on refresh.";
}

function saveAndRender() {
  try {
    localStorage.setItem("myTasks", JSON.stringify(tasks));
  } catch {
    status.textContent = "Couldn't save to localStorage.";
  }

  list.innerHTML = "";
  tasks.forEach((task, index) => {
    const li = document.createElement("li");
    li.textContent = task.text;
    li.style.cursor = "pointer";
    if (task.done) {
      li.style.textDecoration = "line-through";
    }

    li.addEventListener("click", () => {
      tasks[index].done = !tasks[index].done;
      saveAndRender();
    });

    list.appendChild(li);
  });
}

form.addEventListener("submit", (e) => {
  e.preventDefault();
  const text = input.value.trim();
  if (!text) return;

  tasks.push({ text: text, done: false });
  input.value = "";
  saveAndRender();
});

eraseBtn.addEventListener("click", () => {
  tasks = [];
  try {
    localStorage.removeItem("myTasks");
    status.textContent = "All tasks erased.";
  } catch {
    status.textContent = "List cleared (storage disabled).";
  }
  saveAndRender();
});

saveAndRender();