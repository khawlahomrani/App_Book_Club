import React, { useState } from "react";
import "../styles/BooksManagement.css";

export default function BooksManagement() {
  const [books, setBooks] = useState([
    {
      id: 1,
      title: "Le Petit Prince",
      author: "Antoine de Saint-Exupéry",
      image: "https://m.media-amazon.com/images/I/61Fm35EmgaL._SL1360_.jpg",
    },
    {
      id: 2,
      title: "L'Étranger",
      author: "Albert Camus",
      image: "https://tse3.mm.bing.net/th/id/OIP.2dXz2Vs5c1CtmARHKOSn6AHaJ2?rs=1&pid=ImgDetMain&o=7&rm=3",
    },
  ]);

   const [showForm, setShowForm] = useState(false);
  const [newBook, setNewBook] = useState({
    title: "",
    author: "",
    image: "",
  });

  const handleDelete = (id) => {
    setBooks(books.filter((book) => book.id !== id));
  };

  const handleAdd = (e) => {
    e.preventDefault();
    const addedBook = {
      id: books.length + 1,
      title: newBook.title || "Titre inconnu",
      author: newBook.author || "Auteur inconnu",
      image: newBook.image || "/images/defaultbook.jpg",
    };
    setBooks([...books, addedBook]);
    setShowForm(false);
    setNewBook({ title: "", author: "", image: "" });
  };

  return (
    <div className="books-container">
      <div className="header">
        <h2>Gestion des Livres</h2>
        <button className="add-button" onClick={() => setShowForm(true)}>
          + Ajouter un livre
        </button>
      </div>

      {/*les livres */}
      <table>
        <thead>
          <tr>
            <th>Image</th>
            <th>Titre</th>
            <th>Auteur</th>
            <th>Action</th>
          </tr>
        </thead>
        <tbody>
          {books.map((book) => (
            <tr key={book.id}>
              <td>
                <img src={book.image} alt={book.title} className="book-image" />
              </td>
              <td>{book.title}</td>
              <td>{book.author}</td>
              <td>
                <button onClick={() => handleDelete(book.id)}>Supprimer</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      {/*l ajout de livre*/}
      {showForm && (
        <div className="modal">
          <div className="modal-content">
            <h3>Ajouter un nouveau livre</h3>
            <form onSubmit={handleAdd}>
              <label>Titre :</label>
              <input
                type="text"
                value={newBook.title}
                onChange={(e) =>
                  setNewBook({ ...newBook, title: e.target.value })
                }
                required
              />

              <label>Auteur :</label>
              <input
                type="text"
                value={newBook.author}
                onChange={(e) =>
                  setNewBook({ ...newBook, author: e.target.value })
                }
                required
              />

              <label>Image (URL ou chemin) :</label>
              <input
                type="text"
                value={newBook.image}
                onChange={(e) =>
                  setNewBook({ ...newBook, image: e.target.value })
                }
              />

              <div className="form-buttons">
                <button type="submit" className="add-button">
                  Ajouter
                </button>
                <button
                  type="button"
                  className="cancel-button"
                  onClick={() => setShowForm(false)}
                >
                  Annuler
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}