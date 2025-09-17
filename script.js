const BASE_URL = "https://yesno.wtf/api";

const GIF = document.getElementById("gif");
const TEXT = document.getElementById("text");
const BUTTON = document.getElementById("randomButton");
const YES_BUTTON = document.getElementById("yesButton");
const MAYBE_BUTTON = document.getElementById("maybeButton");
const NO_BUTTON = document.getElementById("noButton");

async function getData(forceValue) {
  try {
    const URL = forceValue ? `${BASE_URL}?force=${forceValue}` : BASE_URL;
    const response = await fetch(URL);
    const data = await response.json();

    GIF.src = data.image;
    TEXT.textContent = data.answer.toUpperCase();
    console.log(data);
  } catch (error) {
    console.error("No se obtienen datos:", error);
  }
}
getData();

BUTTON.addEventListener("click", getData);

YES_BUTTON.addEventListener("click", () => {
  getData("yes");
});

NO_BUTTON.addEventListener("click", () => {
  getData("no");
});

MAYBE_BUTTON.addEventListener("click", () => {
  getData("maybe");
});
