let button=document.querySelector('.button1')
button.onclick=()=>{
    alert('MERKO KYO DABAYA')
    setInterval(()=>{
    document.querySelector('body').classList.toggle('myMovie')
},2000)}
let button2=document.querySelector('.button2');
button2.addEventListener('click',()=>{
    console.log("I AM FIRST HANDLER")
})
button2.addEventListener('click',()=>{
    console.log("I AM SECOND HANDLER")
})
button2.addEventListener('dblclick',()=>{
    console.log("I AM CLICKED TWICE")
})

let h=document.querySelector('h1')
h.addEventListener('mouseenter',()=>{
    console.log("HEADING ENTER1")
})
h.addEventListener('mouseenter',()=>{
    console.log("HEADING ENTER2")
})
h.addEventListener('mouseleave',()=>{
    console.log("HEADING LEAVE")
})
document.querySelector('#input').addEventListener('keypress',()=>{
    console.log("KEY PRESSED")
})
// check other events from keyBoard event mdn