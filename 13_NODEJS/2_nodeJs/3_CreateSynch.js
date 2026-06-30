const fs=require('fs')
const path=require('path')
let fileName=path.join(__dirname,'song.txt')
fs.writeFileSync(fileName,"Mera Synch Data")

console.log("I am simple another print statement")