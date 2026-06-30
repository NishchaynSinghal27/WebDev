
// An API, or Application Programming Interface, is a set of rules and protocols that enables different software applications to communicate and exchange data with each other.
let tasklist=document.querySelector('.tasklist')
let url='https://jsonplaceholder.typicode.com/todos'
function AddToTaskList(data){
    for (let index = 0; index < data.length; index++) {
        const element = data[index];
        console.log(element.title)
        let li=document.createElement('li')
        li.innerText=element.title
        tasklist.appendChild(li)
    }
}
//fetch ek promise hai
fetch(url).then(data=>{
    console.log(data)
    return data.json();
}).then(data=>{
    AddToTaskList(data)
}).catch(err=>{
    console.log(err)
})
//remember this if confuse
// //let p=new Promise((res,rej)=>{
//     res()
// })
// p.then(()=>{
//     console.log("Promise Poora hua")
//     return 2;// Promise always returns a promise
// }).then((data)=>{
//     console.log("First Promise returned data",data)
//     return data*2;
// }).then((data)=>{
//     console.log("Second Promise returned data",data)
// }).catch(()=>{
//     console.log("Promise toot gaya")
// })