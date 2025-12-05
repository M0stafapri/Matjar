

import React from "react";
import { Link } from "react-router-dom";
import { Navbar } from "../components";

const PageNotFound = () => {
  return (
    <>
      <Navbar />
      <div className="container my-5 py-5">
        <div className="row justify-content-center">
          <div className="col-md-8 col-lg-6">
            
            <div className
="card p-5 shadow-lg text-center border-0 card-form-style">
              
              <i className="fa fa-exclamation-triangle display-1 mb-4 product-price-style"></i> 
              
              <h1 className="display-3 fw-bold mb-3">404</h1>
              
              <h4 className="p-3 display-6 fw-normal text-secondary mb-4">
                Oops! Page Not Found
              </h4>
              
              <Link to="/" className="btn btn-orange btn-lg mx-4 mt-3">
                <i className="fa fa-arrow-left me-2"></i> Go Back to Home
              </Link>
              
            </div>
            
          </div>
        </div>
      </div>
    </>
  );
};

export default PageNotFound;