import { check, body } from "express-validator";
import BakeryTypeModel from "../../bakeryTypes/model/bakeryTypeModel.js";
import GovernorateModel from "../../governorates/model/governorateModel.js";
import CityModel from "../../cities/model/cityModel.js";
import validatorMiddleware from "../../../../presentation/middlewares/validatorMiddleWare.js";
import BakeryModel from "../model/bakeryModel.js";
import { throwError } from "../../../../shared/utils/helpers.js";

const egyptPhoneRegex = /^01[0125][0-9]{8}$/;

const ensureExists = (Model: any, message: string) => async (value: string) => {
    const exists = await Model.exists({ _id: value });
    if (!exists) {
        return Promise.reject(new Error(message));
    }
    return true;
};

export const bakerySignupValidation = [

    check("name")
        .trim()
        .notEmpty()
        .withMessage("Owner name is required"),

    check("password")
        .trim()
        .notEmpty()
        .withMessage("Owner password is required").isLength({ min: 8 }).withMessage("Password must be at least 8 characters long"),

    check("phone")
        .trim()
        .notEmpty()
        .withMessage("Owner phone is required")
        .matches(egyptPhoneRegex)
        .withMessage("Invalid phone number format").custom(async (value) => {
            const existingBakery = await BakeryModel.findOne({ "owner.phone": value });
            if (existingBakery) {
                throwError(400, "Phone number is already registered");
            }
            return true;
        }),

    check("governorate")
        .trim()
        .isMongoId()
        .withMessage("Governorate is required and must be a valid MongoDB ObjectId")
        .custom(ensureExists(GovernorateModel, "Governorate does not exist")),

    check("city")
        .trim()
        .isMongoId()
        .withMessage("City is required and must be a valid MongoDB ObjectId")
        .custom(ensureExists(CityModel, "City does not exist")),

    check("street")
        .trim()
        .notEmpty()
        .withMessage("Street is required"),

    check("buildingNumber")
        .trim()
        .notEmpty()
        .withMessage("Building number is required"),

    check("bakeryName")
        .trim()
        .notEmpty()
        .withMessage("Bakery name is required"),

    check("bakeryType")
        .trim()
        .isMongoId()
        .withMessage("Bakery type is required and must be a valid MongoDB ObjectId")
        .custom(ensureExists(BakeryTypeModel, "Bakery type does not exist")),

    check("bakeryImage")
        .optional({ nullable: true })
        .trim()
        .notEmpty()
        .withMessage("Bakery image is required"),
    validatorMiddleware

];
export const bakeryLoginValidation = [
    body("phone")
        .trim()
        .notEmpty()
        .withMessage("Phone number is required")
        .matches(egyptPhoneRegex)
        .withMessage("Invalid phone number format"),
    body("password")
        .trim()
        .notEmpty()
        .withMessage("Password is required")
        .isLength({ min: 8 }).withMessage("Password must be at least 8 characters long"),
    validatorMiddleware
];
  
export const verifyOtpValidation = [
    body("phone")
        .trim().notEmpty()
        .withMessage("Phone number is required")
        .matches(egyptPhoneRegex)
        .withMessage("Invalid phone number format"),
    body("otp")
        .trim().notEmpty()
        .withMessage("OTP is required")
        .isLength({ min: 4, max: 4 })
        .withMessage("OTP must be 4 characters long"),
    validatorMiddleware
];