import React from "react";

const Home = () => {
  return (
    <>
      <div className="hero border-1 pb-3 hero-section-style"> 
        <div className="card text-white border-0 mx-3 hero-card">
          <img
            className="card-img img-fluid hero-img-style"
            src="./assets/main.png.jpg"
            alt="Card"
            height={500}
          />
          <div className="card-img-overlay d-flex align-items-center">
            <div className="container">
              
              <h5 className="card-title fs-1 fw-bolder hero-title">New Season Arrivals</h5>
              
              <p className="card-text fs-5 d-none d-sm-block hero-text">
                Discover the latest trends and exclusive collections. Elevate your style instantly with Matjar.
              </p>
              
              <a href="/product" className="btn btn-orange btn-lg mt-3 hero-cta-btn">
                Shop Now
              </a>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Home;