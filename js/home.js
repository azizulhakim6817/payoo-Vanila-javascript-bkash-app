const validPin = 1234;
const allowedBanks = [
  "DBBL",
  "BRAC",
  "IFIC",
  "Dutch Bangla Bank",
  "Dhaka Bank",
];

const transactionData = [];

//! function to get input values Number-----------------
function getInputValueNumber(id) {
  const inputField = document.getElementById(id);
  const inputFieldValue = inputField.value;
  const inputFieldValueNumber = parseInt(inputFieldValue);
  return inputFieldValueNumber;
}
//! function to get input values string------------------
function getInputValueString(id) {
  const inputField = document.getElementById(id);
  const inputFieldValue = inputField.value;
  return inputFieldValue;
}

//! function to get innerText----------------
function getInnerText(id) {
  const element = document.getElementById(id);
  const elementValue = element.innerText;
  const elementValueNumber = parseInt(elementValue);
  return elementValueNumber;
}

//! function to get set InnerText-------------
function setInnerText(value) {
  const availableBalanceElement = document.getElementById("available-balance");
  availableBalanceElement.innerText = value;
  return availableBalanceElement;
}
//! function to handleToggle-----------------------
function handleToggle(id) {
  const forms = document.getElementsByClassName("form");
  console.log(forms);
  for (const form of forms) {
    form.style.display = "none";
  }
  document.getElementById(id).style.display = "block";
}
//! functon to toggle buttons (Active) color---------------------------
function handleButtonToggle(id) {
  const formBnt = document.getElementsByClassName("form-btn");
  for (const btn of formBnt) {
    btn.classList.remove("border-[#0874f2P]", "bg-[#0874f20d]");
    btn.classList.add("border-[#0808081a]", "bg-white");
  }
  document
    .getElementById(id)
    .classList.remove("border-[#0808081a]", "bg-white");
  document
    .getElementById(id)
    .classList.add("border-[#0874f2]", "bg-[#0874f20d]");
}

//* 🔐 Add-money-feature-------------------------------------------------------- */
document
  .getElementById("add-money-btn")
  .addEventListener("click", function (e) {
    e.preventDefault();
    //console.log("add money btn clicked");

    const bank = getInputValueString("bank");
    const accountNumber = getInputValueNumber("account-number");
    const amount = getInputValueNumber("add-amount");
    const pin = getInputValueNumber("pin-number");
    const availableBalance = getInnerText("available-balance");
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
      alert("Invalid Pin mumber!");
      return;
    }

    /* --------add available-balance----------- */
    const totalNewAvailableBalance = amount + availableBalance;
    setInnerText(totalNewAvailableBalance);

    /*transation data----*/
    const data = {
      name: "Add Money",
      data: new Date().toLocaleTimeString(),
    };
    transactionData.push(data);
    console.log(transactionData);

    // ✅ Clear input fields after successful operation
    document.getElementById("bank").value = "Pick a Bank";
    document.getElementById("account-number").value = "";
    document.getElementById("add-amount").value = "";
    document.getElementById("pin-number").value = "";
  });

//* 🔐 Cashout money feature -------------------------------------*/
document
  .getElementById("withdraw-button")
  .addEventListener("click", function (e) {
    e.preventDefault();
    const validPin = 1234;

    const agentNumber = getInputValueString("agent-number");
    const amount = getInputValueNumber("withdraw-amount");
    const pin = getInputValueNumber("pinNumber");
    const availableBalance = getInnerText("available-balance");

    /*--validation error pin, account-number -- */
    if (agentNumber.length < 11) {
      alert("Invalided agent number!");
      return;
    }
    if (isNaN(amount) || amount <= 0 || amount > availableBalance) {
      alert("Invalid Account");
    }

    if (pin !== validPin) {
      alert("Please valid Pin number!");
      return;
    }

    const totalNewAvailableBalance = availableBalance - amount;
    setInnerText(totalNewAvailableBalance);
    /*transation data-- */
    const data = {
      name: "Cash Out",
      data: new Date().toLocaleTimeString(),
    };
    transactionData.push(data);

    document.getElementById("agent-number").value = "";
    document.getElementById("withdraw-amount").value = "";
    document.getElementById("pinNumber").value = "";
  });

//* 🔐=Tarnsationi feature -------------------------------------*/
document
  .getElementById("transactions-button")
  .addEventListener("click", function () {
    const transationContainer = document.getElementById(
      "transaction-container"
    );
    transationContainer.innerHTML = "";

    for (const data of transactionData) {
      const div = document.createElement("div");
      div.innerHTML = `
       <div
          class="flex justify-between gap-3 p-4 my-2 items-center bg-[#ffffff] border-[#0808081a] rounded-xl shadow-sm"
        >
          <div class="flex gap-3">
            <div
              class="w-10 h-10 rounded-full bg-[#0808080d] flex justify-center items-center"
            >
              <img src="./assets/wallet1.png" alt="" />
            </div>
            <div>
              <h3 class="text-[18px] font-bold text-[#080808b3]">
                ${data.name}
              </h3>
              <p class="text-xs text-[#080808b3]">${data.data}</p>
            </div>
          </div>
          <i class="fa-solid fa-ellipsis-vertical"></i>
        </div>
      `;
      transationContainer.appendChild(div);
    }
  });
/**************** toggle feature *********************/
/* add-money-button form----*/
document
  .getElementById("add-money-button")
  .addEventListener("click", function () {
    handleToggle("add-money-parent");
    handleButtonToggle("add-money-button");
  });
/* cash-out-button form */
document
  .getElementById("cash-out-button")
  .addEventListener("click", function () {
    handleToggle("cash-out-parent");
    handleButtonToggle("cash-out-button");
  });

/* transfer-button form -------------*/
document
  .getElementById("transfer-button")
  .addEventListener("click", function () {
    handleToggle("transfer-money-parent");
    handleButtonToggle("transfer-button");
  });

/* get-bonus-button form -------------*/
document
  .getElementById("get-bonus-button")
  .addEventListener("click", function () {
    handleToggle("get-bonus-parent");
    handleButtonToggle("get-bonus-button");
  });

/* pay-bill-button form -------------*/
document
  .getElementById("pay-bill-button")
  .addEventListener("click", function () {
    handleToggle("pay-bill-parent");
    handleButtonToggle("pay-bill-button");
  });

/* transactions-button form -------------*/
document
  .getElementById("transactions-button")
  .addEventListener("click", function () {
    handleToggle("transactions-parent");
    handleButtonToggle("transactions-button");
  });
