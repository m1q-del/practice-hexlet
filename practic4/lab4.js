document.body.addEventListener("click", () => console.log("BODY"));
document.querySelector("table#books").addEventListener("click", () => console.log("books"));
document.querySelector("#books tbody").addEventListener("click", () => console.log("TBODY"));

const catalogEl = document.getElementById("catalog");
catalogEl.addEventListener("click", () => console.log("catalog"));
catalogEl.addEventListener("click", () => console.log("catalog capture"), true);

document.querySelector("#books tbody").addEventListener("click", e => {
  e.stopPropagation();
});

document.addEventListener("click", e => {
  console.log(e.type, e.target.tagName, e.clientX, e.clientY);
});