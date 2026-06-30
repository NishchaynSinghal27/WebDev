/* the script as an whole has an internal(hidden) associated object known as lexical Environment.
The Lexical Environment consist of two parts:
1.Environment record:
  An object that stores all local variale as its properies
2.A reference to outer Lexical Environment, the environmrnt associated with outer code.
 //without functions we only have global lexical environment , refer notes
 https://codingblockso365-my.sharepoint.com/personal/kartik_codingblocks_com/_layouts/15/Doc.aspx?sourcedoc={4067cf97-a95a-4ee2-998d-1ec4f9a02242}&action=view&wd=target%28L11-Closures-Scopes-AsyncProgramming.one%7Cacba4c4f-4b99-403e-ae27-32103aa41f62%2FScope%7Cfd61f517-07da-6141-97cf-aef45e5f747a%2F%29&wdorigin=NavigationUrl
*/  
let y=20;
function solve(){
    let t='CB'
    //console.log(x) <--ReferenceError: Cannot access 'x' before initialization
    let x=10;
    console.log(x,y)
}
// y takes its value from parent global lexical environment
solve();