import productModel from "../models/productModel.js";
import fs from 'fs'

// all product list
const listProduct = async (req, res) => {
    try {
        const products = await productModel.find({})
        res.json({ success: true, data: products })
    } catch (error) {
        console.log(error);
        res.json({ success: false, message: "Error" })
    }

}

// add product
const addProduct = async (req, res) => {

    try {
        let image_filename = `${req.file.filename}`

        const product = new productModel({
            name: req.body.name,
            description: req.body.description,
            price: req.body.price,
            unit: req.body.unit,
            category:req.body.category,
            image: image_filename,
        })

        await product.save();
        res.json({ success: true, message: "Product Added" })
    } catch (error) {
        console.log(error);
        res.json({ success: false, message: "Error" })
    }
}

// delete product
const removeProduct = async (req, res) => {
    try {

        const product = await productModel.findById(req.body.id);
        fs.unlink(`uploads/${product.image}`, () => { })

        await productModel.findByIdAndDelete(req.body.id)
        res.json({ success: true, message: "Product Removed" })

    } catch (error) {
        console.log(error);
        res.json({ success: false, message: "Error" })
    }

}

const updateProduct = async (req, res) => {
    try {
        const existingProduct = await productModel.findById(req.body.id);

        if (!existingProduct) {
            return res.json({ success: false, message: "Product not found" });
        }

        const updatedData = {
            name: req.body.name,
            description: req.body.description,
            price: Number(req.body.price),
            unit: req.body.unit,
            category: req.body.category,
        };

        if (req.file) {
            updatedData.image = req.file.filename;

            if (existingProduct.image) {
                fs.unlink(`uploads/${existingProduct.image}`, () => { });
            }
        }

        await productModel.findByIdAndUpdate(req.body.id, updatedData);
        res.json({ success: true, message: "Product Updated" });
    } catch (error) {
        console.log(error);
        res.json({ success: false, message: "Error" });
    }
}

export { listProduct, addProduct, removeProduct, updateProduct }
