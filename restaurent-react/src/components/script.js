const buttons = document.querySelectorAll(".order-btn");

buttons.forEach(button => {
  button.addEventListener("click", () => {
    alert("Your dish has been added to the order!");
  });
});