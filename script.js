const myLibrary = [
  {
    name: "1984",
    author: "Goerge Orwell",
    year: 1949,
    pages: 416,
    read: null,
    id: crypto.randomUUID()
  },
  {
    name: "The Witcher",
    author: "Andrzej Sapkowski",
    year: 1990,
    pages: 238,
    read: null,
    id: crypto.randomUUID()
  }
];

// A constructor function for making new books
function Book(name, author, year, pages, read) {
  this.name = name;
  this.author = author;
  this.year = year;
  this.pages = pages;
  this.read = read;
  this.id = crypto.randomUUID();
}

// Logic for adding books to the myLibrary array
function addBooksToLibrary(name, author, year, pages, read) {
  const book = new Book(name, author, year, pages, read);
  myLibrary.push(book);
}

const container = document.querySelector(".books");
const dialog = document.querySelector("dialog");
const book = document.querySelector(".book");

// Show the books from array
function showBooksArray(array) {
  array.forEach((array) => {
    const div = document.createElement("div");
    div.classList.add("book");
    div.setAttribute("data-id", array.id);
    div.innerHTML = `<h2>${array.name}</h2> <div><p>${array.author}</p></div> <p>${array.year}</p> <p class="pages">${array.pages} pages</p>`;
    container.appendChild(div);
    removeBook(div);
    readLogic(div);
  });
}
showBooksArray(myLibrary);

// Add book to page logic, specifically the last one
function addToPage(obj) {
  const addLastBook = function (obj) {
    const div = document.createElement("div");
    div.classList.add("book");
    div.setAttribute("data-id", obj.id);
    div.innerHTML = `<h2>${obj.name}</h2> <div><p>${obj.author}</p></div> <p>${obj.year}</p> <p class="pages">${obj.pages} pages</p>`;
    container.appendChild(div);
    removeBook(div);
    readLogic(div);
  };
  addLastBook(obj);
}

function addBookButton() {
  const add = document.createElement("div");
  add.classList.add("add");

  // Handling + button, making the dialog show
  const button = document.createElement("button");
  button.innerHTML = `+`;
  button.addEventListener("click", function (e) {
    dialog.show();
  });

  //Submit button on the dialog form and moving the add button
  const form = document.querySelector(`.dialogForm`);
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const formData = new FormData(e.target);
    const name = formData.get("name");
    const author = formData.get("author");
    const year = formData.get("year");
    const pages = formData.get("pages");
    const read = formData.get("readBox");
    console.log(name, author, year, pages, read);
    addBooksToLibrary(name, author, year, pages, read);
    dialog.close();
    form.reset();
    addToPage(myLibrary[myLibrary.length - 1]);
    container.removeChild(add);
    add.appendChild(button);
    container.appendChild(add);
  });

  // Appending the button to the container
  add.appendChild(button);
  container.appendChild(add);

  const buttonClose = document.querySelector(".close-button");
  buttonClose.addEventListener("click", (e) => {
    dialog.close();
    form.reset();
  });
}

function removeBook(elm) {
  const removeButton = document.createElement("button");
  removeButton.innerHTML = `Remove Book`;
  removeButton.classList.add(`button-remove`);
  removeButton.addEventListener("click", (e) => {
    myLibrary.forEach((obj, i) => {
      if (obj.id === elm.dataset.id) {
        myLibrary.splice(i, 1);
        container.removeChild(elm);
      }
    });
  });
  elm.appendChild(removeButton);
}

function readLogic(elm) {
  const readButton = document.createElement("button");
  readButton.innerHTML = "Read";
  readButton.classList.add("button-read");
  readButton.addEventListener("click", (e) => {
    myLibrary.forEach((obj, i) => {
      if (obj.id === elm.dataset.id && obj.read === null) {
        obj.read = true;
        readButton.innerHTML = "Read";
        readButton.classList.add("button-positive");
        readButton.classList.remove("button-negative");
      } else if (obj.id === elm.dataset.id && obj.read === true) {
        obj.read = null;
        readButton.innerHTML = "Not Read";
        readButton.classList.add("button-negative");
        readButton.classList.remove("button-positive");
      }
    });
  });
  elm.appendChild(readButton);
}

// elm.dataset.id
addBookButton();
