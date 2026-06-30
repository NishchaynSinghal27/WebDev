const fs=require('fs')
const path=require('path')

const fileName=path.join(__dirname,'sing.txt')
fs.writeFile(fileName,"Hello",(err)=>{
    if (err) throw(err)
     console.log("FILE Written Successfully")
})
