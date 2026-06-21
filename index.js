// Store todos from API and locally added todos
let todos = [];
let favorites = new Set();

// Fetch todos from JSON Placeholder API
async function fetchTodos() {
  try {
    const response = await fetch("https://jsonplaceholder.typicode.com/todos/");
    const data = await response.json();
    
    // Take first 10 todos from the API
    todos = data.slice(0, 10).map((todo) => ({
      id: todo.id,
      title: todo.title,
      priority: "Low", // Default priority for API todos
      completed: todo.completed
    }));
    
    renderTodos();
  } catch (error) {
    console.error("Error fetching todos:", error);
  }
}

// Render todos to the table
function renderTodos() {
  const tbody = document.querySelector("tbody");
  tbody.innerHTML = "";
  
  todos.forEach((todo, index) => {
    const row = document.createElement("tr");
    
    // Task column
    const taskCell = document.createElement("td");
    taskCell.textContent = todo.title;
    row.appendChild(taskCell);
    
    // Priority column
    const priorityCell = document.createElement("td");
    priorityCell.textContent = todo.priority || "Low";
    row.appendChild(priorityCell);
    
    // Favorite column with star icon
    const favoriteCell = document.createElement("td");
    const starButton = document.createElement("button");
    starButton.textContent = favorites.has(index) ? "⭐" : "☆";
    starButton.style.backgroundColor = "transparent";
    starButton.style.border = "none";
    starButton.style.fontSize = "20px";
    starButton.style.cursor = "pointer";
    
    starButton.addEventListener("click", () => {
      if (favorites.has(index)) {
        favorites.delete(index);
      } else {
        favorites.add(index);
      }
      renderTodos();
    });
    
    favoriteCell.appendChild(starButton);
    row.appendChild(favoriteCell);
    
    tbody.appendChild(row);
  });
}

// Get form elements
const form = document.querySelector("form");
const taskInput = document.querySelector("#task");
const prioritySelect = document.querySelector("#priority");

// Handle form submission
form.addEventListener("submit", (e) => {
  e.preventDefault();
  
  const taskName = taskInput.value.trim();
  const priority = prioritySelect.value;
  
  // Validation
  if (!taskName) {
    alert("Please enter a task name");
    return;
  }
  
  if (!priority) {
    alert("Please select a priority");
    return;
  }
  
  // Add new todo
  const newTodo = {
    id: todos.length + 1,
    title: taskName,
    priority: priority,
    completed: false
  };
  
  todos.push(newTodo);
  
  // Clear form
  form.reset();
  
  // Render updated todos
  renderTodos();
});

// Fetch todos on page load
document.addEventListener("DOMContentLoaded", fetchTodos);
