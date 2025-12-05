
import React, { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import Marquee from "react-fast-marquee";
import { useDispatch } from "react-redux";
import { addCart } from "../redux/action";

import { Footer, Navbar } from "../components";

const Product = () => {
  const { id } = useParams();
  const [product, setProduct] = useState([]);
  const [similarProducts, setSimilarProducts] = useState([]);

  const dispatch = useDispatch();

  const addProduct = (product) => {
    dispatch(addCart(product));
  };

  useEffect(() => {
    const getProduct = async () => {
      const response = await fetch(`https://fakestoreapi.com/products/${id}`);
      const data = await response.json();
      setProduct(data);
      
      const response2 = await fetch(
        `https://fakestoreapi.com/products/category/${data.category}`
      );
      let data2 = await response2.json();
      data2 = data2.filter((item) => item.id !== data.id);
      setSimilarProducts(data2);
    };
    getProduct();
  }, [id]);

  const ShowProduct = () => {
    return (
      <>
        <div className="container my-5 py-2">
          <div className="row">
            <div className="col-md-6 col-sm-12 py-3 d-flex align-items-center justify-content-center">
              <img
                className="img-fluid product-detail-image"
                src={product.image}
                alt={product.title}
                height="450px"
              />
            </div>
            <div className="col-md-6 col-md-6 py-5">
              <h4 className="text-uppercase text-secondary fw-bold mb-3">{product.category}</h4>
              <h1 className="display-5 fw-bold">{product.title}</h1>
              
              <p className="lead fw-bolder fs-5 text-warning">
                {product.rating && product.rating.rate}{" "}
                <i className="fa fa-star me-2"></i>
                <span className="text-secondary fw-normal">({product.rating && product.rating.count} Reviews)</span>
              </p>
              
              <h3 className="display-6 my-4 product-price-style fw-bold">${product.price}</h3>
              
              <p className="lead">{product.description}</p>
              
              <button
                className="btn btn-orange btn-lg me-3 px-4 py-2"
                onClick={() => addProduct(product)}
              >
                <i className="fa fa-cart-plus me-2"></i> Add to Cart
              </button>
              <Link to="/cart" className="btn btn-orange-outline btn-lg px-4 py-2">
                Go to Cart <i className="fa fa-arrow-right ms-2"></i>
              </Link>
            </div>
          </div>
        </div>
      </>
    );
  };

  const ShowSimilarProduct = () => {
    return (
      <>
        <div className="py-4 my-4">
          <div className="d-flex">
            {similarProducts.map((item) => {
              return (
                <div key={item.id} className="card mx-4 text-center product-card-style shadow-sm">
                  <img
                    className="card-img-top p-3"
                    src={item.image}
                    alt={item.title}
                    height={300}
                    style={{ objectFit: 'contain' }}
                  />
                  <div className="card-body pt-0">
                    <h5 className="card-title fw-bold">
                      {item.title.substring(0, 15)}...
                    </h5>
                  </div>
                  <ul className="list-group list-group-flush mb-3">
                      <li className="list-group-item lead product-price-style fw-bold">${item.price}</li>
                  </ul>
                  <div className="card-body">
                    <Link
                      to={"/product/" + item.id}
                      className="btn btn-orange-outline m-1"
                    >
                      View Details
                    </Link>
                    <button
                      className="btn btn-orange m-1"
                      onClick={() => addProduct(item)}
                    >
                      <i className="fa fa-cart-plus"></i>
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </>
    );
  };

  return (
    <>
      <Navbar />
      
      {product.id && <ShowProduct />}
      
      <div className="container">
        <div className="row my-5 py-5">
          <div className="d-none d-md-block">
            <h2 className="text-center display-6 fw-bold mb-4">You may also Like</h2>
            <hr className="theme-hr mb-5" />
            {similarProducts.length > 0 ? (
                <Marquee
                    pauseOnHover={true}
                    pauseOnClick={true}
                    speed={50}
                >
                    <ShowSimilarProduct />
                </Marquee>
            ) : (
                <p className="text-center lead">No similar products found in this category.</p>
            )}
          </div>
        </div>
      </div>
      
      <Footer />
    </>
  );
};

export default Product;