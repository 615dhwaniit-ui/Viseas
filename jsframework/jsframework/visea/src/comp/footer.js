import React from "react";

function Footer() {
  return (
    <>
      <section className="info_section">
        <div className="container">
          <div className="row">
            <div className="col-md-3 info_logo">
              <a className="navbar-brand" href="/">
                <span>Viseas</span>
              </a>
              <p>Dolor sit amet, consectetur magna aliqua. Ut enim ad minim veniam, quisdotempor incididunt r</p>
            </div>
            <div className="col-md-3 info_links">
              <h5>Useful Link</h5>
              <ul>
                <li><a href="#">Dolor sit amet, consectetur</a></li>
                <li><a href="#">Magna aliqua. Ut enim ad</a></li>
                <li><a href="#">Minim veniam</a></li>
                <li><a href="#">Quisdotempor incididunt r</a></li>
              </ul>
            </div>
            <div className="col-md-3 info_info">
              <h5>Contact Us</h5>
              <div className="info_contact">
                <a href="#"><i className="fa fa-map-marker"></i><span>Lorem ipsum dolor sit amet</span></a>
                <a href="#"><i className="fa fa-phone"></i><span>Call : +01 1234567890</span></a>
                <a href="#"><i className="fa fa-envelope"></i><span>demo@gmail.com</span></a>
              </div>
            </div>
            <div className="col-md-3 info_form">
              <h5>Newsletter</h5>
              <form action="#"><input type="email" placeholder="Enter your email" /><button>Subscribe</button></form>
              <div className="social_box">
                <a href="#"><i className="fa fa-facebook"></i></a>
                <a href="#"><i className="fa fa-twitter"></i></a>
                <a href="#"><i className="fa fa-youtube"></i></a>
                <a href="#"><i className="fa fa-instagram"></i></a>
              </div>
            </div>
          </div>
        </div>
      </section>
      <footer className="container-fluid footer_section">
        <p>&copy; <span id="displayYear"></span> All Rights Reserved By <a href="https://html.design/">Free Html Templates</a></p>
      </footer>
    </>
  );
}

export default Footer;
