
const fs=require('fs/promises')
const path=require('path')
class Todos{
//     JSON File
//     ↓ readFile
// String
//     ↓ JSON.parse()
// JavaScript Array/Object
//     ↓ modify (push, splice, etc.)
// JavaScript Array/Object
//     ↓ JSON.stringify()
// String
//     ↓ writeFile
// JSON File

//hum aise nhi karte ki bina readfile banaye data ko string mai directly push karde uske liye appendfilechahiye
//hum readfile isliye banate taki purana data loose na ho jaye

// let name = "hockey";

// fs.writeFile(
//     file,
//     JSON.stringify([name])
// );

//["hockey"]
//["cricket","football"]
    static AddTask(name){
        let file=path.join(__dirname,'data','data.json')
        fs.readFile(file,'utf-8')
        .then(data=>{
            console.log(data)
            data=JSON.parse(data)
            data.push(name)
            console.log(data)
            fs.writeFile(file,JSON.stringify(data))
            .then(()=>{
                console.log("Data added successfully")
            })
            .catch(err=>{
                console.log(err)
            })
        })
        .catch(err=>{
            console.log(err)
        })
    }
    static deleteTask(name){
        let file=path.join(__dirname,'data','data.json')
        fs.readFile(file,'utf-8')
        .then(data=>{
            console.log(data)
            data=JSON.parse(data)
            data=data.filter(d=>d!=name)
            console.log(data)
            fs.writeFile(file,JSON.stringify(data))
            .then(()=>{
                console.log("Data added successfully")
            })
            .catch(err=>{
                console.log(err)
            })
        })
        .catch(err=>{
            console.log(err)
        })
    }
    static updateTask(name,newName){
        let file=path.join(__dirname,'data','data.json')
        fs.readFile(file,'utf-8')
        .then(data=>{
            data=JSON.parse(data)
            data = data.map(task => {
                if (task === name) {
                    return newName; // old task ko replace kar do
                        } else {
                    return task; // baaki tasks ko waise hi rakho
                }
            });
            fs.writeFile(file,JSON.stringify(data))
            .then(()=>{
                console.log("DATA UPDATE SUCCESSFULLy")
            })
            .catch(err=>{
                console.log(err)
            })
        })
    }
}
Todos.updateTask("football","soccer")

//Lekin agar tum ye teen lines ek saath chalaoge:

// Todos.AddTask('hockey');
// Todos.deleteTask('hockey');
// Todos.updateTask('hockey', 'football');

// to result unpredictable ho sakta hai kyunki teeno asynchronous hain. updateTask() ka code sahi hai, issue calls ke order mein ho sakta hai.