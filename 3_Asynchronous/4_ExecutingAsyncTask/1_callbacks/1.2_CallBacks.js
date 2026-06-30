function MaggieLana(cb){
    console.log("Maggie leke aaye 10 min mai")
    // Ab maggi aa gai, toh hum uske baad wale function jisse chalana hai
    // call kr denge usse
    cb(maggieKhali); //cb -> maggiBanana
}
function maggieBanana(cb){
    console.log("Maggie bana di 2 min mai")
    cb() // cb-> maggiKhana
}
function maggieKhali(){
    console.log("Maggie khatam")
}
// maggiLana ke andar humne maggiBanana pass kia
MaggieLana(maggieBanana)    // maggiBanana tabhi kar skte hai jab maggiLe aaenge
// maggiBanana function is callback of maggiLana function