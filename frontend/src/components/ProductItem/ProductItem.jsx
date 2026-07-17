import React, { useContext } from 'react'
import './ProductItem.css'
import { assets } from '../../assets/assets'
import { StoreContext } from '../../Context/StoreContext';

const ProductItem = ({ image, name, price, desc, id, unit, category }) => {

    const {cartItems, addToCart, removeFromCart, url, currency} = useContext(StoreContext);

    return (
        <div className='product-item'>
            <div className='product-item-img-container'>
                <span className='product-item-badge'>{category || "Top Product"}</span>
                <img className='product-item-image' src={url+"/images/"+image} alt={name} />
                {!cartItems[id]
                ?<button className='add' onClick={() => addToCart(id)} aria-label={`Add ${name} to cart`}>
                    <img src={assets.add_icon_white} alt="" />
                </button>
                :<div className="product-item-counter">
                        <img src={assets.remove_icon_red} onClick={()=>removeFromCart(id)} alt="Remove item" />
                        <p>{cartItems[id]}</p>
                        <img src={assets.add_icon_green} onClick={()=>addToCart(id)} alt="Add item" />
                    </div>
                }
            </div>
            <div className="product-item-info">
                <div className="product-item-name-rating">
                    <p>{name}</p>
                    <img src={assets.rating_starts} alt="Product rating" />
                </div>
                <p className="product-item-desc">{desc}</p>
                <div className="product-item-footer">
                    <p className="product-item-price">
                        {currency}{price}
                        <span>{unit ? ` / ${unit.replace(/^per\s+/i, "")}` : ""}</span>
                    </p>
                </div>
            </div>
        </div>
    )
}

export default ProductItem
