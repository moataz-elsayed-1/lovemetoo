const questionContainer = document.querySelector(".question-container");
const resultContainer = document.querySelector(".result-container");
const gifResult = document.querySelector(".gif-result");
const heartLoader = document.querySelector(".cssload-main");
const yesBtn = document.querySelector(".js-yes-btn");
const noBtn = document.querySelector(".js-no-btn");


noBtn.addEventListener("mouseover", moveNoBtn);
noBtn.addEventListener("touchstart", moveNoBtn);

function moveNoBtn() {
  const btnRect = noBtn.getBoundingClientRect();
  const btnW = btnRect.width;
  const btnH = btnRect.height;

  const maxX = window.innerWidth - btnW - 10;
  const maxY = window.innerHeight - btnH - 10;

  const newX = Math.floor(Math.random() * maxX);
  const newY = Math.floor(Math.random() * maxY);

  noBtn.style.position = "fixed";
  noBtn.style.left = `${newX}px`;
  noBtn.style.top = `${newY}px`;
  noBtn.style.zIndex = "9999";
  noBtn.style.margin = "0";
}

yesBtn.addEventListener("click", () => {
  questionContainer.style.display = "none";

  heartLoader.style.display = "flex";
  setTimeout(() => {
    heartLoader.style.display = "none";

    resultContainer.style.display = "flex";

    if (gifResult && typeof gifResult.play === "function") {
      gifResult.play();
    }
  }, 3000);
});
