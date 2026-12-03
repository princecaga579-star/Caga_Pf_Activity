
// Get the HTML elements
const form = document.getElementById("todo-form");
const taskInput = document.getElementById("task-input");
const todoList = document.getElementById("todo-list");

// Add task using form submission
form.addEventListener("submit", function(event) {

    // Prevent page reload
    event.preventDefault();

    const taskText = taskInput.value.trim();

    if (taskText === "") {
        return;
    }

    // Create a new list item
    const li = document.createElement("li");

    // Create task text
    const span = document.createElement("span");
    span.textContent = taskText;

    // Create delete button
    const deleteButton = document.createElement("button");
    deleteButton.textContent = "×";
    deleteButton.classList.add("delete-btn");
    deleteButton.type = "button";

    // Add task and button to list item
    li.appendChild(span);
    li.appendChild(deleteButton);

    // Add list item to the list
    todoList.appendChild(li);

    // Clear input field
    taskInput.value = "";
});

// ONE event listener for the entire list
todoList.addEventListener("click", function(event) {

    // Check if delete button was clicked
    if (event.target.classList.contains("delete-btn")) {

        // Delete the task
        event.target.parentElement.remove();

    } else {

        // Find the clicked list item
        const task = event.target.closest("li");

        if (task) {

            // Toggle done class
            task.classList.toggle("done");

        }
    }

});
