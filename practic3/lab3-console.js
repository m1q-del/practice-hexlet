const tbodyEl = document.querySelector("#books tbody");

tbodyEl.prepend(tbodyEl.lastElementChild);

const rows = [...tbodyEl.children];
rows.sort((a, b) =>
  a.cells[0].textContent.trim().localeCompare(b.cells[0].textContent.trim(), "ru")
);
tbodyEl.replaceChildren(...rows);

const tpl = document.createElement("template");
tpl.innerHTML = '<li class="my-book"></li>';
document.body.append(tpl);

const myListEl = document.getElementById("my-list");
for (const title of ["Гиперион", "Солярис"]) {
  const clone = tpl.content.cloneNode(true);
  clone.querySelector("li").textContent = title;
  myListEl.append(clone);
}

const loginBtn = document.getElementById("login-btn");
loginBtn.addEventListener("click", () => {
  const form = document.getElementById("login");
  const hidden = form.classList.toggle("hidden");
  loginBtn.textContent = hidden ? "Войти" : "Закрыть";
});

document.addEventListener("keydown", e => {
  if (e.key === "Escape") {
    document.getElementById("login").classList.add("hidden");
    const btn = document.getElementById("login-btn");
    if (btn) btn.textContent = "Войти";
  }
});

const h1El = document.querySelector("h1");
const handler1 = () => console.log("handler 1");
const handler2 = () => console.log("handler 2");
h1El.addEventListener("click", handler1);
h1El.addEventListener("click", handler2);
h1El.removeEventListener("click", handler1);

document.addEventListener("click", e => {
  console.log(e.type, e.target.tagName, e.clientX, e.clientY);
});