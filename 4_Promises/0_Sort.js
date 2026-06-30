let a=[1,10,2,5,0,3,12]
//String Sort Array or lexographical
a.sort()
console.log(a)

a.sort((a,b)=>{
    return b-a;
})
console.log(a)