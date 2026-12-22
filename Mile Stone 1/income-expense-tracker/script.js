"use strict";

/* ---------- Config ---------- */
const STORAGE_KEY = "tracker-transactions";
const THEME_KEY = "tracker-theme";
const LOCALE = "en-IN";   // change to "en-US" etc. if you like
const CURRENCY = "INR";   // change to "USD", "EUR", etc.
const FIELDS = ["description", "amount", "type", "category", "date"];

const currencyFormat = new Intl.NumberFormat(LOCALE, { style: "currency", currency: CURRENCY });

/* ---------- DOM references ---------- */
const $ = (id) => document.getElementById(id);
const form = $("transaction-form");
const listEl = $("transaction-list");
const emptyEl = $("empty-state");
const themeBtn = $("theme-toggle");
const filterButtons = document.querySelectorAll(".filter-btn");

/* ---------- State ---------- */
let transactions = loadTransactions();
let currentFilter = "all";

/* ---------- Storage ---------- */
function loadTransactions() {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];
  } catch {
    return []; // corrupted data: start fresh instead of crashing
  }
}

const saveTransactions = () =>
  localStorage.setItem(STORAGE_KEY, JSON.stringify(transactions));

/* ---------- Helpers ---------- */
// Escape user text so it can't inject HTML into the page
const escapeHTML = (text) =>
  String(text).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

const formatDate = (isoDate) =>
  new Date(`${isoDate}T00:00:00`).toLocaleDateString(LOCALE, { day: "numeric", month: "short", year: "numeric" });

const todayISO = () => new Date().toISOString().slice(0, 10);

/* ---------- Validation ---------- */
function validateForm() {
  const data = {
    description: $("description").value.trim(),
    amount: Number($("amount").value),
    type: $("type").value,
    category: $("category").value,
    date: $("date").value,
  };
  const errors = {};

  if (!data.description) errors.description = "Enter a description.";
  if (!$("amount").value || !Number.isFinite(data.amount) || data.amount <= 0) {
    errors.amount = "Enter an amount greater than 0.";
  }
  if (!data.type) errors.type = "Choose income or expense.";
  if (!data.category) errors.category = "Choose a category.";
  if (!data.date) errors.date = "Pick a date.";

  return { data, errors };
}

function showErrors(errors) {
  FIELDS.forEach((field) => {
    $(`${field}-error`).textContent = errors[field] || "";
    $(field).setAttribute("aria-invalid", errors[field] ? "true" : "false");
  });
}

/* ---------- Core actions ---------- */
function addTransaction(data) {
  transactions.unshift({ id: Date.now(), ...data });
  saveTransactions();
  render();
}

function deleteTransaction(id) {
  transactions = transactions.filter((t) => t.id !== id);
  saveTransactions();
  render();
}

function calculateTotals() {
  const sumOf = (type) =>
    transactions.filter((t) => t.type === type).reduce((total, { amount }) => total + amount, 0);
  const income = sumOf("income");
  const expenses = sumOf("expense");
  return { income, expenses, balance: income - expenses };
}

/* ---------- Rendering ---------- */
function renderSummary() {
  const { income, expenses, balance } = calculateTotals();
  $("total-income").textContent = currencyFormat.format(income);
  $("total-expenses").textContent = currencyFormat.format(expenses);
  $("balance").textContent = currencyFormat.format(balance);
}

function renderList() {
  const visible = transactions
    .filter((t) => currentFilter === "all" || t.type === currentFilter)
    .sort((a, b) => b.date.localeCompare(a.date) || b.id - a.id); // newest first

  listEl.innerHTML = visible
    .map(({ id, description, amount, type, category, date }) => `
      <li class="item ${type}">
        <div>
          <p class="item-title">${escapeHTML(description)}</p>
          <p class="item-meta"><span>${escapeHTML(category)}</span><span>${formatDate(date)}</span></p>
        </div>
        <p class="item-amount">${type === "income" ? "+" : "-"}${currencyFormat.format(amount)}</p>
        <button type="button" class="delete-btn" data-id="${id}" aria-label="Delete ${escapeHTML(description)}">Delete</button>
      </li>`)
    .join("");

  // Empty state: different message when a filter hides everything
  emptyEl.hidden = visible.length > 0;
  emptyEl.textContent =
    transactions.length === 0
      ? "No transactions yet. Add your first income or expense using the form."
      : `No ${currentFilter} transactions to show.`;
}

function render() {
  renderSummary();
  renderList();
}

/* ---------- CSV export (bonus) ---------- */
function exportCSV() {
  if (transactions.length === 0) return;
  const rows = [
    ["Date", "Description", "Type", "Category", "Amount"],
    ...transactions.map(({ date, description, type, category, amount }) => [date, description, type, category, amount]),
  ];
  const csv = rows.map((row) => row.map((v) => `"${String(v).replace(/"/g, '""')}"`).join(",")).join("\n");

  const link = document.createElement("a");
  link.href = URL.createObjectURL(new Blob([csv], { type: "text/csv" }));
  link.download = "transactions.csv";
  link.click();
  URL.revokeObjectURL(link.href);
}

/* ---------- Dark / light mode (bonus) ---------- */
function applyTheme(theme) {
  document.documentElement.dataset.theme = theme;
  themeBtn.textContent = theme === "dark" ? "Light mode" : "Dark mode";
  themeBtn.setAttribute("aria-pressed", String(theme === "dark"));
  localStorage.setItem(THEME_KEY, theme);
}

/* ---------- Event listeners ---------- */
form.addEventListener("submit", (event) => {
  event.preventDefault();
  const { data, errors } = validateForm();
  showErrors(errors);
  if (Object.keys(errors).length > 0) {
    $(FIELDS.find((f) => errors[f])).focus(); // jump to first invalid field
    return;
  }
  addTransaction(data);
  form.reset();
  $("date").value = todayISO();
  $("description").focus();
});

listEl.addEventListener("click", (event) => {
  const btn = event.target.closest(".delete-btn");
  if (btn) deleteTransaction(Number(btn.dataset.id)); // event delegation
});

filterButtons.forEach((btn) =>
  btn.addEventListener("click", () => {
    currentFilter = btn.dataset.filter;
    filterButtons.forEach((b) => {
      const isActive = b === btn;
      b.classList.toggle("active", isActive);
      b.setAttribute("aria-pressed", String(isActive));
    });
    renderList();
  })
);

$("export-btn").addEventListener("click", exportCSV);
themeBtn.addEventListener("click", () =>
  applyTheme(document.documentElement.dataset.theme === "dark" ? "light" : "dark")
);

/* ---------- Init ---------- */
applyTheme(
  localStorage.getItem(THEME_KEY) ||
    (window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light")
);
$("date").value = todayISO();
render();
