import React from "react";
import { Link } from "react-router-dom"; 

const Footer = () => {
  return (
    <footer className="footer-style pt-5 pb-4">
      <div className="container">
        
        <div className="row">

          <div className="col-md-4 col-sm-12 mb-4">
            <h5 className="footer-title fw-bold fs-2 mb-3">
              <span className="text-orange-brand">M</span>atjar
            </h5>
            <p className="footer-text">
              We are a team of passionate developers and designers working to deliver the best e-commerce experience. Our mission is to provide high-quality products at exclusive prices.
            </p>
          </div>


          <div className="col-md-4 col-sm-12 mb-4">
            <h5 className="footer-title">Contact Information</h5>
            <ul className="list-unstyled footer-links mt-3">
              <li className="mb-2 footer-text">
                <i className="fa fa-map-marker-alt footer-link-orange me-2"></i> 123 Street Name, City, Country
              </li>
              <li className="mb-2 footer-text">
                <i className="fa fa-phone footer-link-orange me-2"></i> +1 234 567 890
              </li>
              <li className="mb-2 footer-text">
                <i className="fa fa-envelope footer-link-orange me-2"></i> support@matjar.com
              </li>
            </ul>
          </div>

          <div className="col-md-4 col-sm-12 mb-4 text-md-end text-sm-start">
            <h5 className="footer-title">Connect With Us</h5>
            
            <div className="social-icons mt-3"> 
              <a href="#!" className="footer-link-orange social-icon"><i className="fa fa-facebook-f fa-lg mx-2"></i></a>
              <a href="#!" className="footer-link-orange social-icon"><i className="fa fa-instagram fa-lg mx-2"></i></a>
              <a href="#!" className="footer-link-orange social-icon"><i className="fa fa-twitter fa-lg mx-2"></i></a>
              <a href="#!" className="footer-link-orange social-icon"><i className="fa fa-youtube fa-lg mx-2"></i></a>
            </div>
          </div>
          
        </div>

        <hr className="footer-hr my-4" />

        <div className="text-center footer-copy">
            &copy; 2025 Matjar, All rights reserved.
        </div>
      </div>
    </footer>
  );
};

export default Footer;

