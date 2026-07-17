import React, { useContext } from 'react'
import './ProductDisplay.css'
import ProductItem from '../ProductItem/ProductItem'
import { StoreContext } from '../../Context/StoreContext'

const ProductDisplay = ({ category }) => {

  const {product_list} = useContext(StoreContext);

  return (
    <div className='product-display' id='product-display'>
      <h2>Top Construction Materials</h2>
      <div className='product-display-list'>
        {product_list
          .filter((item) => category === "All" || item.category === category)
          .map((item) => (
          <ProductItem
            key={item._id}
            image={item.image}
            name={item.name}
            desc={item.description}
            price={item.price}
            id={item._id}
            unit={item.unit}
          />
        ))}
      </div>
    </div>
  )
}

export default ProductDisplay
