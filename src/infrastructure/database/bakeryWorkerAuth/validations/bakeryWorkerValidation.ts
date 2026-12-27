import { body } from 'express-validator';
import GovernorateModel from '../../governorates/model/governorateModel.js';
import CityModel from '../../cities/model/cityModel.js';
import validatorMiddleware from '../../../../presentation/middlewares/validatorMiddleWare.js';
import BakeryWorkerSpecialityModel from '../../bakeryWorkerSpeciality/model/bakeryWorkerSpecialityModel.js';
import BakeryWorkerModel from '../model/bakeryWorkerModel.js';
import { throwError } from '../../../../shared/utils/helpers.js';

const egyptPhoneRegex = /^01[0125][0-9]{8}$/;

const ensureExists = (Model: any, message: string) => async (value: string) => {
    if (!(await Model.exists({ _id: value }))) {
        return Promise.reject(new Error(message));
    }
    return true;
};

export const bakeryWorkerSignupValidation = [
    body('name').trim().notEmpty().withMessage('Worker name is required'),
    body('password')
        .trim()
        .notEmpty()
        .withMessage('Worker password is required')
        .isLength({ min: 8 })
        .withMessage('Password must be at least 8 characters long'),
    body('phone')
        .trim()
        .notEmpty()
        .matches(egyptPhoneRegex)
        .withMessage('Invalid phone number format')
        .custom(async (value) => {
            const existingWorker : any = await BakeryWorkerModel.findOne({ 'info.phone': value });
            if (existingWorker) throwError(400, 'Phone number is already registered');
            return true;
        }),

    body('nationalIdFront').trim().notEmpty().withMessage('National ID front image is required'),
    body('nationalIdBack').trim().notEmpty().withMessage('National ID back image is required'),
    body('image').optional().trim().notEmpty().withMessage('Image URL cannot be empty'),




    body('specialization')
        .customSanitizer((value) => {
            if (Array.isArray(value)) return value;
            if (typeof value === 'string') {
                const trimmed = value.trim();
                if (trimmed.startsWith('[')) {
                    try {
                        return JSON.parse(trimmed);
                    } catch {
                        return trimmed
                            .replace(/^\[|\]$/g, '')
                            .split(',')
                            .map((id) => id.trim().replace(/^['"]|['"]$/g, ''))
                            .filter(Boolean);
                    }
                }
                return trimmed ? [trimmed] : [];
            }
            return value;
        })
        .isArray({ min: 1 })
        .withMessage('At least one specialization is required'),
    body('specialization.*')
        .bail()
        .custom((val) => typeof val === 'string')
        .withMessage('Each specialization must be a string ID')
        .trim()
        .isMongoId()
        .withMessage('Each specialization must be a valid MongoDB ObjectId')
        .bail()
        .custom(async (id) => {
            const exists = await BakeryWorkerSpecialityModel.exists({ _id: id });
            if (!exists) {
                throwError(400, `Specialization with ID ${id} does not exist`);
            }
            return true;
        }),




    body('governorate')
        .isMongoId()
        .withMessage('Governorate must be a valid MongoDB ObjectId')
        .bail()
        .custom(ensureExists(GovernorateModel, 'Governorate does not exist')),
    body('city')
        .isMongoId()
        .withMessage('City must be a valid MongoDB ObjectId')
        .custom(ensureExists(CityModel, 'City does not exist')),
    body('street').trim().notEmpty().withMessage('Street is required'),
    validatorMiddleware,
];

export const bakeryWorkerLoginValidation = [
    body('phone')
        .trim()
        .notEmpty()
        .withMessage('Phone number is required')
        .matches(egyptPhoneRegex)
        .withMessage('Invalid phone number format'),
    body('password')
        .trim()
        .notEmpty()
        .withMessage('Password is required')
        .isLength({ min: 8 })
        .withMessage('Password must be at least 8 characters long'),
    validatorMiddleware,
];

export const bakeryWorkerVerifyOtpValidation = [
    body('phone')
        .trim()
        .notEmpty()
        .withMessage('Phone number is required')
        .matches(egyptPhoneRegex)
        .withMessage('Invalid phone number format'),
    body('otp')
        .trim()
        .notEmpty()
        .withMessage('OTP is required')
        .isLength({ min: 4, max: 4 })
        .withMessage('OTP must be 4 characters long'),
    validatorMiddleware,
];
