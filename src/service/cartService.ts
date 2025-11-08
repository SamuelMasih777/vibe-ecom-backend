import cartItem from "../models/cartItem";
import product from "../models/product";
class cartService {
  async getCart() {
    const items = await cartItem.find().populate("productId");
    const total = items.reduce(
      (sum, item) => sum + (item.productId as any).price * item.qty,
      0
    );
    return { items, total };
  }

  async addToCart(productId: string, qty: number) {
    const productFound = await product.findById(productId);
    if (!productFound) throw new Error("Product not found");

    const existing = await cartItem.findOne({ productId });
    if (existing) {
      existing.qty = qty;
      await existing.save();
    } else {
      await cartItem.create({ productId, qty });
    }

    return { message: "Item added to cart" };
  }

  async removeFromCart(productId: string) {
    const item = await cartItem.findOneAndDelete({ productId });
    if (!item) throw new Error("Item not found");
    return { message: "Item removed" };
  }
}
export default new cartService();
