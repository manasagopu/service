/*import React from "react";

function Home() {
  return (
    <div className="page">
      <h1>Welcome to DesiServEase</h1>
      <p>Your one-stop platform for all doorstep services.</p>
    </div>
  );
}

export default Home;*/

/*import React from "react";

const Home: React.FC = () => {
  return (
    <div className="page">
      <h1>Welcome to DesiServEase</h1>
      <p>Your one-stop platform for all doorstep services.</p>
    </div>
  );
};

export default Home;*/

/*import React from "react";
import heroImage from "../assets/hero.jpg"; 

const Home: React.FC = () => {
  return (
    <div
      style={{
        textAlign: "center",
        padding: "40px",
        backgroundColor: "#f9f9f9",
      }}
    >
      <h1>Welcome to SwiftShip</h1>
      <p>Your trusted courier service</p>

      <img
        src={heroImage}
        alt="Courier delivery"
        style={{
          width: "80%",
          height: "auto",
          borderRadius: "10px",
          marginTop: "20px",
          boxShadow: "0 4px 8px rgba(0, 0, 0, 0.2)",
        }}
      />
    </div>
  );
};

export default Home;*/

/**import React from "react";
import heroImage from "../assets/hero.jpg";
import "./Home.css"; // we'll add this next

const Home: React.FC = () => {
  return (
    <section className="hero-section">
      <img src={heroImage} alt="Courier delivery" className="hero-bg" />
      <div className="hero-content">
        <h1>Speed You Trust, 
            Service You Deserve</h1>
        <p>We handle your deliveries, shopping, and local errands 
           with ease — giving you more time for the things you love.</p>
      </div>
    </section>
  );
};

export default Home;*/

/*import React from "react";
import "./Home.css";
import heroImage from "../assets/hero.jpg";

const Home: React.FC = () => {
  return (
    <section className="hero-container">
      <div className="hero-text">
        <h1>Speed You Trust,Service You Deserve</h1>
        <p>We handle your deliveries, shopping, and local errands with ease — giving you more time for the things you love.</p>
        <button className="hero-btn">Explore Our Services</button>
      </div>

      <div className="hero-image-wrapper">
        <img src={heroImage} alt="Courier" className="hero-image" />
      </div>
    </section>
  );
};

export default Home;*/

/*import React from "react";
import "./Home.css";
import heroImage from "../assets/hero.jpg";

const Home: React.FC = () => {
  return (
    <section className="hero-container">
      <div className="hero-text">
        <h1>Speed You Trust,Service You Deserve</h1>
        <p>
          We handle your deliveries, shopping, and local errands with ease — giving you more time for the things you love.
        </p>
        <button className="hero-btn">Explore Our Services</button>
      </div>

      <div className="hero-image-wrapper">
        <img src={heroImage} alt="Courier Service" className="hero-image" />
      </div>
    </section>
    
  );
};

export default Home;*/

import React from "react";
import "./Home.css";
import heroImage from "../assets/hero.jpg";

const Home: React.FC = () => {
  return (
    <main>
      {/* --- Hero Section --- */}
      <section className="hero-container">
        <div className="hero-text">
          <h1>Speed You Trust, Service You Deserve</h1>
        <p>
          We handle your deliveries, shopping, and local errands with ease — giving you more time for the things you love.
        </p>
        <button className="hero-btn">Explore Our Services</button>
        </div>

        <div className="hero-image-wrapper">
          <img src={heroImage} alt="Courier Service" className="hero-image" />
        </div>
      </section>

      {/* --- After Hero Section (Two Sentences) --- */}
      <section className="after-hero">
        <h2>
          Made Just the Way You Need<br />
        </h2>
        <p>
          Whether it’s a document or a full shipment, our reliable partners ensure safe, on-time delivery.
        </p>
      </section>
      {/* --- Services Section --- */}
      <section className="services">
        <div className="service-grid">
          <div className="service-box">
            <h3>Freight Shipping</h3>
            <p>Customized shipping solutions for oversized or heavy cargo.</p>
          </div>
          <div className="service-box">
            <h3>Medical Courier</h3>
            <p>We specialize in secure, on-time delivery of critical medical shipments for hospitals and labs.</p>
          </div>
          <div className="service-box">
            <h3>Same Day Delivery</h3>
            <p>Urgent parcels? We deliver them safely on the very same day, right to your doorstep.</p>
          </div>
          <div className="service-box">
            <h3>International Shipping</h3>
            <p>Connecting you to global destinations with trusted courier partners.</p>
          </div>
          <div className="service-box">
            <h3>Fast Track Delivery</h3>
            <p>Priority service designed to get your packages delivered faster.</p>
          </div>
          <div className="service-box">
            <h3>Document Courier</h3>
            <p>Priority service designed to get your packages delivered faster.</p>
          </div>
        </div>
      </section>
      {/* --- 3-Step Process Section --- */}
<section className="steps">
  <p>From booking to doorstep delivery — we make it effortless</p>
  <h2>Start Shipping in Just 3 steps</h2>
  <div className="steps-container">
    <div className="step-box">
      <h3>1. Book Your Shipment</h3>
      <p>Enter your shipment details, choose a service, and confirm your order.</p>
    </div>
    <div className="step-box">
      <h3>2.  We Handle & Collect</h3>
      <p>Our courier partner picks up your parcel and prepares it for dispatch.</p>
    </div>
    <div className="step-box">
      <h3>3. Delivered Securely</h3>
      <p>Your shipment arrives safely at its destination on time, every time.</p>
    </div>
  </div>
</section>
<section className="after-hero">
        <h2>
          Hear it From Users<br />
        </h2>
        <p>Flexible delivery solutions designed for your lifestyle — quick, secure, and always dependable.</p>
      </section>
      {/* --- Additional 3 Boxes Section --- */}
<section className="feature-section">
  <div className="feature-grid">
    <div className="feature-box">
      <p>
“The best courier service I’ve tried. Hassle-free pickup, real-time tracking, and quick delivery.” </p>
<span className="author">— Arjun Patel, Mumbai</span>
    </div>
    <div className="feature-box">
      <p>
“They handled my fragile package with great care. Truly dependable and professional service.”</p>
<span className="author">—Sneha Reddy, Chennai</span>
    </div>
    <div className="feature-box">
      <p>
“Affordable pricing, quick turnaround, and great communication. If you want peace of mind when sending packages, this is the courier to choose.”</p>
<span className="author">— Ananya Rao, Bangalore</span>
    </div>
  </div>
</section>
{/* --- Footer Section --- */}
<footer className="footer">
  <div className="footer-container">
    <div className="footer-about">
      <h3>DesiServEase</h3>
      <p>Compassionate care for every stage of life. your Family’s trusted partner in health and wellness.</p>
    </div>

    <div className="footer-links">
      <h4>Company</h4>
      <ul>
        <li><a href="#">About Us</a></li>
        <li><a href="#">Careers</a></li>
        <li><a href="#">Resources</a></li>
        <li><a href="#">Contact</a></li>
      </ul>
    </div>

    <div className="footer-contact">
      <h4>Contact Us</h4>
      <p>Email: support@swiftship.com</p>
      <p>Phone: +91 98765 43210</p>
      <p>Address: Hyderabad, India</p>
    </div>
  </div>

  <div className="footer-bottom">
    <p>© 2025 DesiServEase. All rights reserved.</p>
  </div>
</footer>

    </main>
  );
};

export default Home;









