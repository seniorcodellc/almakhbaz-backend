import UserRole from '../../../../shared/constants/user-roles.enum.js';
import UserType from '../../../../shared/constants/userType.enum.js';
import { throwError } from '../../../../shared/utils/helpers.js';
import UserUtils from '../../../../shared/utils/userUtils.js';
import { BakeryWorkerEntity } from '../entity/bakeryWorkerEntity.js';
import BakeryWorkerModel from '../model/bakeryWorkerModel.js';
import BakeryWorkerOtpModel from '../model/otpModel.js';

class BakeryWorkerRepo {
    signUp = async (worker: BakeryWorkerEntity) => {
        const otp = UserUtils.generateOtp();
        const hashedOtp = UserUtils.hashOtp(otp);
        worker.info.password = await UserUtils.hashPassword(worker.info.password);
        await BakeryWorkerOtpModel.create({
            phone: worker.info.phone,
            otp: hashedOtp,
            pendingData: worker,
        });
        return otp;
    };

    verifyOtp = async (phone: string, otp: string) => {
        const hashedOtp = UserUtils.hashOtp(otp);
        const otpRecord = await BakeryWorkerOtpModel.findOne({ phone, otp: hashedOtp })
        if (!otpRecord) throwError(400, 'Invalid or expired verification code');

        const pendingData = otpRecord!.pendingData as BakeryWorkerEntity;
        const createdWorker = await BakeryWorkerModel.create(pendingData);

        await createdWorker.populate([
            { path: 'info.specialization', select: 'name' },
            { path: 'workerAddress.governorate', select: 'name' },
            { path: 'workerAddress.city', select: 'name' },
        ]);

        await BakeryWorkerOtpModel.deleteOne({ phone, otp: hashedOtp });

        const token = UserUtils.generateToken({
            phone,
            userType: UserType.BAKERY_WORKER,
            role: UserRole.USER,
        });

        return { user: createdWorker, token };
    };

    login = async (phone: string, password: string) => {
        const worker = await BakeryWorkerModel.findOne({ 'info.phone': phone }).populate([
            {
                path: 'info.specialization',
                select: 'name',

            },
            {
                path: 'workerAddress.governorate',
                select: 'name',
            },
            {
                path: 'workerAddress.city',
                select: 'name',
            }
        ]);
        if (!worker) throwError(404, 'Bakery worker not found');

        const isMatch = await UserUtils.comparePassword(password, worker!.info.password);
        if (!isMatch) throwError(400, 'Invalid credentials');

        const token = UserUtils.generateToken({
            phone,
            userType: UserType.BAKERY_WORKER,
            role: UserRole.USER,
        });
        return { user: worker, token };
    };
}

export default BakeryWorkerRepo;
