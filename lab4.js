const addFormEl = document.getElementById("add-form");
addFormEl.addEventListener("submit", e => {
  e.preventDefault();
  const data = Object.fromEntries(new FormData(addFormEl));
  const year = Number(data.year);
  const genres = ["Роман", "Фантастика", "Повесть"];
  if (!Number.isInteger(year)) {
    alert("Год должен быть целым числом");
    return;
  }
  if (!genres.includes(data.genre)) {
    alert("Неверный жанр");
    return;
  }
  books.push({
    id: Math.max(...books.map(b => b.id)) + 1,
    title: data.title,
    author: data.author,
    year,
    genre: data.genre,
    available: true,
    rating: 0
  });
  addFormEl.reset();
  refresh();
});

const outerEl = document.createElement("div");
outerEl.id = "outer";
outerEl.style.padding = "20px";
outerEl.style.background = "#eee";
const innerEl = document.createElement("div");
innerEl.id = "inner";
innerEl.textContent = "inner";
innerEl.style.padding = "20px";
innerEl.style.background = "#ccc";
outerEl.append(innerEl);
document.body.append(outerEl);

outerEl.addEventListener("click", () => console.log("outer capture"), true);
outerEl.addEventListener("click", () => console.log("outer bubble"));
innerEl.addEventListener("click", () => console.log("inner bubble"));

const stopBtn = document.createElement("button");
stopBtn.id = "stop-btn";
stopBtn.textContent = "Stop";
outerEl.append(stopBtn);
stopBtn.addEventListener("click", e => {
  e.stopPropagation();
  console.log("stop");
});

document.querySelector("#books tbody").addEventListener("click", e => {
  const btn = e.target.closest(".take");
  if (!btn) return;
  const tr = btn.closest("tr");
  console.log("clicked button in row", tr.dataset.id);
});

document.addEventListener("click", e => {
  console.log(e.type, e.target.tagName, e.clientX, e.clientY);
});