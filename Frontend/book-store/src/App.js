<<<<<<< HEAD
import Home from './pages/Home';
=======
import React, { useState } from "react";
import Categories from "./pages/Categories";
import BookList from "./pages/BookList";
>>>>>>> 0b04a67fba7dcb171a0919e73a47f6fc79cc1228

function App() {
  const [selectedCategory, setSelectedCategory] = useState(null);

  return (
<<<<<<< HEAD
    <div >
      <Home />
=======
    <div className="App">
      <h1 style={{ textAlign: "center", margin: "20px" }}>📚 Online Book Store</h1>
      <Categories onSelectCategory={setSelectedCategory} />
      <BookList category={selectedCategory} />
>>>>>>> 0b04a67fba7dcb171a0919e73a47f6fc79cc1228
    </div>
  );
}

export default App;
