import React, { useContext, useMemo, useState } from 'react'
import './Home.css'
import Header from '../../components/Header/Header'
import ExploreMenu from '../../components/ExploreMenu/ExploreMenu'
import ProductDisplay from '../../components/ProductDisplay/ProductDisplay'
import AppDownload from '../../components/AppDownload/AppDownload'
import ProductItem from '../../components/ProductItem/ProductItem'
import { StoreContext } from '../../Context/StoreContext'

const Home = ({ search }) => {

  const [category, setCategory] = useState("All")
  const { product_list } = useContext(StoreContext);
  const searchText = (search || "").toLowerCase().trim();

  const searchResults = useMemo(() => {
    if (!searchText) {
      return [];
    }

    return product_list.filter((item) => {
      const itemName = (item.name || "").toLowerCase();
      const itemCategory = (item.category || "").toLowerCase();
      const itemDescription = (item.description || item.desc || "").toLowerCase();

      return (
        itemName.includes(searchText) ||
        itemCategory.includes(searchText) ||
        itemDescription.includes(searchText)
      );
    });
  }, [product_list, searchText]);

  return (
    <>
      <Header/>
      {searchText && (
        <section className='home-search-results'>
          <h2>Search Results</h2>
          {searchResults.length > 0 ? (
            <div className='home-search-results-list'>
              {searchResults.map((item) => (
                <ProductItem
                  key={item._id}
                  image={item.image}
                  name={item.name}
                  desc={item.description}
                  price={item.price}
                  id={item._id}
                  unit={item.unit}
                  category={item.category}
                />
              ))}
            </div>
          ) : (
            <p className='home-search-empty'>Product not found</p>
          )}
        </section>
      )}
      <ExploreMenu setCategory={setCategory} category={category}/>
      <ProductDisplay category={category} />
      <AppDownload/>
    </>
  )
}

export default Home
