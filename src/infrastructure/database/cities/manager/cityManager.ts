import CityRepo from "../repo/cityRepo.js";
import asyncHandler from "express-async-handler";
import { getListSuccess, sendCreated } from "../../../../shared/utils/apiResponse.js";
import cityEntity from "../entity/cityEntity.js";
import listType from "../../../../shared/constants/types.js";

class CityManager {
    private cityRepo: CityRepo;

    constructor({ cityRepo }: { cityRepo: CityRepo }) {
        this.cityRepo = cityRepo;
    }

    createCity = asyncHandler(async (req, res) => {
        const city = await this.cityRepo.createCity(req.body);
        sendCreated<cityEntity>(res, city);
    });

    getAllCities = asyncHandler(async (req, res) => {
        const governorate = (req.params.governorateId ?? req.query.governorate) as string | undefined;
        const filters: Record<string, unknown> = {};
        if (governorate) {
            filters.governorate = governorate;
        }
        // Only pass the query params the builder understands, so stray params never become filters.
        const { page, limit, sort, fields, search } = req.query;
        const cities: listType<cityEntity> = await this.cityRepo.getAllCities(
            filters,
            { page, limit, sort, fields, search }
        );
        getListSuccess<cityEntity>(res, cities);
    });
}

export default CityManager;
