# Todo List Application

A responsive task management application built using **HTML, CSS, and JavaScript**. Users can add, edit, delete, and complete tasks. All tasks are stored in the browser's `localStorage`, so they remain available after the page is refreshed or reopened.

## Project Objective

The objective of this project is to create a functional Todo List application that demonstrates:

* HTML page structure
* Responsive CSS design
* JavaScript DOM manipulation
* JavaScript arrays and objects
* CRUD operations
* Browser `localStorage`
* Modular JavaScript functions

## Features

* Add new tasks
* Display all saved tasks
* Edit existing tasks
* Delete individual tasks
* Mark tasks as completed or incomplete
* Clear all completed tasks
* Validate empty task input
* Display remaining and total task counts
* Save tasks automatically in `localStorage`
* Restore tasks after refreshing the browser
* Responsive layout for desktop, tablet, and mobile devices
* Accessible labels and controls

## Technologies Used

* HTML5
* CSS3
* JavaScript
* Browser Local Storage
* Git and GitHub

## Project Structure


todo-list-app/
├── index.html
├── style.css
├── script.js
└── README.md


## Getting Started

### 1. Clone the repository


git clone https://github.com/YOUR_USERNAME/todo-list-app.git


Replace `YOUR_USERNAME` with your GitHub username.

### 2. Open the project folder


cd todo-list-app


### 3. Run the application

Open `index.html` directly in a web browser.

For a better development experience, open the project in Visual Studio Code and run it using the **Live Server** extension.

## How to Use

### Add a task

Enter a task in the input field and click the **Add Task** button.

### Complete a task

Click the checkbox next to a task. The task will be displayed with completed styling.

### Edit a task

Click the **Edit** button, update the task text, and click **Save**.

### Delete a task

Click the **Delete** button next to the task you want to remove.

### Clear completed tasks

Click the **Clear Completed** button to remove all completed tasks.

## CRUD Operations

The application implements the following CRUD operations:

| Operation | Description                                  |
| --------- | -------------------------------------------- |
| Create    | Add a new task                               |
| Read      | Display all stored tasks                     |
| Update    | Edit task text or completion status          |
| Delete    | Remove an individual task or completed tasks |

## Task Object Structure

Each task is stored as a JavaScript object:


{
  id: "unique-task-id",
  text: "Complete the assignment",
  completed: false,
  createdAt: "2026-07-23T10:30:00.000Z"
}


The task objects are stored inside a JavaScript array.

## Main JavaScript Functions


addTodo();
renderTodo();
createTodoItem();
editTodo();
updateTodo();
deleteTodo();
toggleTodo();
saveTodos();
loadTodos();
clearCompletedTodos();


### Function descriptions

* `addTodo()` adds a new task to the array.
* `renderTodo()` displays all tasks on the page.
* `createTodoItem()` creates the HTML elements for a task.
* `editTodo()` enables editing mode.
* `updateTodo()` saves an edited task.
* `deleteTodo()` removes a task.
* `toggleTodo()` updates the completion status.
* `saveTodos()` stores tasks in `localStorage`.
* `loadTodos()` retrieves saved tasks from `localStorage`.
* `clearCompletedTodos()` removes all completed tasks.

## Local Storage

Tasks are converted into a JSON string before being stored:


localStorage.setItem("fee2-todo-list-tasks", JSON.stringify(todos));


Saved tasks are loaded and converted back into a JavaScript array:


const savedTodos = JSON.parse(
  localStorage.getItem("fee2-todo-list-tasks")
);


This allows task data to remain available after the browser page is refreshed.

## Responsive Design

The application uses CSS media queries and flexible layouts to support:

* Desktop screens
* Tablets
* Mobile devices

## Screenshots

Add screenshots of the completed application inside a `screenshots` folder and display them here:


![Todo List Application](screenshots/todo-list-app.png)


## GitHub Deployment

The project can be published using GitHub Pages.

1. Open the repository on GitHub.
2. Go to **Settings**.
3. Select **Pages**.
4. Under **Build and deployment**, select **Deploy from a branch**.
5. Select the `main` branch.
6. Select the `/root` folder.
7. Click **Save**.

After deployment, the application will be available at:


https://YOUR_USERNAME.github.io/todo-list-app/


## Git Commands


git init
git add .
git commit -m "Build responsive Todo List application"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/todo-list-app.git
git push -u origin main


## Future Improvements

Possible future improvements include:

* Task filtering
* Due dates
* Task priorities
* Categories
* Drag-and-drop task ordering
* Dark mode
* Search functionality
* Confirmation before deleting tasks

## Learning Outcomes

This project demonstrates how to:

* Select and manipulate HTML elements using JavaScript
* Handle form submissions and button events
* Create HTML elements dynamically
* Store application data using arrays and objects
* Implement CRUD operations
* Save and retrieve JSON data using `localStorage`
* Build a responsive user interface using CSS
* Organize JavaScript code into reusable functions

## Author

Narayan Prasad

Front-End Engineering — FEE-2 Practical Assignment

## License

This project is created for educational purposes.
