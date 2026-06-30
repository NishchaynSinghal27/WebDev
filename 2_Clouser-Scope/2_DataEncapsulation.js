//Create a function secureBankAccount that initialise a private balance and allows deposit and withdrawl
let secureBankAccount=function(){
    let amount=0;
    function deposit(num){
        amount=amount+num
        // return `After Deposit:₹${amount}`
        return amount;
    }
    function withdrawl(num){
        amount=amount-num;
        // return `After Deposit:₹${amount}`
        return amount
    }
    function checkBalance(){
        return amount;
    }
    return{ 
        checkBalance,withdrawl,deposit
    }
}
let account=secureBankAccount();

console.log(account.deposit(10))