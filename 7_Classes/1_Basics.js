// Syntactic Sugar
class Person{
    constructor(name,age){
        this.name=name;
        this.age=age;
    }
     print() {
        // console.log(this)
        console.log(this.name, this.age)
    }
}
let p=new Person("Ram",20) //new is used to create object as Person as constructor function
console.log(p)
p.print()
console.log(typeof(Person)) //function
console.log(p.__proto__==Person.prototype) //true

p.print() //in print function this will take from p