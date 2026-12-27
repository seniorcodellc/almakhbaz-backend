import asyncHandler from 'express-async-handler';
import { Request, Response } from 'express';
import { sendCreated } from '../../../../shared/utils/apiResponse.js';
import { BakeryWorkerEntity } from '../entity/bakeryWorkerEntity.js';
import BakeryWorkerRepo from '../repo/bakeryWorkerRepo.js';

class BakeryWorkerController {
    constructor(private readonly bakeryWorkerRepo: BakeryWorkerRepo) {}

    signUp = asyncHandler(async (req: Request, res: Response) => {
        const worker: BakeryWorkerEntity = {
            info: {
                name: req.body.name,
                phone: req.body.phone,
                password: req.body.password,
                image: req.body.image,
                nationalIdFront: req.body.nationalIdFront,
                nationalIdBack: req.body.nationalIdBack,
                specialization: req.body.specialization,
            },
            workerAddress: {
                governorate: req.body.governorate,
                city: req.body.city,
                street: req.body.street,
            },
        };

        const otp = await this.bakeryWorkerRepo.signUp(worker);
        sendCreated(res, { otp }, 'Please verify your phone number using the OTP sent to your phone.');
    });

    verifyOtp = asyncHandler(async (req: Request, res: Response) => {
        const result = await this.bakeryWorkerRepo.verifyOtp(req.body.phone, req.body.otp);
        sendCreated(res, result, 'Bakery worker account created successfully.');
    });

    login = asyncHandler(async (req: Request, res: Response) => {
        const result = await this.bakeryWorkerRepo.login(req.body.phone, req.body.password);
        sendCreated(res, result, 'Bakery worker logged in successfully.');
    });
}

export default BakeryWorkerController;
