import React, { useEffect, useState } from "react";
import axios from "axios";

function Services() {
  const [services, setServices] = useState([]);

  useEffect(() => {
    fetchServices();
    loadRazorpayScript();
  }, []);

  const loadRazorpayScript = () => {
    const script = document.createElement("script");
    script.src = "https://checkout.razorpay.com/v1/checkout.js";
    script.async = true;
    document.body.appendChild(script);
  };

  const fetchServices = async () => {
    try {
      const res = await axios.get("http://localhost:1339/api/services");
      setServices(res.data);
    } catch (error) {
      console.error("Failed to fetch services", error);
    }
  };

  const handleBookService = (serviceId) => {
    const service = services.find((s) => s.id === serviceId);
    if (!service) {
      alert("Service not found.");
      return;
    }

    const merchant_order_id = "ORD" + new Date().getTime(); 

    const userData = localStorage.getItem("mydata");
    let userEmail = "";
    if (userData) {
      try {
        const userObj = JSON.parse(userData);
        userEmail = userObj.email || "";
      } catch (error) {
        userEmail = "";
      }
    }

    const options = {
      key: "rzp_test_l6UDxYlgt1x3Eo",
      amount: service.servicePrice * 100, 
      name: "Viseas",
      description: "Booking For Service",
      currency: "INR",
      prefill: {
        name: "Ayush",
        email: userEmail,
        contact: "9898989898",
      },
      notes: {
        soolegal_order_id: merchant_order_id,
      },
      handler: function (response) {
        axios
          .post("http://localhost:1339/api/savebooking", {
            destid: service.id,
            price: service.servicePrice,
            email: userEmail
          })
          .then((res) => {
            if (res.data.message) {
              alert(res.data.message);
              window.location = "/";
            } else {
              alert("Unsuccessful");
              window.location = "/";
            }
          });
      },
      theme: {
        color: "#528FF0",
      },
    };

    var rzp1 = new window.Razorpay(options);
    rzp1.open();
  };

  return (
    <section className="service_section layout_padding">
      <div className="container">
        <div className="heading_container heading_center">
          <h2>Our services</h2>
        </div>
        <div className="row">
          {services.map((service) => (
            <div key={service.id} className="col-md-6">
              <div className="box">
                <div className="img-box">
                  <img
                    src={`http://localhost:1339/public/${service.serviceImage}`}
                    alt={service.serviceName}
                  />
                </div>
                <div className="detail-box">
                  <h6>{service.serviceName}</h6>
                  <p>{service.description}</p>
                  <p>City: {service.city}</p>
                  <p>Price: ₹{service.servicePrice}</p>
                  <button onClick={() => handleBookService(service.id)}>
                    Book Service
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Services;
