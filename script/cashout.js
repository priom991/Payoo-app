//<<<<<<<<<<<<<<<<<done with a function machine>>>>>>>>>>>>>>>>>>


document.getElementById('cashout-btn').addEventListener('click',function(){
         
    //1- get the agent number & validate
    const cashoutNumber = getValueFromInput("cashout-number");
    
    //2- get the amount validate, convert to Number
    const cashoutAmount =getValueFromInput("cashout-amount");

    //3- get the Current Balance validate convert to Number
    const balanceElement = document.getElementById("balance");
    const balance = balanceElement.innerText;
    console.log(balance);

    //4- Calculate new Balance
    const newBalance = Number(balance)- Number(cashoutAmount);
    console.log(newBalance);

    if(newBalance<0){
        alert("Invalid amount.");
        return;
    }

    //5- Get the pin and verify
    const pin = getValueFromInput("cashout-pin");
    if(pin === "4625"){
        alert("Login successful!");
        balanceElement.innerText = newBalance;
    }
    else{
 alert("Invalid pin.");
        return;
    }
})



// this process is too much long>>>>>>>>>>>>>>>>>>>>>>>>>>>

// document.getElementById('cashout-btn').addEventListener('click',function(){
   
// //1- get the agent number & validate
// const cashoutNumberInput =document.getElementById("cashout-number");
// const cashoutNumber = cashoutNumberInput.value;
// console.log(cashoutNumber);

// if(cashoutNumber != "01972126320"){
//     alert("Invalid agent number.");
// }

// //2- get the amount validate, convert to Number
// const cashoutAmountInput = document.getElementById('cashout-amount');
// const cashoutAmount = cashoutAmountInput.value;
// console.log(cashoutAmount);

// //3- get the Current Balance validate convert to Number
// const balanceElement = document.getElementById("balance");
// const balance = balanceElement.innerText;
// console.log(balance);

// //4- Calculate new Balance
// const newBalance = Number(balance) - Number(cashoutAmount);

// if(newBalance<0){
//     alert("Invalid amount");
//     return;
// }

// //5- Get the pin and verify
// const cashoutPinInput = document.getElementById("cashout-pin");
// const pin = cashoutPinInput.value;

// if(pin === "4625"){
//     //5-1 true: show an alert > set Balance
// alert("Cashout successful!");
// console.log("New Balance:",newBalance);
// balanceElement.innerText = newBalance;
// }
// else{
// //5-2 true:: show anerror alert > return
// alert("Invalid pin.");
// return;
// }



// });