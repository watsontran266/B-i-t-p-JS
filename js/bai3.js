document.getElementById("btn").onclick = function () {
  const usd = Number(document.getElementById("input-money").value);
  const resultMoney = document.getElementById("result-money");

  if (document.getElementById("input-money").value.trim() === "") {
    errorMoney.innerText = "Vui lòng nhập số tiền USD.";

    return;
  }

  const vnd = usd * 23500;

  resultMoney.innerText =
    "Số tiền sau quy đổi là: " + vnd.toLocaleString("vi-VN") + " VND";
};
