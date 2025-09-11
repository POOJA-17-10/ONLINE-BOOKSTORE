import React from "react";

const booksData = {
  "Non-Fiction": [
    { name: "Sapiens", price: "₹499", author: "Yuval Noah Harari" },
    { name: "Educated", price: "₹350", author: "Tara Westover" },
  ],
  "Children's & Young Adult": [
    { name: "Harry Potter", price: "₹999", author: "J.K. Rowling" },
    { name: "Percy Jackson", price: "₹650", author: "Rick Riordan" },
  ],
  "Educational Software": [
    { name: "Math Tutor", price: "₹199", author: "Edusoft" },
    { name: "Science Explorer", price: "₹249", author: "EduBooks" },
  ],
  "Literature & Fiction": [
    { name: "Pride and Prejudice", price: "₹299", author: "Jane Austen" },
    { name: "The Great Gatsby", price: "₹349", author: "F. Scott Fitzgerald" },
  ],
  "Academic & Professional": [
    { name: "Data Structures", price: "₹550", author: "Narasimha Karumanchi" },
    { name: "Operating System Concepts", price: "₹799", author: "Silberschatz" },
  ],
  "Indian Writing": [
    { name: "The White Tiger", price: "₹399", author: "Aravind Adiga" },
    { name: "Train to Pakistan", price: "₹320", author: "Khushwant Singh" },
  ],
  "Business & Management": [
    { name: "Rich Dad Poor Dad", price: "₹450", author: "Robert Kiyosaki" },
    { name: "Zero to One", price: "₹500", author: "Peter Thiel" },
  ],
  "Comics & Graphic Novels": [
    { name: "Marvel Avengers", price: "₹700", author: "Marvel" },
    { name: "Batman: The Dark Knight", price: "₹850", author: "DC Comics" },
  ],
  "Entrance Exam": [
    { name: "IIT JEE Guide", price: "₹1200", author: "MTG Experts" },
    { name: "NEET Biology", price: "₹999", author: "NCERT" },
  ],
  "History & Politics": [
    { name: "India After Gandhi", price: "₹699", author: "Ramachandra Guha" },
    { name: "The Discovery of India", price: "₹599", author: "Jawaharlal Nehru" },
  ],
};

const BookList = ({ category }) => {
  if (!category) {
    return <h3 style={{ textAlign: "center", margin: "20px" }}>📖 Select a category to view books</h3>;
  }

  const books = booksData[category] || [];

  return (
    <div style={{ marginTop: "20px", padding: "20px" }}>
      <h2>{category} Books</h2>
      <div style={{ display: "flex", flexWrap: "wrap", gap: "20px" }}>
        {books.map((book, index) => (
          <div
            key={index}
            style={{
              border: "1px solid #ccc",
              padding: "15px",
              width: "200px",
              borderRadius: "8px",
              boxShadow: "0 2px 5px rgba(0,0,0,0.1)",
            }}
          >
            <h4>{book.name}</h4>
            <p><b>Author:</b> {book.author}</p>
            <p><b>Price:</b> {book.price}</p>
            <button
              style={{
                padding: "8px",
                background: "#007bff",
                color: "white",
                border: "none",
                borderRadius: "5px",
                cursor: "pointer",
              }}
            >
              Buy Now
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default BookList;
