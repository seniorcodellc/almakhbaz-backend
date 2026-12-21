import { formatJson } from "./../../../../shared/utils/formatJson.js";
import BakeryTypeRepo from "../repo/bakeryTypeRepo.js";
import asyncHandler from "express-async-handler";
import STATUS_CODES from "./../../../../shared/constants/statusCodes.js";
import { getListSuccess, sendCreated } from "../../../../shared/utils/apiResponse.js";
import bakeryTypeEntity from "../entity/bakeryTypeEntity.js";
import listType from "../../../../shared/constants/types.js";
class BakeryTypeManager {
    private bakeryTypeRepo: BakeryTypeRepo;

    constructor({ bakeryTypeRepo }: { bakeryTypeRepo: BakeryTypeRepo }) {
        this.bakeryTypeRepo = bakeryTypeRepo;
    }
    createBakeryType = asyncHandler(async (req, res, next) => {
        const data = req.body;
        const bakeryType = await this.bakeryTypeRepo.createBakeryType(data);
        sendCreated<bakeryTypeEntity>(res, bakeryType);
    });


    getAllBakeryTypes = asyncHandler(async (req, res, next) => {
        const bakeryTypes: listType<bakeryTypeEntity> = await this.bakeryTypeRepo.getAllBakeryTypes();

        getListSuccess<bakeryTypeEntity>(res, bakeryTypes);
    });

}
export default BakeryTypeManager;