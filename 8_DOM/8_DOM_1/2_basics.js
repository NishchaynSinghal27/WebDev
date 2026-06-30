//Acessing InnerText and InnerHTML
let h=document.querySelector(".MovieList")
console.log(h.innerText)
console.log(h.innerHTML)
h.innerHTML +=`<li>Meri Movie</li>`

let movie=document.querySelector('.movie')
console.log(movie.innerText)
// yeh nhi chalega
// let movie=document.querySelectorAll(".movie")
// console.log(movie)
// movie.push(`<li>Meri Nayi Movie</li>`) //Allow nhi hai
// console.log(movie)