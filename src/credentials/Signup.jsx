import { createUserWithEmailAndPassword } from "firebase/auth";
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { auth } from "./Firebase";

export const Signup = () => {
  const [myemail, setMyemail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  async function signupcreate(e) {
    e.preventDefault();

    alert("Form submitted");

    try {
      await createUserWithEmailAndPassword(auth, myemail, password);
      alert("Signup successful 🎉");
      navigate("/login");
    } catch (error) {
      console.error(error.message);
      alert(error.message);
    }
  }

  return (
    <div className="container vh-100 d-flex justify-content-center align-items-center">
      
      <div className="card shadow-lg border-0" style={{width:"380px", borderRadius:"15px"}}>
        
        {/* Header */}
        <div className="card-header text-center bg-danger text-white">
          <h3 className="mb-0">Welcome to Sip & bite!</h3>
        </div>

        {/* Body */}
        <div className="card-body p-4">
          
          <form onSubmit={signupcreate}>
            
            {/* Email */}
            <div className="mb-3">
              <label className="form-label">Email</label>
              <input
                type="email"
                className="form-control"
                placeholder="Enter your email"
                required
                onChange={(e) => setMyemail(e.target.value)}
              />
            </div>

            {/* Password */}
            <div className="mb-3">
              <label className="form-label">Password</label>
              <input
                type="password"
                className="form-control"
                placeholder="Enter your password"
                required
                onChange={(e) => setPassword(e.target.value)}
              />
            </div>

            {/* Button */}
            <button className="btn btn-danger w-100">
              Signup
            </button>

          </form>

        </div>

        {/* Footer */}
        <div className="card-footer text-center small text-muted">
          Relax sip and bite!!!
        </div>

      </div>

    </div>
  );
};
