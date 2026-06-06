let transactions = JSON.parse(localStorage.getItem("transactions")) || [];

let editId = null;

function addTransaction() {
    let desc = document.getElementById("desc").value;
    let amount = document.getElementById("amount").value;

    if (desc === "" || amount === "") {
        alert("Please fill fields");
        return;
    }

    if (editId !== null) {
        transactions = transactions.map(t => {
            if (t.id === editId) {
                return { id: editId, desc, amount: Number(amount) };
            }
            return t;
        });
        editId = null;
    } else {
        let transaction = {
            id: Date.now(),
            desc,
            amount: Number(amount)
        };
        transactions.push(transaction);
    }

    document.getElementById("desc").value = "";
    document.getElementById("amount").value = "";

    saveData();
    updateUI();
}

function deleteTransaction(id) {
    transactions = transactions.filter(t => t.id !== id);
    saveData();
    updateUI();
}

function editTransaction(id) {
    let t = transactions.find(t => t.id === id);

    document.getElementById("desc").value = t.desc;
    document.getElementById("amount").value = t.amount;

    editId = id;
}

function saveData() {
    localStorage.setItem("transactions", JSON.stringify(transactions));
}

function updateUI() {
    let list = document.getElementById("list");
    list.innerHTML = "";

    let balance = 0;

    transactions.forEach(t => {
        balance += t.amount;

        let type = t.amount >= 0 ? "income" : "expense";

        list.innerHTML += `
            <div class="transaction">
                <div>
                    <b>${t.desc}</b><br>
                    <span class="${type}">₹${t.amount}</span>
                </div>

                <div class="actions">
                    <button class="btn edit" onclick="editTransaction(${t.id})">Edit</button>
                    <button class="btn delete" onclick="deleteTransaction(${t.id})">Del</button>
                </div>
            </div>
        `;
    });

    document.getElementById("balance").innerText = "Balance: ₹" + balance;
}

updateUI();