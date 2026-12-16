console.log("href:", location.href);
console.log("file:", location.pathname.split("/").pop());
console.log("lang:", navigator.language);
console.log("window:", window.innerWidth, "x", window.innerHeight);
console.log("online:", navigator.onLine);

const userName = prompt("Как вас зовут?");
console.log(userName === null ? "Аноним" : userName);

setTimeout(() => { location.hash = "#my"; }, 3000);
setTimeout(() => { location.hash = "#catalog"; }, 6000);

let sec = 0;
const timerId = setInterval(() => {
  sec++;
  console.log(`Вы на странице ${sec} с`);
  if (sec === 10) clearInterval(timerId);
}, 1000);

const navEl = document.querySelector("nav");
console.log("nav.childNodes:", navEl.childNodes.length);
console.log("nav.children:", navEl.children.length);

for (const sel of ["#my-list", "#my", "main"]) {
  const el = document.querySelector(sel);
  if (el) console.log(sel, "childNodes:", el.childNodes.length, "children:", el.children.length);
}
// childNodes считает ВСЕ дочерние узлы, включая текстовые (пробелы, переносы строк).
// children считает ТОЛЬКО дочерние элементы (теги). Поэтому childNodes всегда >= children,
// а разница — это текстовые узлы (nodeType 3) и пробелы между тегами.

const myListEl = document.getElementById("my-list");
console.log("first nodeType:", myListEl.firstChild.nodeType);
console.log("last nodeType:", myListEl.lastChild.nodeType);

function countNodes(node) {
  const result = {};
  result[node.nodeType] = (result[node.nodeType] || 0) + 1;
  for (const child of node.childNodes) {
    const sub = countNodes(child);
    for (const t in sub) result[t] = (result[t] || 0) + sub[t];
  }
  return result;
}
console.log("countNodes:", countNodes(myListEl));

const table = document.getElementById("books");
const tbody = table.tBodies[0];

const columnTitles = [...table.tHead.rows[0].cells].map(th => th.textContent.trim());
console.log("column titles:", columnTitles);

console.log("author of 3rd book:", tbody.rows[2].cells[1].textContent.trim());

for (const row of tbody.rows) {
  console.log(`${row.cells[0].textContent.trim()} — ${row.cells[2].textContent.trim()}`);
}

const lastRow = tbody.lastElementChild;
console.log("last book:", lastRow.cells[0].textContent.trim());

let rowCursor = tbody.firstElementChild;
while (rowCursor) {
  console.log("data-id:", rowCursor.dataset.id);
  rowCursor = rowCursor.nextElementSibling;
}

let minRow = tbody.firstElementChild;
for (const r of tbody.rows) {
  if (Number(r.cells[2].textContent) < Number(minRow.cells[2].textContent)) minRow = r;
}
console.log(`min year: ${minRow.cells[0].textContent.trim()} (${minRow.cells[2].textContent.trim()})`);

const allTitles = [...document.querySelectorAll("#books tbody tr td:first-child")].map(td => td.textContent.trim());
console.log("all titles:", allTitles);

const availableCount = document.querySelectorAll("#books tbody tr[data-available='true']").length;
console.log("available count:", availableCount);

const takenTitles = [...document.querySelectorAll("#books tbody tr[data-available='false'] td:first-child")].map(td => td.textContent.trim());
console.log("taken titles:", takenTitles);

const fantasyRows = document.querySelectorAll("#books tbody tr[data-genre='Фантастика']");
console.log("fantasy rows:", [...fantasyRows].map(tr => tr.cells[0].textContent.trim()));

const bulgakovRows = [...document.querySelectorAll("#books tbody tr")].filter(tr => tr.textContent.includes("Булгаков"));
console.log("Bulgakov books:", bulgakovRows.map(tr => tr.cells[0].textContent.trim()));

const lastTr = document.querySelector("#books tbody tr:last-child");
console.log("last row:", lastTr ? lastTr.cells[0].textContent.trim() : null);

const evenRows = document.querySelectorAll("#books tbody tr:nth-child(even)");
console.log("even rows:", [...evenRows].map(tr => tr.cells[0].textContent.trim()));

const sortableTh = document.querySelectorAll("#books th[data-sort]");
console.log("sortable th:", [...sortableTh].map(th => th.textContent.trim()));

const anchorLinks = document.querySelectorAll("a[href^='#']");
console.log("anchor links:", [...anchorLinks].map(a => a.getAttribute("href")));

const requiredFields = document.querySelectorAll("#add-form [required]");
console.log("required fields:", [...requiredFields].map(el => el.name));

function titlesByGenre(genre) {
  return [...document.querySelectorAll(`#books tbody tr[data-genre='${genre}'] td:first-child`)]
    .map(td => td.textContent.trim());
}
console.log("titlesByGenre(Роман):", titlesByGenre("Роман"));
console.log("titlesByGenre(Фантастика):", titlesByGenre("Фантастика"));
console.log("titlesByGenre(Повесть):", titlesByGenre("Повесть"));

document.querySelector("#books tbody").replaceChildren();
console.log("after replaceChildren, .book count:", document.getElementsByClassName("book").length);

document.querySelectorAll("#books tbody tr").forEach(tr => tr.remove());
console.log("after remove, .book count:", document.getElementsByClassName("book").length);