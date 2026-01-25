/* =========================
   STATE
========================= */
let todos = [];
let currentFilter = "all";

/* =========================
   DOM REFERENCES
========================= */
const todoList = document.querySelector(".todos ul");
const itemInput = document.getElementById("todo-input");
const addButton = document.querySelector(".todo-input button");
const itemCount = document.querySelector(".count span");
const clearButton = document.querySelector(".clear");
const themeIcon = document.querySelector(".theme");

/* =========================
   RENDERING
========================= */
function renderTodos() {
  todoList.innerHTML = "";

  todos.forEach((todo) => {
    if (
      (currentFilter === "active" && todo.completed) ||
      (currentFilter === "completed" && !todo.completed)
    ) {
      return;
    }

    const li = document.createElement("li");
    li.dataset.id = todo.id;

    if (todo.completed) {
      li.classList.add("completed");
    }

    li.innerHTML = `
      <label class="list">
        <input type="checkbox" ${todo.completed ? "checked" : ""} />
        <span class="text">${todo.text}</span>
      </label>
      <span class="remove"></span>
    `;

    todoList.appendChild(li);
  });

  updateCount();
}

function updateCount() {
  const activeCount = todos.filter((todo) => !todo.completed).length;
  itemCount.innerText = activeCount;
}

/* =========================
   ADD TODO
========================= */
function addItem(text) {
  todos.push({
    id: Date.now(),
    text,
    completed: false,
  });

  renderTodos();
}

addButton.addEventListener("click", () => {
  if (itemInput.value.trim()) {
    addItem(itemInput.value.trim());
    itemInput.value = "";
  }
});

itemInput.addEventListener("keydown", (event) => {
  if (event.key === "Enter" && itemInput.value.trim()) {
    addItem(itemInput.value.trim());
    itemInput.value = "";
  }
});

/* =========================
   TOGGLE & REMOVE
========================= */
todoList.addEventListener("click", (event) => {
  if (event.target.classList.contains("remove")) {
    const li = event.target.closest("li");
    const id = Number(li.dataset.id);

    todos = todos.filter((todo) => todo.id !== id);
    renderTodos();
  }
});

todoList.addEventListener("change", (event) => {
  if (event.target.type === "checkbox") {
    const li = event.target.closest("li");
    const id = Number(li.dataset.id);

    const todo = todos.find((t) => t.id === id);
    todo.completed = event.target.checked;

    renderTodos();
  }
});

/* =========================
   FILTERS
========================= */
document.querySelectorAll(".filters input").forEach((radio) => {
  radio.addEventListener("change", (event) => {
    currentFilter = event.target.id;
    renderTodos();
  });
});

/* =========================
   CLEAR COMPLETED
========================= */
function clearCompleted() {
  todos = todos.filter((todo) => !todo.completed);
  renderTodos();
}

clearButton.addEventListener("click", clearCompleted);

/* =========================
   THEME TOGGLE
========================= */
themeIcon.addEventListener("click", () => {
  document.body.classList.toggle("light");

  themeIcon.src = document.body.classList.contains("light")
    ? "images/icon-moon.svg"
    : "images/icon-sun.svg";
});

/* =========================
   DRAG & DROP
========================= */
Sortable.create(todoList);
