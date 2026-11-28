
console.log("W10 practice loaded");
console.log("typeof 42 =>", typeof 42);

// Tip Calculator
const billEl = document.getElementById("bill");
const tipEl = document.getElementById("tip");
const out = document.getElementById("output");
const btn = document.getElementById("calculate");

btn.addEventListener("click", function () {
    const bill = Number(billEl.value);
    const tipPct = Number(tipEl.value);

    if (billEl.value === "" || tipEl.value === "" || bill < 0 || tipPct < 0) {
        out.textContent = "Please enter valid numbers.";
        return;
    }

    const tipAmount = bill * (tipPct / 100);
    const total = bill + tipAmount;

    out.textContent = "Tip: " + tipAmount.toFixed(2) +
        " Total: " + total.toFixed(2);
});

// Grade Average
function average3(a, b, c) {
    return (a + b + c) / 3;
}

const g1 = document.getElementById("g1");
const g2 = document.getElementById("g2");
const g3 = document.getElementById("g3");
const avgOut = document.getElementById("avgOutput");
const avgBtn = document.getElementById("average");

avgBtn.addEventListener("click", function () {
    const a = Number(g1.value);
    const b = Number(g2.value);
    const c = Number(g3.value);

    if (g1.value === "" || g2.value === "" || g3.value === "") {
        avgOut.textContent = "Please enter all grades.";
        return;
    }

    const result = average3(a, b, c);

    avgOut.textContent = "Average: " + result.toFixed(2);
});
