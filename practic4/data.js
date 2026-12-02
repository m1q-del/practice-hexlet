const books = [
  { id: 1, title: "Мастер и Маргарита", author: "Булгаков",  year: 1967, genre: "Роман",      available: true,  rating: 5 },
  { id: 2, title: "Собачье сердце",     author: "Булгаков",  year: 1925, genre: "Повесть",    available: false, rating: 4.5 },
  { id: 3, title: "Гиперион",           author: "Симмонс",   year: 1989, genre: "Фантастика", available: true,  rating: 4.8 },
  { id: 4, title: "Война и мир",        author: "Толстой",   year: 1869, genre: "Роман",      available: false, rating: 4.9 },
  { id: 5, title: "Солярис",            author: "Лем",       year: 1961, genre: "Фантастика", available: true,  rating: 4.7 },
  { id: 6, title: "Пикник на обочине",  author: "Стругацкие", year: 1972, genre: "Фантастика", available: false, rating: 4.6 }
];

const users = [
  { id: 1, login: "anna", password: "123", name: "Анна" },
  { id: 2, login: "ivan", password: "123", name: "Иван" }
];

const loans = [
  { id: 1, bookId: 2, userId: 1, takenAt: "2026-01-10", returnedAt: "2026-02-01", rating: 4 },
  { id: 2, bookId: 4, userId: 1, takenAt: "2026-03-05", returnedAt: "2026-04-01", rating: 5 },
  { id: 3, bookId: 6, userId: 1, takenAt: "2026-11-02", returnedAt: null,         rating: null }
];