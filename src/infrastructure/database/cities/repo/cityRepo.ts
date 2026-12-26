import cityEntity from "../entity/cityEntity.js";
import CityModel from "../model/cityModel.js";
import { QueryBuilder } from "../../../../shared/utils/queryBuilder.js";
import listType from "../../../../shared/constants/types.js";

class CityRepo {
    createCity = async (data: cityEntity) => {
        const city: cityEntity = await (await CityModel.create(data)).populate("governorate", "name");
        return city;
    };

    getAllCities = async (
        filters: Record<string, unknown> = {},
        query: Record<string, unknown> = {}
    ) => {
        const queryBuilder = new QueryBuilder<cityEntity>(CityModel, query);
        const cities: listType<cityEntity> = await queryBuilder
            .filter(filters)
            .search(["name"])
            .sort({ name: 1 })
            .limitFields("-createdAt -updatedAt -__v")
            
            .paginate()
            .execute();
        return cities;
    };
}

export default CityRepo;
