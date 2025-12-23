let expenses = JSON.parse(localStorage.getItem("expenses")) || [];
let total = 0;

window.onload = function () {
    expenses.forEach(exp => {
        addExpenseToUI(exp.title, exp.amount);
    });
};
function addExpense() {
    let title = document.getElementById("title").value;
    let amount = document.getElementById("amount").value;
    let date = document.getElementById("date").value;

    expenses.push({ title, amount, date });


    if (title === "" || amount === "") {
        alert("Please enter expense and amount");
        return;
    }

    let li = document.createElement("li");
    li.innerHTML = `${title} - ₹${amount} 
        <button onclick="deleteExpense(this, ${amount})">❌</button>`;

    document.getElementById("expenseList").appendChild(li);

    total += Number(amount);
    document.getElementById("total").innerText = total;

    document.getElementById("title").value = "";
    document.getElementById("amount").value = "";
}

function deleteExpense(button, amount) {
    let text = button.parentElement.innerText;
    let title = text.split(" - ")[0];

    expenses = expenses.filter(e => e.title !== title);
    localStorage.setItem("expenses", JSON.stringify(expenses));

    button.parentElement.remove();
    total -= Number(amount);
    document.getElementById("total").innerText = total;
}
