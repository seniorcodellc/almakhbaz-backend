import { Router } from "express";
import BakeryWorkerSpecialityManager from "../manager/bakeryWorkerSpecialityManager.js";
import BakeryWorkerSpecialityRepo from "../repo/bakeryWorkerSpecialityRepo.js";
import { createBakeryWorkerSpecialityValidator } from "../validators/bakeryWorkerSpecialityValidators.js";

const bakeryWorkerSpecialityRouter = Router({ mergeParams: true });
const bakeryWorkerSpecialityManager = new BakeryWorkerSpecialityManager({
    bakeryWorkerSpecialityRepo: new BakeryWorkerSpecialityRepo()
});

bakeryWorkerSpecialityRouter.get("/", bakeryWorkerSpecialityManager.getAllBakeryWorkerSpecialities);
bakeryWorkerSpecialityRouter.post("/", createBakeryWorkerSpecialityValidator, bakeryWorkerSpecialityManager.createBakeryWorkerSpeciality);

export default bakeryWorkerSpecialityRouter;
