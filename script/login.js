console.log("login functionality coming");

// <<<<<<<<<<<<<<<<<<<<<<<<<<<<------------------******------------------>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>
document.getElementById('login-btn').addEventListener('click',function(){
    console.log('login button clicked');
    //get the mobile numbert input
    const numberInput = document.getElementById('input-number');
    const contactNumber = numberInput.value;
    console.log(contactNumber);

    //get the pin input
        const inputPin = document.getElementById('input-pin')
        const pin = inputPin.value;
        console.log(pin);

    //match them

    // true::>>>alert> homepage

     if(contactNumber == "01972126320" && pin == "4625"){
        alert("Login successful");

        window.location.assign("home.html");
     }
    
    
    // false::>>>alert> return
    else{
        alert("Login failed");
        return;
    }

})
// <<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<------------------------------------>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>