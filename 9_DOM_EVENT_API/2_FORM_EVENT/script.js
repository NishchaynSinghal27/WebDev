let form=document.querySelector('#form')
let input=document.querySelector('input')
let platform = document.querySelector('#platform');
form.addEventListener('submit',(ev)=>{
    ev.preventDefault(); // Form ko by default submit hone se rokk dega
    console.log("Form submitted");
    console.log(input.value)
    console.log(platform.value)
    if(platform.value=='GOOGLE'){
        window.location=`https://www.google.com/search?q=${input.value}`
    }
    else {
        window.location = `https://search.yahoo.com/search?p=${input.value}`
    }
})