function createRow(book) {
  const tr = document.createElement("tr");
  tr.className = "book";
  tr.setAttribute("name", "book");
  tr.dataset.id = book.id;
  tr.dataset.genre = book.genre;
  tr.dataset.available = book.available;
  tr.dataset.rating = book.rating;
  tr.innerHTML = `
    <td>${book.title}</td>
    <td>${book.author}</td>
    <td>${book.year}</td>
    <td>${book.genre}</td>
    <td data-value="${book.rating}">${"★".repeat(Math.round(book.rating))}</td>
  `;
  const tdBtn = document.createElement("td");
  const btn = document.createElement("button");
  btn.className = "take";
  btn.textContent = book.available ? "Взять" : "Выдана";
  btn.disabled = !book.available;
  tdBtn.append(btn);
  tr.append(tdBtn);
  if (book.rating >= 4.7) tr.cells[4].classList.add("top");
  return tr;
}

function renderCatalog(list) {
  const tbody = document.querySelector("#books tbody");
  tbody.replaceChildren(...list.map(createRow));
}

renderCatalog(books);

document.querySelector("h1").textContent = "Библиотека колледжа";
document.querySelector("footer").textContent = new Date().getFullYear();

const authEl = document.getElementById("auth");
authEl.textContent = "Здравствуйте, Анна!";
authEl.insertAdjacentHTML("beforeend", '<a href="#">Выйти</a>');
authEl.textContent = "Здравствуйте, <b>Анна</b>!";
authEl.innerHTML = "Здравствуйте, <b>Анна</b>!";

document.querySelectorAll("th[data-sort]").forEach(th => console.log(th.dataset.sort));

document.querySelectorAll(".take").forEach(btn => {
  btn.title = btn.disabled ? "Книга выдана" : "Взять книгу";
});

const row6El = document.querySelector("tr[data-id='6']");
if (row6El) {
  row6El.dataset.available = "true";
  const btn6El = row6El.querySelector(".take");
  btn6El.disabled = false;
  btn6El.textContent = "Взять";
}

function normalize(obj) {
  const out = {};
  for (const [k, v] of Object.entries(obj)) {
    if (v === "true") out[k] = true;
    else if (v === "false") out[k] = false;
    else if (v !== "" && !isNaN(v)) out[k] = Number(v);
    else out[k] = v;
  }
  return out;
}
if (row6El) console.log(normalize({ ...row6El.dataset }));

document.querySelectorAll("#books tbody tr").forEach(tr => {
  const rating = Number(tr.cells[4]?.textContent.replace(/\D/g, ""));
  if (rating >= 4.5) tr.classList.add("highlight");
});

const loginEl = document.getElementById("login");
loginEl.classList.remove("hidden");
loginEl.classList.add("hidden");

const firstRowEl = document.querySelector("#books tbody tr");
console.log(firstRowEl.classList.contains("highlight"), firstRowEl.className);

document.querySelectorAll("tr[data-available='false']").forEach(tr => tr.style.opacity = "0.5");
document.querySelectorAll("tr[data-available='false']").forEach(tr => tr.style.removeProperty("opacity"));

document.querySelectorAll("#books tbody tr").forEach((tr, i) => {
  if (i % 2 === 0) tr.classList.add("odd");
});
const styleEl = document.createElement("style");
styleEl.textContent = ".odd { background: #f4f4f4 }";
document.head.append(styleEl);

const myListEl2 = document.getElementById("my-list");

const li1 = document.createElement("li");
li1.textContent = "Гиперион";
myListEl2.append(li1);

const li2 = document.createElement("li");
li2.textContent = "Война и мир";
myListEl2.prepend(li2);

const li3 = document.createElement("li");
li3.textContent = "Собачье сердце";
myListEl2.firstElementChild.after(li3);

myListEl2.lastElementChild.remove();

const li4 = document.createElement("li");
li4.textContent = "Солярис";
myListEl2.children[1].replaceWith(li4);

const originalRowEl = document.querySelector("#books tbody tr");
if (originalRowEl) {
  const copyRowEl = originalRowEl.cloneNode(true);
  copyRowEl.dataset.id = "7";
  copyRowEl.cells[0].textContent = "Копия";
  document.querySelector("#books tbody").append(copyRowEl);
}

myListEl2.insertAdjacentHTML("beforebegin", "<li>beforebegin</li>");
myListEl2.insertAdjacentHTML("afterbegin", "<li>afterbegin</li>");
myListEl2.insertAdjacentHTML("beforeend", "<li>beforeend</li>");
myListEl2.insertAdjacentHTML("afterend", "<li>afterend</li>");

renderCatalog(books);
renderCatalog(books.filter(b => b.available));
renderCatalog(books.filter(b => b.genre === "Роман"));
renderCatalog([...books].sort((a, b) => b.year - a.year));
renderCatalog([]);
renderCatalog([{ id: 99, title: "<i>Тест</i>", author: "Автор", year: 2020, genre: "Роман", available: true, rating: 5 }]);

function renderMyBooks(userId) {
  const ul = document.getElementById("my-list");
  ul.replaceChildren();
  const active = loans.filter(l => l.userId === userId && !l.returnedAt);
  for (const loan of active) {
    const book = books.find(b => b.id === loan.bookId);
    if (!book) continue;
    const li = document.createElement("li");
    li.textContent = `${book.title} — взята ${loan.takenAt}`;
    ul.append(li);
  }
}
renderMyBooks(1);
renderMyBooks(2);
renderMyBooks(99);

const h3El = document.createElement("h3");
h3El.textContent = "История";
const historyUlEl = document.createElement("ul");
historyUlEl.id = "history";
myListEl2.after(h3El, historyUlEl);

const returnedLoans = loans.filter(l => l.userId === 1 && l.returnedAt);
for (const loan of returnedLoans) {
  const book = books.find(b => b.id === loan.bookId);
  if (!book) continue;
  const li = document.createElement("li");
  li.textContent = `${book.title} — ${"★".repeat(loan.rating || 0)}`;
  historyUlEl.append(li);
}