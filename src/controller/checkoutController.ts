import Result from "../utils/result";
import constants from "../utils/constants";
import checkOutService from "../service/checkOutService";
// Controller for better error handling and response formatting
class checkoutController {
  async checkout(name: string, email: string) {
    const res = new Result();
    try {
      const data = await checkOutService.checkout(name, email);
      res.status = constants.httpStatus.success;
      res.data = data;
    } catch (error: any) {
      console.error(`Error in checkout: ${error}`);
      res.status = error.status || constants.httpStatus.serverError;
      res.message = error.message;
    }
    return res;
  }
}
export default new checkoutController();
