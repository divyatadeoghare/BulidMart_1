import express from 'express';
import { addProduct, listProduct, removeProduct, updateProduct } from '../controllers/productController.js';
import multer from 'multer';
const productRouter = express.Router();

//Image Storage Engine (Saving Image to uploads folder & rename it)

const storage = multer.diskStorage({
    destination: 'uploads',
    filename: (req, file, cb) => {
        return cb(null,`${Date.now()}${file.originalname}`);
    }
})

const upload = multer({ storage: storage})

productRouter.get("/list",listProduct);
productRouter.post("/add",upload.single('image'),addProduct);
productRouter.post("/update",upload.single('image'),updateProduct);
productRouter.post("/remove",removeProduct);

export default productRouter;
