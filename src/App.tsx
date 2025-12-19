/*import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <div>
        <a href="https://vite.dev" target="_blank">
          <img src={viteLogo} className="logo" alt="Vite logo" />
        </a>
        <a href="https://react.dev" target="_blank">
          <img src={reactLogo} className="logo react" alt="React logo" />
        </a>
      </div>
      <h1>Vite + React</h1>
      <div className="card">
        <button onClick={() => setCount((count) => count + 1)}>
          count is {count}
        </button>
        <p>
          Edit <code>src/App.tsx</code> and save to test HMR
        </p>
      </div>
      <p className="read-the-docs">
        Click on the Vite and React logos to learn more
      </p>
    </>
  )
}

export default App*/


/*import { Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import Services from "./pages/Services";
import About from "./pages/About";
import Contact from "./pages/Contact";
import Login from "./pages/Login";

function App() {
  return (
    <>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/services" element={<Services />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/login" element={<Login />} />
      </Routes>
    </>
  );
}

export default App;*/


import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";

function Navbar() {
  return (
    <nav className="bg-gradient-to-r from-orange-500 to-yellow-400 shadow-md p-4">
      <div className="container mx-auto flex justify-between items-center">
        <h1 className="text-white text-2xl font-bold">DesiServEase</h1>
        <div className="space-x-6">
          <Link to="/" className="text-white hover:text-gray-200 font-medium">
            Home
          </Link>
          <Link to="/services" className="text-white hover:text-gray-200 font-medium">
            Services
          </Link>
          <Link to="/about" className="text-white hover:text-gray-200 font-medium">
            About Us
          </Link>
          <Link to="/contact" className="text-white hover:text-gray-200 font-medium">
            Contact
          </Link>
          <Link
            to="/login"
            className="bg-white text-orange-600 px-4 py-2 rounded-lg font-semibold hover:bg-gray-100"
          >
            Login
          </Link>
        </div>
      </div>
    </nav>
  );
}

function Home() {
  return (
    <section className="flex flex-col items-center justify-center text-center py-20 bg-gradient-to-r from-yellow-100 to-orange-50">
      <h2 className="text-4xl font-bold text-gray-800 mb-4">
        Welcome to DesiServEase
      </h2>
      <p className="text-gray-600 max-w-xl mb-6">
        Your trusted partner for quick, reliable and professional domestic services.
      </p>
      <button className="bg-orange-500 text-white px-6 py-3 rounded-lg hover:bg-orange-600">
        Get Started
      </button>
    </section>
  );
}

function Services() {
  return (
    <section className="p-10 text-center bg-white">
      <h2 className="text-3xl font-bold text-orange-500 mb-6">Our Services</h2>
      <p className="text-gray-700">
        We provide a variety of local and domestic services for your convenience.
      </p>
    </section>
  );
}

function About() {
  return (
    <section className="p-10 text-center bg-yellow-50">
      <h2 className="text-3xl font-bold text-orange-500 mb-4">About Us</h2>
      <p className="text-gray-700 max-w-2xl mx-auto">
        DesiServEase is dedicated to connecting you with reliable professionals 
        for your everyday needs — from courier and cleaning to personal services.
      </p>
    </section>
  );
}

function Contact() {
  return (
    <section className="p-10 text-center bg-white">
      <h2 className="text-3xl font-bold text-orange-500 mb-4">Contact Us</h2>
      <p className="text-gray-700">Email: info@desiservease.com</p>
      <p className="text-gray-700">Phone: +91 98765 43210</p>
    </section>
  );
}

function Login() {
  return (
    <section className="flex flex-col items-center justify-center h-screen bg-orange-50">
      <h2 className="text-3xl font-bold text-orange-600 mb-6">Login</h2>
      <form className="bg-white shadow-lg rounded-xl p-8 w-80">
        <input
          type="email"
          placeholder="Email"
          className="w-full mb-4 px-4 py-2 border rounded-lg"
        />
        <input
          type="password"
          placeholder="Password"
          className="w-full mb-4 px-4 py-2 border rounded-lg"
        />
        <button className="w-full bg-orange-500 text-white py-2 rounded-lg hover:bg-orange-600">
          Login
        </button>
      </form>
    </section>
  );
}

export default function App() {
  return (
    <Router>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/services" element={<Services />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/login" element={<Login />} />
      </Routes>
    </Router>
  );
}


