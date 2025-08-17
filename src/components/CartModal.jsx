import React from "react";

const CartModal = ({ cart, removeFromCart, onClose }) => {
  return (
    <div className="cartitem-des">
      <div>
        <h2>Your Cart</h2>

        
        {cart.length === 0 ? (
          <p>Your cart is empty.</p>
        ) : (
          <ul>
            {cart.map((item) => (
              <li
                key={item.id}>
                
                <div>
                  <img
                    src={item.image} width="130px" height="130px"/>
                  <span>{item.title}</span>
                </div>

                
                <div>
                  <p>{item.price}</p>
                  <button
                    onClick={() => removeFromCart(item.id)}>
                    Remove
                  </button>
                </div>
              </li>
            ))}
          </ul>
        )}

        
        <button
          onClick={onClose}>
          ✕
        </button>
      </div>
    </div>
  );
};

export default CartModal;
