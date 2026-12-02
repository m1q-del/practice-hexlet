function getBookRows() {
  return [...document.querySelectorAll("tr.book")];
}

function getRowByBookId(id) {
  return document.querySelector(`tr.book[data-id="${id}"]`);
}

function getAvailableTitles() {
  return getBookRows()
    .filter(r => r.dataset.available === "true")
    .map(r => r.cells[0].textContent);
}

function findByAuthor(text) {
  const q = text.toLowerCase();
  return getBookRows()
    .filter(r => r.cells[1].textContent.toLowerCase().includes(q))
    .map(r => r.cells[0].textContent);
}

function getRowFromButton(btn) {
  return btn.closest("tr");
}

function readBooks() {
  return getBookRows().map(r => ({
    ...r.dataset,
    title: r.cells[0].textContent,
    author: r.cells[1].textContent
  }));
}

function getMyBookIds() {
  return [...document.querySelectorAll("#my-list [data-book-id]")]
    .map(li => Number(li.dataset.bookId));
}