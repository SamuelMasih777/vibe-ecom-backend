import express from "express";
import { Request, Response } from "express";
import checkoutController from "../controller/checkoutController";
const router = express();

router.get("/", async function (req: Request, res: Response) {
  const { name, email } = req.query;
  const data = await checkoutController.checkout(name as string, email as string);
  res.status(data.status).send(data);
});

export default router;
