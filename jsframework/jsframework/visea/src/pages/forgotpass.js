import React, { useState } from "react";
import Axios from "axios";
import swal from "sweetalert2";

function ForgotPassword() {
  const [email, setEmail] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await Axios.post("http://localhost:1339/api/forgotpass", { email });
      swal.fire("Success", res.data || "Email sent!", "success");
    } catch (err) {
      const errorMessage = err.response && err.response.data && err.response.data.message
        ? err.response.data.message
        : "Failed to send password";
      swal.fire("Error", errorMessage, "error");
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <input
        type="email"
        placeholder="Enter Email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        required
      /> <br /><br />
      <button type="submit">Reset Password</button>
    </form>
  );
}

export default ForgotPassword;