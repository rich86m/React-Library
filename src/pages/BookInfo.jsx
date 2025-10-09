import React from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { Link, useParams } from "react-router-dom";
import Ratings from "../components/ui/Ratings";
import Price from "../components/ui/Price";
import Book from "../components/ui/Book";
import { useState } from "react";

const BookInfo = ({ books, addToCart, cart }) => {
  const { id } = useParams();
  const book = books.find((book) => +book.id === +id);

  function addbookToCart(book) {
    addToCart(book);
  }

  function bookInCart() {
    return cart.find(book => book.id === +id);
  }

  return (
    <div id="books__body">
      <main id="books__main">
        <div className="books__container">
          <div className="row">
            <div className="book__selected--top">
              <Link to="/books" className="book__link">
                <FontAwesomeIcon icon="arrow-left" />
              </Link>
              <Link to="/books" className="book__link">
                <h2 className="book__selected--title--top">Books</h2>
              </Link>
            </div>
            <div className="book__selected">
              <figure className="book__selected--figure">
                <img src={book.url} alt="" className="book__selected--img" />
              </figure>
              <div className="book__selected--description">
                <div className="book__selected--title">
                  <h2>{book.title}</h2>
                  <Ratings rating={book.rating} />
                  <div className="book__selected--price">
                    <Price
                      originalPrice={book.originalPrice}
                      salePrice={book.salePrice}
                    />
                  </div>
                  <div className="book__summary">
                    <h3 className="book__summary--title">Summary</h3>
                    <p className="book__summary--para">
                      Lorem ipsum dolor sit, amet consectetur adipisicing elit.
                      Provident ipsum perspiciatis accusantium praesentium,
                      consequuntur molestiae nihil aspernatur error, vitae iusto
                      eum architecto veritatis similique exercitationem
                      doloribus totam voluptatem aliquam maxime!
                    </p>
                    <p className="book__summary--para">
                      Lorem ipsum dolor sit, amet consectetur adipisicing elit.
                      Provident ipsum perspiciatis accusantium praesentium,
                      consequuntur molestiae nihil aspernatur error, vitae iusto
                      eum architecto veritatis similique exercitationem
                      doloribus totam voluptatem aliquam maxime!
                    </p>
                  </div>
                  {bookInCart() ? (
                    <Link to={`/cart`} className="book__link">
                      <button className="btn">Checkout</button>
                    </Link>
                  ) : (
                    <button className="btn" onClick={() => addbookToCart(book)}>
                      Add to Cart
                    </button>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="books__container">
          <div className="row">
            <div className="book__selected--top">
              <h2 className="book__selected--title--top">Recommended Books</h2>
            </div>
            <div className="books">
              {books
                .filter((b) => b.rating === 5 && +b.id !== +book.id)
                .slice(0, 4)
                .map((book) => (
                  <Book book={book} key={book.id} />
                ))}
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default BookInfo;
