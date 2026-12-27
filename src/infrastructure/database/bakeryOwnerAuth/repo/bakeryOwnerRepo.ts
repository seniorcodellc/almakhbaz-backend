
import UserRole from "../../../../shared/constants/user-roles.enum.js";
import UserType from "../../../../shared/constants/userType.enum.js";
import { throwError } from "../../../../shared/utils/helpers.js";
import UserUtils from "../../../../shared/utils/userUtils.js";
import { BakeryEntity } from "../entity/bakeryEntity.js";
import otpEntity from "../entity/otpEntity.js";
import BakeryModel from "../model/bakeryModel.js";
import OtpModel from "../model/otpModel.js";
class BakeryRepo {
    signUp = async (Bakery: BakeryEntity) => {
        const otp = UserUtils.generateOtp();
        const hashedOtp = UserUtils.hashOtp(otp);
        const hashedPassword = await UserUtils.hashPassword(Bakery.owner.password);
        Bakery.owner.password = hashedPassword;
        const otpData = {
            phone: Bakery.owner.phone,
            otp: hashedOtp,
            pendingData: Bakery,

        }
        await OtpModel.create(otpData);
        return otp;
    }
    verifyOtp = async (phone: string, otp: string) => {
        const hashedOtp = UserUtils.hashOtp(otp);
        const otpRecord = await OtpModel.findOne({ phone: phone, otp: hashedOtp })
        if (otpRecord) {
            const pendingData = otpRecord.pendingData as BakeryEntity;
            const createdBakery = await BakeryModel.create(pendingData);

            await createdBakery.populate([
                { path: 'info.bakeryType', select: 'name' },
                { path: 'address.governorate', select: 'name' },
                { path: 'address.city', select: 'name' },
            ]);

            await OtpModel.deleteOne({ phone: phone, otp: hashedOtp });
            const token = UserUtils.generateToken({ phone: phone, userType: UserType.BAKERY_OWNER, role: UserRole.USER });
            return { bakery: createdBakery, token: token };
        } else {
            throwError(400, "Invalid or expired verification code");
        }
    }
    login = async (phone: string, password: string) => {
        const bakery = await BakeryModel.findOne({ "owner.phone": phone }).populate([
            { path: 'info.bakeryType', select: 'name' },
            { path: 'address.governorate', select: 'name' },
            { path: 'address.city', select: 'name' },
        ]);;
        if (bakery) {
            // Add password verification logic here
            const isMatch = await UserUtils.comparePassword(password, bakery.owner.password);
            if (!isMatch) {
                throwError(400, "Invalid credentials");
            }
            const token = UserUtils.generateToken({ phone: phone, userType: UserType.BAKERY_OWNER, role: UserRole.USER });
            return { user: bakery, token: token };
           
        } else {
            throwError(404, "Bakery not found");
        }
       
    }
}
export default BakeryRepo;
