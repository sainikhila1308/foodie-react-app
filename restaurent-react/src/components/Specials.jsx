import { useState } from "react";

function Specials({ cart, setCart }) {

  const handleorder = (dish) => {
    setCart([...cart, dish]);
  };

  const removeItem = (index) => {
    const updatedcart = cart.filter((_, i) => i !== index);
    setCart(updatedcart);
  };
  const totalprice = cart.reduce((sum, item) => sum + item.price, 0);
  const handlecheckout = () =>{
    alert("Order placed successfully!");
    setCart([]);
  };
  return (
    <section id="menu" className="specials">
      <h2>Our Specials</h2>

      <div className="cards">

        <div className="card">
          <img src="https://images.unsplash.com/photo-1565557623262-b51c2513a641" />
          <h3>Garlic Butter Shrimp</h3>
          <p>Fresh shrimp cooked in garlic butter sauce.</p>
          <button
            className="order-btn"
            onClick={() => handleorder({ name:"Butter Shrimp", price:12})}
          >
            Order Now
          </button>
        </div>

        <div className="card">
          <img src="https://images.unsplash.com/photo-1546069901-ba9599a7e63c" />
          <h3>Tropical Salad</h3>
          <p>Mixed greens with mango and avocado.</p>
          <button
            className="order-btn"
            onClick={() => handleorder({ name:"Tropical Salad", price:9})}
          >
            Order Now
          </button>
        </div>

        <div className="card">
          <img src="https://images.unsplash.com/photo-1467003909585-2f8a72700288" />
          <h3>Grilled Salmon</h3>
          <p>Grilled salmon with lemon and herbs.</p>
          <button
            className="order-btn"
            onClick={() => handleorder({ name:"Grilled Salmon", price:14})}
          >
            Order Now
          </button>
        </div>

      </div>

      <div id="cart" className="cart-section">
        <h2>Your Order</h2>
        {cart.length ===0  ? (
            <p>Cart is empty</p>
        ) : (

        <ul>
          {cart.map((item, index) => (
            <li key={index}>
              {item.name} - ${item.price}
              <button onClick={() => removeItem(index)}>
                Remove
              </button>
            </li>
          ))}
        </ul>)}
        
       <h3>Total: ${totalprice}</h3>
       <button className="checkout-btn" 
       onClick={handlecheckout}>Checkout</button>
      </div>

    </section>
  );
}

export default Specials;