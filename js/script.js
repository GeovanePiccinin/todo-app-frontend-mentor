const STORAGE_KEY = "todos-v2";

let todos = loadTodos();
let currentFilter = "all";

/* =========================
   DOM
========================= */
const listEl = document.getElementById("todo-list");
const inputEl = document.getElementById("todo-input");
const countEl = document.getElementById("todo-count");
const filterButtons = document.querySelectorAll(".todo__filter");
const clearBtn = document.getElementById("clear-completed");
const themeBtn = document.querySelector(".todo__theme-toggle");

/* =========================
   STORAGE
========================= */
function loadTodos() {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];
  } catch {
    return [];
  }
}

function saveTodos() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(todos));
}

/* =========================
   RENDER
========================= */
function render() {
  listEl.innerHTML = "";

  todos.forEach((todo) => {
    if (
      (currentFilter === "active" && todo.completed) ||
      (currentFilter === "completed" && !todo.completed)
    ) {
      return;
    }

    const li = document.createElement("li");
    li.className = `todo__item ${
      todo.completed ? "todo__item--completed" : ""
    }`;

    li.innerHTML = `
      <span class="todo__text">${todo.text}</span>
      <button class="todo__remove">✕</button>
    `;

    li.querySelector(".todo__text").onclick = () => toggle(todo.id);
    li.querySelector(".todo__remove").onclick = () => remove(todo.id);

    listEl.appendChild(li);
  });

  updateCount();
}

function updateCount() {
  countEl.textContent = todos.filter((t) => !t.completed).length;
}

/* =========================
   ACTIONS
========================= */
function add(text) {
  todos.push({
    id: Date.now(),
    text,
    completed: false,
  });
  saveTodos();
  render();
}

function toggle(id) {
  const todo = todos.find((t) => t.id === id);
  todo.completed = !todo.completed;
  saveTodos();
  render();
}

function remove(id) {
  todos = todos.filter((t) => t.id !== id);
  saveTodos();
  render();
}

function clearCompleted() {
  todos = todos.filter((t) => !t.completed);
  saveTodos();
  render();
}

/* =========================
   EVENTS
========================= */
document.getElementById("todo-form").onsubmit = (e) => {
  e.preventDefault();
  if (inputEl.value.trim()) {
    add(inputEl.value.trim());
    inputEl.value = "";
  }
};

filterButtons.forEach((btn) => {
  btn.onclick = () => {
    filterButtons.forEach((b) => b.classList.remove("todo__filter--active"));
    btn.classList.add("todo__filter--active");
    currentFilter = btn.dataset.filter;
    render();
  };
});

clearBtn.onclick = clearCompleted;

themeBtn.onclick = () => {
  document.documentElement.dataset.theme =
    document.documentElement.dataset.theme === "dark" ? "light" : "dark";
};

/* =========================
   INIT
========================= */
render();
