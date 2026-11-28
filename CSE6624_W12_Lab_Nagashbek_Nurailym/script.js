const countEl = document.getElementById("count");
document.getElementById("inc").addEventListener("click", function () {
    countEl.textContent = String(Number(countEl.textContent) + 1);
});
const form = document.getElementById("form");
const item = document.getElementById("item");
const list = document.getElementById("list");
const reset =document.getElementById("reset");

form.addEventListener("submit", function (e) {
    e.preventDefault();

    const text = item.value.trim();
    if (!text) return;

    const li = document.createElement("li");

    const span = document.createElement("span")
    span.className = "text";
    span.textContent = text;

    const delBtn = document.createElement("button");
    delBtn.textContent = "Delete";
    delBtn.className = "del";

    li.addEventListener("click", function () {
        li.classList.toggle("done");
    });

    delBtn.addEventListener("click", function (e) {
        e.stopPropagation();
        li.remove();
    });

    li.appendChild(span);
    li.appendChild(delBtn);
    list.appendChild(li);

    item.value = "";
    item.focus();
});

form.addEventListener("reset", function() {
    list.innerHTML="";
})
