import React from "react";
import { Link } from "react-router-dom";
import { useCart } from "../context/CartContext";

const Navbar = () => {

  const { cartItems, log, setLog } = useCart();

  const handleLogout = () => {
    localStorage.removeItem("loggedUser");
    setLog(null);
  };

  return (
    <div className="navbar-section">

      <div className="navSection">

        <Link to="/" className="custom-link">
          <div className="title">
            <h2>E-Mart</h2>
          </div>
        </Link>

        <div className="search">
          <input type="text" placeholder="Search..." />
        </div>

        <div className="user">
          <div className="user-detail">

            {/* 🔥 AUTH CONDITION */}
            {!log ? (
              <>
                <Link to="/signup" className="custom-link mx-3">
                  Signup
                </Link>
                <Link to="/login" className="custom-link">
                  Login
                </Link>
              </>
            ) : (
              <>
                <span className="mx-3">Hi, {log.name}</span>
                <button
                  onClick={handleLogout}
                  className="btn btn-sm btn-danger"
                >
                  Logout
                </button>
              </>
            )}

          </div>
        </div>

        <Link to="/cart" className="custom-link">
          <div className="cart">
            Cart <span>{cartItems.length}</span>
          </div>
        </Link>

      </div>

      {/* 🔥 SUB MENU (UNCHANGED) */}
      <div className="subMenu">
        <ul>

          <Link to="/mobiles" className="custom-link"><li>Mobiles</li></Link>
          <Link to="/computers" className="custom-link"><li>Computers</li></Link>
          <Link to="/watch" className="custom-link"><li>Watches</li></Link>
          <Link to="/men" className="custom-link"><li>Mens Wear</li></Link>
          <Link to="/woman" className="custom-link"><li>Woman Wear</li></Link>
          <Link to="/furniture" className="custom-link"><li>Furniture</li></Link>
          <Link to="/kitchen" className="custom-link"><li>Kitchen</li></Link>
          <Link to="/fridge" className="custom-link"><li>Fridge</li></Link>
          <Link to="/books" className="custom-link"><li>Books</li></Link>
          <Link to="/speaker" className="custom-link"><li>Speakers</li></Link>
          <Link to="/tv" className="custom-link"><li>TV's</li></Link>
          <Link to="/ac" className="custom-link"><li>AC</li></Link>

        </ul>
      </div>

    </div>
  );
};

export default Navbar;
