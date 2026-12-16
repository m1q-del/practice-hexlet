function getBookRows() {
  return [...document.querySelectorAll("tr.book")];
}

function getRowByBookId(id) {
  return document.querySelector(`tr.book[data-id="${id}"]`);
}

function getAvailableTitles() {
  return getBookRows()
    .filter(r => r.dataset.available === "true")
    .map(r => r.cells[0].textContent.trim());
}

function findByAuthor(text) {
  const q = text.toLowerCase();
  return getBookRows()
    .filter(r => r.cells[1].textContent.toLowerCase().includes(q))
    .map(r => r.cells[0].textContent.trim());
}

function getRowFromButton(btn) {
  return btn.closest("tr");
}

function readBooks() {
  return getBookRows().map(r => ({
    ...r.dataset,
    title: r.cells[0].textContent.trim(),
    author: r.cells[1].textContent.trim(),
    year: Number(r.cells[2].textContent),
    genre: r.cells[3].textContent.trim(),
    rating: Number(r.cells[4].textContent)
  }));
}

function getMyBookIds() {
  return [...document.querySelectorAll("#my-list [data-book-id]")]
    .map(li => Number(li.dataset.bookId));
}