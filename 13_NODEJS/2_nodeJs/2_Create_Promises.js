const fs=require('fs/promises')
const path=require('path')
let fileName=path.join(__dirname,'song.txt')

fs.writeFile(fileName,"HEY HEY HEY",{
    flag:'a'  //append in the file
})
.then(()=>{
    console.log("Successful")
})
.catch(err=>{
    console.log(err)
})