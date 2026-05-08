import React, { useState } from "react";
import Topbar from "../../components/Topbar/Topbar";
import Navbar from "../../components/Navbar/Navbar";
import Footer from "../../components/Footer/Footer";
import "./Contactus.css";

import {
  FaPhone,
  FaEnvelope,
  FaMapMarkerAlt,
  FaFacebookF,
  FaInstagram,
  FaWhatsapp,
  FaYoutube
} from "react-icons/fa";

export default function Contactus() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [showPopup, setShowPopup] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!name || !email) {
      alert("Please fill Name and Email");
      return;
    }

    setShowPopup(true);

    // clear form
    setName("");
    setEmail("");
    setMessage("");
  };

  return (
    <>
      <Topbar />
      <Navbar />

      <div>
        <nav className="breadcrumb">
          <a href="/home">Home</a>
          <span className="arrow">›</span>
          <span className="active">Contact Us</span>
        </nav>
        <h1 className="contact-title">Contact Us</h1>
      </div>

      <div className="contact-container">
        <div className="contact-content">

          <form className="contact-form" onSubmit={handleSubmit}>
            <h2>Contact Form</h2>

            <label>Name</label>
            <input
              type="text"
              placeholder="Your Name"
              className="contact-input"
              value={name}
              onChange={(e) => setName(e.target.value)}
            />

            <label>Email</label>
            <input
              type="email"
              placeholder="Your Email"
              className="contact-input"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />

            <label>Message</label>
            <textarea
              placeholder="Your Message (optional)"
              className="contact-textarea"
              value={message}
              onChange={(e) => setMessage(e.target.value)}
            />

            <button type="submit" className="contact-button">
              Send Message
            </button>
          </form>

          {/* RIGHT SIDE */}
          <div className="contact-details">
            <h3>Address</h3>
            <div className="detail-item">
              <FaMapMarkerAlt />
              <span>Khalsa Tower, 453/411 Dharampur, opposite Bata showroom</span>
            </div>

            <h3>Phone</h3>
            <div className="detail-item">
              <FaPhone />
              <span>7983871915</span>
            </div>
            <div className="detail-item">
              <FaPhone />
              <span>0135-3158535</span>
            </div>

            <h3>Email</h3>
            <div className="detail-item">
              <FaEnvelope />
              <span>care@popskitchen.in</span>
            </div>

            <h3>Escalations</h3>
            <div className="detail-item align-start">
              <FaMapMarkerAlt />
              <span>
                If not satisfied, escalate at care@popskitchen.in — Founder
              </span>
            </div>

            <h3>Follow Us</h3>
            <div className="social-icons">
              <FaFacebookF />
              <FaInstagram />
              <FaWhatsapp />
              <FaYoutube />
            </div>
          </div>

        </div>
      </div>

      {showPopup && (
        <div className="popup">
          <div className="popup-box">
            <p>Message sent successfully ✅</p>
            <button onClick={() => setShowPopup(false)}>OK</button>
          </div>
        </div>
      )}

      <Footer />
    </>
  );
}