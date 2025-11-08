import express from "express";
import { Request, Response } from "express";
import productController from "../controller/productController";
const router = express();

router.get("/", async function (req: Request, res: Response) {
  const data = await productController.getProducts();
  res.status(data.status).send(data);
});
router.get("/:id", async function (req: Request, res: Response) {
  const { id } = req.params;
  const data = await productController.getProductById(id);
  res.status(data.status).send(data);
});

export default router;
