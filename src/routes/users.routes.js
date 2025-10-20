import { Router } from "express";
const router = Router();

import {register} from "../controllers/users.controllers.js"
router.post("/register",register);

export default router;