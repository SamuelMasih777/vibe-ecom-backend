import express from "express";
import { Request, Response } from "express";
import cartController from "../controller/cartController";
const router = express();

router.get("/", async (req: Request, res: Response) => {
  const result = await cartController.getCart();
  res.status(result.status).json(result);
});

router.post("/", async (req: Request, res: Response) => {
  const { productId, qty } = req.body;
  const result = await cartController.addToCart(productId, qty);
  res.status(result.status).json(result);
});

router.delete("/:id", async (req: Request, res: Response) => {
  const result = await cartController.removeFromCart(req.params.id);
  res.status(result.status).json(result);
});

export default router;
