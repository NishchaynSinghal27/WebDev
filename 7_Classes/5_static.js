// In static we dont need an object as we can call it by class
// static member belong to class
// non static member belong to obj
class Person{
    constructor(name,age){
        this.name=name;
        this.age=age;
    }
    static Arrays(){
        let sum=0
        let arr=[1,2,3,4,5]
        for (let index = 0; index < arr.length; index++) {
            const element = arr[index];
            sum+=element
        }
        return sum
    }
    print(){
        console.log("Name",this.name,"Age is ",this.age)
    }
}
let p=new Person("Raj",10)
console.log(Person.Arrays())
console.log(p) //Person { name: 'Raj', age: 10 }
p.print() //Name Raj Age is  10
// console.log(p.Arrays())  //gives error