import React from 'react'
import { Footer, Navbar } from "../components";
const AboutPage = () => {
  return (
    <>
      <Navbar />
      <div className="container my-3 py-3">
        <h1 className="text-center fw-bold display-5">Our Story</h1>
        <hr className="theme-hr" />
        
        <p className="lead text-center footer-text" style={{ maxWidth: '800px', margin: '0 auto' }}>
          Welcome to Matjar, your modern destination for high-quality, curated products.
          We founded Matjar with the mission to simplify online shopping by offering exceptional
          value and a seamless user experience. We believe that true quality should be accessible
          to everyone. Our team carefully selects every item to ensure it meets our strict standards
          of craftsmanship and durability. Shop with confidence and discover the difference of
          shopping with a brand that truly cares about your satisfaction.
        </p>

        <h2 className="text-center py-4 fw-bold">Discover Our Categories</h2>
        <div className="row">
          
          <div className="col-md-3 col-sm-6 mb-3 px-3">
            <div className="card h-100 about-product-card">
              <img className="card-img-top img-fluid about-card-img" src="https://images.pexels.com/photos/298863/pexels-photo-298863.jpeg?auto=compress&cs=tinysrgb&w=600" alt="Men's Apparel" height={160} />
              <div className="card-body">
                <h5 className="card-title text-center about-card-title">Men's Apparel</h5>
              </div>
            </div>
          </div>
          
          <div className="col-md-3 col-sm-6 mb-3 px-3">
            <div className="card h-100 about-product-card">
              <img className="card-img-top img-fluid about-card-img" src="https://images.pexels.com/photos/7679720/pexels-photo-7679720.jpeg?auto=compress&cs=tinysrgb&w=600" alt="Women's Clothing" height={160} />
              <div className="card-body">
                <h5 className="card-title text-center about-card-title">Ladies' Fashion</h5>
              </div>
            </div>
          </div>
          
          <div className="col-md-3 col-sm-6 mb-3 px-3">
            <div className="card h-100 about-product-card">
              <img className="card-img-top img-fluid about-card-img" src="https://images.pexels.com/photos/1927259/pexels-photo-1927259.jpeg?auto=compress&cs=tinysrgb&w=600" alt="Jewelery" height={160} />
              <div className="card-body">
                <h5 className="card-title text-center about-card-title">Luxury Accessories</h5>
              </div>
            </div>
          </div>
          
          <div className="col-md-3 col-sm-6 mb-3 px-3">
            <div className="card h-100 about-product-card">
              <img className="card-img-top img-fluid about-card-img" src="https://images.pexels.com/photos/356056/pexels-photo-356056.jpeg?auto=compress&cs=tinysrgb&w=600" alt="Electronics" height={160} />
              <div className="card-body">
                <h5 className="card-title text-center about-card-title">Smart Tech & Gadgets</h5>
              </div>
            </div>
          </div>
          
        </div>
      </div>
      <Footer />
    </>
  )
}

export default AboutPage