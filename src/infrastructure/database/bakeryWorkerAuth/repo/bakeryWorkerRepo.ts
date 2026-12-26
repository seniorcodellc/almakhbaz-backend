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
        return BakeryWorkerOtpModel.create({
            phone: worker.info.phone,
            otp,
            pendingData: worker,
        });
    };

    verifyOtp = async (phone: string, otp: string) => {
        const otpRecord = await BakeryWorkerOtpModel.findOne({ phone, otp });

        if (!otpRecord) throwError(400, 'Invalid or expired verification code');

        const pendingData = otpRecord!.pendingData as BakeryWorkerEntity;
        const createdWorker = await BakeryWorkerModel.create(pendingData);
        await BakeryWorkerOtpModel.deleteOne({ phone, otp });

        const token = UserUtils.generateToken({
            phone,
            userType: UserType.BAKERY_WORKER,
            role: UserRole.USER,
        });

        return { user: createdWorker, token };
    };
}

export default BakeryWorkerRepo;
