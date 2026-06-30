//Browser=> console in js
//NodeJs=> console + fileHandling
//npm (Node Package Manager) is the default package manager used to install, share, and manage third-party code libraries for your projects
//Agar mujhe compress image ki file chahiye jo already kisi ne baanayi hai then we can get in from npm
const fs=require('fs');  //Yeh NodeJs ke saath aata hai by default
console.log(__dirname)// current file ke parent tak ka path in my system
const path=require('path') //to join two path correctly
// let fileName=__dirname+'/'+'song.txt'
let fileName=path.join(__dirname,'song.txt')
//Current file ke parent tak ka path in system
console.log(__dirname+'/'+fileName)
fs.writeFile(fileName,"HelloWorld",(err)=>{
    if(err) throw err
    console.log("FILE Written Successfully")
})

console.log("I am another peice of code")  //it comes first
