const body = document.body;
const image = document.querySelector("#landing-image");
const buttons = document.querySelectorAll(".lang-btn");

function setLanguage(lang) {
  const isEnglish = lang === "en";
  body.dataset.lang = lang;
  document.documentElement.lang = isEnglish ? "en" : "zh-CN";
  image.src = isEnglish ? image.dataset.enSrc : image.dataset.zhSrc;
  image.alt = isEnglish ? image.dataset.enAlt : image.dataset.zhAlt;

  buttons.forEach((button) => {
    const isActive = button.dataset.lang === lang;
    button.classList.toggle("is-active", isActive);
    button.setAttribute("aria-pressed", String(isActive));
  });
}

buttons.forEach((button) => {
  button.addEventListener("click", () => {
    setLanguage(button.dataset.lang);
  });
});

setLanguage(body.dataset.lang || "en");
