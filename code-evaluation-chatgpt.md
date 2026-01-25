# Frontend Mentor Comparison

**User:** Geovane Piccinin (geovane.piccinin@gmail.com)  
**Created:** 1/25/2026 17:23:28  
**Updated:** 1/25/2026 17:39:28  
**Exported:** 1/25/2026 17:48:52  
**Link:** [https://chatgpt.com/c/69767b7a-2538-8333-b3b0-d3de458edbe2](https://chatgpt.com/c/69767b7a-2538-8333-b3b0-d3de458edbe2)

## Prompt:

I liked very much this analysis. It is going to make me understand it much better. Then I will paste the code from the first solution again, now including the js code, so you highlight the points made before with more details and including the analysis of html, css and js, this time. Highlight what is good, what is bad, what should be avoided... etc. <!doctype html>

<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <!-- displays site properly based on user's device -->

    <link
      rel="icon"
      type="image/png"
      sizes="32x32"
      href="./images/favicon-32x32.png"
    />

    <title>Frontend Mentor | Todo app</title>

    <link rel="preconnect" href="https://fonts.gstatic.com" />
    <link
      href="https://fonts.googleapis.com/css2?family=Josefin+Sans:wght@400;700&display=swap"
      rel="stylesheet"
    />
    <link rel="stylesheet" href="./css/styles.css" />

  </head>
  <body>
    <div class="background"></div>
    <div class="wrapper">
      <div class="header">
        <h1>todo</h1>
        <img class="theme" src="images/icon-sun.svg" alt="theme-icon" />
      </div>
      <div class="todo-input">
        <button></button>
        <input
          name="todo-input"
          id="todo-input"
          aria-label="todo-input"
          type="text"
          placeholder="Create a new todo..."
        />
      </div>
      <div class="todos">
        <ul id="simpleList"></ul>
      </div>
      <div class="mob">
        <div class="mob-count"><span></span> items left</div>
        <div class="mob-clear">Clear Completed</div>
      </div>
      <div class="footer">
        <div class="count"><span></span> items left</div>
        <div class="filters">
          <label>
            <input type="radio" name="filter" id="all" checked />
            <span>All</span>
          </label>
          <label>
            <input type="radio" name="filter" id="active" />
            <span>Active</span>
          </label>
          <label>
            <input type="radio" name="filter" id="completed" />
            <span>Completed</span>
          </label>
        </div>
        <div class="clear">Clear Completed</div>
      </div>
      <div class="dragdrop">
        <p>Drag and drop to reorder list</p>
      </div>
    </div>
    <script src="https://cdn.jsdelivr.net/npm/sortablejs@latest/Sortable.min.js"></script>
    <script src="./js/script.js"></script>
  </body>
</html>

- {
  box-sizing: border-box;
  margin: 0;
  padding: 0;
  }
  body {
  font-size: 18px;
  font-family: "Josefin Sans", sans-serif;
  background-color: hsl(235, 21%, 11%);
  }
  ul,
  li {
  list-style: none;
  }

.background {
background: url("images/bg-desktop-dark.jpg") no-repeat;
background-size: cover;
width: 100vw;
height: 40vh;
transition: all 0.3s;
}
.wrapper {
display: flex;
justify-content: center;
flex-direction: column;
width: 500px;
margin: -230px auto 0 auto;
}
.header {
display: flex;
justify-content: space-between;
margin-bottom: 30px;
width: 100%;
}
.header h1 {
color: #fff;
letter-spacing: 15px;
text-transform: uppercase;
}
.header img {
cursor: pointer;
height: 30px;
width: 30px;
}
.dragdrop {
position: absolute;
bottom: 20px;
color: hsl(233, 14%, 35%);
align-self: center;
font-size: 1rem;
}
label {
position: relative;
cursor: pointer;
display: flex;
align-items: center;
}
.todo-input {
position: relative;
display: flex;
}
.todo-input button {
border: 1px solid hsl(234, 11%, 52%);
outline: none;
background: none;
height: 20px;
width: 20px;
border-radius: 50%;
position: absolute;
align-self: center;
margin-left: 15px;
}
.todo-input input {
width: 100%;
background-color: hsl(235, 24%, 19%);
height: 50px;
font-size: 1rem;
color: hsl(233, 11%, 84%);
padding: 10px 10px 10px 45px;
border: none;
border-radius: 8px;
font-family: "Josefin Sans", sans-serif;
}
.todo-input input::placeholder {
color: hsl(234, 11%, 52%);
}
.filters {
display: flex;
}
.filters input[type="radio"] {
opacity: 0;
}
.filters label:hover {
color: hsl(236, 33%, 92%);
}
.filters input[type="radio"]:checked ~ span {
color: hsl(220, 98%, 61%);
}
.todos ul {
margin-top: 20px;
border-top-left-radius: 8px;
}
.todos ul li {
width: 100%;
background-color: hsl(235, 24%, 19%);
height: 50px;
font-size: 1rem;
color: hsl(233, 11%, 84%);
padding: 15px;
border-bottom: 1px solid hsl(233, 18%, 38%);
display: flex;
justify-content: space-between;
}
ul li.hidden {
display: none;
}
.todos input {
-webkit-appearance: none;
border: 1px solid hsl(234, 11%, 52%);
height: 20px;
width: 20px;
border-radius: 50%;
margin-right: 10px;
cursor: pointer;
}
.todos input:checked {
background:
url("images/icon-check.svg"),
linear-gradient(to right, hsl(192, 100%, 67%), hsl(280, 87%, 65%));
background-repeat: no-repeat;
background-position: center;
border: none;
}
.todos input:checked ~ .text {
text-decoration: line-through;
color: hsl(234, 11%, 52%);
}
.remove {
background: url("images/icon-cross.svg") no-repeat;
width: 15px;
height: 15px;
cursor: pointer;
display: none;
}
ul li:hover .remove {
display: block;
}
.footer {
color: hsl(233, 14%, 35%);
display: flex;
justify-content: space-between;
width: 100%;
background-color: hsl(235, 24%, 19%);
height: 50px;
font-size: 1rem;
color: hsl(234, 11%, 52%);
padding: 15px;
border-radius: 0 0 8px 8px;
}
.clear {
cursor: pointer;
}
.clear:hover {
color: hsl(236, 33%, 92%);
}
/_darkmode_/
body.light {
background-color: hsl(236, 33%, 92%);
}
body.light .background {
background: url("images/bg-desktop-light.jpg") no-repeat;
background-size: cover;
width: 100vw;
height: 40vh;
}
body.light .dragdrop {
color: hsl(236, 9%, 61%);
}
body.light .todo-input input {
color: hsl(235, 19%, 35%);
background-color: hsl(0, 0%, 98%);
}
body.light .todo-input button {
border: 1px solid hsl(233, 11%, 84%);
}
body.light .todos ul li {
background-color: hsl(0, 0%, 98%);
color: hsl(235, 19%, 35%);
border-bottom: 1px solid hsl(233, 11%, 84%);
}
body.light .todos input {
border: 1px solid hsl(233, 11%, 84%);
}
body.light .todos input:checked ~ .text {
text-decoration: line-through;
color: hsl(233, 11%, 84%);
}
body.light .footer {
background-color: hsl(0, 0%, 98%);
color: hsl(236, 9%, 61%);
}
body.light .filters label:hover {
color: hsl(235, 19%, 35%);
}
body.light .clear:hover {
color: hsl(235, 19%, 35%);
}
.mob {
display: none;
}
@media (max-width: 600px) {
.clear,
.count {
display: none;
}
.background {
background: url("images/bg-mobile-dark.jpg") no-repeat;
background-size: cover;
height: 35vh;
}
.wrapper {
width: 90%;
}
.header h1 {
font-size: 1.5rem;
}
.filters {
margin: auto;
}
.footer {
border-radius: 8px;
margin-top: 20px;
}
.mob {
color: hsl(233, 14%, 35%);
display: flex;
justify-content: space-between;
width: 100%;
background-color: hsl(235, 24%, 19%);
height: 50px;
font-size: 1rem;
color: hsl(234, 11%, 52%);
padding: 15px;
border-radius: 0 0 8px 8px;
}
.mob-clear {
cursor: pointer;
}
.mob-clear:hover {
color: hsl(236, 33%, 92%);
}
body.light .mob {
background-color: hsl(0, 0%, 98%);
color: hsl(236, 9%, 61%);
}
body.light .background {
background: url("images/bg-mobile-light.jpg") no-repeat;
background-size: cover;
}
body.light .mob-clear:hover {
color: hsl(235, 19%, 35%);
}
}

/_ Count Items left _/
const itemCount = document.querySelector(".count span");
const mobCount = document.querySelector(".mob-count span");

itemCount.innerText = document.querySelectorAll(".list").length;
mobCount.innerText = document.querySelectorAll(".list").length;

/_ Change Theme _/
const themeIcon = document.querySelector(".theme");

themeIcon.addEventListener("click", () => {
document.body.classList.toggle("light");
if (document.body.classList.contains("light")) {
themeIcon.src = "images/icon-moon.svg";
} else {
themeIcon.src = "images/icon-sun.svg";
}
});

/_Add items _/
const addButton = document.querySelector(".todo-input button");
const itemInput = document.getElementById("todo-input");
const todo = document.querySelector(".todos ul");
const itemID = document.querySelector('.filters input[type="radio"]:checked');

addButton.addEventListener("click", () => {
if (itemInput.value.length > 0) {
addItems(itemInput.value);
itemInput.value = "";
}
});

itemInput.addEventListener("keypress", (event) => {
if (event.charCode === 13 && itemInput.value.length > 0) {
addItems(itemInput.value);
itemInput.value = "";
}
});

function addItems(text) {
const item = document.createElement("li");
item.innerHTML =
<label class="list">
<input class="checkbox" type="checkbox">
<span class="text">${text}</span>
</label>
<span class="remove"></span>
;
if (itemID.id === "completed") {
item.classList.add("hidden");
}
todo.append(item);
updateCount(1);
}

function updateCount(num) {
itemCount.innerText = +itemCount.innerText + num;
}

/_remove items _/
function removeItems(item) {
item.remove();
updateCount(-1);
}

todo.addEventListener("click", (event) => {
if (event.target.classList.contains("remove")) {
removeItems(event.target.parentElement);
}
});

/_Filters _/
document.querySelectorAll(".filters input").forEach((radio) => {
radio.addEventListener("change", (event) => {
filterTodo(event.target.id);
});
});

function filterTodo(id) {
const allItems = document.querySelectorAll("li");

switch (id) {
case "all":
allItems.forEach((item) => {
item.classList.remove("hidden");
});
break;
case "active":
allItems.forEach((item) => {
if (item.querySelector("input").checked) {
item.classList.add("hidden");
} else {
item.classList.remove("hidden");
}
});
break;
default:
allItems.forEach((item) => {
if (item.querySelector("input").checked) {
item.classList.remove("hidden");
} else {
item.classList.add("hidden");
}
});
break;
}
}

/_clear items _/
const clear = document.querySelector(".clear");
const mobClear = document.querySelector(".mob-clear");

clear.addEventListener("click", () => {
const itemChecked = document.querySelectorAll(
'.list input[type="checkbox"]:checked',
);
itemChecked.forEach((item) => {
removeItems(item.closest("li"));
});
});
mobClear.addEventListener("click", () => {
const itemChecked = document.querySelectorAll(
'.list input[type="checkbox"]:checked',
);
itemChecked.forEach((item) => {
removeItems(item.closest("li"));
});
});

/_reorder list _/
Sortable.create(simpleList);

## Response:

Excellent. Now we can do the **real autopsy**, because once JavaScript enters the picture, the architectural decisions (or lack of them) become very visible.

I will analyze this in **three layers together** — HTML, CSS, and JS — because in this solution they are **tightly coupled**, and that coupling itself is one of the core learning points.

I’ll follow this structure:

1.  Big-picture diagnosis
2.  HTML analysis (structure + semantics + coupling)
3.  CSS analysis (architecture + states + responsiveness)
4.  JavaScript analysis (logic, state, DOM coupling, patterns)
5.  Cross-cutting problems (HTML/CSS/JS interaction)
6.  What is _actually good_ here
7.  What should be avoided long-term
8.  How this would evolve in a more mature codebase

---

## 1\. Big-picture diagnosis

This solution is a **classic “DOM-first” implementation**:

- The DOM _is_ the data model
- CSS _derives state from structure_
- JavaScript _queries the DOM to infer truth_

This works for:

- Small challenges
- One-off pages
- Learning exercises

It breaks down when:

- Features grow
- State becomes complex
- You introduce frameworks or TypeScript

This code is not “bad” — it is **structurally immature**, which is exactly what makes it a great learning artifact.

---

## 2\. HTML analysis

### 2.1 Semantic structure

```html
<div class="background"></div>
<div class="wrapper">
  <div class="header">
    <div class="todo-input">
      <div class="todos">
        <div class="mob">
          <div class="footer"></div>
        </div>
      </div>
    </div>
  </div>
</div>
```

**Problems**

- Everything is a `<div>`
- Visual grouping is mixed with logical responsibility
- Mobile-only UI (`.mob`) is baked into markup

**Consequence**

- JavaScript must “know” too much about layout
- Accessibility is an afterthought
- Responsive behavior leaks into structure

**Mature alternative**

```html
<header>
  <main>
    <form>
      <ul>
        <footer></footer>
      </ul>
    </form>
  </main>
</header>
```

Even without changing visuals, this would:

- Improve keyboard navigation
- Clarify intent
- Reduce JS assumptions

---

### 2.2 HTML as JS API

This line is extremely revealing:

```js
const itemID = document.querySelector('.filters input[type="radio"]:checked');
```

Your HTML is not just markup — it is **an implicit API** for JS.

If you:

- Change `.filters`
- Change radio structure
- Replace radios with buttons

→ Your JS breaks.

This tight coupling is one of the biggest structural weaknesses of this solution.

---

### 2.3 Inline structural assumptions

```js
item.innerHTML = `
  <label class="list">
    <input class="checkbox" type="checkbox"> 
    <span class="text">${text}</span>
  </label>
  <span class="remove"></span>
`;
```

**Issues**

- HTML is generated as raw strings
- CSS relies on `.text` being _after_ the checkbox
- JS relies on `.remove` being a sibling

This is fragile and error-prone.

---

## 3\. CSS analysis

### 3.1 Global, page-specific CSS

```css
* {
  box-sizing: border-box;
  margin: 0;
  padding: 0;
}
```

✔ Fine for a challenge  
✖ Not scalable in real projects

No reset/normalize strategy beyond this.

---

### 3.2 Styling by DOM structure

```css
.todos input:checked ~ .text {
  text-decoration: line-through;
}
```

This is one of the **most important learning points**.

**What’s happening**

- CSS infers “completed” state by sibling order
- The checkbox _position_ matters
- The `.text` class is meaningless without context

**Problems**

- Change markup → break styles
- JS has no explicit “completed” state
- State is implicit and scattered

**Mature pattern**

```css
.todo--completed .todo__text {
  text-decoration: line-through;
}
```

CSS reacts to **explicit state**, not structure.

---

### 3.3 Theme handling via overrides

```css
body.light .todos ul li {
  background-color: hsl(0, 0%, 98%);
}
```

**Issues**

- Massive duplication
- High maintenance cost
- Easy to forget one override

**Second solution did this better** using CSS variables.

This solution _works_, but is expensive to evolve.

---

### 3.4 Responsive strategy: duplicated UI

```html
<div class="mob">
  <div class="footer"></div>
</div>
```

and later:

```css
@media (max-width: 600px) {
  .clear,
  .count {
    display: none;
  }
  .mob {
    display: flex;
  }
}
```

This is a **red flag** in production systems.

**Why**

- Same functionality implemented twice
- JS must bind to two “Clear Completed” buttons
- State sync risk

You see this immediately in JS.

---

## 4\. JavaScript analysis (most important part)

### 4.1 DOM-as-state anti-pattern

```js
itemCount.innerText = document.querySelectorAll(".list").length;
```

This is conceptually wrong.

- `.list` is a CSS class, not a todo item
- DOM querying is used as the source of truth
- State = “whatever exists in the DOM right now”

**Better mental model**

```js
const todos = [];
```

DOM should be a _projection_ of state, not the state itself.

---

### 4.2 Mixed responsibilities

Your JS file does all of this:

- Theme switching
- Item creation
- Item removal
- Filtering
- Counting
- Drag & drop integration

All in **global scope**, without separation.

This is fine for 100 lines.  
It collapses at 300.

---

### 4.3 Event handling inconsistencies

```js
addButton.addEventListener("click", ...)
itemInput.addEventListener("keypress", ...)
```

**Problems**

- `keypress` is deprecated
- Enter handling duplicates logic
- No `<form>` submit semantics

**Mature solution**

- Wrap input in `<form>`
- Handle `submit`
- One event path

---

### 4.4 Filtering logic tightly coupled to DOM

```js
const allItems = document.querySelectorAll("li");
```

This selects:

- Footer list items
- Potentially unrelated `<li>` elements

This is a **bug waiting to happen**.

You are relying on _current DOM shape_, not intent.

---

### 4.5 State inferred from checkboxes

```js
if (item.querySelector("input").checked) {
```

Again:

- Checkbox state = business state
- No abstraction
- Impossible to persist or serialize cleanly

Frameworks exist largely to **solve this exact problem**.

---

### 4.6 Duplicate logic (mobile vs desktop)

```js
clear.addEventListener(...)
mobClear.addEventListener(...)
```

Same logic, duplicated.

This duplication originates in **HTML and CSS decisions**, not JS incompetence — and that is a key insight.

---

## 5\. Cross-cutting architectural issues

### 5.1 Tight coupling triangle

- HTML structure ↔ CSS selectors ↔ JS queries

Change one → adjust all three.

This is the opposite of scalable frontend architecture.

---

### 5.2 No explicit domain model

There is no concept of:

```ts
Todo {
  id
  text
  completed
}
```

Instead:

- `li` exists → todo exists
- checkbox checked → todo completed

This blocks:

- Persistence
- Testing
- TypeScript
- Framework migration

---

## 6\. What is genuinely good here

It is important to be fair.

✔ Features are complete  
✔ Logic is readable  
✔ No unnecessary abstractions  
✔ Uses event delegation for removal  
✔ Uses external library correctly (Sortable)

This is **better than many production codebases** in terms of clarity.

---

## 7\. What should be avoided long-term

If you internalize only one list from this analysis, make it this one:

- DOM as source of truth
- CSS depending on element order
- State inferred instead of declared
- Duplicate UI for responsiveness
- Global JS with mixed responsibilities
- Raw HTML strings for complex components

---

## 8\. How this would evolve in a mature codebase

### Step 1 — Introduce a state model

```js
let todos = [];
```

### Step 2 — Render from state

```js
function renderTodos() { ... }
```

### Step 3 — CSS reacts to state classes

```css
.todo--completed {
}
```

### Step 4 — One UI, responsive layout only

No `.mob` duplication.

### Step 5 — HTML becomes declarative

JS manipulates data, not markup.

At that point:

- React feels natural
- TypeScript feels useful
- Complexity becomes manageable

---

## Final synthesis

This solution is **not wrong**.  
It is **structurally honest**.

It shows exactly:

- Where beginners struggle
- Why frameworks exist
- Why separation of concerns matters

You are doing the _right_ thing by dissecting it instead of dismissing it.

If you want, next we can:

- Refactor **this exact code** step by step
- Rewrite only the JS with a state-driven approach
- Map this solution to a minimal React version
- Or explicitly show how TypeScript would expose the weaknesses

Just point the direction.

---

Powered by [ChatGPT Exporter](https://www.chatgptexporter.com)
