import React, { useState } from "react";
import Topbar from "../../components/Topbar/Topbar";
import Navbar from "../../components/Navbar/Navbar";
import Footer from "../../components/Footer/Footer";
import "./Menu.css";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import { addToCart } from "../../redux/cartActions";

// images
import mainImg from "../../assets/main.jpg";
import platterImg from "../../assets/platters.jpg";
import soupImg from "../../assets/soup.jpg";
import starterImg from "../../assets/starter.jpg";
import bowlsImg from "../../assets/bowls.jpg";
import chineseImg from "../../assets/chinese.jpg";

// categories
const categories = [
  { name: "All", img: platterImg },
  { name: "Bowls", img: bowlsImg },
  { name: "Chinese", img: chineseImg },
  { name: "Main Course", img: mainImg },
  { name: "Platters", img: platterImg },
  { name: "Soup", img: soupImg },
  { name: "Starter", img: starterImg }
];

// food items
const foodItems = [
  { id: 1, name: "Achari Aloo Gobi", category: "Main Course", price: 180, img: mainImg },
  { id: 2, name: "Achari Chaap", category: "Starter", price: 220, img: starterImg },
  { id: 3, name: "Chicken Gravy", category: "Main Course", price: 250, img: mainImg },
  { id: 4, name: "Chicken Tikka", category: "Starter", price: 305, img: starterImg },
  { id: 5, name: "Paneer Masala", category: "Main Course", price: 200, img: mainImg },
];

export default function Menu() {
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [search, setSearch] = useState("");

  const dispatch = useDispatch();
  const navigate = useNavigate();

  const cartItems = useSelector((state) => state.cart.items);
  console.log(cartItems);

  const filteredItems = foodItems.filter((item) => {
    const matchCategory =
      selectedCategory === "All" || item.category === selectedCategory;

    const matchSearch =
      item.name.toLowerCase().includes(search.toLowerCase());

    return matchCategory && matchSearch;
  });

  return (
    <>
      <Topbar />
      <Navbar onSearch={setSearch} />
      

      <div className="menu-header">
        <p className="breadcrumb"><a href="/home">Home</a> &gt; Menu</p>
        <h2>Menu</h2>

        {/* CATEGORY BAR */}
        <div className="menu-scroll">
          {categories.map((item, i) => (
            <div
              key={i}
              className={`menu-item ${
                selectedCategory === item.name ? "active" : ""
              }`}
              onClick={() => setSelectedCategory(item.name)}
            >
              {item.img && <img src={item.img} alt={item.name} />}
              <p>{item.name}</p>
            </div>
          ))}
        </div>
      </div>

      {/* FOOD LIST */}
      <div className="food-grid">
        {filteredItems.length > 0 ? (
          filteredItems.map((item, i) => (
            <div className="food-card" key={i}>
              <img src={item.img} alt={item.name} />
              <h4>{item.name}</h4>
              <p className="price">From ₹{item.price}</p>

              <button
                onClick={() =>
                  navigate(`/menu/${item.id}`, { state: { item } })
                }
              >
                BUY NOW
              </button>
            </div>
          ))
        ) : (
          <p style={{ textAlign: "center", width: "100%" }}>
            No items found
          </p>
        )}
      </div>

      <Footer />
    </>
  );
}