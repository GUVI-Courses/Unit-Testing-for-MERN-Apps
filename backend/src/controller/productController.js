const Product = require("../model/product");

//Add Product
exports.createProduct = async (data) => {
    const prod = new Product(data);
    return prod.save();
}

//Get Product
exports.getProducts = async () => {
    return Product.find({}).sort({ createdAt: -1 });
}

//Get Product by id
exports.getProductById = (id) => Product.findById(id);


//Update Product
exports.updateProduct = async (id, updates) => {
    return Product.findByIdAndUpdate(id, updates, { new: true, runValidators: true });
}

//Delete Product
exports.deleteProduct = (id) => Product.findByIdAndDelete(id);