const taskInput = document.querySelector(".taskInput");
const insertBtn = document.querySelector(".insertBtn");
const tbody = document.querySelector(".tbody");
let counter = 0;
let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
window.addEventListener("DOMContentLoaded", () => {
  tasks.forEach((task) => {
    createTask(task);
  });
});

// add  task
insertBtn.addEventListener("click", (e) => {
  e.preventDefault();

  let taskInputValue = taskInput.value;

  if (!taskInputValue) {
    alert("u have to enter data");
    return;
  }
  counter++;
  let taskObject = {
    id: counter,
    text: taskInputValue,
    completed: false,
  };
  tasks.push(taskObject);
  localStorage.setItem("tasks", JSON.stringify(tasks));
  createTask(taskObject);
  taskInput.value = "";
});

//  create task
function createTask(task) {
  let tr = document.createElement("tr");

  let indextd = document.createElement("td");
  let tasktd = document.createElement("td");

  let statustd = document.createElement("td");
  let statusCheckBox = document.createElement("input");

  let deletetd = document.createElement("td");
  let deleteBtn = document.createElement("button");

  statusCheckBox.type = "checkbox";

  indextd.textContent = task.id;
  tasktd.textContent = task.text;

  deleteBtn.textContent = "Delete";

  //  completed status
  statusCheckBox.checked = task.completed;

  if (task.completed) {
    tasktd.style.textDecoration = "line-through";
    tasktd.style.opacity = "0.5";
  }

  // uncomplete task
  statusCheckBox.addEventListener("change", () => {
    task.completed = statusCheckBox.checked;

    if (statusCheckBox.checked) {
      tasktd.style.textDecoration = "line-through";
      tasktd.style.opacity = "0.5";
    } else {
      tasktd.style.textDecoration = "none";
      tasktd.style.opacity = "1";
    }

    // update localStorage
    localStorage.setItem("tasks", JSON.stringify(tasks));
  });

  // delete task
  deleteBtn.addEventListener("click", () => {
    tr.remove();
    tasks = tasks.filter((t) => t.id !== task.id);
    localStorage.setItem("tasks", JSON.stringify(tasks));
  });

  statustd.appendChild(statusCheckBox);
  deletetd.appendChild(deleteBtn);

  tr.append(indextd, tasktd, statustd, deletetd);

  tbody.appendChild(tr);
}
