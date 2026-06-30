/*Initial Code */
var x=-10;
function solve(){
    console.log(x) //undefined 
    var x="Hello World"
    console.log(x) //Hello World
}
solve();
console.log(x)

/*after hoisting */
var x;
x=-10;
function solve(){
    var x;
    console.log(x) //undefined 
    x="Hello World"
    console.log(x) //Hello World
}
solve();
console.log(x)