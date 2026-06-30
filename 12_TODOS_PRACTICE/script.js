let tasklist=document.querySelector('ul')
let input=document.querySelector('input')
let button=document.querySelector('button')

todos=[
    {name:'cricket',id:1},
    {name:'hockey',id:2}
]
let currentId=todos.length+1
class Todos{
    static addToTaskList(name,status=false){
        let li=document.createElement('li')
        li.innerText=name
        let btn1=document.createElement('button')
        btn1.innerText='⬆️'
        let btn2=document.createElement('button')
        btn2.innerText='⬇️'
        let btn3=document.createElement('button')
        btn3.innerText='❌' 
        let btn4=document.createElement('button')
        btn4.innerText='🖊️'
        btn1.classList.add('increase-priority')
        li.appendChild(btn1)
        btn2.classList.add('decrease-priority')
        li.appendChild(btn2)
        btn3.classList.add('remove-priority')
        li.appendChild(btn3)
        btn4.classList.add('update-priority')
        li.appendChild(btn4)
        tasklist.appendChild(li)

        if(status==false){
            todos.push({
                name:name,
                id:currentId++
            })
        }
        console.log(todos)
    }
    static RefreshTodos(){
        for (let i = 0; i < todos.length; i++) {
            this.addToTaskList(todos[i].name,true)
        }
    }
    static deleteTask(name){
        tasklist.innerText='' //ye sab hata dega
        let indx;
        for(let i=0;i<todos.length;i++){
            if(todos[i].name==name){
                indx = i;
                break;
            }
        }
        let partA = todos.slice(0, indx);
        let partB = todos.slice(indx + 1);
        todos = [...partA, ...partB];
        console.log(todos);
        Todos.RefreshTodos()//ye function array ke saare items ko dobara render karta hai:
    }
    static increaseTask(name){
        let indx;
        for(let i=0;i<todos.length;i++){
            if(todos[i].name==name){
                indx=i
            }
        }
        if(indx>0){
            let PreviousId=indx-1;
            let temp=todos[indx]
            todos[indx]=todos[PreviousId]
            todos[PreviousId]=temp
            tasklist.innerHTML = "";
            this.RefreshTodos();
        }
    }
    static decreaseTask(name){
        let indx;
        for (let i = 0; i < todos.length; i++) {
            if(todos[i].name==name){
                indx=i
            }
        }
        if(indx<todos.length-1){
            let NextId=indx+1;
            let temp=todos[indx]
            todos[indx]=todos[NextId]
            todos[NextId]=temp
            tasklist.innerHTML = "";
            this.RefreshTodos();
        }
    }
    static updateTask(oldName){
    let newName = prompt("Enter new task name:");

    if(!newName) return;

    newName = newName.trim();

    if(newName === '') return;

    for(let i = 0; i < todos.length; i++){
        if(todos[i].name === oldName){
            todos[i].name = newName;
            break;
        }
    }

    tasklist.innerHTML = '';
    this.RefreshTodos();
}
}
Todos.RefreshTodos()
button.addEventListener('click',(ev)=>{
    let inputData=input.value.trim()
    input.value=''
    console.log(ev)
    if(inputData){
        Todos.addToTaskList(inputData)
    }
})


tasklist.addEventListener('click',(ev)=>{
    console.log(ev)
    let target=ev.target
    console.log(target)
    if(target.classList.contains('remove-priority')){
        let taskName = target.parentElement.firstChild.textContent;
        Todos.deleteTask(taskName)
    }
    else if(target.classList.contains('increase-priority')){
    let taskName = target.parentElement.firstChild.textContent;
    Todos.increaseTask(taskName);
}
else if(target.classList.contains('decrease-priority')){
    let taskName=target.parentElement.firstChild.textContent;
    Todos.decreaseTask(taskName)
}
    else if(target.classList.contains('update-priority')){
    let taskName = target.parentElement.firstChild.textContent;
    Todos.updateTask(taskName);
}
})
