let input=document.querySelector('#input')
let showKeys = document.querySelector('.showKeys');
input.addEventListener('keypress',(ev)=>{
    console.log(ev)
    console.log(ev.key) //argument given by browser
    // showKeys.innerText += ev.key;
    showKeys.innerText = input.value
})