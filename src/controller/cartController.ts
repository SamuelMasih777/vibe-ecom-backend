import Result from "../utils/result";
import constants from "../utils/constants";
import cartService from "../service/cartService";
// Controller for better error handling and response formatting
class cartController {
  async getCart() {
    const res = new Result();
    try {
      const data = await cartService.getCart();
      res.status = constants.httpStatus.success;
      res.data = data;
    } catch (error: any) {
      console.error(`Error in getCart: ${error}`);
      res.status = error.status || constants.httpStatus.serverError;
      res.message = error.message;
    }
    return res;
  }
  async addToCart(productId: string, qty: number) {
    const res = new Result();
    try {
      const data = await cartService.addToCart(productId, qty);
      res.status = constants.httpStatus.success;
      res.data = data;
    } catch (error: any) {
      console.error(`Error in addToCart: ${error}`);
      res.status = error.status || constants.httpStatus.serverError;
      res.message = error.message;
    }
    return res;
  }
  async removeFromCart(productId: any) {
    const res = new Result();
    try {
      const data = await cartService.removeFromCart(productId);
      res.status = constants.httpStatus.success;
      res.data = data;
    } catch (error: any) {
      console.error(`Error in removeFromCart: ${error}`);
      res.status = error.status || constants.httpStatus.serverError;
      res.message = error.message;
    }
    return res;
  }
}
export default new cartController();
