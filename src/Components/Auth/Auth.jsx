import React, { useState } from "react";
import "./Auth.css";
import { registerUser, loginUser } from "../../Api/AuthApi";
import Swal from "sweetalert2";
import { useNavigate } from "react-router-dom";

function Auth() {
  const [isLogin, setIsLogin] = useState(false);
  const navigate = useNavigate();
  const [showPassword, setShowPassword] = useState(false);

  const [formData, setFormData] = useState({
    username: "",
    email: "",
    password: "",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async () => {
    try {
      if (!isLogin) {
        // REGISTER
        const payload = {
          name: formData.username,
          email: formData.email,
          password: formData.password,
        };

        const res = await registerUser(payload);
        console.log("REGISTER:", res.data);

        if (res.status === 200) {
          Swal.fire({
            icon: "success",
            text: "Registration Successful! Please Login.",
            position: "top-end",
            timer: 3000,
            showConfirmButton: false,
            toast: true,
          });

          setIsLogin(true);
        }
      } else {
        // LOGIN
        const credentials = {
          email: formData.email,
          password: formData.password,
        };

        const res = await loginUser(credentials);
        console.log("LOGIN:", res.data);

        if (res.status === 200) {
          localStorage.setItem("token", res.data.token);

          Swal.fire({
            icon: "success",
            text: "Login successful!",
            position: "top-end",
            timer: 3000,
            showConfirmButton: false,
            toast: true,
          });

          navigate("/dashboard");
        }
      }
    } catch (err) {
      console.log(err);
      Swal.fire({
        icon: "error",
        text: "Something went wrong!",
      });
    }
  };

  return (
    <div className="auth-wrapper">
      <div className="auth-tracker">
        <h4>
          <i className="bi bi-coin"></i> Budget Tracker
        </h4>

        <h2>{isLogin ? "Login" : "Register"}</h2>

        <div className="row">
          {!isLogin && (
            <div className="col-12 input-field">
              <label>UserName</label>
              <input
                type="text"
                placeholder="Username Here"
                value={formData.username}
                name="username"
                onChange={handleChange}
              />
            </div>
          )}

          <div className="col-12 input-field">
            <label>Email</label>
            <input
              type="email"
              placeholder="Email Here"
              value={formData.email}
              name="email"
              onChange={handleChange}
            />
          </div>

          <div className="col-12 input-field">
            <label>Password</label>
            <input
              type={showPassword ? "text" : "password"}
              placeholder="Password"
              value={formData.password}
              name="password"
              onChange={handleChange}
            />

            <i
              className={`fa-solid ${showPassword ? "fa-eye-slash" : "fa-eye"}`}
              onClick={() => setShowPassword(!showPassword)}
            ></i>
          </div>
        </div>

        <button className="auth-submit-btn" onClick={handleSubmit}>
          {isLogin ? "Login" : "Register"}
        </button>

        <div className="auth-switch-text">
          {isLogin ? (
            <p>
              Create new account?{" "}
              <span onClick={() => setIsLogin(false)}>Register</span>
            </p>
          ) : (
            <p>
              Already have an account?{" "}
              <span onClick={() => setIsLogin(true)}>Login</span>
            </p>
          )}
        </div>
      </div>
    </div>
  );
}

export default Auth;
