import express from "express";
import { userlogin, registerUser } from "../controller/usercontroller.js";
const routes = express.Router();
routes.post('/login',userlogin);
routes.post('/register', registerUser);
export default routes;
