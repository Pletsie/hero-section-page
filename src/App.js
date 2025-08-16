// src/App.js
import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Hero from "./components/Hero"; // ✅ Make sure the path is correct

// Temporary placeholder pages
function About() {
  return <h1 className="text-3xl text-center mt-10">About Page</h1>;
}

function Create() {
  return <h1 className="text-3xl text-center mt-10">Create Page</h1>;
}

function Blog() {
  return <h1 className="text-3xl text-center mt-10">Blog Page</h1>;
}

function Gallery() {
  return <h1 className="text-3xl text-center mt-10">Gallery Page</h1>;
}

function Contact() {
  return <h1 className="text-3xl text-center mt-10">Contact Page</h1>;
}

export default function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Hero />} />
        <Route path="/about" element={<About />} />
        <Route path="/create" element={<Create />} />
        <Route path="/blog" element={<Blog />} />
        <Route path="/gallery" element={<Gallery />} />
        <Route path="/contact" element={<Contact />} />
      </Routes>
    </Router>
  );
}

