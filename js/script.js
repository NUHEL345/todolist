// Grab elements
const input = document.getElementById("todo-input");
const addBtn = document.getElementById("add-btn");
const todoList = document.getElementById("todo-list");

// Function to add a new task
function addTask() {
  const taskText = input.value.trim();

  if (taskText === "") {
    alert("Please enter a task!");
    return;
  }

  // Create list item (li)
  const li = document.createElement("li");

  // Create span for task text
  const span = document.createElement("span");
  span.textContent = taskText;

  // Add click to toggle "done"
  span.addEventListener("click", () => {
    li.classList.toggle("done");
  });

  // Create delete button
  const del = document.createElement("span");
  del.textContent = "❌";
  del.classList.add("delete");

  // Delete task when clicked
  del.addEventListener("click", () => {
    li.remove();
  });

  // Assemble li
  li.appendChild(span);
  li.appendChild(del);

  // Add to ul
  todoList.appendChild(li);

  // Clear input
  input.value = "";
}

// Add button click
addBtn.addEventListener("click", addTask);

// Pressing Enter also adds task
input.addEventListener("keypress", (e) => {
  if (e.key === "Enter") {
    addTask();
  }
});