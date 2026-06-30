let input=document.querySelector('input')
let taskList=document.querySelector('ul')
let button=document.querySelector('button')

function addToTaskList(name){
    let li=document.createElement('li')
    li.innerText=name
    let btn1=document.createElement('button')
    btn1.classList.add('increase-priority')
    btn1.innerText='⬆️'
    li.appendChild(btn1)

    let btn2=document.createElement('button')
    btn2.classList.add('decrease-priority')
    btn2.innerText='⬇️'
    li.appendChild(btn2)

    let btn3=document.createElement('button')
    btn3.classList.add('update-priority')
    btn3.innerText='🖊️'
    li.appendChild(btn3)

    let btn4=document.createElement('button')
    btn4.classList.add('remove-priority')
    btn4.innerText='❌'
    li.appendChild(btn4)

    taskList.appendChild(li)
}

button.addEventListener('click',(ev)=>{
    //trim the value
    let inputData=input.value.trim();
    input.value=''
    if(inputData){
        addToTaskList(inputData)
    }
})