const getBooks = async() => {
    const response = await fetch('/api/books');
    const data = await response.json();
    return data;
}
/*
const getData = async (url) => {
  const response = await fetch(url);
  const data = await response.json();
  return data;
};
*/

const showBooks = async() => {
  const list = document.querySelector("#books")

  try{
    const books = await getBooks()
    const items = books.map((book) => {
      const item = document.createElement("li")
      item.textContent = book.id + " - " + book.title + " - " + book.category +" - " + book.author + " - " + book.pages
       return item;
    });
    list.textContent ="";
    list.append(...items)

  }
  catch(error){
    console.log(error.message);
    list.textContent = 'Kunde inte hämta kunderna.';

  }
}
showBooks();