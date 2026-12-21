import bakeryTypeEntity from "../entity/bakeryTypeEntity.js";
import BakeryTypeModel from "../model/bakeryTypeModel.js";
import { QueryBuilder } from "../../../../shared/utils/queryBuilder.js";
import listType from "../../../../shared/constants/types.js";

class BakeryTypeRepo{
   createBakeryType =async (data:bakeryTypeEntity) => {
    const bakeryType : bakeryTypeEntity = await BakeryTypeModel.create(data);
    return bakeryType;
  }
  getAllBakeryTypes = async () => {
    const queryBuilder = new QueryBuilder<bakeryTypeEntity>(BakeryTypeModel);
    const bakeryTypes : listType<bakeryTypeEntity> = await queryBuilder.sort({ createdAt: -1 }).limitFields().paginate().execute();

    return bakeryTypes;
  }
}
export default BakeryTypeRepo;