import React from "react";
import { Link } from "react-router-dom";

function Header() {
  const storedData = localStorage.getItem("mydata");
  let user = storedData ? JSON.parse(storedData) : null;

  function logout() {
    localStorage.clear();
    window.location = "/";
  }
  

  return (
    <>
    <div className="hero_bg_box">
        <div className="img-box">
          <img src="assets/images/hero-bg.jpg" alt="" />
        </div>
      </div>
    
    <header className="header_section">
      <div className="header_top">
        <div className="container-fluid">
          <div className="contact_link-container">
            <a href="#" className="contact_link1">
              <i className="fa fa-map-marker" aria-hidden="true"></i>
              <span>Vadodara</span>
            </a>
            <a href="#" className="contact_link2">
              <i className="fa fa-phone" aria-hidden="true"></i>
              <span>Call : +01 1234567890</span>
            </a>
            <a href="#" className="contact_link3">
              <i className="fa fa-envelope" aria-hidden="true"></i>
              <span>demo@gmail.com</span>
            </a>
          </div>
        </div>
      </div>
      <div className="header_bottom">
        <div className="container-fluid">
          <nav className="navbar navbar-expand-lg custom_nav-container">
            <Link className="navbar-brand" to="/">
              <span>Viseas</span>
            </Link>
            <button className="navbar-toggler" type="button" data-toggle="collapse" data-target="#navbarSupportedContent">
              <span className=""></span>
            </button>
            <div className="collapse navbar-collapse ml-auto" id="navbarSupportedContent">
              <ul className="navbar-nav">
                <li className="nav-item"><Link className="nav-link" to="/">Home</Link></li>
                <li className="nav-item"><Link className="nav-link" to="/services">Services</Link></li>
                <li className="nav-item"><Link className="nav-link" to="/addservice">Add Service</Link></li>
                <li className="nav-item"><Link className="nav-link" to="/about">About</Link></li>
                <li className="nav-item"><Link className="nav-link" to="/countries">Countries</Link></li>
                <li className="nav-item"><Link className="nav-link" to="/contact">Contact us</Link></li>
                {user ? (
                  <>
                    <li className="nav-item nav-link">Welcome, {user.name || user.email}</li>
                    <li className="nav-item">
                      <button className="btn btn-danger" onClick={logout}>Logout</button>
                    </li>
                  </>
                ) : (
                  <>
                    <li className="nav-item">
                      <Link to="/register">
                        <button className="btn btn-primary">Register</button>
                      </Link>
                    </li>
                    <li className="nav-item">
                      <Link to="/login">
                        <button className="btn btn-secondary">Login</button>
                      </Link>
                    </li>
                  </>
                )}
              </ul>
            </div>
          </nav>
        </div>
      </div>
    </header>
    </>
  );
}

export default Header;
