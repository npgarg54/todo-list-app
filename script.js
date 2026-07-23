"use strict";

const STORAGE_KEY = "fee2-todo-list-tasks";

const todoForm = document.getElementById("todoForm");
const todoInput = document.getElementById("todoInput");
const todoList = document.getElementById("todoList");
const message = document.getElementById("message");
const taskSummary = document.getElementById("taskSummary");
const clearCompletedButton = document.getElementById(
  "clearCompletedButton"
);

let todos = loadTodos();
let editingTodoId = null;

/**
 * Creates a unique identifier for each task.
 *
 * @returns {string}
 */
function createTodoId() {
  if (
    typeof crypto !== "undefined" &&
    typeof crypto.randomUUID === "function"
  ) {
    return crypto.randomUUID();
  }

  return `${Date.now()}-${Math.random().toString(16).slice(2)}`;
}

/**
 * Reads saved todos from localStorage.
 *
 * @returns {Array<Object>}
 */
function loadTodos() {
  try {
    const savedTodos = localStorage.getItem(STORAGE_KEY);

    if (!savedTodos) {
      return [];
    }

    const parsedTodos = JSON.parse(savedTodos);

    if (!Array.isArray(parsedTodos)) {
      return [];
    }

    return parsedTodos
      .filter(
        (todo) =>
          todo &&
          typeof todo === "object" &&
          typeof todo.text === "string"
      )
      .map((todo) => ({
        id: todo.id || createTodoId(),
        text: todo.text.trim(),
        completed: Boolean(todo.completed),
        createdAt: todo.createdAt || new Date().toISOString()
      }))
      .filter((todo) => todo.text.length > 0);
  } catch (error) {
    console.error("Unable to load tasks:", error);
    showMessage("Saved tasks could not be loaded.", "error");
    return [];
  }
}

/**
 * Saves the current todo array to localStorage.
 */
function saveTodos() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(todos));
  } catch (error) {
    console.error("Unable to save tasks:", error);
    showMessage("Tasks could not be saved.", "error");
  }
}

/**
 * Displays a temporary status or validation message.
 *
 * @param {string} text
 * @param {"success"|"error"|""} type
 */
function showMessage(text, type = "") {
  message.textContent = text;
  message.className = type ? `message ${type}` : "message";

  if (text) {
    window.clearTimeout(showMessage.timeoutId);

    showMessage.timeoutId = window.setTimeout(() => {
      message.textContent = "";
      message.className = "message";
    }, 2500);
  }
}

/**
 * Adds a new task to the todo array.
 */
function addTodo() {
  const taskText = todoInput.value.trim();

  if (!taskText) {
    showMessage("Please enter a task before adding it.", "error");
    todoInput.focus();
    return;
  }

  const newTodo = {
    id: createTodoId(),
    text: taskText,
    completed: false,
    createdAt: new Date().toISOString()
  };

  todos.unshift(newTodo);

  saveTodos();
  renderTodo();

  todoForm.reset();
  todoInput.focus();

  showMessage("Task added successfully.", "success");
}

/**
 * Creates and returns the HTML element for one task.
 *
 * @param {Object} todo
 * @param {number} index
 * @returns {HTMLLIElement}
 */
function createTodoItem(todo, index) {
  const listItem = document.createElement("li");

  listItem.className = todo.completed
    ? "todo-item completed"
    : "todo-item";

  listItem.dataset.index = String(index);
  listItem.dataset.id = todo.id;

  const checkbox = document.createElement("input");

  checkbox.type = "checkbox";
  checkbox.className = "todo-checkbox";
  checkbox.checked = todo.completed;
  checkbox.disabled = editingTodoId === todo.id;
  checkbox.setAttribute(
    "aria-label",
    `Mark ${todo.text} as ${
      todo.completed ? "incomplete" : "completed"
    }`
  );

  checkbox.addEventListener("change", () => {
    toggleTodo(todo.id);
  });

  listItem.appendChild(checkbox);

  if (editingTodoId === todo.id) {
    const editForm = createEditForm(todo);
    listItem.appendChild(editForm);
  } else {
    const taskText = document.createElement("span");

    taskText.className = "todo-text";
    taskText.textContent = todo.text;

    const actions = document.createElement("div");

    actions.className = "todo-actions";

    const editButton = document.createElement("button");

    editButton.type = "button";
    editButton.className = "action-button edit-button";
    editButton.textContent = "Edit";
    editButton.setAttribute("aria-label", `Edit ${todo.text}`);

    editButton.addEventListener("click", () => {
      editTodo(todo.id);
    });

    const deleteButton = document.createElement("button");

    deleteButton.type = "button";
    deleteButton.className = "action-button delete-button";
    deleteButton.textContent = "Delete";
    deleteButton.setAttribute("aria-label", `Delete ${todo.text}`);

    deleteButton.addEventListener("click", () => {
      deleteTodo(todo.id);
    });

    actions.append(editButton, deleteButton);
    listItem.append(taskText, actions);
  }

  return listItem;
}

