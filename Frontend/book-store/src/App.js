import React, { useState } from "react";
import Home from './pages/Home';
import Categories from "./pages/Categories";
import BookList from "./pages/BookList";


function App() {
  const [selectedCategory, setSelectedCategory] = useState(null);
  return (
    <div className="App">
      <Home />
      <Categories onSelectCategory={setSelectedCategory} />
      <BookList category={selectedCategory} />
    </div>
  );
}

export default App;
