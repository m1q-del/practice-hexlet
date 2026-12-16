$(function () {

  function createRow(book) {
    const $tr = $("<tr>")
      .addClass("book")
      .attr("data-id", book.id)
      .attr("data-genre", book.genre)
      .attr("data-available", book.available)
      .attr("data-rating", book.rating);

    $("<td>").addClass("title").text(book.title).appendTo($tr);
    $("<td>").addClass("author").text(book.author).appendTo($tr);
    $("<td>").addClass("year").text(book.year).appendTo($tr);
    $("<td>").addClass("genre").text(book.genre).appendTo($tr);

    const $tdRating = $("<td>")
      .addClass("rating")
      .attr("data-value", book.rating)
      .text("★".repeat(Math.round(book.rating)));
    if (book.rating >= 4.7) $tdRating.addClass("top");
    $tdRating.appendTo($tr);

    const $tdBtn = $("<td>");
    const $btn = $("<button>")
      .addClass("take")
      .attr("type", "button")
      .text(book.available ? "Взять" : "Выдана")
      .prop("disabled", !book.available);
    $tdBtn.append($btn).appendTo($tr);

    return $tr;
  }

  function renderCatalog(list) {
    const $tbody = $("#books tbody");
    $tbody.empty();
    list.forEach(book => $tbody.append(createRow(book)));
  }

  function showMessage(text) {
    if (!$("#message").length) {
      $("<p>").attr("id", "message").addClass("error").prependTo("main");
    }
    $("#message").text(text);
  }

  function act(fn) {
    try {
      fn();
    } catch (err) {
      showMessage(err.message);
    }
  }

  function renderAuth() {
    const $auth = $("#auth");
    $auth.empty();
    if (library.currentUser) {
      $auth.append(`Здравствуйте, ${library.currentUser.name}! `);
      $("<button>")
        .attr("type", "button")
        .attr("data-action", "logout")
        .text("Выйти")
        .appendTo($auth);
    } else {
      $auth.append("Гость. ");
      $("<button>")
        .attr("id", "login-btn")
        .attr("type", "button")
        .attr("data-action", "toggle-login")
        .text("Войти")
        .appendTo($auth);
    }
  }

  function renderMyBooks() {
    const $ul = $("#my-list");
    $ul.empty();
    if (!library.currentUser) return;
    library.getActiveLoans(library.currentUser.id).forEach(loan => {
      const book = library.books.find(b => b.id === loan.bookId);
      if (!book) return;
      const $li = $("<li>")
        .attr("data-book-id", book.id)
        .text(`${book.title} — взята ${loan.takenAt} `);
      $("<button>")
        .attr("type", "button")
        .attr("data-action", "return")
        .attr("data-loan-id", loan.id)
        .text("Вернуть")
        .appendTo($li);
      $ul.append($li);
    });
  }

  function renderHistory() {
    if (!$("#history").length) {
      $("<h3>").text("История").insertAfter("#my-list");
      $("<ul>").attr("id", "history").insertAfter("h3");
    }
    const $ul = $("#history");
    $ul.empty();
    if (!library.currentUser) return;
    library.getHistory(library.currentUser.id).forEach(loan => {
      const book = library.books.find(b => b.id === loan.bookId);
      if (!book) return;
      const $li = $("<li>").text(`${book.title} — ${"★".repeat(loan.rating || 0)} `);
      const $select = $("<select>")
        .attr("data-action", "rate")
        .attr("data-loan-id", loan.id);
      for (let r = 1; r <= 5; r++) {
        $("<option>")
          .attr("value", r)
          .text(r)
          .prop("selected", loan.rating === r)
          .appendTo($select);
      }
      $li.append($select);
      $ul.append($li);
    });
  }

  const library = new Library();
  const state = { query: "", genre: "", sortKey: null, sortDir: 1 };

  function refresh() {
    renderCatalog(library.find(state));
    renderAuth();
    renderMyBooks();
    renderHistory();
  }

  $(window).on("resize", function () {
    console.log("window.innerWidth:", window.innerWidth);
  });

  let prevTitle = document.title;
  $(document).on("visibilitychange", function () {
    if (document.hidden) {
      prevTitle = document.title;
      document.title = "Вернись";
    } else {
      document.title = prevTitle;
    }
  });

  $("#search-form [name='q']").on("input", function () {
    state.query = $(this).val();
    refresh();
  });

  $("#search-form [name='genre']").on("change", function () {
    state.genre = $(this).val();
    refresh();
  });

  $("#books thead").on("click", "th[data-sort]", function () {
    const key = $(this).data("sort");
    if (state.sortKey === key) state.sortDir *= -1;
    else { state.sortKey = key; state.sortDir = 1; }
    refresh();
  });

  $("#search-form").on("submit", function (e) {
    e.preventDefault();
  });

  $("#books tbody").on("click", ".take", function () {
    const bookId = Number($(this).closest("tr").attr("data-id"));
    act(function () {
      library.takeBook(bookId);
      refresh();
    });
  });

  $("#auth").on("click", "button", function () {
    const action = $(this).data("action");
    if (action === "logout") {
      library.logout();
      refresh();
    } else if (action === "toggle-login") {
      const $form = $("#login");
      const hidden = $form.toggleClass("hidden").hasClass("hidden");
      $(this).text(hidden ? "Войти" : "Закрыть");
    }
  });

  $("#login-form").on("submit", function (e) {
    e.preventDefault();
    const data = Object.fromEntries(new FormData(this));
    const $error = $("#login-error");
    try {
      library.login(data.login, data.password);
      $error.text("");
      this.reset();
      $("#login").addClass("hidden");
      refresh();
    } catch (err) {
      $error.text(err.message);
    }
  });

  $(document).on("keydown", function (e) {
    if (e.key === "Escape") {
      $("#login").addClass("hidden");
      $("#login-btn").text("Войти");
    }
  });

  $("#add-form").on("submit", function (e) {
    e.preventDefault();
    const data = Object.fromEntries(new FormData(this));
    const $error = $("#add-error");
    try {
      library.addBook(data);
      $error.text("");
      this.reset();
      refresh();
    } catch (err) {
      $error.text(err.message);
    }
  });

  $(document).on("click", "button[data-action='return']", function () {
    const loanId = Number($(this).data("loan-id"));
    act(function () {
      library.returnBook(loanId);
      refresh();
    });
  });

  $(document).on("change", "select[data-action='rate']", function () {
    const loanId = Number($(this).data("loan-id"));
    act(function () {
      library.rateLoan(loanId, $(this).val());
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

});