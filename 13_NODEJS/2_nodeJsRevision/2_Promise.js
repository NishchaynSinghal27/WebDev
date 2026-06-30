const fs=require('fs/promises')
const path=require('path')
const file=path.join(__dirname,'NewSong.txt')

fs.writeFile(file,"Hello")
.then(()=>{
    console.log("Successfull")
})
.catch(err=>{
    console.log(err)
})