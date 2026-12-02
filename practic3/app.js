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

document.querySelector("#q").addEventListener("input", e => {
  state.query = e.target.value;
  refresh();
});

document.querySelector("#genre").addEventListener("change", e => {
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

document.querySelector("#books tbody").addEventListener("click", e => {
  const btn = e.target.closest(".take");
  if (!btn) return;
  const tr = btn.closest("tr");
  take(Number(tr.dataset.id));
});

function take(bookId) {
  try {
    library.takeBook(bookId);
    refresh();
    renderMyBooks(library.currentUser.id);
  } catch (err) {
    alert(err.message);
  }
}

document.getElementById("login-btn").addEventListener("click", () => {
  const form = document.getElementById("login");
  const hidden = form.classList.toggle("hidden");
  document.getElementById("login-btn").textContent = hidden ? "Войти" : "Закрыть";
});

document.addEventListener("keydown", e => {
  if (e.key === "Escape") document.getElementById("login").classList.add("hidden");
});

document.getElementById("login").addEventListener("submit", e => {
  e.preventDefault();
  const data = Object.fromEntries(new FormData(e.target));
  const user = library.users.find(u => u.login === data.login && u.password === data.password);
  if (!user) {
    alert("Неверный логин или пароль");
    return;
  }
  library.currentUser = user;
  e.target.classList.add("hidden");
  document.getElementById("login-btn").textContent = "Войти";
  renderMyBooks(user.id);
});

library.currentUser = users[0];
renderMyBooks(library.currentUser.id);
refresh();