//A simple HTML tree structure is called as DOM. We can access it with the help of 'document' object
//it allow js to interact with HTML and CSS dynamicaly
// Modify element, change styles and handle event and create dynamiccontent
let h=document.getElementById('heading')
console.log(h)
let movies=document.getElementsByClassName('movie') //collection
console.log(movies)
let movies1=document.querySelector('.movie') //single element
//print 1st element from starting
console.log(movies1)
let moviesNew=document.querySelectorAll('.movie') //get all element by class name movie in NodeList
console.log(moviesNew)