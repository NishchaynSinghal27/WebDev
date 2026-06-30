let person={
    name:"Rahul",
    school:"Age",
    age:10,
    subjects:['CPP', 'JAVA']
}

console.log(JSON.stringify(person))
let data=JSON.stringify(person)
console.log(JSON.parse(data))