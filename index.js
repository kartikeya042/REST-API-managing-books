import express from "express"
const app = express()

const port = 4000;

app.use(express.json());

let books = [
  { "id": 1, "title": "To Kill a Mockingbird", "author": "Harper Lee" },
  { "id": 2, "title": "1984", "author": "George Orwell" },
  { "id": 3, "title": "The Great Gatsby", "author": "F. Scott Fitzgerald" },
  { "id": 4, "title": "Pride and Prejudice", "author": "Jane Austen" },
  { "id": 5, "title": "The Catcher in the Rye", "author": "J.D. Salinger" },
  { "id": 6, "title": "The Lord of the Rings", "author": "J.R.R. Tolkien" },
  { "id": 7, "title": "Brave New World", "author": "Aldous Huxley" },
  { "id": 8, "title": "The Hobbit", "author": "J.R.R. Tolkien" },
  { "id": 9, "title": "Fahrenheit 451", "author": "Ray Bradbury" },
  { "id": 10, "title": "Jane Eyre", "author": "Charlotte Brontë" },
  { "id": 11, "title": "Moby-Dick", "author": "Herman Melville" },
  { "id": 12, "title": "The Chronicles of Narnia", "author": "C.S. Lewis" },
  { "id": 13, "title": "Animal Farm", "author": "George Orwell" },
  { "id": 14, "title": "Gone with the Wind", "author": "Margaret Mitchell" },
  { "id": 15, "title": "The Hitchhiker's Guide to the Galaxy", "author": "Douglas Adams" },
  { "id": 16, "title": "Wuthering Heights", "author": "Emily Brontë" },
  { "id": 17, "title": "Frankenstein", "author": "Mary Shelley" },
  { "id": 18, "title": "The Adventures of Huckleberry Finn", "author": "Mark Twain" },
  { "id": 19, "title": "Dune", "author": "Frank Herbert" },
  { "id": 20, "title": "Alice's Adventures in Wonderland", "author": "Lewis Carroll" }
]
let nextId = 21;

// Get request is used to get data from the server to the client
app.get('/books', (req, res)=>{
    res.status(200).json(books);
})

app.get('/books/:id', (req,res)=>{
    const id = parseInt(req.params.id);
    const book = books.find(b => b.id === id);
    if(!book){
        return res.status(404).send('Book not found');
    }
    res.status(200).send(book);
})

// Post request is used to send the data to the server to create/update a resource.
app.post('/books', (req, res)=>{
    const {title, author} = req.body;
    if(!title || !author) {
        return res.status(400).send('Title and author both are required.');
    }
    const newBook = {id: nextId++, title, author};
    books.push(newBook);
    res.status(201).json(newBook);
});

// PUT is used to send data to a server to create/update a resource.
// The difference between POST and PUT is that PUT requests are idempotent. That is, calling the same PUT request multiple times will always produce the same result. In contrast, calling a POST request repeatedly have side effects of creating the same resource multiple times.
app.put('/books/:id', (req,res)=>{
    const id = parseInt(req.params.id);
    const {title, author} = req.body;
    const bookIndex = books.findIndex(b => b.id === id);
    if(bookIndex === -1){
        return res.status(404).send('Book not found.');
    }
    if(!title || !author){
        return res.status(400).send('Title and author both are required.')
    }

    books[bookIndex] = {id, title, author};
    res.status(200).json(books[bookIndex]);
})

// The DELETE method deletes the specified resource.
app.delete('/books/:id', (req, res)=>{
    const id = parseInt(req.params.id);
    const initialLength = books.length;
    books = books.filter(b => b.id !== id)

    if(books.length === initialLength){
        return res.status(404).send('Book not found');
    }

    res.status(204).send();
})

app.listen(port, ()=>{
    console.log(`Server is running on https://localhost:${port}`);
})