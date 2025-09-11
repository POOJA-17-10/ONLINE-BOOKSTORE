import React, { useState } from "react";
import Categories from "./pages/Categories";
import BookList from "./pages/BookList";

function App() {
  const [selectedCategory, setSelectedCategory] = useState(null);

  return (
    <div className="App">
      <h1 style={{ textAlign: "center", margin: "20px" }}>📚 Online Book Store</h1>
      <Categories onSelectCategory={setSelectedCategory} />
      <BookList category={selectedCategory} />
    </div>
  );
}

export default App;
