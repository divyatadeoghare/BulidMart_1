import React, { useContext } from 'react'
import './Cart.css'
import { StoreContext } from '../../Context/StoreContext'
import { useNavigate } from 'react-router-dom';

const Cart = () => {

  const {cartItems, product_list, removeFromCart,getTotalCartAmount,url,currency,deliveryCharge} = useContext(StoreContext);
  const navigate = useNavigate();
  const cartProducts = product_list.filter((item) => cartItems[item._id] > 0);

  return (
    <div className='cart'>
      <div className="cart-header">
        <h1>Your Cart</h1>
        <p>Review your materials, update quantities, and continue to secure checkout.</p>
      </div>

      <div className="cart-items">
        <div className="cart-items-title">
          <p>Image</p> <p>Title</p> <p>Price</p> <p>Quantity</p> <p>Total</p> <p>Remove</p>
        </div>
        <br />
        <hr />

        {cartProducts.length > 0 ? cartProducts.map((item, index) => (
          <div key={index}>
            <div className="cart-items-title cart-items-item">
              <img src={url+"/images/"+item.image} alt={item.name} />
              <div className="cart-item-info">
                <p>{item.name}</p>
                <span>{item.unit || "per item"}</span>
              </div>
              <p>{currency}{item.price}</p>
              <div className="cart-qty-pill">{cartItems[item._id]}</div>
              <p>{currency}{item.price*cartItems[item._id]}</p>
              <button className='cart-items-remove-icon' onClick={()=>removeFromCart(item._id)}>Remove</button>
            </div>
            <hr />
          </div>
        )) : (
          <div className="cart-empty">
            <h3>Your cart is empty</h3>
            <p>Add materials to compare pricing and continue to checkout.</p>
            <button onClick={() => navigate('/')}>Browse Products</button>
          </div>
        )}
      </div>

      <div className="cart-bottom">
        <div className="cart-total">
          <h2>Cart Totals</h2>
          <div>
            <div className="cart-total-details"><p>Subtotal</p><p>{currency}{getTotalCartAmount()}</p></div>
            <hr />
            <div className="cart-total-details"><p>Delivery Charge</p><p>{currency}{getTotalCartAmount()===0?0:deliveryCharge}</p></div>
            <hr />
            <div className="cart-total-details"><b>Total</b><b>{currency}{getTotalCartAmount()===0?0:getTotalCartAmount()+deliveryCharge}</b></div>
          </div>
          <button onClick={()=>navigate('/order')}>Proceed To Checkout</button>
        </div>

        <div className="cart-promocode">
          <div>
            <p>If you have a discount code, enter it here</p>
            <div className='cart-promocode-input'>
              <input type="text" placeholder='Discount code'/>
              <button>Submit</button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Cart
