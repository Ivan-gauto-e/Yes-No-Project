const URL = "https://yesno.wtf/api";

const GIF = document.getElementById("gif");
const TEXT = document.getElementById("text");

async function getData() {
  try {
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
