let numberList = document.querySelector('.numberList');

for (let i = 1; i <= 100; i++) { // 1 se start karna better hai
    let str = '';
    
    // String concatenation automatically 15 ke liye 'FIZZBUZZ' bana degi
    if (i % 3 == 0) str += 'FIZZ';
    if (i % 5 == 0) str += 'BUZZ';

    let x = (str == '') ? i : str;

    // Sirf appendChild use karein, ye zyada efficient hai
    let li = document.createElement('li');
    li.innerText = x;
    numberList.appendChild(li);

    //OR
    numberList.innerHTML+=`<li class="movie">${x}</li>`
}