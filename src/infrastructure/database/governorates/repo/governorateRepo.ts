import governorateEntity from "../entity/governorateEntity.js";
import GovernorateModel from "../model/governorateModel.js";
import { QueryBuilder } from "../../../../shared/utils/queryBuilder.js";
import listType from "../../../../shared/constants/types.js";

class GovernorateRepo {
    createGovernorate = async (data: governorateEntity) => {
        const governorate: governorateEntity = await GovernorateModel.create(data);
        return governorate;
    };

    getAllGovernorates = async (query: Record<string, unknown> = {}) => {
        const queryBuilder = new QueryBuilder<governorateEntity>(GovernorateModel, query);
        const governorates: listType<governorateEntity> =
            await queryBuilder.sort({ createdAt: -1 }).limitFields().paginate().execute();
        return governorates;
    };
}

export default GovernorateRepo;
