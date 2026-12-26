import { Router } from "express";
import CityManager from "../manager/cityManager.js";
import CityRepo from "../repo/cityRepo.js";
import { createCityValidator, getCitiesValidator, getCitiesByGovernorateValidator } from "../validators/cityValidators.js";

const cityRouter = Router({ mergeParams: true });
const cityManager = new CityManager({ cityRepo: new CityRepo() });

cityRouter.get("/", getCitiesValidator, cityManager.getAllCities);
cityRouter.post("/", createCityValidator, cityManager.createCity);

// Mounted under /governorates/:governorateId/cities
export const governorateCitiesRouter = Router({ mergeParams: true });
governorateCitiesRouter.get("/", getCitiesByGovernorateValidator, cityManager.getAllCities);

export default cityRouter;
