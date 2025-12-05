import React from "react";
import { Footer, Navbar } from "../components";
import { useSelector, useDispatch } from "react-redux";
import { addCart, delCart } from "../redux/action";
import { Link } from "react-router-dom";

const Cart = () => {

  const state = useSelector((state) => state.handleCart);
  const dispatch = useDispatch();

  const EmptyCart = () => {
    return (
      <div className="container">
        <div className="row">
          <div className="col-md-12 py-5 bg-white text-center shadow-sm rounded-lg">
            <h4 className="p-3 display-5">Your Cart is Empty</h4>
            <Link to="/" className="btn btn-primary-orange btn-lg mx-4">
              <i className="fa fa-arrow-left me-2"></i> Continue Shopping
            </Link>
          </div>
        </div>
      </div>
    );
  };

  const addItem = (product) => {
    dispatch(addCart(product));
  };
  const removeItem = (product) => {
    dispatch(delCart(product));
  };

  const ShowCart = () => {
    let subtotal = 0;
    let shipping = 30.0;
    let totalItems = 0;
    state.map((item) => {
      return (subtotal += item.price * item.qty);
    });

    state.map((item) => {
      return (totalItems += item.qty);
    });
    
    return (
      <>
        <section className="h-100 ">
          <div className="container py-5">
            <div className="row d-flex justify-content-center my-4">


              <div className="col-md-8">
                <div className="card mb-4 shadow-sm border-0 rounded-lg">
                  <div className="card-header py-3 bg-white border-bottom">
                    <h5 className="mb-0 cart-item-title">Item List ({totalItems})</h5>
                  </div>

                  <div className="card-body">
                    {state.map((item) => {
                      return (
                        <div key={item.id}>
                          <div className="row d-flex align-items-center">
                            
                            <div className="col-lg-3 col-md-12 text-center">
                              <div className="bg-image rounded cart-image-container mb-3">
                                <img
                                  src={item.image}
                                  alt={item.title}
                                  width={100}
                                  height={100}
                                />
                              </div>
                            </div>

                            <div className="col-lg-5 col-md-6">
                              <p className="cart-item-title">
                                <strong>{item.title}</strong>
                              </p>
                              
                            </div>

                            <div className="col-lg-4 col-md-6 text-center">
                              <div
                                className="d-flex mb-3 justify-content-center"
                              >
                                <button
                                  className="btn-quantity-control"
                                  onClick={() => {
                                    removeItem(item);
                                  }}
                                >
                                  <i className="fas fa-minus"></i>
                                </button>

                                <p className="cart-qty-display mx-4">{item.qty}</p>

                                <button
                                  className="btn-quantity-control"
                                  onClick={() => {
                                    addItem(item);
                                  }}
                                >
                                  <i className="fas fa-plus"></i>
                                </button>
                              </div>

                              <p className="text-start text-md-center">
                                <strong>
                                  <span className="text-orange-brand fw-bold">{item.qty}</span>{" "}
                                  x ${item.price} = ${item.qty * item.price}
                                </strong>
                              </p>
                            </div>
                          </div>

                          <hr className="my-4" />
                        </div>
                      );
                    })}
                  </div>

                  
                </div>
              </div>

              <div className="col-md-4">
                <div className="card mb-4 shadow-sm border-0 rounded-lg">
                  <div className="card-header py-3 bg-light border-bottom">
                    <h5 className="mb-0 cart-item-title">Order Summary</h5>
                  </div>
                  <div className="card-body">
                    <ul className="list-group list-group-flush">
                      <li className="list-group-item d-flex justify-content-between align-items-center border-0 px-0 pb-2">
                        Products ({totalItems})<span>${Math.round(subtotal)}</span>
                      </li>
                      <li className="list-group-item d-flex justify-content-between align-items-center px-0 pb-2">
                        Shipping
                        <span>${shipping}</span>
                      </li>
                      <li className="list-group-item d-flex justify-content-between align-items-center border-0 px-0 pt-3 mb-1">
                        <div>
                          <strong>Total amount</strong>
                        </div>
                        <span className="text-orange-brand">
                          <strong>${Math.round(subtotal + shipping)}</strong>
                        </span>
                      </li>
                    </ul>

                    <Link
                      to="/checkout"
                      className="btn btn-primary-orange btn-lg btn-block w-100 mt-3"
                    >
                      Go to checkout
                    </Link>
                  </div>
                </div>
              </div>

            </div>
          </div>
        </section>
      </>
    );
  };

  return (
    <>
      <Navbar />
      <div className="container my-3 py-3">
        <h1 className="text-center text-orange-brand fw-bold">Cart</h1> 
        <hr />
        {state.length > 0 ? <ShowCart /> : <EmptyCart />}
      </div>
      <Footer />
    </>
  );
};

export default Cart;