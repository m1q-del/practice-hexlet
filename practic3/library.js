class Library {
  constructor({ books, users, loans }) {
    this.books = books;
    this.users = users;
    this.loans = loans;
    this.currentUser = null;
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
  }

  getActiveLoans(userId) {
    return this.loans.filter(l => l.userId === userId && !l.returnedAt);
  }
}