const todoForm = document.getElementById("todo-form");
const todoInput = document.getElementById("todo-input");
const todoList = document.getElementById("todo-list");

const STORAGE_KEY = "prinsha_todods_v1";

// Load saved tasks from localStorage (or start with an empty array)
let todos = loadTodos();
renderTodos();

todoForm.addEventListener("submit", (event) => {
    event.preventDefault();

    const text = todoInput.value.trim();
    if (!text) return;

    const newTodo = {
        id: Date.now() .toString(),
        text,
        complete: false,
    };

    todos.push(newTodo);
    saveTodos();
    renderTodos();

    todoInput.value = "";
    todoInput.focus();
});

function loadTodos() {
    try {
        const raw = localStorage.getItem(STORAGE_KEY);
        const parsed = raw ? JSON.parse(raw) : [];
        return Array.isArray(parsed) ? parsed : [];
    } catch {
        return [];
    }
}

function saveTodos() {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(todos));
}

function renderTodos() {
    todoList.innerHTML = "";

    todos.forEach((todo) => {
        const li = document.createElement("li");
        if (todo.completed) {
            li.classList.add("completed");
        }

        const label = document.createElement("span");
        label.textContent = todo.text;
        label.style.cursor = "pointer";
        label.title = "Click to toggle completed";
        label.addEventListener("click", () => toggleTodo(todo.id));

        const deleteBtn = document.createElement("button");
        deleteBtn.type = "button";
        deleteBtn.textContent = "Delete";
        deleteBtn.setAttribute ("aria-label", 'Delete ${todo.texrt}');
        deleteBtn.addEventListener("click", () => toggleTodo(todo.id));

        li.append(label, deleteBtn);
        todoList.appendChild(li);
    } );
}

function toggleTodo(id) {
    todos = todos.map((todo) =>
    todo.id === id ? {...todo, completed: !todo.completed} : todo 
);
saveTodos();
renderTodos();
}

function deleteTodo(id) {
    todos = todos.filter((todo) => todo.id !== id);
    saveTodos();
    renderTodos();
}
