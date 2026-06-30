let obj={
    a:1,
    b:"Hello",
    //print:function(){} 
    print(){
        console.log(this) //this is actually 'Execution context' ka reference
        //or here this will point to obj where it is called
        this.c='new c is added'
        //if i want to change the print function:
        // this.print=function(){
        //     console.log("I am newly updated print function")
        // }
    }
}
// Implicit binding: obj.print() toh print ke andar this will point to obj
// Implicit this will on itself point to obj, humne nhi bataya khud figure kia JS ne
obj.print()
console.log(obj)
obj.print()
//check its output also

// obj.print()
// obj.print()
// console.log(obj)