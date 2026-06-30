function Person(name,age){
    // this-> {} // empty object as context created by new
    this.name=name;
    this.age=age;
    // this-> {name: name, age: age}
    // constructor ki tarah use krna hai toh we never return anything from
    // constructor

    //Wrong print 
    // function print(){
    //     console.log(this.name,this.age)
    // }
    // print()
}
let p=new Person("Kartik",25) // We are using the Person function as
// constructor function
console.log(p)