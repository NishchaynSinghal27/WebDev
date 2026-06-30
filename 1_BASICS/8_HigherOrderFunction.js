//jo language allow karti hai function ko pass karna aur return karna from/ to another function
//we say that language support higher order function

function callFunction(fun){//calling the function that user passed the argument
    fun(); 
}
function helloWorld(){
    console.log("Hello World")
}

callFunction(helloWorld) //function ko argument mai pass kiya 
//helloWorld ko pass kiya hai call nhi kiya


//this is also an example of callback function