/* Lgoing form--------- */
document.getElementById("loginButton").addEventListener("click", function (e) {
  e.preventDefault();
  const mobileNumber = 12345678901;
  const pinNumber = 1234;
  //function to get number
  function getInputValueNumber(id) {
    const inputField = document.getElementById(id);
    const inputFieldValue = parseInt(inputField.value.trim());
    return inputFieldValue;
  }

  const mobileNumberValue = parseInt(getInputValueNumber("mobile-number"));
  const pinNumberValue = getInputValueNumber("pin-number");

  if (mobileNumber === mobileNumberValue && pinNumber === pinNumberValue) {
    window.location.href = "./home.html";
  } else {
    alert("Invalid credentials!");
  }
});
