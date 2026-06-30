let movieList=document.querySelector('.movieList')
console.log(movieList)
let arr=['Avataar','Avengers','Dune','Fast and Fusrious']
// for(let i=0;i<arr.length;i++){
//     let e=arr[i];
//     let li=document.createElement('li')
//     li.innerText=e;
//     li.classList.add('movie')
//     movieList.appendChild(li)
// }

for(let e of arr){
    movieList.innerHTML+=`<li class="movie">${e}</li>`
}
//TC =O(N)
// setTimeout(()=>{
//     movieList.innerHTML+=`<li class="movie">Coding</li>`
//     let li=document.createElement('li')
// },2000) // all element will get added again after 2 sec
console.log(movieList.innerHTML)
//TC=0(1)
setTimeout(()=>{
    let li=document.createElement('li')
    li.innerText='Coding';
    li.classList.add('movie')
    movieList.appendChild(li)
},2000) // here only single element will print after 2 sec