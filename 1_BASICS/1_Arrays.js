var a=[1,2,3,4,5];
console.log(a)
for (let index = 0; index < a.length; index++) {
    const element = a[index];
    console.log(element)
}
//Arrays are hetrogeneous in js means we can write different datatype in a array
var b=[1,2,'hello world',true]
console.log(b)
b[10]='new'
console.log(b)
for(let e of b){
    console.log(e)
}