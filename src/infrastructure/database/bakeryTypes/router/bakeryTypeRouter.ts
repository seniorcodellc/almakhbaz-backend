import { Router } from "express";
import bakeryTypeManager from "../manager/bakeryTypeManager.js";
import BakeryTypeRepo from "../repo/bakeryTypeRepo.js";
import { createBakeryTypeValidator } from "../validators/bakeryTypeValidators.js";
const bakeryTypeRouter = Router({mergeParams: true});
const bakeryTypeManagerInstance = new bakeryTypeManager({ bakeryTypeRepo: new BakeryTypeRepo() });
bakeryTypeRouter.get("/", bakeryTypeManagerInstance.getAllBakeryTypes);
bakeryTypeRouter.post("/", createBakeryTypeValidator, bakeryTypeManagerInstance.createBakeryType);

export default bakeryTypeRouter;