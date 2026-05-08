import React, { useState } from "react";
import { useLocation } from "react-router-dom";
import { useDispatch } from "react-redux";
import { addToCart } from "../../redux/cartActions";

import Topbar from "../../components/Topbar/Topbar";
import Navbar from "../../components/Navbar/Navbar";
import Footer from "../../components/Footer/Footer";

import "./MenuDetails.css";

export default function MenuDetails() {
  const { state } = useLocation();
  const item = state?.item;

  const dispatch = useDispatch();

  const [qty, setQty] = useState(1);
  const [spicy, setSpicy] = useState("");
  const [gravy, setGravy] = useState("");

  if (!item) return <h2 style={{ textAlign: "center" }}>Item not found</h2>;

  const handleAddToCart = () => {
    if (!spicy || !gravy) {
      alert("Please select all options");
      return;
    }

    dispatch(
    addToCart({
        ...item,
        quantity: qty,
        spicyLevel: spicy,
        gravyLevel: gravy,
    })
    );

    alert("Item added to cart!");
  };

  return (
    <>
      <Topbar />
      <Navbar />

      <div className="details-container">
        <div className="details-left">
          <img src={item.img} alt={item.name} />
        </div>

        <div className="details-right">
          <h1>{item.name}</h1>
          <p className="price">From ₹{item.price}.00</p>

          <div className="option">
            <label>Spicy Level</label>
            <select onChange={(e) => setSpicy(e.target.value)}>
              <option value="">Choose an option</option>
              <option value="Low">Low</option>
              <option value="Medium">Medium</option>
              <option value="High">High</option>
            </select>
          </div>

          <div className="option">
            <label>Gravy Level</label>
            <select onChange={(e) => setGravy(e.target.value)}>
              <option value="">Choose an option</option>
              <option value="Less">Less</option>
              <option value="Normal">Normal</option>
              <option value="Extra">Extra</option>
            </select>
          </div>

          {/* QUANTITY */}
          <div className="quantity-box">
            <button onClick={() => setQty(qty > 1 ? qty - 1 : 1)}>-</button>
            <span>{qty}</span>
            <button onClick={() => setQty(qty + 1)}>+</button>
          </div>

          <p className="total">Total: ₹{item.price * qty}</p>

          <button className="cart-btn" onClick={handleAddToCart}>
            Add To Cart
          </button>
        </div>
      </div>

      <Footer />
    </>
  );
}