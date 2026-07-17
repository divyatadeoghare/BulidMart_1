import React from 'react'
import './Header.css'
import headerImg from '../../assets/header_img.png'

const Header = () => {
    const scrollToProducts = () => {
        document.getElementById("product-display")?.scrollIntoView({ behavior: "smooth" });
    };

    return (
        <div className='header' id='header' style={{ backgroundImage: `url(${headerImg})` }}>
            <div className='header-contents'>
                <span className='header-badge'>Trusted Construction Marketplace</span>
                <h2>All Construction Materials In One Reliable Marketplace</h2>
                <p>Source cement, steel, bricks, tiles, sand, paint, pipes, and essential tools from trusted suppliers with transparent pricing and easy ordering.</p>
                <div className="header-actions">
                    <button onClick={scrollToProducts}>Explore Materials</button>
                    <a href="#explore-menu">Browse Categories</a>
                </div>
            </div>
        </div>
    )
}

export default Header
