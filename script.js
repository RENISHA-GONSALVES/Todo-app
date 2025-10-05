function addTask() {
  let taskInput = document.getElementById("taskInput");
  let taskList = document.getElementById("taskList");

  if (taskInput.value === "") {
    alert("Please enter a task");
    return;
  }

  let li = document.createElement("li");
  li.innerHTML = `${taskInput.value} <button onclick="deleteTask(this)">Delete</button>`;
  taskList.appendChild(li);

  taskInput.value = "";
}

function deleteTask(button) {
  button.parentElement.remove();
}
