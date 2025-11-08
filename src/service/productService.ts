// Controller for better error handling and response formatting
import product from "../models/product";
class productService {
  async getProducts() {
    const products = await product.find();
    return products;
  }
  async getProductById(id: string) {
    const foundProduct = await product.findById(id);
    if (!foundProduct) throw new Error("Product not found");
    return foundProduct;
  }
}
export default new productService();
