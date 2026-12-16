function createRow(book) {
  const tr = document.createElement("tr");
  tr.className = "book";
  tr.dataset.id = book.id;
  tr.dataset.genre = book.genre;
  tr.dataset.available = book.available;
  tr.dataset.rating = book.rating;

  const tdTitle = document.createElement("td");
  tdTitle.className = "title";
  tdTitle.textContent = book.title;
  tr.append(tdTitle);

  const tdAuthor = document.createElement("td");
  tdAuthor.className = "author";
  tdAuthor.textContent = book.author;
  tr.append(tdAuthor);

  const tdYear = document.createElement("td");
  tdYear.className = "year";
  tdYear.textContent = book.year;
  tr.append(tdYear);

  const tdGenre = document.createElement("td");
  tdGenre.className = "genre";
  tdGenre.textContent = book.genre;
  tr.append(tdGenre);

  const tdRating = document.createElement("td");
  tdRating.className = "rating";
  tdRating.dataset.value = book.rating;
  tdRating.textContent = "★".repeat(Math.round(book.rating));
  if (book.rating >= 4.7) tdRating.classList.add("top");
  tr.append(tdRating);

  const tdBtn = document.createElement("td");
  const btn = document.createElement("button");
  btn.className = "take";
  btn.type = "button";
  btn.textContent = book.available ? "Взять" : "Выдана";
  btn.disabled = !book.available;
  tdBtn.append(btn);
  tr.append(tdBtn);

  return tr;
}

function renderCatalog(list) {
  const tbody = document.querySelector("#books tbody");
  tbody.replaceChildren(...list.map(createRow));
}

renderCatalog(books);

document.querySelector("h1").textContent = "Библиотека колледжа";
document.getElementById("year").textContent = new Date().getFullYear();

const authEl = document.getElementById("auth");
authEl.textContent = "Здравствуйте, Анна!";
authEl.insertAdjacentHTML("beforeend", '<a href="#">Выйти</a>');

authEl.textContent = "Здравствуйте, <b>Анна</b>!";
authEl.insertAdjacentHTML("beforeend", '<a href="#">Выйти</a>');
// вариант 1 textcontent теги не разбираются на странице видно буквально
// чужой текст не может превратиться в разметку или скрипт

authEl.innerHTML = "Здравствуйте, <b>Анна</b>!";
authEl.insertAdjacentHTML("beforeend", '<a href="#">Выйти</a>');
// вариант 2 innerHTML теги разбираются анна становится выделенна жирным
// тег b на странице не виден это опасно для чужого текста можно
// вставить script или img onerror и выполнить код

document.querySelectorAll("th[data-sort]").forEach(th => console.log("data-sort:", th.dataset.sort));

document.querySelectorAll(".take").forEach(btn => {
  btn.title = btn.disabled ? "Книга выдана" : "Взять книгу";
});

const row6 = document.querySelector("tr[data-id='6']");
if (row6) {
  row6.dataset.available = "true";
  const btn6 = row6.querySelector(".take");
  btn6.disabled = false;
  btn6.textContent = "Взять";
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
if (row6) console.log("normalized row6 dataset:", normalize({ ...row6.dataset }));

document.querySelectorAll("#books tbody tr").forEach(tr => {
  const tdRating = tr.cells[4];
  const rating = tdRating.dataset.value !== undefined
    ? Number(tdRating.dataset.value)
    : Number(tdRating.textContent);
  if (rating >= 4.5) tr.classList.add("highlight");
});

const loginEl = document.getElementById("login");
loginEl.classList.remove("hidden");
loginEl.classList.add("hidden");

const firstRow = document.querySelector("#books tbody tr");
console.log("first row has highlight:", firstRow.classList.contains("highlight"));
console.log("first row className:", firstRow.className);

document.querySelectorAll("tr[data-available='false']").forEach(tr => {
  tr.style.opacity = "0.5";
});
document.querySelectorAll("tr[data-available='false']").forEach(tr => {
  tr.style.removeProperty("opacity");
});

document.querySelectorAll("#books tbody tr").forEach((tr, i) => {
  if (i % 2 === 0) tr.classList.add("odd");
});
const styleEl = document.createElement("style");
styleEl.textContent = ".odd { background: #f4f4f4 }";
document.head.append(styleEl);

const myList = document.getElementById("my-list");

const li1 = document.createElement("li");
li1.textContent = "Гиперион";
myList.append(li1);

const li2 = document.createElement("li");
li2.textContent = "Война и мир";
myList.prepend(li2);

const li3 = document.createElement("li");
li3.textContent = "Собачье сердце";
myList.firstElementChild.after(li3);

myList.lastElementChild.remove();

const li4 = document.createElement("li");
li4.textContent = "Солярис";
myList.children[1].replaceWith(li4);

const originalRow = document.querySelector("#books tbody tr");
if (originalRow) {
  const copyRow = originalRow.cloneNode(true);
  copyRow.dataset.id = "7";
  copyRow.cells[0].textContent = "Копия";
  document.querySelector("#books tbody").append(copyRow);
}

myList.insertAdjacentHTML("beforebegin", "<li>beforebegin</li>");
myList.insertAdjacentHTML("afterbegin", "<li>afterbegin</li>");
myList.insertAdjacentHTML("beforeend", "<li>beforeend</li>");
myList.insertAdjacentHTML("afterend", "<li>afterend</li>");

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
    li.dataset.bookId = book.id;
    li.textContent = `${book.title} — взята ${loan.takenAt}`;
    ul.append(li);
  }
}
renderMyBooks(1);
renderMyBooks(2);
renderMyBooks(99);

const h3 = document.createElement("h3");
h3.textContent = "История";
const historyUl = document.createElement("ul");
historyUl.id = "history";
myList.after(h3, historyUl);

const returnedLoans = loans.filter(l => l.userId === 1 && l.returnedAt);
for (const loan of returnedLoans) {
  const book = books.find(b => b.id === loan.bookId);
  if (!book) continue;
  const li = document.createElement("li");
  li.textContent = `${book.title} — ${"★".repeat(loan.rating || 0)}`;
  historyUl.append(li);
}