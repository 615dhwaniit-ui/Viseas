import React, { useState } from "react";

function AddService() {
  const [serviceName, setServiceName] = useState("");
  const [description, setDescription] = useState("");
  const [city, setCity] = useState("");
  const [serviceImage, setServiceImage] = useState(null);
  const [servicePrice, setServicePrice] = useState("");
  const [message, setMessage] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    const formData = new FormData();
    formData.append("serviceName", serviceName);
    formData.append("description", description);
    formData.append("city", city);
    formData.append("serviceImage", serviceImage);
    formData.append("servicePrice", servicePrice);

    try {
      const response = await fetch("http://localhost:1339/api/services", {
        method: "POST",
        body: formData,
      });

      const data = await response.json();
      if (response.ok) {
        setMessage("Service added successfully!");
        setServiceName("");
        setDescription("");
        setCity("");
        setServiceImage(null);
        setServicePrice("");
      } else {
        setMessage(data.message || "Failed to add service.");
      }
    } catch (error) {
      setMessage("Error: " + error.message);
    }
  };

  return (
    <>
      <div className="add-service-container" style={{ textAlign: "center" }}>
        <h2>Add Service</h2>
        {message && <p className="message-text">{message}</p>}
        <form onSubmit={handleSubmit} style={{ display: "inline-block", textAlign: "left" }}>
          <div style={{ marginBottom: "10px" }}>
            <label style={{ display: "inline-block", width: "120px", textAlign: "right",  textDecorationColor: "red", marginRight: "10px" }}>Service Name:</label>
            <input
              type="text"
              value={serviceName}
              onChange={(e) => setServiceName(e.target.value)}
              required
              style={{ width: "250px" }}
            />
          </div>
          <div style={{ marginBottom: "10px" }}>
            <label style={{ display: "inline-block", width: "120px", textAlign: "right", marginRight: "10px" }}>Description:</label>
            <textarea
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              required
              style={{ width: "250px", height: "80px" }}
            />
          </div>
          <div style={{ marginBottom: "10px" }}>
            <label style={{ display: "inline-block", width: "120px", textAlign: "right", marginRight: "10px" }}>City:</label>
            <input
              type="text"
              value={city}
              onChange={(e) => setCity(e.target.value)}
              required
              style={{ width: "250px" }}
            />
          </div>
          <div style={{ marginBottom: "10px" }}>
            <label style={{ display: "inline-block", width: "120px", textAlign: "right", marginRight: "10px" }}>Service Image:</label>
            <input
              type="file"
              accept="image/*"
              onChange={(e) => setServiceImage(e.target.files[0])}
              required
            />
          </div>
          <div style={{ marginBottom: "10px" }}>
            <label style={{ display: "inline-block", width: "120px", textAlign: "right", marginRight: "10px" }}>Service Price:</label>
            <input
              type="number"
              value={servicePrice}
              onChange={(e) => setServicePrice(e.target.value)}
              required
              min="0"
              step="0.01"
              style={{ width: "250px" }}
            />
          </div>
          <button type="submit">Add Service</button>
        </form>
      </div>
      <style jsx>{`
        .message-text {
          text-align: center;
        }
      `}</style>
    </>
  );
}

export default AddService;
