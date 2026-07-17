import React, { useEffect, useMemo, useState } from 'react'
import './List.css'
import { url } from '../../assets/assets'
import axios from 'axios';
import { toast } from 'react-toastify';
import { useNavigate } from 'react-router-dom';
import { DeleteIcon, EditIcon, SearchIcon } from '../../components/AdminIcons';
import { categories, formatCurrency } from '../../utils/admin';

const List = () => {
  const navigate = useNavigate();
  const [list, setList] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');

  const fetchList = async () => {
    const response = await axios.get(`${url}/api/product/list`)
    if (response.data.success) {
      setList(response.data.data);
    }
    else {
      toast.error("Error")
    }
  }

  const removeProduct = async (productId) => {
    const response = await axios.post(`${url}/api/product/remove`, {
      id: productId
    })
    await fetchList();
    if (response.data.success) {
      toast.success(response.data.message);
    }
    else {
      toast.error("Error")
    }
  }

  useEffect(() => {
    fetchList();
  }, [])

  const filteredProducts = useMemo(() => {
    const searchText = searchTerm.toLowerCase().trim();

    return list.filter((item) => {
      const matchesSearch = item.name.toLowerCase().includes(searchText);
      const matchesCategory = selectedCategory === 'All' || item.category === selectedCategory;
      return matchesSearch && matchesCategory;
    });
  }, [list, searchTerm, selectedCategory]);

  return (
    <div className='list-page'>
      <div className="page-heading">
        <div>
          <h1>Product Catalog</h1>
          <p>Search, filter, edit, and manage your marketplace inventory.</p>
        </div>
      </div>

      <section className='table-card'>
        <div className="table-toolbar">
          <div className="toolbar-search">
            <SearchIcon size={18} />
            <input
              type="text"
              placeholder="Search by product name"
              value={searchTerm}
              onChange={(event) => setSearchTerm(event.target.value)}
            />
          </div>

          <select value={selectedCategory} onChange={(event) => setSelectedCategory(event.target.value)}>
            <option value="All">All Categories</option>
            {categories.map((category) => (
              <option key={category} value={category}>{category}</option>
            ))}
          </select>
        </div>

        <div className='list-table'>
          <div className="list-table-format title">
            <b>Product</b>
            <b>Category</b>
            <b>Unit</b>
            <b>Price</b>
            <b>Actions</b>
          </div>
          {filteredProducts.map((item) => (
            <div key={item._id} className='list-table-format'>
              <div className="product-cell">
                <img src={`${url}/images/${item.image}`} alt={item.name} />
                <div>
                  <strong>{item.name}</strong>
                  <span>{item.description}</span>
                </div>
              </div>
              <p>{item.category}</p>
              <p>{item.unit || '-'}</p>
              <p>{formatCurrency(item.price)}</p>
              <div className="table-actions">
                <button
                  type="button"
                  className="table-btn edit"
                  onClick={() => navigate('/add', { state: { mode: 'edit', product: item } })}
                >
                  <EditIcon size={16} />
                  Edit
                </button>
                <button
                  type="button"
                  className="table-btn delete"
                  onClick={() => removeProduct(item._id)}
                >
                  <DeleteIcon size={16} />
                  Delete
                </button>
              </div>
            </div>
          ))}
        </div>

        {filteredProducts.length === 0 && (
          <p className="empty-state">No products match your search or category filter.</p>
        )}
      </section>
    </div>
  )
}

export default List
