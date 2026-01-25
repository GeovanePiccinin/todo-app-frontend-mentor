/* ==========================================================================
   ARCHITECTURAL OVERVIEW

   This file follows a STATE → RENDER → DOM model.

   - Application state is stored explicitly in JavaScript objects.
   - The DOM is never used as the source of truth.
   - All UI updates are performed by re-rendering from state.
   - This mirrors the mental model used by frameworks like React.

   Rule of thumb:
   ❌ Never query the DOM to know "what the app state is"
   ✅ Always derive the UI from explicit state variables
========================================================================== */

/* ==========================================================================
   APPLICATION STATE

   - `todos` is the single source of truth for all todo items.
   - `currentFilter` represents the current UI filter.
   - No other part of the application stores or infers this data.
========================================================================== */
let todos = [];
let currentFilter = "all";

/* ==========================================================================
   DOM REFERENCES

   These are stable references to DOM nodes.
   They are used acres only as event sources or render targets,
   never as a place to infer business state.
========================================================================== */
const todoList = document.querySelector(".todos ul");
const itemInput = document.getElementById("todo-input");
const addButton = document.querySelector(".todo-input button");
const itemCount = document.querySelector(".count span");
const clearButton = document.querySelector(".clear");
const themeIcon = document.querySelector(".theme");

/* ==========================================================================
   RENDERING LAYER

   `renderTodos` is the only function that mutates the DOM for todo items.

   - It clears the list
   - Iterates over state
   - Applies filtering logic
   - Creates DOM nodes as a projection of state

   Any change in state MUST result in calling this function.
========================================================================== */
function renderTodos() {
  todoList.innerHTML = "";

  todos.forEach((todo) => {
    // Filtering is handled at render-time, not via DOM manipulation
    if (
      (currentFilter === "active" && todo.completed) ||
      (currentFilter === "completed" && !todo.completed)
    ) {
      return;
    }

    const li = document.createElement("li");
    li.dataset.id = todo.id;

    // Visual state is derived from explicit data
    if (todo.completed) {
      li.classList.add("completed");
    }

    // DOM structure is a pure representation of state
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

/* ==========================================================================
   DERIVED STATE

   Counts are derived from application state, never from the DOM.
   This guarantees correctness even if rendering changes.
========================================================================== */
function updateCount() {
  const activeCount = todos.filter((todo) => !todo.completed).length;
  itemCount.innerText = activeCount;
}

/* ==========================================================================
   ADDING TODOS

   Adding a todo:
   - mutates state
   - triggers a re-render

   No DOM manipulation happens here.
========================================================================== */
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

/* ==========================================================================
   TOGGLING & REMOVING TODOS

   Event delegation is used here:
   - The list listens for events
   - State is updated based on data attributes
   - UI is re-rendered from state
========================================================================== */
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

/* ==========================================================================
   FILTERING

   Filters do not touch the DOM.
   They only update filter state and trigger a re-render.
========================================================================== */
document.querySelectorAll(".filters input").forEach((radio) => {
  radio.addEventListener("change", (event) => {
    currentFilter = event.target.id;
    renderTodos();
  });
});

/* ==========================================================================
   CLEAR COMPLETED

   Clearing completed items is a pure state operation.
========================================================================== */
function clearCompleted() {
  todos = todos.filter((todo) => !todo.completed);
  renderTodos();
}

clearButton.addEventListener("click", clearCompleted);

/* ==========================================================================
   THEME TOGGLE

   Theme is a UI concern, not application state.
   It correctly operates directly on the DOM.
========================================================================== */
themeIcon.addEventListener("click", () => {
  document.body.classList.toggle("light");

  themeIcon.src = document.body.classList.contains("light")
    ? "images/icon-moon.svg"
    : "images/icon-sun.svg";
});

/* ==========================================================================
   DRAG & DROP

   External library integrates at the DOM level.
   This does not affect application state yet.
   (Persisting order would require syncing with `todos`.)
========================================================================== */
Sortable.create(todoList);
