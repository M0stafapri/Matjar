import React from 'react'
import { NavLink } from 'react-router-dom'
import { useSelector } from 'react-redux'

const Navbar = () => {
    const state = useSelector(state => state.handleCart)
    
    return (
        <nav className="navbar navbar-expand-lg clean-navbar-style py-3 sticky-top">
            <div className="container">
                <NavLink className="navbar-brand fw-bold fs-2 px-2" to="/"> 
                    <span className='text-orange-brand'>M</span>atjar
                </NavLink>
                <button className="navbar-toggler mx-2" type="button" data-toggle="collapse" data-target="#navbarSupportedContent" aria-controls="navbarSupportedContent" aria-expanded="false" aria-label="Toggle navigation">
                    <span className="navbar-toggler-icon"></span>
                </button>

                <div className="collapse navbar-collapse" id="navbarSupportedContent">
                    <ul className="navbar-nav m-auto my-2 text-center">
                        <li className="nav-item">
                            <NavLink className="nav-link nav-link-clean-style" to="/">Home </NavLink>
                        </li>
                        <li className="nav-item">
                            <NavLink className="nav-link nav-link-clean-style" to="/product">Products</NavLink>
                        </li>
                        <li className="nav-item">
                            <NavLink className="nav-link nav-link-clean-style" to="/about">About</NavLink>
                        </li>
                        <li className="nav-item">
                            <NavLink className="nav-link nav-link-clean-style" to="/contact">Contact</NavLink>
                        </li>
                    </ul>
                    <div className="buttons text-center d-flex align-items-center">
                        <NavLink to="/login" className="btn btn-icon-only m-2"><i className="fa fa-sign-in-alt fs-5"></i></NavLink>
                        <NavLink to="/register" className="btn btn-icon-only m-2"><i className="fa fa-user-plus fs-5"></i></NavLink>
                        <NavLink to="/cart" className="btn btn-icon-only m-2 cart-icon-btn">
                            <i className="fa fa-cart-shopping fs-5"></i>
                            <span className='cart-badge'>{state.length}</span> 
                        </NavLink>
                    </div>
                </div>


            </div>
        </nav>
    )
}

export default Navbar