import React from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  increaseQty,
  decreaseQty,
  removeFromCart,
  clearCart,
} from "../../redux/cartActions";
import Topbar from "../../components/Topbar/Topbar";
import Navbar from "../../components/Navbar/Navbar";
import Footer from "../../components/Footer/Footer";
import "./Cart.css";

export default function Cart() {
  const items = useSelector((state) => state.cart.items);
  const dispatch = useDispatch();

  const subtotal = items.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  const cgst = subtotal * 0.025;
  const igst = subtotal * 0.025;
  const total = subtotal + cgst + igst;

  return (
    <>
      <Topbar />
      <Navbar />

      <div className="cart-page">
        <h2 className="cart-title">Cart</h2>

        <div className="cart-container">
          {/* LEFT */}
          <div className="cart-left">
            {items.length === 0 ? (
              <h3>Your cart is empty</h3>
            ) : (
              items.map((item) => (
                <div className="cart-item" key={item.id}>
                  {/* LEFT SECTION */}
                  <div className="cart-left-section">
                    <img src={item.img} alt={item.name} />

                    <div className="cart-info">
                      <h4>{item.name}</h4>
                      <p>
                        Spicy: {item.spicyLevel} | Gravy: {item.gravyLevel}
                      </p>
                      <span className="item-price">₹{item.price}</span>
                    </div>
                  </div>

                  {/* RIGHT SECTION */}
                  <div className="cart-actions">
                    <div className="cart-qty">
                      <button onClick={() => dispatch(decreaseQty(item.id))}>
                        -
                      </button>
                      <span>{item.quantity}</span>
                      <button onClick={() => dispatch(increaseQty(item.id))}>
                        +
                      </button>
                    </div>

                    <div className="cart-subtotal">
                      ₹{item.price * item.quantity}
                    </div>

                    <button
                      className="remove-btn"
                      onClick={() => dispatch(removeFromCart(item.id))}
                    >
                      ✕
                    </button>
                  </div>
                </div>
              ))
            )}
          </div>

          {/* RIGHT */}
          <div className="cart-right">
            <div className="summary-box">
              <h3>Order Summary</h3>

              <div className="summary-row">
                <span>Subtotal</span>
                <span>₹{subtotal.toFixed(2)}</span>
              </div>

              <div className="summary-row">
                <span>CGST</span>
                <span>₹{cgst.toFixed(2)}</span>
              </div>

              <div className="summary-row">
                <span>IGST</span>
                <span>₹{igst.toFixed(2)}</span>
              </div>

              <hr />

              <div className="summary-row total">
                <span>Total</span>
                <span>₹{total.toFixed(2)}</span>
              </div>

              <button
                className="placeorder-btn"
                onClick={() => {
                  if (items.length === 0) {
                    alert("Cart is empty");
                  } else {
                    alert("Order placed!");
                    dispatch(clearCart());
                  }
                }}
              >
                Place Order
              </button>
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </>
  );
}