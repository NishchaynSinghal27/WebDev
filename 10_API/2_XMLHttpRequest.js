let tasklist=document.querySelector('.tasklist')
let url='https://jsonplaceholder.typicode.com/todos'
let button=document.querySelector('button')

function addToTaskList(data) {
    for (let i = 0; i < data.length; i++) {
        const element = data[i];
        // console.log(element.title)
        let li = document.createElement('li');
        li.innerText = element.title;
        tasklist.appendChild(li);
    }
}

let xhr=new XMLHttpRequest();

//Request kaha karni hai
xhr.open("GET",url)

//Request Send karni hai jb buttton dab jaye
button.onclick=()=>{
    xhr.send()
}
xhr.onload=(data)=>{
     // JSON: Javascript Object Notation
    // JSON data recieve hua
    data=data.target.response
    // data is string by default, to convert it to JS object we use
    // JSON.parse()
    data=JSON.parse(data)
    addToTaskList(data)
    console.log(data)
}
xhr.onerror=(errorMsg)=>{
    console.log(errorMsg)
}


//input(JAVA SCRIPT)
// let obj={
//     name:"Rahul",
//     school:"Age",
//     age:10,
//     subjects:['CPP', 'JAVA']
// }

//Output(JSON)
// {
//   "name": "Rahul",
//   "school": "Age",
//   "age": 10,
//   "subjects": [
//     "CPP",
//     "JAVA"
//   ]
// }

