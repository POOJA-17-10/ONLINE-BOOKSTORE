import React from 'react';
import HeaderCSS from '../../styles/HeaderCSS.css';

function Header() {
  return (
    <div>
    <header className="Header">
            <h1>📚<b>EBookStore</b></h1>
                <nav>
                  <b>
                    <ul className="nav-links">
                        <li><a href="/">Home</a></li>
                        <li><a href="/books">Books</a></li>
                        <li><a href="/audiobooks">Audiobooks</a></li>
                        <li><a href="/ebooks">EBooks</a></li>
                        <li><a href="/categories">Categories</a></li>
                        <li><a href="/newrelease">New Release</a></li>
                        <li><a href="/recommendations">Recommendations</a></li>
                        <li><a href="/blog">Blog</a></li>
                        <li><a href="/contact">Contact</a></li>
                        <li><a href="/login">Login</a></li>
                        <li><a href="/register">Register</a></li>
                    </ul>
                  </b>
                </nav>
        </header>
    </div>
  )
}

export default Header;