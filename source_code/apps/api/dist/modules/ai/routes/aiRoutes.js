import { Router } from "express";
import { chat } from "../controllers/AIController.js";
const router = Router();
router.post("/chat", chat);
export default router;
//# sourceMappingURL=aiRoutes.js.map