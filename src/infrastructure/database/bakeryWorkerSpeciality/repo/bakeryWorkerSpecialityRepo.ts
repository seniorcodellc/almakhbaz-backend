import bakeryWorkerSpecialityEntity from "../entity/bakeryWorkerSpecialityEntity.js";
import BakeryWorkerSpecialityModel from "../model/bakeryWorkerSpecialityModel.js";
import { QueryBuilder } from "../../../../shared/utils/queryBuilder.js";
import listType from "../../../../shared/constants/types.js";

class BakeryWorkerSpecialityRepo {
    createBakeryWorkerSpeciality = async (data: bakeryWorkerSpecialityEntity) => {
        const bakeryWorkerSpeciality: bakeryWorkerSpecialityEntity =
            await (await BakeryWorkerSpecialityModel.create(data)).populate("bakeryType");
        return bakeryWorkerSpeciality;
    };

    getAllBakeryWorkerSpecialities = async (filters: Record<string, unknown>={}) => {
        const queryBuilder = new QueryBuilder<bakeryWorkerSpecialityEntity>(BakeryWorkerSpecialityModel);
        
        const bakeryWorkerSpecialities: listType<bakeryWorkerSpecialityEntity> =
            await queryBuilder.filter(filters).sort({ createdAt: -1 }).limitFields().populate({
                path: "bakeryType",
                select: "name",
            }).paginate().execute();
        return bakeryWorkerSpecialities;
    };
}

export default BakeryWorkerSpecialityRepo;
