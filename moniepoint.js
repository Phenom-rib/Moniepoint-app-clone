const deposit = document.querySelector("#add-money-btn");
const transfer = document.querySelector("#transfer-btn");
const balance = document.querySelector("#balance");
const moneyIn = document.querySelector("#money-in");
const moneyOut = document.querySelector("#money-out");

const clearLocalStorage = document.querySelector("#clear");

let amt = Number(localStorage.getItem("balance") || 0);
let money_out = Number(localStorage.getItem("moneyOut") || 0);
let money_in = Number(localStorage.getItem("moneyIn") || 0);

const transacHist = JSON.parse(localStorage.getItem("history")) || [];

deposit.addEventListener("click", function () {
  const depositAmt = Number(prompt("How much you want to deposit"));
  amt += depositAmt;
  localStorage.setItem("balance", amt);
  money_in += depositAmt;
  balance.textContent = amt.toLocaleString();
  moneyIn.textContent = money_in.toLocaleString();
  localStorage.setItem("moneyIn", money_in);
  transacHist.push({
    title: "Deposit",
    sender: "Self-funding",
    amount: depositAmt,
    date: new Date().toString().split(" GMT")[0],
  });

  localStorage.setItem("history", JSON.stringify(transacHist));
});

transfer.addEventListener("click", function () {
  const acctNum = prompt("Enter the account number you want to transfer to");
  const transferAmt = Number(prompt("How much do you want to transfer"));
  if (transferAmt > amt) {
    alert("Insufficient fund, check your account balance");

    return false;
  }
  amt -= transferAmt;
  balance.textContent = amt.toLocaleString();
  money_out += transferAmt;
  moneyOut.textContent = money_out;
  localStorage.setItem("balance", amt);
  localStorage.setItem("moneyOut", money_out);
  transacHist.push({
    title: "Transfer",
    destination: acctNum,
    amount: transferAmt,
    date: new Date().toString().split(" GMT")[0],
  });
  localStorage.setItem("history", JSON.stringify(transacHist));
});

window.addEventListener("DOMContentLoaded", function () {
  let storedBalance = localStorage.getItem("balance");
  balance.textContent = storedBalance.toLocaleString() || 0.0;

  let storedMoneyIn = localStorage.getItem("moneyIn");
  moneyIn.textContent = storedMoneyIn.toLocaleString() || 0.0;

  let storedMoneyOut = localStorage.getItem("moneyOut");
  moneyOut.textContent = storedMoneyOut.toLocaleString() || 0.0;
});

clearLocalStorage.addEventListener("click", function () {
  localStorage.clear();
});
