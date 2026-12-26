import BakeryWorkerSpecialityRepo from "../repo/bakeryWorkerSpecialityRepo.js";
import asyncHandler from "express-async-handler";
import { getListSuccess, sendCreated } from "../../../../shared/utils/apiResponse.js";
import bakeryWorkerSpecialityEntity from "../entity/bakeryWorkerSpecialityEntity.js";
import listType from "../../../../shared/constants/types.js";

class BakeryWorkerSpecialityManager {
    private bakeryWorkerSpecialityRepo: BakeryWorkerSpecialityRepo;

    constructor({ bakeryWorkerSpecialityRepo }: { bakeryWorkerSpecialityRepo: BakeryWorkerSpecialityRepo }) {
        this.bakeryWorkerSpecialityRepo = bakeryWorkerSpecialityRepo;
    }

    createBakeryWorkerSpeciality = asyncHandler(async (req, res) => {
        const bakeryWorkerSpeciality = await this.bakeryWorkerSpecialityRepo.createBakeryWorkerSpeciality(req.body);
        sendCreated<bakeryWorkerSpecialityEntity>(res, bakeryWorkerSpeciality);
    });

    getAllBakeryWorkerSpecialities = asyncHandler(async (req, res) => {
        const bakeryType = req.query.bakeryType as string;
        const filters: Record<string, unknown> = {};
        if (bakeryType) {
            filters.bakeryType = bakeryType;
        }
        const bakeryWorkerSpecialities: listType<bakeryWorkerSpecialityEntity> =
            await this.bakeryWorkerSpecialityRepo.getAllBakeryWorkerSpecialities(filters);
        getListSuccess<bakeryWorkerSpecialityEntity>(res, bakeryWorkerSpecialities);
    });
}

export default BakeryWorkerSpecialityManager;
