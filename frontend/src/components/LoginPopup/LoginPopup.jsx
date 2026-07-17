import React, { useContext, useEffect, useState } from 'react'
import './LoginPopup.css'
import { assets } from '../../assets/assets'
import { StoreContext } from '../../Context/StoreContext'
import axios from 'axios'
import { toast } from 'react-toastify'

const LoginPopup = ({ setShowLogin }) => {
    const { setToken, url, loadCartData, loadUserProfile } = useContext(StoreContext)
    const [currState, setCurrState] = useState("Sign Up");

    const [data, setData] = useState({
        name: "",
        email: "",
        password: ""
    })

    useEffect(() => {
        const previousOverflow = document.body.style.overflow;
        document.body.style.overflow = "hidden";

        const handleEscape = (event) => {
            if (event.key === "Escape") {
                setShowLogin(false);
            }
        };

        document.addEventListener("keydown", handleEscape);

        return () => {
            document.body.style.overflow = previousOverflow;
            document.removeEventListener("keydown", handleEscape);
        };
    }, [setShowLogin]);

    const onChangeHandler = (event) => {
        const name = event.target.name
        const value = event.target.value
        setData(data => ({ ...data, [name]: value }))
    }

    const onLogin = async (e) => {
        e.preventDefault()

        let new_url = url;
        if (currState === "Login") {
            new_url += "/api/user/login";
        }
        else {
            new_url += "/api/user/register"
        }
        const response = await axios.post(new_url, data);
        if (response.data.success) {
            setToken(response.data.token)
            localStorage.setItem("token", response.data.token)
            loadCartData(response.data.token)
            loadUserProfile(response.data.token)
            setShowLogin(false)
        }
        else {
            toast.error(response.data.message)
        }
    }

    return (
        <div className='login-popup' onClick={() => setShowLogin(false)}>
            <form onSubmit={onLogin} className="login-popup-container" onClick={(e) => e.stopPropagation()}>
                <div className="login-popup-header">
                    <div className="login-popup-title">
                        <span className="login-popup-kicker">BuildMart Account</span>
                        <h2>{currState === "Login" ? "Welcome back" : "Create your account"}</h2>
                        <p>
                            {currState === "Login"
                                ? "Sign in to track orders, manage your cart, and continue sourcing materials."
                                : "Join BuildMart to discover trusted suppliers and streamlined checkout."}
                        </p>
                    </div>

                    <button type="button" className="login-popup-close" onClick={() => setShowLogin(false)}>
                        <img src={assets.cross_icon} alt="Close popup" />
                    </button>
                </div>

                <div className="login-popup-inputs">
                    {currState === "Sign Up" && (
                        <div className="login-popup-field">
                            <label htmlFor="name">Full name</label>
                            <input
                                id="name"
                                name='name'
                                onChange={onChangeHandler}
                                value={data.name}
                                type="text"
                                placeholder='Enter your full name'
                                required
                            />
                        </div>
                    )}

                    <div className="login-popup-field">
                        <label htmlFor="email">Email address</label>
                        <input
                            id="email"
                            name='email'
                            onChange={onChangeHandler}
                            value={data.email}
                            type="email"
                            placeholder='Enter your email'
                            required
                        />
                    </div>

                    <div className="login-popup-field">
                        <label htmlFor="password">Password</label>
                        <input
                            id="password"
                            name='password'
                            onChange={onChangeHandler}
                            value={data.password}
                            type="password"
                            placeholder='Enter your password'
                            required
                        />
                    </div>
                </div>

                <button className="login-popup-submit" type="submit">
                    {currState === "Login" ? "Login" : "Create Account"}
                </button>

                <label className="login-popup-condition">
                    <input type="checkbox" required />
                    <span>By continuing, I agree to the terms of use and privacy policy.</span>
                </label>

                <p className="login-popup-switch">
                    {currState === "Login"
                        ? <>Don&apos;t have an account? <span onClick={() => setCurrState('Sign Up')}>Sign up here</span></>
                        : <>Already have an account? <span onClick={() => setCurrState('Login')}>Login here</span></>
                    }
                </p>
            </form>
        </div>
    )
}

export default LoginPopup
