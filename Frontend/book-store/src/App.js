
import Home from './pages/Home';

import React, { useState } from "react";
import Categories from "./pages/Categories";
import BookList from "./pages/BookList";


function App() {
  const [selectedCategory, setSelectedCategory] = useState(null);

  return (
    <div >
      <Home />
    </div>
  );
}

export default App;
