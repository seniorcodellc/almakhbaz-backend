import {check} from "express-validator"

export const createBakeryTypeValidator = [
    check("name")
        .isString()
        .withMessage("Name must be a string").
        trim()
        .notEmpty()
        .withMessage("Name is required")
];