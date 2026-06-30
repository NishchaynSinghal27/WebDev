
// console.log(this)  // global(nodejs) == window(Browser)
// //this will point to window or global in browser
// console.log(global)

function hello() {
    console.log("Inside function", this);
}

hello();
