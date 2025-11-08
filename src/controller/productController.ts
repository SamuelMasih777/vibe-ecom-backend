import Result from "../utils/result";
import constants from "../utils/constants";
import productService from "../service/productService";
// Controller for better error handling and response formatting
class productController {
  async getProducts() {
    const res = new Result();
    try {
      const data = await productService.getProducts();
      res.status = constants.httpStatus.success;
      res.data = data;
    } catch (error: any) {
      console.error(`Error in getProducts: ${error}`);
      res.status = error.status || constants.httpStatus.serverError;
      res.message = error.message;
    }
    return res;
  }
  async getProductById(productId: string) {
    const res = new Result();
    try {
      const data = await productService.getProductById(productId);
      res.status = constants.httpStatus.success;
      res.data = data;
    } catch (error: any) {
      console.error(`Error in getProducts: ${error}`);
      res.status = error.status || constants.httpStatus.serverError;
      res.message = error.message;
    }
    return res;
  }
}
export default new productController();
