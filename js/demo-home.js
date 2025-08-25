/* add-money-feature----------------------- */
document
  .getElementById("add-money-btn")
  .addEventListener("click", function (e) {
    e.preventDefault();
    //console.log("add money btn clicked");
    const validPin = 1234;
    const allowedBanks = [
      "DBBL",
      "BRAC",
      "IFIC",
      "Dutch Bangla Bank",
      "Dhaka Bank",
    ];

    const bank = document.getElementById("bank").value.trim();
    const accountNumber = document.getElementById("account-number").value;
    const amount = parseInt(document.getElementById("add-amount").value);
    const pin = parseInt(document.getElementById("pin-number").value);
    const availableBalance = parseInt(
      document.getElementById("available-balance").innerText
    );
    //console.log(bank, accountNumber, amount, pin);

    /*--validation error pin, account-number ------- */
    if (!allowedBanks.includes(bank)) {
      alert("Please select a Bank Name");
      return;
    }

    if (accountNumber.length < 11) {
      alert("Please provide valid Account number!");
      return;
    }

    if (pin !== validPin) {
      alert("Invalied Pin mumber!");
      return;
    }

    /* --------add available-balance----------- */
    const totalNewAvailableBalance = amount + availableBalance;
    document.getElementById("available-balance").innerText =
      totalNewAvailableBalance;

    // ✅ Clear input fields after successful operation
    document.getElementById("bank").value = "Pick a Bank";
    document.getElementById("account-number").value = "";
    document.getElementById("add-amount").value = "";
    document.getElementById("pin-number").value = "";
  });

/*cashout money feature -------------------------------------*/
document
  .getElementById("withdraw-button")
  .addEventListener("click", function (e) {
    e.preventDefault();
    const validPin = 1234;

    const agentNumber = document.getElementById("agent-number").value.trim();
    const amount = parseInt(
      document.getElementById("withdraw-amount").value.trim()
    );
    const pin = parseInt(document.getElementById("pinNumber").value.trim());
    console.log(pin);
    const availableBalance = parseInt(
      document.getElementById("available-balance").innerText.trim()
    );
    //console.log(agentNumber, withdrawAmount, pinNumber);

    /*--validation error pin, account-number ------- */
    if (agentNumber.length < 11) {
      alert("Invalided agent number!");
      return;
    }
    if (isNaN(amount) || amount <= 0) {
      alert("Please enter a valid amount!");
      return;
    }

    if (pin !== validPin) {
      alert("Please valided Pin number!");
      return;
    }

    const totalNewAvailableBalance = availableBalance - amount;
    document.getElementById("available-balance").innerText =
      totalNewAvailableBalance;
    //console.log(totalNewAvailableBalance);

    document.getElementById("agent-number").value = "";
    document.getElementById("withdraw-amount").value = "";
    document.getElementById("pinNumber").value = "";
  });

/**************** toggle feature *********************/
/* add-money-button form on // cash-Out-Form-> off */
document
  .getElementById("add-money-button")
  .addEventListener("click", function () {
    document.getElementById("cash-out-parent").style.display = "none";
    document.getElementById("add-money-parent").style.display = "block";
  });
/* cash-out-button form on // add-Money-form-off */
document
  .getElementById("cash-out-button")
  .addEventListener("click", function () {
    document.getElementById("add-money-parent").style.display = "none";
    document.getElementById("cash-out-parent").style.display = "block";
  });
