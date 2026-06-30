function Person(){
    console.log("I am person")
}
console.log(Person.prototype) // give empty object
Person.prototype.hi="Hello"
console.log(Person.prototype)
function Student(){
    console.log("I am student")
}
Student.prototype=Object.create(Person.prototype)
console.log(Student.prototype) //Person {}
let s=new Student()
console.log(s) //I am student
//             //Person {}


