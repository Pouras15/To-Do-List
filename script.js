const addBtn=document.getElementById("addbtn");
const taskInput=document.getElementById("taskinput");
const taskList=document.getElementById("tasklist");






addBtn.addEventListener("click",function(){
    const task=taskInput.value.trim();

    if(task===""){
       alert("Please Enter a Task");
    }

    const li=document.createElement("li");
    const deleteBtn=document.createElement("Delete");
    li.textContent=task;
    
    deleteBtn.textContent="Delete";

    deleteBtn.addEventListener("click",function(){
       li.remove();
    });

     li.appendChild(deleteBtn);
     taskList.appendChild(li);

     taskInput.value="";


});



