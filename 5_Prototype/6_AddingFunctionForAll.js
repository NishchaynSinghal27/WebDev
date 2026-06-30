//this will add to all function prototype as function is made in their parent protype ie object prototype
Object.prototype.codingBlocks=function(){
    console.log("Welcome to Coding Blocks")
}
let a=10;
a.codingBlocks();

let arr=[1,2,3,4]
arr.codingBlocks()

let str = "Helllo World";
str.codingBlocks();

// __proto__ understanding ke liye theek hai lekin, we never use it because
// it has performance issues.