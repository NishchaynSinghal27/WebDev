//JS IS SINGLE THREADED BUT BROWSER IS MULTI THREADED HENCE ANSYNC TASK WORK
//BUT HERE IT RUN ON REACT THEREFORE HERE IT ACT AS ASYNCH
console.log("HELLO")
setTimeout(function(){
    console.log("5 Sec poore ho geye bc!")
},5000)
console.log("WORLD")

//Isme zaruri nhi ki ye 5 sec tak wait kare 
//jb tk baaki sab print nhi ho jata aur 5 sec se zyada bhi lag gaye print hone mai
//to setTimeout wala function wait karega aur jb sab print ho jayega tb print hoga