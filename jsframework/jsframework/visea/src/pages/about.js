import React from "react";

function About() {
  return (
    <section className="about_section layout_padding">
      <div className="container">
        <div className="row">
          <div className="col-lg-6 px-0">
            <div className="img_container">
              <div className="img-box">
                <img src="/assets/images/about-img.jpg" alt="About" />
              </div>
            </div>
          </div>
          <div className="col-lg-6 px-0">
            <div className="detail-box">
              <div className="heading_container">
                <h2>Who Are We?</h2>
              </div>
              <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.</p>
              <div className="btn-box">
                <a href="#">Read More</a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default About;
