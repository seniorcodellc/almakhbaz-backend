import { Router } from "express";
import GovernorateManager from "../manager/governorateManager.js";
import GovernorateRepo from "../repo/governorateRepo.js";
import { governorateCitiesRouter } from "../../cities/router/cityRouter.js";
import { createGovernorateValidator } from "../validators/governorateValidators.js";

const governorateRouter = Router({ mergeParams: true });
const governorateManager = new GovernorateManager({ governorateRepo: new GovernorateRepo() });

governorateRouter.get("/", governorateManager.getAllGovernorates);
governorateRouter.post("/", createGovernorateValidator, governorateManager.createGovernorate);
governorateRouter.use("/:governorateId/cities", governorateCitiesRouter);

export default governorateRouter;
