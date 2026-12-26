import { check } from "express-validator";
import validatorMiddleware from "../../../../presentation/middlewares/validatorMiddleWare.js";

export const createGovernorateValidator = [
    check("name")
        .isString()
        .withMessage("Name must be a string")
        .trim()
        .notEmpty()
        .withMessage("Name is required"),
    validatorMiddleware
];
