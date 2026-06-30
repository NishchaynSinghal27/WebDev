//objects have key value pair
//these key are actually strings only but if there is no space then there is no need to add ''
//value and key are string 
let person={
    name:'Ashish',
    age:20,
    college:'Delhi University',
    'roll number':40,
    " ":'Space key ki value'
}
console.log(person)
//this help to find value in constant time O(1)
console.log("Name",person.name)
console.log("AGE",person.age)
console.log("COLLEGE",person["college"])
console.log(person["roll number"])
//console.log(person.roll number]) //give error
console.log(person[" "]) //we cant able to use dot operator