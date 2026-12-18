import React, { useState } from "react";
import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
import Writing from "./pages/Writing";
import Sea from "./components/Sea";
import "./styles/App.css";

const Home = () => {
  // TEMP: preview toggle between animated and static ship – remove once decided
  const [animated, setAnimated] = useState(true);

  return (
  <>
    <header className="intro">
      <h1>Seán Finnegan</h1>
      <p className="lede">
        Irish engineer, working on GTM at {" "}
        <a href="https://www.luminatemed.com" target="_blank" rel="noreferrer">Luminate Medical</a>{" "}
        (YC S21).
      </p>
    </header>

    <section className="about">
      <p>
        Before joining Luminate, I built agentic developer tools and cloud infrastructure at Fidelity
        Investments. Before that, I co-founded a retail data startup that signed Europe's largest retailer (
        <a
          href="https://www.independent.ie/business/irish/30-under-30-young-guns-who-are-shooting-for-the-stars/41045671.html"
          target="_blank"
          rel="noreferrer"
        >30 Under 30</a>
        ).
      </p>
      <p>
        Outside of work, I spend a lot of time on side projects and outdoors.
      </p>
    </section>

    <nav className="links">
      <a href="https://www.github.com/seanfinnegan" target="_blank" rel="noreferrer">GitHub</a>
      <a href="https://www.linkedin.com/in/sean-finnegan-/" target="_blank" rel="noreferrer">LinkedIn</a>
      <Link to="/writing">Writing →</Link>
    </nav>

    <Sea animated={animated} />

    <button className="sea-toggle" onClick={() => setAnimated((a) => !a)}>
      Ship: {animated ? "animated" : "static"}
    </button>
  </>
  );
};

const App = () => (
  <Router>
    <div className="site">
      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/writing" element={<Writing />} />
        </Routes>
      </main>
      <footer className="footer">© {new Date().getFullYear()} Seán Finnegan</footer>
    </div>
  </Router>
);

export default App;
