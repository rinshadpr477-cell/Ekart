import React from 'react'
import { FaShopify, FaInstagram, FaFacebook, FaTwitter, FaLinkedin, FaArrowAltCircleRight } from "react-icons/fa";
import { Link } from 'react-router-dom';

function Footer() {
  return (
    <>
      <div className="text-white pt-5 pb-3" style={{ backgroundColor: "#111" }} >
        <div className="container">
          <div className="row align-items-start gy-4">

            {/* Brand Section */}
            <div className="col-lg-4 col-md-6">
              <div className="d-flex align-items-center mb-3">
                <FaShopify size={55} style={{ color: "#d4af37" }} />
                <h3 className="ms-3 mb-0" style={{ letterSpacing: "1px", fontWeight: "600", color: "#fff" }}> Fashion Store</h3>
              </div>

              <p style={{ color: "#cfcfcf", lineHeight: "1.8", maxWidth: "320px", fontSize: "15px" }}>
                Discover trend-forward fashion, premium styles, and modern outfits designed to refine your presence and elevate your look.</p>
            </div>

            {/*Links section*/}

            <div className='col-lg-2'>
              <h5 className="mb-4" style={{ color: "#d4af37", fontWeight: "600", letterSpacing: "1px" }}>Links</h5>
              <p className="mb-1"><Link to="/cart" style={{ color: "#ddd", cursor: "pointer" }}>CART</Link></p>
              <p ><Link to='/' style={{ color: "#ddd", cursor: "pointer" }}>HOME</Link></p>
              <p ><Link to='/view/1' style={{ color: "#ddd", cursor: "pointer" }}>VIEW</Link></p>
              <p ><Link to='/wishlist' style={{ color: "#ddd", cursor: "pointer" }}>WISHLIST</Link></p>
            </div>

            {/* Guides Section */}
            <div className="col-lg-2 col-md-6">
              <h5 className="mb-4" style={{ color: "#d4af37", fontWeight: "600", letterSpacing: "1px" }}>Guides</h5>
              <p className="mb-3" style={{ color: "#ddd", cursor: "pointer" }}>React</p>
              <p className="mb-3" style={{ color: "#ddd", cursor: "pointer" }}>React Bootstrap</p>
            </div>

            {/* Contact Section */}
            <div className="col-lg-4 col-md-6">
              <h5 className="mb-4" style={{ color: "#d4af37", fontWeight: "600", letterSpacing: "1px" }} > Contact Us</h5>

              <div className="input-group mb-4">
                <input type="email" placeholder="Enter your email" className="form-control" style={{ backgroundColor: "#1c1c1c", border: "1px solid #333", color: "white", padding: "12px" }} />
                <span className="input-group-text" style={{ backgroundColor: "#d4af37", border: "none", color: "#111", cursor: "pointer", padding: "0 18px", fontSize: "20px" }}>
                  <FaArrowAltCircleRight />
                </span>
              </div>

              <div className="d-flex gap-3 fs-4">
                <FaInstagram style={{ cursor: "pointer", color: "#d4af37" }} />
                <FaFacebook style={{ cursor: "pointer", color: "#d4af37" }} />
                <FaTwitter style={{ cursor: "pointer", color: "#d4af37" }} />
                <FaLinkedin style={{ cursor: "pointer", color: "#d4af37" }} />
              </div>
            </div>

          </div>

          <hr style={{ borderColor: "#333", marginTop: "40px" }} />

          <div className="text-center">
            <p className="mb-0" style={{ color: "#aaa", fontSize: "14px", letterSpacing: "0.5px" }}> ©  Code Is Licenced By Luminar</p>
          </div>
        </div>
      </div>
    </>
  )
}

export default Footer