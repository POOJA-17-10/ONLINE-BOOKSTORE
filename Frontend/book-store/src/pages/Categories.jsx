import React, { useState } from "react";
import "../styles/categories.css"; // Make sure to add the CSS below

const Categories = ({ onSelectCategory }) => {
  const categories = [
    "Non-Fiction",
    "Children's & Young Adult",
    "Educational Software",
    "Literature & Fiction",
    "Academic & Professional",
    "Indian Writing",
    "Business & Management",
    "Comics & Graphic Novels",
    "Entrance Exam",
    "History & Politics",
  ];

  const [showCategories, setShowCategories] = useState(false);
  const [activeCategory, setActiveCategory] = useState(null);

  const toggleCategories = () => {
    setShowCategories(!showCategories);
  };

  const handleClick = (cat) => {
    if (activeCategory === cat) {
      setActiveCategory(null);
      onSelectCategory(null);
    } else {
      setActiveCategory(cat);
      onSelectCategory(cat);
    }
  };

  return (
    <div className="categories-container">
      <h2 className="category-header" onClick={toggleCategories}>
        Category
      </h2>
      <div
        className={`categories-list ${showCategories ? "show" : ""}`}
      >
        {categories.map((cat, index) => (
          <span
            key={index}
            className={`category-link ${
              activeCategory === cat ? "active" : ""
            }`}
            onClick={() => handleClick(cat)}
          >
            {cat}
          </span>
        ))}
      </div>
    </div>
  );
};

export default Categories;
