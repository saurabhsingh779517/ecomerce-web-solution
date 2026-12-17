const Product = require('../models/product');
const cloudinary = require('../config/cloudinary');

const getProducts = async (req, res) => {
    try {
        const products = await Product.find({});
        res.status(200).json(products);
    } catch (error) {
        res.status(500).json({ message: 'Error fetching products', error });
    }
};

const getProductById = async (req, res) => {
    try {
        const product = await Product.findById(req.params.id);
        if (!product) {
            return res.status(404).json({ message: 'Product not found' });
        } 
        res.status(200).json(product);
    } catch (error) {
        res.status(500).json({ message: 'Error fetching product', error });
    }
};

const createProduct = async (req, res) => {
    try {
        const { name, description, price, category,stock  } = req.body;
        let imageUrl = "";
        if(req.file){
            console.log("File:", req.file);
            
            const result = await cloudinary.uploader.upload(req.file.path);
           
            imageUrl = result.secure_url;
        }

        const newProduct = new Product({
            name,
            description,
            price,
            category,
            stock,
            imageUrl
        });

        const savedProduct = await newProduct.save();
        res.status(201).json(savedProduct);
    } catch (error) {
        res.status(500).json({ message: 'Error creating product', error });
    }
};


const updateProduct = async (req, res) => {
     console.log("Request body:", req.body);
    try {
        const { name, description, price, category, stock,imageUrl } = req.body;
       
        const product = await Product.findById(req.params.id);

        if (product) { 
                        product.name = name || product.name;
                        product.description = description || product.description;
                        product.price = price || product.price;
                        product.category = category || product.category;
                        product.stock = stock || product.stock;
                        product.imageUrl = imageUrl || product.imageUrl;        
                

                    if(req.file){
                        const result = await cloudinary.uploader.upload(req.file.path);
                        product.imageUrl = result.secure_url;
                    }

                    const updatedProduct = await product.save(
                    );

                    res.json(updatedProduct);
                }else{
                
                        return res.status(404).json({ message: 'Product not found' });
        };

        res.status(200).json(updatedProduct);
    } catch (error) {
        console.error('Error updating product:', error);
        res.status(500).json({ message: 'Error updating product', error });
    };

};



const deleteProduct = async (req, res) => {
    try {
        const product = await Product.findById(req.params.id);
        if (!product) {
            return res.status(404).json({ message: 'Product not found' });
        }

        await product.deleteOne();
        res.status(200).json({ message: 'Product deleted successfully' });
    } catch (error) {
        res.status(500).json({ message: 'Error deleting product', error });
    }
};


module.exports = {
    getProducts,
    getProductById,
    createProduct,
    updateProduct,
    deleteProduct
};