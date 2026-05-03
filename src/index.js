document.addEventListener("DOMContentLoaded", () => {
const form = document.getElementById("create-task-form");

  form.addEventListener("submit", (event) => {
    event.preventDefault();

    const taskInput = document.querySelector(
      'input[name="new-task-description"]'
    ).value;

    buildToDo(taskInput);

    event.target.reset();
  });

  function buildToDo(task) {
    const ul = document.querySelector("ul"); // ✅ FIXED HERE

    const li = document.createElement("li");
    li.textContent = task;

    ul.appendChild(li);
  }
});
