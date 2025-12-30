const bodyS = document.querySelector("body");

bodyS.addEventListener("mousemove", (e) => {
  const xPos = e.offsetX;
  const yPos = e.offsetY;

  const spanCreate = document.createElement("span");
  spanCreate.style.left = xPos + "px";
  spanCreate.style.top = yPos + "px";
  const size = Math.random() * 100;
  spanCreate.style.width = size + "px";
  spanCreate.style.height = size + "px";

  bodyS.appendChild(spanCreate);

  setTimeout(() => {
    spanCreate.remove();
  }, 3000);
});
