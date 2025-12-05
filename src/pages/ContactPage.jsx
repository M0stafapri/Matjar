import React from "react";
import { Footer, Navbar } from "../components";

const ContactPage = () => {
  return (
    <>
      <Navbar />
      <div className="container my-3 py-5">
        <h1 className="text-center display-6 fw-bold">Contact Us</h1>
        <hr className="theme-hr" />

        <div className="row my-5">
          <div className="col-md-6 d-flex align-items-center justify-content-center mb-4">
        
            <p className="contact-info text-center">
              We're here to help! <br />
              Send us a message and we'll get back to you as soon as possible.
            </p>

          </div>

          <div className="col-md-6">
            <div className="card p-4 shadow-sm border-0">
              {" "}
              <form>
                <div className="mb-3">
                  <label htmlFor="Name" className="form-label">
                    {" "}
                    Name
                  </label>
                  <input
                    type="text"
                    className="form-control"
                    id="Name"
                    placeholder="Enter your name"
                  />
                </div>

                <div className="mb-3">
                  <label htmlFor="Email" className="form-label">
                    Email
                  </label>
                  <input
                    type="email"
                    className="form-control"
                    id="Email"
                    placeholder="name@example.com"
                  />
                </div>

                <div className="mb-3">
                  <label htmlFor="Message" className="form-label">
                    {" "}
                    Message
                  </label>
                  <textarea
                    rows={5}
                    className="form-control"
                    id="Message"
                    placeholder="Enter your message"
                  />
                </div>

                <div className="text-center mt-4">
                  <button
                    className="btn btn-orange btn-lg w-50"
                    type="submit"
                  >
                    Send Message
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

export default ContactPage;
