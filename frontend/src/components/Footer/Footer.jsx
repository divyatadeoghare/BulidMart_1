import React from 'react'
import './Footer.css'
import { assets } from '../../assets/assets'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faFacebook, faTwitter, faLinkedin } from '@fortawesome/free-brands-svg-icons'
import { faPhone, faEnvelope } from '@fortawesome/free-solid-svg-icons'

const Footer = () => {
  return (
    <div className='footer' id='footer'>
      <div className="footer-content">

        <div className="footer-content-left">
          <img src={assets.logo_h} alt="BuildMart" />
          <p>
            BuildMart is your trusted platform for buying construction materials like cement, bricks, sand, steel, tiles, and more.
            We connect customers with reliable suppliers to make construction easy, fast, and affordable.
          </p>

          <div className="footer-social-icons">
            <FontAwesomeIcon icon={faFacebook} />
            <FontAwesomeIcon icon={faTwitter} />
            <FontAwesomeIcon icon={faLinkedin} />
          </div>
        </div>

        <div className="footer-content-center">
          <h2>COMPANY</h2>
          <ul>
            <li><a href="#header">Home</a></li>
            <li><a href="#explore-menu">Categories</a></li>
            <li><a href="#product-display">Products</a></li>
            <li><a href="#footer">Contact</a></li>
          </ul>
        </div>

        <div className="footer-content-right">
          <h2>GET IN TOUCH</h2>
          <ul>
            <li>
              <FontAwesomeIcon icon={faPhone} /> +91 98765 43210
            </li>
            <li>
              <FontAwesomeIcon icon={faEnvelope} /> support@buildmart.com
            </li>
          </ul>
        </div>

      </div>

      <hr />

      <p className="footer-copyright">
        © 2026 BuildMart.com - All Rights Reserved.
      </p>
    </div>
  )
}

export default Footer
