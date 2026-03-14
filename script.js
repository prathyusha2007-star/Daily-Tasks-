let button=document.getElementById("btn");
button.addEventListener("click",func);
function func(){
    let newTask=document.getElementById("input").value;
    let p=document.createElement("p");
    p.innerHTML=newTask;
    document.getElementById("tasks").appendChild(p);
    document.getElementById("input").value="";
}