import bakeryWorkerSpecialityEntity from "../entity/bakeryWorkerSpecialityEntity.js";
import BakeryWorkerSpecialityModel from "../model/bakeryWorkerSpecialityModel.js";
import { QueryBuilder } from "../../../../shared/utils/queryBuilder.js";
import listType from "../../../../shared/constants/types.js";

class BakeryWorkerSpecialityRepo {
    createBakeryWorkerSpeciality = async (data: bakeryWorkerSpecialityEntity) => {
        const bakeryWorkerSpeciality: bakeryWorkerSpecialityEntity =
            await BakeryWorkerSpecialityModel.create(data);
        return bakeryWorkerSpeciality;
    };

    getAllBakeryWorkerSpecialities = async () => {
        const queryBuilder = new QueryBuilder<bakeryWorkerSpecialityEntity>(BakeryWorkerSpecialityModel);
        const bakeryWorkerSpecialities: listType<bakeryWorkerSpecialityEntity> =
            await queryBuilder.sort({ createdAt: -1 }).limitFields().paginate().execute();
        return bakeryWorkerSpecialities;
    };
}

export default BakeryWorkerSpecialityRepo;
