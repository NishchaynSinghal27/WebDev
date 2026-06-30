// clouser: Anonymous object that bring variable along with the function returned
function genFun(){
    let a=10,b=20;
    function sum(){
        return a+b;
    }
    return sum;
}
let fun=genFun();
console.log(fun())