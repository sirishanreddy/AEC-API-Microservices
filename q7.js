// Question 7

let todoList = [];

function addTask(task) {
    todoList.push(task);
    console.log("Task added:", task);
}

function viewTasks() {
    console.log("To-Do List:");
    todoList.forEach((task, index) => {
        console.log(index + ":", task);
    });
}

function updateTask(index, newTask) {
    if (index < todoList.length) {
        todoList[index] = newTask;
        console.log("Task updated.");
    }
}

function deleteTask(index) {
    if (index < todoList.length) {
        todoList.splice(index, 1);
        console.log("Task deleted.");
    }
}

// Testing
addTask("Study JavaScript");
addTask("Complete Assignment");
viewTasks();
updateTask(0, "Study JS Basics");
deleteTask(1);
viewTasks();