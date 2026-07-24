import React from "react";

function Countries() {
  const countries = [
    { name: "France", img: "/assets/images/c1.jpg" },
    { name: "Canada", img: "/assets/images/c2.jpg" },
    { name: "United States", img: "/assets/images/c3.jpg" },
    { name: "New Zealand", img: "/assets/images/c4.jpg" },
    { name: "Australia", img: "/assets/images/c5.jpg" },
    { name: "Spain", img: "/assets/images/c6.jpg" }
  ];
  return (
    <section className="country_section layout_padding">
      <div className="container">
        <div className="heading_container heading_center">
          <h2>Choose Country</h2>
          <p>Select country you want to apply visa for</p>
        </div>
        <div className="row">
          {countries.map((country, index) => {
            return (
              <div key={index} className="col-md-4">
                <a href="#" className="box">
                  <img src={country.img} alt={country.name} />
                  <div className="detail-box">
                    <h3>{country.name}</h3>
                  </div>
                </a>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export default Countries;
