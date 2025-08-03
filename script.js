const expenses = [
  { id: 1, name: "Groceries", amount: 150 },

  { id: 2, name: "Utilities", amount: 80 },

  { id: 3, name: "Dining Out", amount: 120 },

  { id: 4, name: "Transportation", amount: 50 },
];

const expensesListContainer = document.querySelector("#el");
const expenseFilter = document.querySelector("#ec");

const totalExpenses = document.querySelector("#te");

function renderExpenses(statusCheck) {
  const filterRes = statusCheck
    ? expenses.filter((exp) => exp.amount > 100)
    : expenses;

  const html = filterRes.map(
    (exp) =>
      `
    <li>
    <strong>Id:</strong> ${exp.id}<br>
    <strong>Name:</strong> ${exp.name}<br>
    <strong>Amount:</strong> ${exp.amount}
    </li>
    <hr>

    `
  );
  expensesListContainer.innerHTML = html.join(" ");

  const totExp = expenses.reduce((acc, curr) => acc + curr.amount, 0);
  totalExpenses.textContent = `$${totExp}`;
}
renderExpenses(false);

expenseFilter.addEventListener("change", function () {
  renderExpenses(this.checked);
});

