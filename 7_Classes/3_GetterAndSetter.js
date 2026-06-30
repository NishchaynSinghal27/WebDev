// Syntactic Sugar
class Person{
    constructor(name,age){
        this.name=name;
        this.age=age;
    }
     print() {
        console.log(this.name, this.age)
    }
    get getName(){
        return this.name;
    }
    get getAge(){
        return this.age;
    }
    set setName(newName) {
        this.name = newName
    }
}
let p=new Person("Ram",20) //new is used to create object as Person as constructor function
console.log(p)


p.print() 
p.setName = "Kartik Mathur"
console.log(p.getName);