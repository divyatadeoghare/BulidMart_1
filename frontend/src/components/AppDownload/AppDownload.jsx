import React from 'react'
import './AppDownload.css'

const AppDownload = () => {
    return (
        <section className='app-download' id='app-download'>
            <span className="app-download-kicker">Need materials quickly?</span>
            <p>Build faster with trusted suppliers, transparent pricing, and a smoother procurement experience.</p>
            <div className='app-download-actions'>
                <button onClick={() => {
                    document.getElementById("explore-menu")?.scrollIntoView({ behavior: "smooth" });
                }}>
                    Browse Products
                </button>
            </div>
        </section>
    )
}

export default AppDownload
