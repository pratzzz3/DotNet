
import React from "react";

import { BrowserRouter as Router, Routes, Route, Link, Outlet, useNavigate } from "react-router-dom";
 
// Home Page Component with navigation button

const Home = () => {

  const navigate = useNavigate();

  return (
<div>
<h2>Home Page</h2>
<button onClick={() => navigate("/contact")}>Go to Contact</button>
</div>

  );

};
 
// About Page Component with nested routes

const About = () => {

  return (
<div>
<h2>About Page</h2>
<nav>
<ul>
<li><Link to="team">Our Team</Link></li>
<li><Link to="company">Our Company</Link></li>
</ul>
</nav>
<Outlet /> {/* Nested routes rendered here */}
</div>

  );

};
 
// Other Page Components

const Contact = () => <h2>Contact Page</h2>;

const Team = () => <h2>Team Page</h2>;

const Company = () => <h2>Company Page</h2>;
 
// Main Routing Component

export function BasicRouting() {

  return (
<Router>
<nav>
<ul>
<li><Link to="/">Home</Link></li>
<li><Link to="/about">About</Link></li>
<li><Link to="/contact">Contact</Link></li>
</ul>
</nav>
 
      <Routes>
<Route path="/" element={<Home />} />
<Route path="/about" element={<About />}>
<Route path="team" element={<Team />} />
<Route path="company" element={<Company />} />
</Route>
<Route path="/contact" element={<Contact />} />
</Routes>
</Router>

  );

}
 