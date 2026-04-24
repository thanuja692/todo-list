async function addTask() {
  let task = document.getElementById("taskInput").value;

  if (task.trim() === "") return; // empty prevent

  await fetch("http://localhost:5000/add", {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify({ task })
  });

  document.getElementById("taskInput").value = "";
  loadTasks();
}

async function loadTasks() {
  let res = await fetch("http://localhost:5000/tasks");
  let data = await res.json();

  let list = document.getElementById("taskList");
  list.innerHTML = "";

  data.forEach(t => {
    let li = document.createElement("li");

    // 🔹 Task text
    let text = document.createElement("span");
    text.innerText = t.task;
    text.classList.add("task-text");

    if (t.completed) text.classList.add("done");

    // ✔ Complete button
    let completeBtn = document.createElement("button");
    completeBtn.innerText = "✔";
    completeBtn.classList.add("complete-btn");

    completeBtn.onclick = async () => {
      await fetch(`http://localhost:5000/complete/${t._id}`, {
        method: "PUT"
      });
      loadTasks();
    };

    // 🗑 Delete button
    let deleteBtn = document.createElement("button");
    deleteBtn.innerText = "🗑";
    deleteBtn.classList.add("delete-btn");

    deleteBtn.onclick = async () => {
      await fetch(`http://localhost:5000/delete/${t._id}`, {
        method: "DELETE"
      });
      loadTasks();
    };

    // 🔥 Button group (clean alignment)
    let btnGroup = document.createElement("div");
    btnGroup.classList.add("btn-group");

    btnGroup.appendChild(completeBtn);
    btnGroup.appendChild(deleteBtn);

    // 🔹 Append
    li.appendChild(text);
    li.appendChild(btnGroup);

    list.appendChild(li);
  });
}

loadTasks();