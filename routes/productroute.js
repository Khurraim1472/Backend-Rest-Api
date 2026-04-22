import express from "express"
import { GetAllProducts, GetProductDetail } from "../controller/productController.js";
const route = express.Router();
route.get('/',GetAllProducts);
route.get('/:id',GetProductDetail)

export default route;