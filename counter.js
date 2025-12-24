function createCounter(min, max) {
  let count = 0; // closure variable

  const countDisplay = document.querySelector("#count");
  const message = document.querySelector("#message");
  const incBtn = document.querySelector("#increment");
  const decBtn = document.querySelector("#decrement");

  function render() {
    countDisplay.textContent = count;
  }

  function increment() {
    if (count < max) {
      count++;
      message.textContent = "";
    } else {
      message.textContent = "Max limit reached!";
    }
    render();
  }
  function decrement() {
    if (count > min) {
      count--;
      message.textContent = "";
    } else {
      message.textContent = "Min limit reached!";
    }
    render();
  }

  incBtn.addEventListener("click", increment);
  decBtn.addEventListener("click", decrement);

  render();
}

createCounter(-100, 100);
