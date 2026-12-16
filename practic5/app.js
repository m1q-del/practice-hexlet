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

function showMessage(text) {
  let el = document.getElementById("message");
  if (!el) {
    el = document.createElement("p");
    el.id = "message";
    el.className = "error";
    document.querySelector("main").prepend(el);
  }
  el.textContent = text;
}

function act(fn) {
  try {
    fn();
  } catch (err) {
    showMessage(err.message);
  }
}

function renderAuth() {
  const auth = document.getElementById("auth");
  auth.replaceChildren();
  if (library.currentUser) {
    auth.append(`Здравствуйте, ${library.currentUser.name}! `);
    const btn = document.createElement("button");
    btn.type = "button";
    btn.dataset.action = "logout";
    btn.textContent = "Выйти";
    auth.append(btn);
  } else {
    auth.append("Гость. ");
    const btn = document.createElement("button");
    btn.id = "login-btn";
    btn.type = "button";
    btn.dataset.action = "toggle-login";
    btn.textContent = "Войти";
    auth.append(btn);
  }
}

function renderMyBooks() {
  const ul = document.getElementById("my-list");
  ul.replaceChildren();
  if (!library.currentUser) return;
  for (const loan of library.getActiveLoans(library.currentUser.id)) {
    const book = library.books.find(b => b.id === loan.bookId);
    if (!book) continue;
    const li = document.createElement("li");
    li.dataset.bookId = book.id;
    li.textContent = `${book.title} — взята ${loan.takenAt} `;
    const btn = document.createElement("button");
    btn.type = "button";
    btn.dataset.action = "return";
    btn.dataset.loanId = loan.id;
    btn.textContent = "Вернуть";
    li.append(btn);
    ul.append(li);
  }
}

function renderHistory() {
  let ul = document.getElementById("history");
  if (!ul) {
    const h3 = document.createElement("h3");
    h3.textContent = "История";
    ul = document.createElement("ul");
    ul.id = "history";
    document.getElementById("my-list").after(h3, ul);
  }
  ul.replaceChildren();
  if (!library.currentUser) return;
  for (const loan of library.getHistory(library.currentUser.id)) {
    const book = library.books.find(b => b.id === loan.bookId);
    if (!book) continue;
    const li = document.createElement("li");
    li.textContent = `${book.title} — ${"★".repeat(loan.rating || 0)} `;
    const select = document.createElement("select");
    select.dataset.action = "rate";
    select.dataset.loanId = loan.id;
    for (let r = 1; r <= 5; r++) {
      const opt = document.createElement("option");
      opt.value = r;
      opt.textContent = r;
      if (loan.rating === r) opt.selected = true;
      select.append(opt);
    }
    li.append(select);
    ul.append(li);
  }
}

const library = new Library();

const state = { query: "", genre: "", sortKey: null, sortDir: 1 };

function refresh() {
  renderCatalog(library.find(state));
  renderAuth();
  renderMyBooks();
  renderHistory();
}

window.addEventListener("resize", () => {
  console.log("window.innerWidth:", window.innerWidth);
});

let prevTitle = document.title;
document.addEventListener("visibilitychange", () => {
  if (document.hidden) {
    prevTitle = document.title;
    document.title = "Вернись";
  } else {
    document.title = prevTitle;
  }
});

document.querySelector("#search-form [name='q']").addEventListener("input", e => {
  state.query = e.target.value;
  refresh();
});

document.querySelector("#search-form [name='genre']").addEventListener("change", e => {
  state.genre = e.target.value;
  refresh();
});

document.querySelector("#books thead").addEventListener("click", e => {
  const th = e.target.closest("th[data-sort]");
  if (!th) return;
  const key = th.dataset.sort;
  if (state.sortKey === key) state.sortDir *= -1;
  else { state.sortKey = key; state.sortDir = 1; }
  refresh();
});

document.querySelector("#search-form").addEventListener("submit", e => e.preventDefault());

document.querySelector("#books tbody").addEventListener("click", e => {
  const btn = e.target.closest(".take");
  if (!btn) return;
  const tr = btn.closest("tr");
  const bookId = Number(tr.dataset.id);
  act(() => {
    library.takeBook(bookId);
    refresh();
  });
});

document.getElementById("auth").addEventListener("click", e => {
  const btn = e.target.closest("button");
  if (!btn) return;
  if (btn.dataset.action === "logout") {
    library.logout();
    refresh();
  } else if (btn.dataset.action === "toggle-login") {
    const form = document.getElementById("login");
    const hidden = form.classList.toggle("hidden");
    btn.textContent = hidden ? "Войти" : "Закрыть";
  }
});

document.getElementById("login-form").addEventListener("submit", e => {
  e.preventDefault();
  const data = Object.fromEntries(new FormData(e.target));
  const errorEl = document.getElementById("login-error");
  try {
    library.login(data.login, data.password);
    errorEl.textContent = "";
    e.target.reset();
    document.getElementById("login").classList.add("hidden");
    refresh();
  } catch (err) {
    errorEl.textContent = err.message;
  }
});

document.addEventListener("keydown", e => {
  if (e.key === "Escape") {
    document.getElementById("login").classList.add("hidden");
    const loginBtn = document.getElementById("login-btn");
    if (loginBtn) loginBtn.textContent = "Войти";
  }
});

document.getElementById("add-form").addEventListener("submit", e => {
  e.preventDefault();
  const data = Object.fromEntries(new FormData(e.target));
  const errorEl = document.getElementById("add-error");
  try {
    library.addBook(data);
    errorEl.textContent = "";
    e.target.reset();
    refresh();
  } catch (err) {
    errorEl.textContent = err.message;
  }
});

document.addEventListener("click", e => {
  const btn = e.target.closest("button[data-action='return']");
  if (!btn) return;
  act(() => {
    library.returnBook(Number(btn.dataset.loanId));
    refresh();
  });
});

document.addEventListener("change", e => {
  const select = e.target.closest("select[data-action='rate']");
  if (!select) return;
  act(() => {
    library.rateLoan(Number(select.dataset.loanId), select.value);
    refresh();
  });
});

async function init() {
  try {
    await library.load();
    refresh();
  } catch (err) {
    showMessage("Не удалось загрузить данные: " + err.message);
  }
}

init();