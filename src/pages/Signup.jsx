import React from "react";
import "./Signup.css";
import "bootstrap/dist/css/bootstrap.min.css";
import { FaEye } from "react-icons/fa";

import logo from "../assets/logo.png";
import leaf from "../assets/leaf.png";

function Signup() {
  return (
    <div className="signup-page d-flex justify-content-center align-items-center">
      <div className="signup-card row">

        {/* Left Side */}
        <div className="col-md-5 left-panel text-center">
          <div className="logo">
            <img src={logo} alt="logo" width="55" />
            <h4>PestiShop</h4>
            <p>Smart Crop Protection</p>
          </div>

          <div className="content">
            <h2>Create Account</h2>
            <p>Join PestiShop today</p>
          </div>

          <img src={leaf} alt="leaf" className="leaf-img" />
        </div>

        {/* Right Side */}
        <div className="col-md-7 right-panel">

          <h2 className="mb-4">Sign Up</h2>

          <div className="mb-3">
            <label>Full Name</label>
            <input
              type="text"
              className="form-control"
              placeholder="Enter your name"
            />
          </div>

          <div className="mb-3">
            <label>Email</label>
            <input
              type="email"
              className="form-control"
              placeholder="Enter your email"
            />
          </div>

          <div className="mb-3 position-relative">
            <label>Password</label>
            <input
              type="password"
              className="form-control"
              placeholder="Create password"
            />
            <FaEye className="eye-icon" />
          </div>

          <div className="mb-3 position-relative">
            <label>Confirm Password</label>
            <input
              type="password"
              className="form-control"
              placeholder="Confirm your password"
            />
            <FaEye className="eye-icon" />
          </div>

          <div className="form-check mb-4">
            <input className="form-check-input" type="checkbox" />
            <label className="form-check-label">
              I agree to the Terms & Conditions
            </label>
          </div>

          <button className="btn signup-btn w-100">
            Sign Up
          </button>

          <p className="text-center mt-3">
            Already have an account?{" "}
            <span className="login-link">Login</span>
          </p>
        </div>

      </div>
    </div>
  );
}

export default Signup;
