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
  btn.addEventListener("click", () => take(book.id));
  tdBtn.append(btn);
  tr.append(tdBtn);

  return tr;
}

function renderCatalog(list) {
  const tbody = document.querySelector("#books tbody");
  tbody.replaceChildren(...list.map(createRow));
}

function renderMyBooks(userId) {
  const ul = document.getElementById("my-list");
  ul.replaceChildren();
  for (const loan of library.getActiveLoans(userId)) {
    const book = library.books.find(b => b.id === loan.bookId);
    if (!book) continue;
    const li = document.createElement("li");
    li.dataset.bookId = book.id;
    li.textContent = `${book.title} — взята ${loan.takenAt}`;
    ul.append(li);
  }
}

const library = new Library({ books, users, loans });

const state = { query: "", genre: "", sortKey: null, sortDir: 1 };

function refresh() {
  renderCatalog(library.find(state));
}

document.querySelector("#search-form [name='q']").addEventListener("input", e => {
  state.query = e.target.value;
  refresh();
});

document.querySelector("#search-form [name='genre']").addEventListener("change", e => {
  state.genre = e.target.value;
  refresh();
});

document.querySelectorAll("th[data-sort]").forEach(th => {
  th.addEventListener("click", () => {
    const key = th.dataset.sort;
    if (state.sortKey === key) state.sortDir *= -1;
    else { state.sortKey = key; state.sortDir = 1; }
    refresh();
  });
});

document.querySelector("#search-form").addEventListener("submit", e => e.preventDefault());

function take(bookId) {
  try {
    library.takeBook(bookId);
    refresh();
    renderMyBooks(library.currentUser.id);
  } catch (err) {
    alert(err.message);
  }
}

library.currentUser = users[0];
renderMyBooks(library.currentUser.id);
refresh();