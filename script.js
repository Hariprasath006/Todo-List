let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

displayTasks();
updateCounter();

function addTask(){

let input = document.getElementById("taskInput");
let taskText = input.value.trim();

if(taskText === ""){
alert("Enter a task");
return;
}

tasks.push({
text: taskText,
completed: false
});

input.value = "";
input.focus();

saveTasks();
displayTasks();
updateCounter();

}

function displayTasks(){

let taskList = document.getElementById("taskList");
taskList.innerHTML = "";

tasks.forEach((task,index)=>{

let li = document.createElement("li");

li.className = "list-group-item d-flex justify-content-between align-items-center";

let span = document.createElement("span");

span.innerText = task.text;
span.style.cursor = "pointer";

if(task.completed){
span.classList.add("completed");
}

span.onclick = function(){

tasks[index].completed = !tasks[index].completed;

saveTasks();
displayTasks();
updateCounter();

};

let editBtn = document.createElement("button");

editBtn.innerText = "Edit";
editBtn.className = "btn btn-warning btn-sm me-2";

editBtn.onclick = function(){

let newTask = prompt("Edit task",task.text);

if(newTask !== null && newTask.trim() !== ""){

tasks[index].text = newTask;

saveTasks();
displayTasks();

}

};

let deleteBtn = document.createElement("button");

deleteBtn.innerText = "Delete";
deleteBtn.className = "btn btn-danger btn-sm";

deleteBtn.onclick = function(){

if(confirm("Are you sure to delete this task?")){

tasks.splice(index,1);

saveTasks();
displayTasks();
updateCounter();

}

};

let btnGroup = document.createElement("div");

btnGroup.appendChild(editBtn);
btnGroup.appendChild(deleteBtn);

li.appendChild(span);
li.appendChild(btnGroup);

taskList.appendChild(li);

});

}

function saveTasks(){

localStorage.setItem("tasks", JSON.stringify(tasks));

}

function updateCounter(){

let total = tasks.length;

let completed = tasks.filter(task => task.completed).length;

let pending = total - completed;

document.getElementById("total").innerText = total;

document.getElementById("completed").innerText = completed;

document.getElementById("pending").innerText = pending;

}

document.getElementById("taskInput").addEventListener("keypress",function(e){

if(e.key === "Enter"){
addTask();
}

});