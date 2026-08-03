const taskInput=document.getElementById("taskInput");
const taskList=document.getElementById("taskList");

function addTask(){

    if(taskInput.value===""){
        alert("Please enter a task.");
        return;
    }

    const li=document.createElement("li");

    li.innerHTML=`
        ${taskInput.value}
        <button class="delete" onclick="deleteTask(this)">Delete</button>
    `;

    taskList.appendChild(li);

    taskInput.value="";
}

function deleteTask(button){
    button.parentElement.remove();
}
