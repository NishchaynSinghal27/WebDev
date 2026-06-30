const fs=require('fs/promises')
const path=require('path')
const file=path.join(__dirname,'NewSong.txt')
fs.readFile(file,'utf-8')
.then(data=>{
    console.log(data)
})
.catch(err=>{
    console.log(err.msg)
})