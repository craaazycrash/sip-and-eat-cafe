import { signInWithEmailAndPassword } from 'firebase/auth';
import React from 'react'
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { auth } from './Firebase';  

export const Login = () => {
   const [myemail, setMyemail] = useState("");
    const [password, setPassword] = useState("");
    const navigate = useNavigate();
  
    async function login(e) {
      e.preventDefault();
  
      alert("Form submitted");
  
      try {
        await signInWithEmailAndPassword(auth, myemail, password);
        alert("Logged in successful 🎉");
        navigate("/home");
      } catch (error) {
        console.error(error.message);
        alert(error.message);
      }
    }
  return (
    <div className="container vh-100 d-flex justify-content-center align-items-center">

      <div 
        className="card shadow-lg border-0" 
        style={{ width: "380px", borderRadius: "15px" }}
      >

        {/* Header */}
        <div className="card-header text-center bg-danger text-white">
          <h3 className="mb-0">Welcome back!</h3>
        </div>

        {/* Body */}
        <div className="card-body p-4">
          
          <form onSubmit={login}>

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
              Login
            </button>

          </form>

        </div>

        {/* Footer */}
        <div className="card-footer text-center small text-muted">
          Order your favorite food 🍔
        </div>

      </div>

    </div>
  )
}
