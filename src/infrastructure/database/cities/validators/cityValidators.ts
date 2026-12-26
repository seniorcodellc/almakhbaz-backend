import { check, param } from "express-validator";
import GovernorateModel from "../../governorates/model/governorateModel.js";
import { throwError } from "../../../../shared/utils/helpers.js";

const governorateExists = async (value: string) => {
    const governorate = await GovernorateModel.findById(value);
    if (!governorate) {
        throwError(400, "Invalid governorate ID");
    }
};

export const createCityValidator = [
    check("name")
        .isString()
        .withMessage("Name must be a string")
        .trim()
        .notEmpty()
        .withMessage("Name is required"),
    check("governorate")
        .isMongoId()
        .withMessage("Invalid governorate ID")
        .custom(governorateExists)
];

export const getCitiesValidator = [
    check("governorate")
        .optional()
        .isMongoId()
        .withMessage("Invalid governorate ID")
        .custom(governorateExists)
];

export const getCitiesByGovernorateValidator = [
    param("governorateId")
        .isMongoId()
        .withMessage("Invalid governorate ID")
        .custom(governorateExists)
];
