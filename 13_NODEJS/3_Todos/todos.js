
const fs=require('fs/promises')
const fsSync=require('fs')
const path=require('path');
class Todos{
    static addTask(name){
        let filePath=path.join(__dirname,'data','todos.json')
        //Read File
        fs.readFile(filePath,'utf-8')
        .then((data)=>{
            data=JSON.parse(data) //Converts a JSON string → JavaScript object.
            data.push(name)
            fs.writeFile(filePath,JSON.stringify(data)) //stringify Converts a JavaScript object → JSON string.
            .then(()=>{
                console.log("File writen successfully")
            })
            .catch(err=>{
                console.log(err)
            })
        })
    }
    static deleteTask(name){
        let filePath=path.join(__dirname,'data','todos.json')
        //Read File
        fs.readFile(filePath,'utf-8')
        .then((data)=>{
            data=JSON.parse(data)
            data=data.filter(d=>d !=name)
            fs.writeFile(filePath,JSON.stringify(data))
            .then(()=>{
                console.log("File writen successfully")
            })
            .catch(err=>{
                console.log(err)
            })
        })
    }
    static updateTask(name){}
    static getAllTask(){
        let filePath=path.join(__dirname,'data','todos.json')
        let data=fsSync.readFileSync(filePath,'utf-8')
        return JSON.parse(data)
    }
}
// Todos.addTask("Cricket")
// Todos.addTask("Hockey")
// Todos.deleteTask("Cricket")
console.log(Todos.getAllTask())