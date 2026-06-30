let yahoo=document.querySelector('#yahooForm')
yahoo.addEventListener('submit',(ev)=>{
    ev.preventDefault(); //form ko by default submit hone se rokta hai
    console.log(ev)
    console.log(ev.target.children[0].value)
    window.location = `https://search.yahoo.com/search?p=${ev.target.children[0].value}`
})