import React from "react";


const Navbar = ({ cartCount, onCartClick }) => {

  return (
    <div>
      <h1 className="heading-des">Shopping Portal</h1>
      <button onClick={onCartClick}
       className="btn">
        Cart : {cartCount}
      </button>
    </div>
  );
};

export default Navbar;
