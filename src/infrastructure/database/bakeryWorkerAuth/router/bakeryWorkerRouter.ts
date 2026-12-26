import { Router } from 'express';
import BakeryWorkerController from '../controller/bakeryWorkerController.js';
import BakeryWorkerRepo from '../repo/bakeryWorkerRepo.js';
import {
    bakeryWorkerSignupValidation,
    bakeryWorkerVerifyOtpValidation,
} from '../validations/bakeryWorkerValidation.js';
import { uploadMultipleImagesAndDoIMageProcessing } from '../../../../presentation/middlewares/imageProcessingMiddleware.js';

const bakeryWorkerRouter = Router({ mergeParams: true });
const bakeryWorkerController = new BakeryWorkerController(new BakeryWorkerRepo());

bakeryWorkerRouter.post(
    '/signup',
    uploadMultipleImagesAndDoIMageProcessing([
        { name: 'image', maxCount: 1, pathInDisk: 'public/images/bakeryWorkers' },
        { name: 'nationalIdFront', maxCount: 1, pathInDisk: 'public/images/bakeryWorkers/nationalIdFront' },
        { name: 'nationalIdBack', maxCount: 1, pathInDisk: 'public/images/bakeryWorkers/nationalIdBack' },
    ]),
    bakeryWorkerSignupValidation,
    bakeryWorkerController.signUp,
);
bakeryWorkerRouter.post('/verify-otp', bakeryWorkerVerifyOtpValidation, bakeryWorkerController.verifyOtp);

export default bakeryWorkerRouter;
