import React, { useMemo, useState } from 'react'
import './Add.css'
import { assets, url } from '../../assets/assets';
import axios from 'axios';
import { toast } from 'react-toastify';
import { useLocation, useNavigate } from 'react-router-dom';
import { categories } from '../../utils/admin';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faUpload } from '@fortawesome/free-solid-svg-icons'

const Add = () => {
    const location = useLocation();
    const navigate = useNavigate();
    const editProduct = location.state?.product || null;
    const isEditMode = location.state?.mode === 'edit' && Boolean(editProduct);

    const [image, setImage] = useState(null);
    const [data, setData] = useState({
        name: editProduct?.name || "",
        description: editProduct?.description || "",
        price: editProduct?.price || "",
        unit: editProduct?.unit || "",
        category: editProduct?.category || "Cement"
    });

    const imagePreview = useMemo(() => {
        if (image) {
            return URL.createObjectURL(image);
        }
        if (isEditMode && editProduct?.image) {
            return `${url}/images/${editProduct.image}`;
        }
        return null; // ✅ no image
    }, [editProduct?.image, image, isEditMode]);

    const onSubmitHandler = async (event) => {
        event.preventDefault();

        if (!image && !isEditMode) {
            toast.error('Image not selected');
            return null;
        }

        const formData = new FormData();
        formData.append("name", data.name);
        formData.append("description", data.description);
        formData.append("price", Number(data.price));
        formData.append("unit", data.unit);
        formData.append("category", data.category);
        if (image) {
            formData.append("image", image);
        }
        if (isEditMode) {
            formData.append("id", editProduct._id);
        }

        const response = await axios.post(
            `${url}/api/product/${isEditMode ? 'update' : 'add'}`,
            formData
        );

        if (response.data.success) {
            toast.success(response.data.message)
            setData({
                name: "",
                description: "",
                price: "",
                unit: "",
                category: "Cement"
            })
            setImage(null);
            if (isEditMode) {
                navigate('/list');
            }
        }
        else {
            toast.error(response.data.message)
        }
    }

    const onChangeHandler = (event) => {
        const name = event.target.name;
        const value = event.target.value;
        setData(data => ({ ...data, [name]: value }))
    }

    const units = [
        "per bag",
        "per piece",
        "per kg",
        "per ton",
        "per sq.ft",
        "per box",
        "per 10litre",
        "per meter",
        "per set",
        "per roll"
    ];

    return (
        <div className='add'>
            <div className="page-heading">
                <div>
                    <h1>{isEditMode ? 'Edit Product' : 'Add Product'}</h1>
                    <p>{isEditMode ? 'Update product details and keep your catalog accurate.' : 'Create a new listing for your construction marketplace.'}</p>
                </div>
            </div>

            <form className='admin-form-card flex-col' onSubmit={onSubmitHandler}>
                <div className='add-img-upload flex-col'>
                    <p>Product image</p>
                    <input onChange={(e) => { setImage(e.target.files[0]); e.target.value = '' }} type="file" accept="image/*" id="image" hidden />
                    <label htmlFor="image" className="upload-box">
                        {imagePreview ? (
                            <img src={imagePreview} alt="preview" />
                        ) : (
                            <div className="upload-placeholder">
                                <FontAwesomeIcon icon={faUpload} size="2x" />
                                <p>Upload Image</p>
                            </div>
                        )}
                    </label>
                </div>
                <div className='add-product-name flex-col'>
                    <p>Product name</p>
                    <input name='name' onChange={onChangeHandler} value={data.name} type="text" placeholder='Type here' required />
                </div>
                <div className='add-product-description flex-col'>
                    <p>Product description</p>
                    <textarea name='description' onChange={onChangeHandler} value={data.description} type="text" rows={6} placeholder='Write product details here' required />
                </div>
                <div className='add-category-price'>
                    <div className='add-category flex-col'>
                        <p>Product category</p>
                        <select name='category' value={data.category} onChange={onChangeHandler} >
                            {categories.map((category) => (
                                <option key={category} value={category}>{category}</option>
                            ))}
                        </select>
                    </div>
                    <div className='add-unit flex-col'>
                        <p>Unit</p>
                        <select name='unit' value={data.unit} onChange={onChangeHandler} required>
                            <option value="">Select unit</option>
                            {units.map((unit) => (
                                <option key={unit} value={unit}>
                                    {unit}
                                </option>
                            ))}
                        </select>
                    </div>
                    <div className='add-price flex-col'>
                        <p>Product Price</p>
                        <input type="Number" name='price' onChange={onChangeHandler} value={data.price} placeholder='300' required />
                    </div>
                </div>

                <div className="form-actions">
                    {isEditMode && (
                        <button type="button" className="secondary-btn" onClick={() => navigate('/list')}>
                            Cancel
                        </button>
                    )}
                    <button type='submit' className='add-btn'>{isEditMode ? 'Update Product' : 'Add Product'}</button>
                </div>
            </form>
        </div>
    )
}

export default Add