/**
 * Creates the inline edit form for a task.
 *
 * @param {Object} todo
 * @returns {HTMLFormElement}
 */
function createEditForm(todo) {
  const editForm = document.createElement("form");

  editForm.className = "edit-form";

  const editInput = document.createElement("input");

  editInput.type = "text";
  editInput.className = "edit-input";
  editInput.value = todo.text;
  editInput.maxLength = 120;
  editInput.setAttribute("aria-label", "Edit task text");

  const saveButton = document.createElement("button");

  saveButton.type = "submit";
  saveButton.className = "action-button save-button";
  saveButton.textContent = "Save";

  const cancelButton = document.createElement("button");

  cancelButton.type = "button";
  cancelButton.className = "action-button cancel-button";
  cancelButton.textContent = "Cancel";

  editForm.append(editInput, saveButton, cancelButton);

  editForm.addEventListener("submit", (event) => {
    event.preventDefault();
    updateTodo(todo.id, editInput.value);
  });

  cancelButton.addEventListener("click", () => {
    cancelEdit();
  });

  requestAnimationFrame(() => {
    editInput.focus();
    editInput.select();
  });

  return editForm;
}

/**
 * Renders all tasks on the screen.
 */
function renderTodo() {
  todoList.replaceChildren();

  if (todos.length === 0) {
    const emptyState = document.createElement("li");

    emptyState.className = "empty-state";
    emptyState.innerHTML = `
      <strong>No tasks yet</strong>
      Add your first task using the form above.
    `;

    todoList.appendChild(emptyState);
  } else {
    const fragment = document.createDocumentFragment();

    todos.forEach((todo, index) => {
      fragment.appendChild(createTodoItem(todo, index));
    });

    todoList.appendChild(fragment);
  }

  updateTaskSummary();
}

/**
 * Updates the total and remaining task counter.
 */
function updateTaskSummary() {
  const remainingTasks = todos.filter(
    (todo) => !todo.completed
  ).length;

  const completedTasks = todos.length - remainingTasks;

  taskSummary.textContent =
    `${remainingTasks} remaining • ${todos.length} total`;

  clearCompletedButton.disabled = completedTasks === 0;
}

/**
 * Changes the completed status of a task.
 *
 * @param {string} todoId
 */
function toggleTodo(todoId) {
  const todo = todos.find((item) => item.id === todoId);

  if (!todo) {
    showMessage("Task could not be found.", "error");
    return;
  }

  todo.completed = !todo.completed;

  saveTodos();
  renderTodo();

  showMessage(
    todo.completed
      ? "Task marked as completed."
      : "Task marked as incomplete.",
    "success"
  );
}

/**
 * Enables edit mode for a selected task.
 *
 * @param {string} todoId
 */
function editTodo(todoId) {
  const todoExists = todos.some((todo) => todo.id === todoId);

  if (!todoExists) {
    showMessage("Task could not be found.", "error");
    return;
  }

  editingTodoId = todoId;
  renderTodo();
}

/**
 * Saves the edited task text.
 *
 * @param {string} todoId
 * @param {string} newText
 */
function updateTodo(todoId, newText) {
  const trimmedText = newText.trim();

  if (!trimmedText) {
    showMessage("Task text cannot be empty.", "error");
    return;
  }

  const todo = todos.find((item) => item.id === todoId);

  if (!todo) {
    showMessage("Task could not be found.", "error");
    editingTodoId = null;
    renderTodo();
    return;
  }

  todo.text = trimmedText;
  editingTodoId = null;

  saveTodos();
  renderTodo();

  showMessage("Task updated successfully.", "success");
}

/**
 * Cancels the current edit operation.
 */
function cancelEdit() {
  editingTodoId = null;
  renderTodo();
  showMessage("Editing cancelled.");
}

/**
 * Removes one task from the todo array.
 *
 * @param {string} todoId
 */
function deleteTodo(todoId) {
  const taskIndex = todos.findIndex(
    (todo) => todo.id === todoId
  );

  if (taskIndex === -1) {
    showMessage("Task could not be found.", "error");
    return;
  }

  todos.splice(taskIndex, 1);

  if (editingTodoId === todoId) {
    editingTodoId = null;
  }

  saveTodos();
  renderTodo();

  showMessage("Task deleted successfully.", "success");
}

/**
 * Deletes every completed task.
 */
function clearCompletedTodos() {
  const completedTaskCount = todos.filter(
    (todo) => todo.completed
  ).length;

  if (completedTaskCount === 0) {
    return;
  }

  todos = todos.filter((todo) => !todo.completed);
  editingTodoId = null;

  saveTodos();
  renderTodo();

  showMessage(
    `${completedTaskCount} completed ${
      completedTaskCount === 1 ? "task" : "tasks"
    } removed.`,
    "success"
  );
}

todoForm.addEventListener("submit", (event) => {
  event.preventDefault();
  addTodo();
});

clearCompletedButton.addEventListener(
  "click",
  clearCompletedTodos
);

// Save normalized data and display tasks when the page loads.
saveTodos();
renderTodo();