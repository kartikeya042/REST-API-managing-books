# REST-API-managing-books

A simple RESTful API to manage a collection of books.The API is built with **Node.js** and **Express.js** and performs all CRUD (Create, Read, Update, Delete) operations on an in-memory book list.

---

## ## Features

* **Get** all books in the collection.
* **Get** a single book by its unique ID.
* **Add** (POST) a new book to the collection.
* **Update** (PUT) an existing book by its ID.
* **Delete** a book by its ID.

---

## ## Technologies Used

* [Node.js](https://nodejs.org/)
* [Express.js](https://expressjs.com/)

---

## ## Setup and Installation

To run this project locally, follow these steps:

1.  **Clone the repository:**
    ```bash
    git clone [https://github.com/your-username/your-repo-name.git](https://github.com/your-username/your-repo-name.git)
    ```

2.  **Navigate to the project directory:**
    ```bash
    cd your-repo-name
    ```

3.  **Install dependencies:**
    ```bash
    npm install
    ```

4.  **Start the server:**
    ```bash
    npm start
    ```
    The server will start on `http://localhost:3000` (or your configured port).

---

## ## API Endpoints

The following endpoints are available:

### ### Get All Books

* **Method:** `GET`
* **Endpoint:** `/books`
* **Description:** Retrieves a list of all books.
* **Success Response:**
    * **Code:** `200 OK`
    * **Content:** `[{ "id": 1, "title": "Book Title", "author": "Book Author" }, ...]`

### ### Get a Single Book

* **Method:** `GET`
* **Endpoint:** `/books/:id`
* **Description:** Retrieves a single book by its ID.
* **Success Response:**
    * **Code:** `200 OK`
    * **Content:** `{ "id": 1, "title": "Book Title", "author": "Book Author" }`
* **Error Response:**
    * **Code:** `404 Not Found`
    * **Content:** `Book not found.`

### ### Add a New Book

* **Method:** `POST`
* **Endpoint:** `/books`
* **Description:** Adds a new book to the collection.
* **Request Body:**
    ```json
    {
        "title": "New Book Title",
        "author": "New Author Name"
    }
    ```
* **Success Response:**
    * **Code:** `201 Created`
    * **Content:** `{ "id": 21, "title": "New Book Title", "author": "New Author Name" }`

### ### Update a Book

* **Method:** `PUT`
* **Endpoint:** `/books/:id`
* **Description:** Updates the details of an existing book.
* **Request Body:**
    ```json
    {
        "title": "Updated Book Title",
        "author": "Updated Author Name"
    }
    ```
* **Success Response:**
    * **Code:** `200 OK`
    * **Content:** `{ "id": 1, "title": "Updated Book Title", "author": "Updated Author Name" }`

### ### Delete a Book

* **Method:** `DELETE`
* **Endpoint:** `/books/:id`
* **Description:** Removes a book from the collection.
* **Success Response:**
    * **Code:** `204 No Content`

---

## ## How to Test

You can test the API endpoints using a tool like [Postman](https://www.postman.com/) or any other API client.