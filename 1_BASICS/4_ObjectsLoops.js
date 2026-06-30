let person={
    name:'Ashish',
    age:20,
    college:'Delhi University',
    'roll number':40,
    " ":'Space key ki value'
}
console.log(person)
person['country']='India'
for(let k in person){
    console.log(k,':',person[k])
}
delete person.country
console.log(person)