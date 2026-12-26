import GovernorateRepo from "../repo/governorateRepo.js";
import asyncHandler from "express-async-handler";
import { getListSuccess, sendCreated } from "../../../../shared/utils/apiResponse.js";
import governorateEntity from "../entity/governorateEntity.js";
import listType from "../../../../shared/constants/types.js";

class GovernorateManager {
    private governorateRepo: GovernorateRepo;

    constructor({ governorateRepo }: { governorateRepo: GovernorateRepo }) {
        this.governorateRepo = governorateRepo;
    }

    createGovernorate = asyncHandler(async (req, res) => {
        const governorate = await this.governorateRepo.createGovernorate(req.body);
        sendCreated<governorateEntity>(res, governorate);
    });

    getAllGovernorates = asyncHandler(async (req, res) => {
        const governorates: listType<governorateEntity> = await this.governorateRepo.getAllGovernorates({
            page: req.query.page, limit: req.query.limit, sort: req.query.sort, fields: req.query.fields,
        });
        getListSuccess<governorateEntity>(res, governorates);
    });
}

export default GovernorateManager;
