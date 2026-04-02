let historyList = document.querySelector("#hist-list");

historyList.innerHTML = "";
const history = JSON.parse(localStorage.getItem("history")) || [];
window.addEventListener("DOMContentLoaded", function () {
  console.log(history);

  if (history.length == 0) {
    const historyLi = document.createElement("div");
    historyLi.classList.add("noTransaction");
    historyLi.innerHTML = `
    <p>No transaction made yet</p>`;
    historyList.appendChild(historyLi);

    console.log(historyLi);
  }

  history.forEach(function (hist, id) {
    const historyLi = document.createElement("li");
    historyLi.classList.add("historyli");
    historyLi.innerHTML = `
        <p>${hist.title}</p>
        <p>${hist.sender || hist.destination}</p>
        <p>${hist.amount}</p>
        <p>${hist.date}</p>
        `;
    if (hist.title == "Deposit") {
      historyLi.classList.add("green");
    } else {
      historyLi.classList.add("red");
    }

    historyList.appendChild(historyLi);
  });
});
