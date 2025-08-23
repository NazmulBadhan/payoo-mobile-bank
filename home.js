const validPin = 1234;

// add money
document.getElementById("add-money-btn").addEventListener('click', function(event) {
    event.preventDefault();
    
    const bankName = document.getElementById("bank-name").value;
    const accountNumber = document.getElementById("account-number").value;
    const addAmount = parseInt(document.getElementById("add-amount").value);
    const pinNumber = parseInt(document.getElementById("pin-number").value);
    const availableBalance = parseInt(document.getElementById("available-balance").innerText);

    if (accountNumber.length !== 11) {
        alert("Please provide valid account number");
        return;
    }

    // if (typeof addAmount !== 'number') {
    //     alert("Please provide number");
    //     return;
    // }

    if (pinNumber !== validPin) {
        alert("Please provide valid pin number");
        return;
    }

    const newBalance = addAmount + availableBalance;
    document.getElementById("available-balance").innerText = newBalance;

    console.log(bankName, accountNumber, addAmount, pinNumber, availableBalance);
});


// cash out
document.getElementById("withdraw-btn").addEventListener("click", function(e) {
    e.preventDefault();
    const agentNumber = document.getElementById("agent-number").value;
    const withdrawAmount = parseInt(document.getElementById("withdraw-amount").value);
    const cashOutPin = parseInt(document.getElementById("cash-out-pin").value);
    const availableBalance = parseInt(document.getElementById("available-balance").innerText);

    if (agentNumber.length !== 11) {
        alert("Please provide valid agent number");
        return;
    }

    if (cashOutPin !== validPin) {
        alert("Please provide valid pin number");
        return;
    }

    const remainingBalance = availableBalance - withdrawAmount;
    document.getElementById("available-balance").innerText = remainingBalance;
})


// toggling feature
document.getElementById("add-money-card-btn").addEventListener("click", function() {
    document.getElementById("cash-out").style.display = "none";
    document.getElementById("add-money").style.display = "block";
});

document.getElementById("cash-out-card-btn").addEventListener("click", function() {
    document.getElementById("add-money").style.display = "none";
    document.getElementById("cash-out").style.display = "block";
})
