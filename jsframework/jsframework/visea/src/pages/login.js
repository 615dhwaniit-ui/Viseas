import React from "react";
import swal from "sweetalert2";
import Axios from "axios";
import { Link } from 'react-router-dom';
import { useForm } from "react-hook-form";
import { useNavigate } from "react-router-dom";

function Login() {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm();
  const navigate = useNavigate();

  const onSubmit = (data) => {
    Axios.post('http://localhost:1339/api/login', {
      email: data.email,
      pass: data.pass,
    })
      .then((response) => {
        if (response.data.message === "Login successful") {
          let obj = {
            sname: response.data.user.name,
            email: response.data.user.email,
          };
          localStorage.setItem("mydata", JSON.stringify(obj));
          swal.fire("Welcome", `Welcome ${response.data.user.name}`, "success");
          navigate('/');
        } else {
          swal.fire("Error", "Invalid login", "error");
        }
      })
      .catch((error) => {
        if (error.response) {
          swal.fire("Error", error.response.data.message, "error");
        } else {
          swal.fire("Error", "An error occurred during login", "error");
        }
      });
  };

  return (
    <>
      <section className="w3l-contact" id="login">
        <div className="contact-infubd py-5">
          <div className="container py-lg-3">
            <div className="contact-grids row">
              <div className="col-lg-6 mt-lg-0 mt-5 contact-right">
                <form className="signin-form" onSubmit={handleSubmit(onSubmit)}>
                  <div className="input-grids">
                    <div className="form-group">
                      <input
                        type="email"
                        placeholder="Email"
                        className="contact-input"
                      {...register("email", {
                          required: "Email is required",
                          pattern: {
                            value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                            message: "Invalid email format",
                          },
                        })}
                      />
                      {errors.email && <p style={{ color: "red" }}>{errors.email.message}</p>}
                    </div>
                    <div className="form-group">
                      <input
                        type="password"
                        placeholder="Password"
                        className="contact-input"
                        {...register("pass", { required: "Password is required" })}
                      />
                      {errors.pass && <p style={{ color: "red" }}>{errors.pass.message}</p>}
                    </div>
                  </div>
                  <div className="text-left">
                    <button type="submit" className="btn btn-style btn-primary">Login</button> <br /> <br />
                    <Link to="/register" className="text-right">Don't have an account? Register here</Link> <br />
                    <Link to="/forgotpass">Forgot Password</Link>
                  </div>
                </form>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

export default Login;
