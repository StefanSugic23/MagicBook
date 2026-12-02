

const getBooks = async() => {
    const response = await fetch('/api/books');
    const data = await response.json();
    return data;
}

const getData = async (url) => {
  const response = await fetch(url);
  const data = await response.json();
  return data;
};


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
    list.textContent = 'Kunde inte hämta böckerna.';

  }
}
showBooks();

const showLoans = async() =>{

  const list = document.querySelector("#loans")
  try{
  const loans = await getData('/api/loans')
  const items = loans. map((loan) => {
    const item= document.createElement("li")
    item.textContent = loan.name + " - " + loan.title + " - " + loan.return_date
    return item 
  });
  list.textContent="";
  list.append(...items)




  }
  catch(error){
    console.log(error.message);
     list.textContent = 'Kunde inte hämta kunderna.';

  }
}
showLoans();

const form = document.querySelector("#book-form")
const message = document.querySelector("#message")

form.addEventListener("submit", async(event) => {
  event.preventDefault();

  const book = {
    title: document.querySelector("#name").value,
    category: document.querySelector("#category").value,
    author: document.querySelector("#author").value,
    pages: Number(document.querySelector("#pages").value)
  }

   try {
  const respone = await fetch("/api/addbooks", {
    method: "POST",
    headers: {"Content-type" : "application/json"},
    body: JSON.stringify(book)
  });

  const data = await respone.json();

  if (respone.ok){
    message.textContent= data.title + " har lagts till"
    form.reset();
    showBooks(); 
  }
} catch (error) {
  console.log(error.message)
}
});


const deleteForm = document.querySelector("#delete-book")
const errroMessage = document.querySelector("#errorMessage")
const idInput = document.querySelector("#bookId")


deleteForm.addEventListener("submit", async(event) => {
  event.preventDefault();

  const id = idInput.value

  const response = await fetch('/api/books/' + id , {
    method: "DELETE"
  });
  const data = await response.json();
  if(response.ok){
    showBooks();
  }
  else {
    errroMessage.textContent = data.error;
  }

})