function task1(cb){
    console.log("Task 1 starts")
    setTimeout(()=>{
        console.log("Task1 completed")
        cb(function task3(cb){
            console.log("Task3 starts")
            setTimeout(() => {
                console.log("Task3 completed")
                cb();
            }, 1000);
        }) // task1 complete hone par uska callback chala do
    },1000)
}
task1(function task2(cb){
    console.log("Task 2 starts")
    setTimeout(()=>{
        console.log("Task 2 completed")
        cb(function Task4(){
            console.log("Task 4 starts")
            setTimeout(()=>{
            console.log("Task 4 completed")
        },1000)
        })
    },1000)
})