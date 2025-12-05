


import React from 'react'
import { Footer, Navbar } from "../components";
import { Link } from 'react-router-dom';

const Register = () => {
    return (
        <>
            <Navbar />
            <div className="container my-3 py-5">
                
                <h1 className="text-center display-6 fw-bold">Register</h1>
                <hr className="theme-hr" />
                
                <div className="row my-5 h-100">
                    <div className="col-md-4 col-lg-4 col-sm-8 mx-auto">
                        <div className="card p-4 shadow-sm border-0">
                            <form>
                                
                                <div className="mb-3">
                                    <label htmlFor="fullNameInput" className="form-label">Full Name</label> 
                                    <input
                                        type="text"
                                        className="form-control"
                                        id="fullNameInput"
                                        placeholder="Enter Your Name"
                                    />
                                </div>
                                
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
                                        Already has an account? 
                                        <Link to="/login" className="text-decoration-underline product-price-style fw-bold ms-1">
                                            Login
                                        </Link> 
                                    </p>
                                </div>
                                
                                <div className="text-center mt-4">
                                    <button 
                                        className="btn btn-orange btn-lg w-100"
                                        type="submit"
                                    >
                                        Register
                                    </button>
                                </div>
                            </form>
                        </div>
                    </div>
                </div>
            </div>
            <Footer />
        </>
    )
}

export default Register;