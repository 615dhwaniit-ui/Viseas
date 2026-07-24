import React, { useState } from "react";
import Axios from "axios";
import swal from "sweetalert2";
import { Link } from "react-router-dom";
import { useForm } from "react-hook-form";

function Register() {
  const [emailExists, setEmailExists] = useState(false);

  const {
    register,
    handleSubmit,
    watch,
    formState: { errors },
  } = useForm();

  const checkEmail = async (email) => {
    try {
      const res = await Axios.post("http://localhost:1339/api/checkemail", { email });
      setEmailExists(res.data.exists);
    } catch (err) {
      console.error("Error checking email", err);
    }
  };

  const onSubmit = async (data) => {
    if (emailExists) {
      swal.fire("Error", "Email already registered", "error");
      return;
    }

    if (data.pass !== data.confirmPass) {
      swal.fire("Error", "Passwords do not match", "error");
      return;
    }

    try {
      await Axios.post("http://localhost:1339/api/insert", {
        name: data.name,
        email: data.email,
        mobile: data.mobile,
        pass: data.pass,
      });
      swal.fire("Success", "Registration successful", "success");
      window.location = "/login";
    } catch (err) {
      swal.fire("Error", "Registration failed", "error");
    }
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)}>
      <input
        type="text"
        placeholder="Name"
        {...register("name", {
          required: "Name is required",
          pattern: {
            value: /^[A-Za-z\s]+$/,
            message: "Only letters and spaces allowed",
          },
        })}
      /><br />
      {errors.name && <p style={{ color: "red" }}>{errors.name.message}</p>}

      <input
        type="email"
        placeholder="Email"
        {...register("email", {
          required: "Email is required",
          pattern: {
            value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
            message: "Invalid email",
          },
        })}
        onBlur={(e) => checkEmail(e.target.value)}
      /><br />
      {errors.email && <p style={{ color: "red" }}>{errors.email.message}</p>}
      {emailExists && <p style={{ color: "red" }}>Email already exists</p>}

      <input
        type="text"
        placeholder="Mobile"
        {...register("mobile", {
          required: "Mobile is required",
          pattern: {
            value: /^[0-9]{10}$/,
            message: "Must be 10 digits",
          },
        })}
      /><br />
      {errors.mobile && <p style={{ color: "red" }}>{errors.mobile.message}</p>}

      <input
        type="password"
        placeholder="Password"
        {...register("pass", {
          required: "Password is required",
          minLength: {
            value: 6,
            message: "At least 6 characters",
          },
        })}
      /><br />
      {errors.pass && <p style={{ color: "red" }}>{errors.pass.message}</p>}

      <input
        type="password"
        placeholder="Confirm Password"
        {...register("confirmPass", {
          required: "Confirm password is required",
          validate: (value) => value === watch("pass") || "Passwords do not match",
        })}
      />
      <br />
      <br />
      {errors.confirmPass && <p style={{ color: "red" }}>{errors.confirmPass.message}</p>}

      <button type="submit">Register</button>
       <p>
        Already have an Account? <Link to="/login">Login</Link>
      </p>
    </form>
  );
}

export default Register;
