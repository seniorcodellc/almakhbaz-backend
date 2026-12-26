import { check } from "express-validator";
import BakeryTypeModel from "../../bakeryTypes/model/bakeryTypeModel.js";
import { throwError } from "../../../../shared/utils/helpers.js";
import validatorMiddleware from "../../../../presentation/middlewares/validatorMiddleWare.js";
export const createBakeryWorkerSpecialityValidator = [
    check("name")
        .isString()
        .withMessage("Name must be a string")
        .trim()
        .notEmpty()
        .withMessage("Name is required"),
    check("bakeryType")
        .isMongoId()
        .withMessage("Invalid bakery type ID")
        .notEmpty()
        .withMessage("Bakery type is required")
        .custom(async (value: string) => {
            const bakeryType = await BakeryTypeModel.findById(value);
            if (!bakeryType) {
                throwError(400, "Invalid bakery type ID");
            }
        }), validatorMiddleware
];
export const getBakeryWorkersSpecialities = [
    check("bakeryType")
        .optional()
        .isMongoId()
        .withMessage("Invalid bakery type ID")
        .custom(async (value: string) => {
            const bakeryType = await BakeryTypeModel.findById(value);
            if (!bakeryType) {
                throwError(400, "Invalid bakery type ID");
            }
        }), validatorMiddleware
]