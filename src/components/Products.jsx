import React, { useState, useEffect } from "react";
import { useDispatch } from "react-redux";
import { addCart } from "../redux/action";

import { Link } from "react-router-dom";
import toast from "react-hot-toast";

const Products = () => {
  const [data, setData] = useState([]);
  const [filter, setFilter] = useState(data);
  let componentMounted = true;

  const dispatch = useDispatch();

  const addProduct = (product) => {
    dispatch(addCart(product));
  };

  useEffect(() => {
    const getProducts = async () => {
      const response = await fetch("https://fakestoreapi.com/products/");
      if (componentMounted) {
        setData(await response.clone().json());
        setFilter(await response.json());
      }

      return () => {
        componentMounted = false;
      };
    };

    getProducts();
  }, []);

  const filterProduct = (cat) => {
    const updatedList = data.filter((item) => item.category === cat);
    setFilter(updatedList);
  };

  const ShowProducts = () => {
    return (
      <>
        <div className="buttons text-center py-5 product-filter-buttons">

          <button
            className="btn btn-filter m-2"
            onClick={() => setFilter(data)}
          >
            All
          </button>
          <button
            className="btn btn-filter m-2"
            onClick={() => filterProduct("men's clothing")}
          >
            Men's Clothing
          </button>
          <button
            className="btn btn-filter m-2"
            onClick={() => filterProduct("women's clothing")}
          >
            Women's Clothing
          </button>
          <button
            className="btn btn-filter m-2"
            onClick={() => filterProduct("jewelery")}
          >
            Jewelery
          </button>
          <button
            className="btn btn-filter m-2"
            onClick={() => filterProduct("electronics")}
          >
            Electronics
          </button>
        </div>

        {filter.map((product) => {
          return (
            <div id={product.id} className="col-lg-3 col-md-4 col-sm-6 col-12 mb-4 d-flex" >
              <div className="card h-100 product-card-style" key={product.id}>
                <img
                  className="card-img-top p-3 product-card-img"
                  src={product.image}
                  alt="Card"
                  height={300}
                />
                <div className="card-body">
                  <h5 className="card-title">
                    {product.title.substring(0, 12)}...
                  </h5>
                  <p className="card-text product-desc-style">
                    {product.description.substring(0, 90)}...
                  </p>
                </div>
                <ul className="list-group list-group-flush">
                  <li className="list-group-item lead product-price-style">$ {product.price}</li>

                </ul>
                <div className="card-body d-flex justify-content-between">
                  <Link
                    to={"/product/" + product.id}
                    className="btn btn-orange m-1 flex-grow-1"
                  >
                    Buy Now
                  </Link>
                  <button
                    className="btn btn-outline-dark btn-orange-outline m-1 flex-grow-1"
                    onClick={() => {
                      toast.success("Added to cart");
                      addProduct(product);
                    }}
                  >
                    Add to Cart
                  </button>
                </div>
              </div>
            </div>
          );
        })}
      </>
    );
  };

  return (
    <>
      <div className="container my-3 py-3">
        <div className="row">
          <div className="col-12">
            <h2 className="display-5 text-center fw-bold">Latest Products</h2>
            <hr className="theme-hr" />
          </div>
        </div>
        <div className="row justify-content-center">
            <ShowProducts />
        </div>
      </div>
    </>
  );
};

export default Products;





