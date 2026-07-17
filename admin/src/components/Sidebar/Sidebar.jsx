import React from 'react'
import  './Sidebar.css'
import { NavLink } from 'react-router-dom'
import { AddIcon, CloseIcon, DashboardIcon, OrdersIcon, ProductsIcon } from '../AdminIcons'

const Sidebar = ({ sidebarOpen, setSidebarOpen }) => {
  const navItems = [
    { to: '/dashboard', label: 'Dashboard', icon: <DashboardIcon size={18} /> },
    { to: '/add', label: 'Add Product', icon: <AddIcon size={18} /> },
    { to: '/list', label: 'Product List', icon: <ProductsIcon size={18} /> },
    { to: '/orders', label: 'Orders', icon: <OrdersIcon size={18} /> },
  ];

  return (
    <>
      <aside className={`sidebar ${sidebarOpen ? 'open' : ''}`}>
        <div className="sidebar-header">
          <div>
            <p className="sidebar-header__eyebrow"></p>
            <h2>Control Center</h2>
          </div>
          <button className="icon-btn mobile-only" type="button" onClick={() => setSidebarOpen(false)}>
            <CloseIcon size={18} />
          </button>
        </div>

        <div className="sidebar-options">
          {navItems.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              className={({ isActive }) => `sidebar-option ${isActive ? 'active' : ''}`}
              onClick={() => setSidebarOpen(false)}
            >
              <span className="sidebar-option__icon">{item.icon}</span>
              <p>{item.label}</p>
            </NavLink>
          ))}
        </div>
      </aside>

      {sidebarOpen && <div className="sidebar-overlay" onClick={() => setSidebarOpen(false)} />}
    </>
  )
}

export default Sidebar
