import React, { useContext, useEffect, useRef, useState } from 'react'
import './Navbar.css'
import { assets } from '../../assets/assets'
import { Link, useNavigate } from 'react-router-dom'
import { StoreContext } from '../../Context/StoreContext'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import {
  faBox,
  faRightFromBracket,
  faUser,
  faSearch,
  faCartShopping
} from '@fortawesome/free-solid-svg-icons'

const Navbar = ({ setShowLogin, search, setSearch }) => {

  const [menu, setMenu] = useState("home");
  const [showProfileDropdown, setShowProfileDropdown] = useState(false);
  const { getTotalCartAmount, token, setToken, userData, setUserData } = useContext(StoreContext);
  const navigate = useNavigate();
  const profileRef = useRef(null);
 

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (profileRef.current && !profileRef.current.contains(event.target)) {
        setShowProfileDropdown(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const logout = () => {
    localStorage.removeItem("token");
    setToken("");
    setUserData(null);
    setShowProfileDropdown(false);
    navigate('/')
  }

  const handleHomeClick = () => {
    setMenu("home");
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  return (
    <div className='navbar'>
      <Link to='/' onClick={handleHomeClick}><img className='logo' src={assets.logo} alt="Logo" /></Link>
      <ul className="navbar-menu">
        <Link to='/' onClick={handleHomeClick} className={`${menu === "home" ? "active" : ""}`}>home</Link>
        <a href='#explore-menu' onClick={() => setMenu("categories")} className={`${menu === "categories" ? "active" : ""}`}>categories</a>
        <a href='#product-display' onClick={() => setMenu("products")} className={`${menu === "products" ? "active" : ""}`}>products</a>
        <a href='#footer' onClick={() => setMenu("contact")} className={`${menu === "contact" ? "active" : ""}`}>contact us</a>
      </ul>
      <div className="navbar-right">
        {/* Search Icon */}
        <div className="search-box">
          <input
            type="text"
            placeholder="Search products..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
          <FontAwesomeIcon icon={faSearch} />
        </div>
        {/* Cart Icon */}
        <Link to='/cart' className='navbar-search-icon'>
          <FontAwesomeIcon icon={faCartShopping} className="nav-icon" />
          <div className={getTotalCartAmount() > 0 ? "dot" : ""}></div>
        </Link>
        {!token ? <button onClick={() => setShowLogin(true)}>sign in</button>
          : <div className='navbar-profile' ref={profileRef}>
            <button
              className="profile-btn"
              onClick={() => setShowProfileDropdown((prev) => !prev)}
            >
              <FontAwesomeIcon icon={faUser} />
            </button>
            <ul className={`navbar-profile-dropdown ${showProfileDropdown ? 'active' : ''}`}>
              <li className='navbar-profile-details'>
                <div className='navbar-profile-details-icon'>
                  <FontAwesomeIcon icon={faUser} className="dropdown-icon" />
                </div>
                <div className='navbar-profile-details-text'>
                  <p>{userData?.name || "User"}</p>
                  <span>{userData?.email || "No email available"}</span>
                </div>
              </li>
              <hr />
              <li onClick={() => {
                setShowProfileDropdown(false);
                navigate('/myorders');
              }}>
                <FontAwesomeIcon icon={faBox} className="dropdown-icon" />
                <p>Orders</p>
              </li>
              <hr />
              <li onClick={logout}>
                <FontAwesomeIcon icon={faRightFromBracket} className="dropdown-icon" />
                <p>Logout</p>
              </li>
            </ul>
          </div>
        }

      </div>
    </div>
  )
}

export default Navbar
