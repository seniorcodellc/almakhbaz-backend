
import UserRole from "../../../../shared/constants/user-roles.enum.js";
import UserType from "../../../../shared/constants/userType.enum.js";
import { throwError } from "../../../../shared/utils/helpers.js";
import UserUtils from "../../../../shared/utils/userUtils.js";
import { BakeryEntity } from "../entity/bakeryEntity.js";
import otpEntity from "../entity/otpEntity.js";
import BakeryModel from "../model/bakeryOwnerModel.js";
import OtpModel from "../model/otpModel.js";
class BakeryRepo {
    signUp = async (Bakery: BakeryEntity) => {
        const otp = UserUtils.generateOtp();
        const otpData= {
            phone: Bakery.owner.phone,
          //  otp: UserUtils.hashOtp(otp),
           otp:otp,
            pendingData: Bakery,
           
        }
     return   await OtpModel.create(otpData);
    }
    verifyOtp = async (phone: string, otp: string) => {
        const otpRecord = await OtpModel.findOne({ phone: phone, otp: otp });
        if (otpRecord) {
            const pendingData = otpRecord.pendingData as BakeryEntity;
            const createdBakery = await BakeryModel.create(pendingData);
            await OtpModel.deleteOne({ phone: phone, otp: otp });
            const token = UserUtils.generateToken({ phone: phone, userType: UserType.BAKERY_OWNER, role:  UserRole.USER });
            return { bakery: createdBakery, token: token };
        } else {
            throwError(400,"Invalid or expired verification code");
        }
    }
}
export default BakeryRepo;
