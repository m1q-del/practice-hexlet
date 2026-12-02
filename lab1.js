const userName = prompt("Как вас зовут?");
console.log(userName === null ? "Аноним" : userName);
console.log("href:", location.href);
console.log("file:", location.pathname.split("/").pop());
console.log("lang:", navigator.language);
console.log("window:", window.innerWidth, "x", window.innerHeight);
console.log("online:", navigator.onLine);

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

const myListEl = document.getElementById("my-list");
console.log("first:", myListEl.firstChild.nodeType);
console.log("last:", myListEl.lastChild.nodeType);

function countNodes(node) {
  const result = {};
  result[node.nodeType] = (result[node.nodeType] || 0) + 1;
  for (const child of node.childNodes) {
    const sub = countNodes(child);
    for (const t in sub) result[t] = (result[t] || 0) + sub[t];
  }
  return result;
}
console.log(countNodes(myListEl));

const tableEl = document.getElementById("books");
const tbodyEl = tableEl.tBodies[0];

if (tbodyEl.rows[2]) console.log(tbodyEl.rows[2].cells[1].textContent);

for (const rowEl of tbodyEl.rows) {
  console.log(`${rowEl.cells[0].textContent} — ${rowEl.cells[2].textContent}`);
}

const lastRowEl = tbodyEl.lastElementChild;
if (lastRowEl) console.log(lastRowEl.cells[0].textContent);

let rowCursor = tbodyEl.firstElementChild;
while (rowCursor) {
  console.log(rowCursor.dataset.id);
  rowCursor = rowCursor.nextElementSibling;
}

let minRowEl = tbodyEl.firstElementChild;
for (const r of tbodyEl.rows) {
  if (Number(r.cells[2].textContent) < Number(minRowEl.cells[2].textContent)) minRowEl = r;
}
if (minRowEl) console.log(`${minRowEl.cells[0].textContent} (${minRowEl.cells[2].textContent})`);

const allTitles = [...document.querySelectorAll("#books tbody tr td:first-child")].map(td => td.textContent);
const availableCount = document.querySelectorAll("#books tbody tr[data-available='true']").length;
const takenTitles = [...document.querySelectorAll("#books tbody tr[data-available='false'] td:first-child")].map(td => td.textContent);
const fantasyRows = document.querySelectorAll("#books tbody tr[data-genre='Фантастика']");
const bulgakovRows = [...document.querySelectorAll("#books tbody tr")].filter(tr => tr.textContent.includes("Булгаков"));
const lastTrEl = document.querySelector("#books tbody tr:last-child");
const evenRowsEl = document.querySelectorAll("#books tbody tr:nth-child(even)");
const sortableThEl = document.querySelectorAll("#books th[data-sort]");
const anchorLinksEl = document.querySelectorAll("a[href^='#']");
const requiredFieldsEl = document.querySelectorAll("#add-form [required]");

function titlesByGenre(genre) {
  return [...document.querySelectorAll(`#books tbody tr[data-genre='${genre}'] td:first-child`)]
    .map(td => td.textContent);
}
console.log(titlesByGenre("Роман"), titlesByGenre("Фантастика"), titlesByGenre("Повесть"));

document.querySelector("#books tbody").replaceChildren();
console.log(document.getElementsByName("book").length);

document.querySelectorAll("#books tbody tr").forEach(tr => tr.remove());
console.log(document.getElementsByName("book").length);