// Callback: Ek function jab apna kaam poora kr lega toh uske baad jis function
// ko call krte hai that function is called as "CALLBACK FUNCTION"
function MaggieLana(cb){
    console.log("Maggie leke aaye 10 min mai")
    // Ab maggi aa gai, toh hum uske baad wale function jisse chalana hai
    // call kr denge usse
    cb(); //cb -> maggiBanana
}
function maggieBanana(){
    console.log("Maggie bana di 2 min mai")
}
MaggieLana(maggieBanana)   




// function MaggieLana(){
//     console.log("Maggie leke aaye 10 min mai")
// }
// function maggieBanana(){
//     console.log("Maggie bana di 2 min mai")
// }
// MaggieLana(maggieBanana)   //print --> Maggie leke aaye 10 min mai


