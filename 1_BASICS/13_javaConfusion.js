function genFun() {
    let a = 10, b = 20;
    console.log("Hello")
    function randomFun() {
        return a + b;
    }

    return randomFun;
}

let fun = genFun();
/*fun=function randomFun() {
        return a + b;
    }

    return randomFun;
    */
fun(); //print =>hello
console.log(fun()) //print=>30
