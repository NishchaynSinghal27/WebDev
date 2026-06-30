let input=document.querySelector('input')
let taskList=document.querySelector('ul')
let button=document.querySelector('button')

let todos=[
    {task:'Cricket', id:1},
    {task:'Hockey', id:2}
]
// Isko load krne ke liye initially we have created function refreshTodos

let currentId=todos.length+1
class Todos{
    static addToTaskList(name,initialLoading=false){
        let li=document.createElement('li')
        li.setAttribute('id', name);
    li.innerText=name
    let btn1=document.createElement('button')
    btn1.classList.add('increase-priority')
    btn1.innerText='⬆️'
    li.appendChild(btn1)

    let btn2=document.createElement('button')
    btn2.classList.add('decrease-priority')
    btn2.innerText='⬇️'
    li.appendChild(btn2)

    let btn4=document.createElement('button')
    btn4.classList.add('remove-priority')
    btn4.innerText='❌'
    li.appendChild(btn4)

    taskList.appendChild(li)

    let btn3=document.createElement('button')
    btn3.classList.add('update-priority')
    btn3.innerText='🖊️'
    li.appendChild(btn3)

    //__________AddToTodos______
    if(initialLoading==false){
        // Iska matlab we are adding the text inside todos array if it is
            // not already present inside the todos array.
        todos.push({
            task:name,
            id:currentId++
        })
        console.log(todos)
    }
    }


    static RefreshTodos(){
        for (let i = 0; i < todos.length; i++) {
           this.addToTaskList(todos[i].task,true)
        }
    }
    static deleteTask(name) {
        taskList.innerText = "";
        let indx;
        for (let i = 0; i < todos.length; i++) {
            if (todos[i].task == name) {
                indx = i;
                break;
            }
        }

        let partA = todos.slice(0, indx);
        let partB = todos.slice(indx + 1);
        todos = [...partA, ...partB];
        console.log(todos);
        this.RefreshTodos();
    }
    static increasePriority(name) {
        let indx;
        for (let i = 0; i < todos.length; i++) {
            if (todos[i].task == name) {
                indx = i;
                break;
            }
        }

        if (indx > 0) {
            let previousIndex = indx - 1;
            let temp = todos[indx];
            todos[indx] = todos[previousIndex];
            todos[previousIndex] = temp;
            // FIX: Clear the DOM list before drawing the newly sorted array
            taskList.innerHTML = "";
            this.RefreshTodos();
        }
    }
    static decreasePriority(name) {
        let indx;
        for (let i = 0; i < todos.length; i++) {
            if (todos[i].task == name) {
                indx = i;
                break;
            }
        }

        if (indx < todos.length-1) {
            let nextIndex = indx + 1;
            let temp = todos[indx];
            todos[indx] = todos[nextIndex];
            todos[nextIndex] = temp;
            taskList.innerHTML = "";
            this.RefreshTodos();
        }
    }

}
// Call this function initally to ensure that todos array ke andar ke elements
// get loaded on the page
Todos.RefreshTodos()
button.addEventListener('click',(ev)=>{
    //trim the value
    let inputData=input.value.trim();
    input.value=''
    if(inputData){
        Todos.addToTaskList(inputData)
    }
})
// ---------------------------- DELETE TASK FROM DOM ---------------------------- 
taskList.addEventListener('click', (ev) => {
    let target = ev.target;

    if (target.classList.contains('remove-priority')) {
        // console.log(target.parentElement);
        // 1. Grab JUST the text node (e.g., "Cricket" or "Hockey")
        // without grabbing any of the button emojis
        let taskName = target.parentElement.firstChild.textContent;
        console.log(taskName); // Output: Hockey

        // Remove the data from todos array as well,
        // Yeh sirf learning purpose ke liye hai aise nhi krenge
        // we will always update the todos array first and
        // then we will refresh the Todos ki list page par
         Todos.deleteTask(taskName);
    }
    else if (target.classList.contains('increase-priority')) {
        let currentLiItem = target.parentElement;
        // console.log(currentLiItem);
        let taskName = currentLiItem.getAttribute('id');
        console.log(taskName)
        Todos.increasePriority(taskName);
    }
    else if(target.classList.contains('decrease-priority')){
         let currentLiItem = target.parentElement;
        // console.log(currentLiItem);
        let taskName = currentLiItem.getAttribute('id');
        console.log(taskName)
        Todos.decreasePriority(taskName);
    }
})