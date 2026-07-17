import React, { useMemo, useRef, useState } from 'react'
import './Navbar.css'
import { assets } from '../../assets/assets'
import { useLocation, useNavigate } from 'react-router-dom'
import { MenuIcon, ProfileIcon, ThemeIcon } from '../AdminIcons'

const Navbar = ({ theme, setTheme, sidebarOpen, setSidebarOpen }) => {
  const [isProfileOpen, setIsProfileOpen] = useState(false);
  const dropdownRef = useRef(null);
  const location = useLocation();
  const navigate = useNavigate();

  const pageTitle = useMemo(() => {
    if (location.pathname.includes('/orders')) return 'Orders';
    if (location.pathname.includes('/list')) return 'Products';
    if (location.pathname.includes('/add')) return 'Add Product';
    return 'Dashboard';
  }, [location.pathname]);

  React.useEffect(() => {
    const handleOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setIsProfileOpen(false);
      }
    };

    document.addEventListener('mousedown', handleOutside);
    return () => document.removeEventListener('mousedown', handleOutside);
  }, []);

  const handleLogout = () => {
    setIsProfileOpen(false);
    navigate('/dashboard');
  };

  return (
    <header className='admin-navbar'>
      <div className="admin-navbar__left">
        <button
          className="icon-btn mobile-only"
          type="button"
          onClick={() => setSidebarOpen(!sidebarOpen)}
        >
          <MenuIcon size={20} />
        </button>
        <img className='logo' src={assets.logo} alt="BuildMart admin" />
        <div>
          <p className="admin-navbar__eyebrow">Admin</p>
          <h1>{pageTitle}</h1>
        </div>
      </div>

      <div className="admin-navbar__right">
        <button
          className="icon-btn"
          type="button"
          onClick={() => setTheme(theme === 'light' ? 'dark' : 'light')}
          title="Toggle theme"
        >
          <ThemeIcon size={18} />
        </button>

        <div className="admin-profile" ref={dropdownRef}>
          <button
            className="admin-profile__trigger"
            type="button"
            onClick={() => setIsProfileOpen((prev) => !prev)}
          >
            <img className='profile' src={assets.profile_image} alt="Admin profile" />
            <div className="admin-profile__text">
              <strong>Admin</strong>
            </div>
          </button>

          {isProfileOpen && (
            <div className="admin-profile__dropdown">
              <button type="button">
                <ProfileIcon size={16} />
                View profile
              </button>
              <button type="button" onClick={handleLogout}>
                <ProfileIcon size={16} />
                Logout
              </button>
            </div>
          )}
        </div>
      </div>
    </header>
  )
}

export default Navbar
