// class Person{
//     constructor(name,age){
//         this.name=name;
//         this.age=age;
//     }
// }

// class Student{
//     constructor(marks){
//         this.marks=marks;
//     }
// }
// Student.prototype=Object.create(Person.prototype)
// console.log(Student.prototype.__proto__ === Person.prototype);
// gives false as it works only if Person and Student are object not the classes


class Person{
    constructor(name,age){
        this.name=name;
        this.age=age;
    }
}

class Student extends Person{
    constructor(name,age,marks){
        super(name,age)
        this.marks=marks;
    }
    print(){
        console.log("Name",this.name,"Age is",this.age,"and marks are:",this.marks)
    }
}
let s=new Student("Rahul",10,100)
s.print()
s.subjects="Web Dev"
console.log(s)
//inhertience simply means linking of prototype
console.log(Student.prototype.__proto__ === Person.prototype) //true
console.log(s.__proto__==Student.prototype)//true
console.log(s.__proto__==Person.prototype)//false