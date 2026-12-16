class Library {
  constructor({ books = [], users = [], loans = [] } = {}) {
    this.books = books;
    this.users = users;
    this.loans = loans;
    this.currentUser = null;
  }

  async load() {
    const raw = localStorage.getItem("library");
    if (raw) {
      try {
        const data = JSON.parse(raw);
        this.books = data.books || [];
        this.users = data.users || [];
        this.loans = data.loans || [];
        this.currentUser = data.currentUserId
          ? this.users.find(u => u.id === data.currentUserId) || null
          : null;
        return;
      } catch {
        localStorage.removeItem("library");
      }
    }

    const res = await fetch("seed.json");
    if (!res.ok) throw new Error("HTTP " + res.status);
    const data = await res.json();
    this.books = data.books || [];
    this.users = data.users || [];
    this.loans = data.loans || [];
    this.currentUser = null;
  }

  save() {
    localStorage.setItem("library", JSON.stringify({
      books: this.books,
      users: this.users,
      loans: this.loans,
      currentUserId: this.currentUser ? this.currentUser.id : null
    }));
  }

  find({ query = "", genre = "", sortKey, sortDir = 1 } = {}) {
    const q = query.toLowerCase();
    let result = this.books.filter(b => {
      const matchQuery = !q ||
        b.title.toLowerCase().includes(q) ||
        b.author.toLowerCase().includes(q);
      const matchGenre = !genre || b.genre === genre;
      return matchQuery && matchGenre;
    });

    if (sortKey) {
      result = [...result].sort((a, b) => {
        const av = a[sortKey];
        const bv = b[sortKey];
        const cmp = typeof av === "string"
          ? av.localeCompare(bv, "ru")
          : av - bv;
        return cmp * sortDir;
      });
    }
    return result;
  }

  takeBook(bookId) {
    if (!this.currentUser) throw new Error("Войдите, чтобы взять книгу");
    const book = this.books.find(b => b.id === bookId);
    if (!book) throw new Error("Книга не найдена");
    if (!book.available) throw new Error("Книга уже выдана");

    const maxId = this.loans.reduce((m, l) => Math.max(m, l.id), 0);
    this.loans.push({
      id: maxId + 1,
      bookId,
      userId: this.currentUser.id,
      takenAt: new Date().toISOString().slice(0, 10),
      returnedAt: null,
      rating: null
    });
    book.available = false;
    this.save();
  }

  getActiveLoans(userId) {
    return this.loans.filter(l => l.userId === userId && !l.returnedAt);
  }

  login(login, password) {
    const user = this.users.find(u => u.login === login && u.password === password);
    if (!user) throw new Error("Неверный логин или пароль");
    this.currentUser = user;
    this.save();
    return user;
  }

  logout() {
    this.currentUser = null;
    this.save();
  }

  addBook(data) {
    const title = (data.title || "").trim();
    const author = (data.author || "").trim();
    const year = Number(data.year);
    const genre = data.genre;

    if (title.length < 2) throw new Error("Название должно быть не короче 2 символов");
    if (!author) throw new Error("Автор не должен быть пустым");
    if (!Number.isInteger(year) || year < 1450 || year > 2026) {
      throw new Error("Год должен быть целым числом от 1450 до 2026");
    }
    const genres = ["Роман", "Фантастика", "Повесть"];
    if (!genres.includes(genre)) throw new Error("Недопустимый жанр");

    const maxId = this.books.reduce((m, b) => Math.max(m, b.id), 0);
    const book = {
      id: maxId + 1,
      title,
      author,
      year,
      genre,
      available: true,
      rating: 0
    };
    this.books.push(book);
    this.save();
    return book;
  }

  getHistory(userId) {
    return this.loans.filter(l => l.userId === userId && l.returnedAt);
  }

  returnBook(loanId) {
    const loan = this.loans.find(l => l.id === loanId);
    if (!loan) throw new Error("Выдача не найдена");
    if (loan.returnedAt) throw new Error("Книга уже возвращена");
    loan.returnedAt = new Date().toISOString().slice(0, 10);
    const book = this.books.find(b => b.id === loan.bookId);
    if (book) book.available = true;
    this.save();
    return loan;
  }

  rateLoan(loanId, rating) {
    const loan = this.loans.find(l => l.id === loanId);
    if (!loan) throw new Error("Выдача не найдена");
    if (!loan.returnedAt) throw new Error("Оценить можно только возвращённую книгу");
    const r = Number(rating);
    if (!Number.isInteger(r) || r < 1 || r > 5) {
      throw new Error("Оценка должна быть целым числом от 1 до 5");
    }
    loan.rating = r;
    this.save();
    return loan;
  }
}