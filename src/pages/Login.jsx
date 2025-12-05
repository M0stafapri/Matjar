

import React from "react";
import { Link } from "react-router-dom";
import { Footer, Navbar } from "../components";

const Login = () => {
  return (
    <>
      <Navbar />
      <div className="container my-3 py-5">
        
        <h1 className="text-center display-6 fw-bold">Login</h1>
        <hr className="theme-hr" />
        
        <div className="row my-5 h-100">
          <div className="col-md-4 col-lg-4 col-sm-8 mx-auto">
            <div className="card p-4 shadow-sm border-0">
              <form>
                
                <div className="mb-3">
                  <label htmlFor="emailInput" className="form-label">Email address</label> 
                  <input
                    type="email"
                    className="form-control"
                    id="emailInput"
                    placeholder="name@example.com"
                  />
                </div>
                
                <div className="mb-3">
                  <label htmlFor="passwordInput" className="form-label">Password</label>
                  <input
                    type="password"
                    className="form-control"
                    id="passwordInput"
                    placeholder="Password"
                  />
                </div>
                
                <div className="my-3 text-center">
                  <p className="mb-0">
                    New Here? 
                    <Link to="/register" className="text-decoration-underline product-price-style fw-bold ms-1">
                      Register
                    </Link> 
                  </p>
                </div>
                
                <div className="text-center mt-4">
                  <button 
                    className="btn btn-orange btn-lg w-100"
                    type="submit"
                  >
                    Login
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>
      <Footer />
    </>
  );
};

export default Login;