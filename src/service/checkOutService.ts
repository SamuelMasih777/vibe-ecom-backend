import cartItem from "../models/cartItem";
class checkoutService {
async checkout(name: string, email: string) {
    if (!name || !email) throw new Error("Name and email are required");

    const items = await cartItem.find().populate("productId");
    if (!items.length) throw new Error("Cart is empty");

    const total = items.reduce(
      (sum, item) => sum + (item.productId as any).price * item.qty,
      0
    );

    const receipt = {
      name,
      email,
      total,
      items: items.map((i) => ({
        product: (i.productId as any).name,
        qty: i.qty,
      })),
      timestamp: new Date().toISOString(),
    };

    await cartItem.deleteMany();
    return receipt;
  }
}
export default new checkoutService();
