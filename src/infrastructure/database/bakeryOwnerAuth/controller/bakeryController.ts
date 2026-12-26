import BakeryModel from "../model/bakeryOwnerModel.js";
import { BakeryAddressEntity, BakeryEntity, BakeryInfoEntity, BakeryOwnerEntity } from "../entity/bakeryEntity.js";
import BakeryRepo from "../repo/bakeryOwnerRepo.js";
import asyncHandler from  "express-async-handler";
import { sendCreated } from "../../../../shared/utils/apiResponse.js";
import OtpEntity from "../entity/otpEntity.js";
class BakeryController {
    private bakeryRepo: BakeryRepo;

    constructor(bakeryRepo: BakeryRepo) {
        this.bakeryRepo = bakeryRepo;
    }
    signUp = asyncHandler(async (req: any, res: any) => {
        const bakeryOwner : BakeryOwnerEntity= {
            name: req.body.name,
            phone: req.body.phone,
            password: req.body.password,
        };
        const bakeryAddress : BakeryAddressEntity= {
            governorate: req.body.governorate,
            city: req.body.city,
            street: req.body.street,
            buildingNumber: req.body.buildingNumber
        };
        const bakeryInfo : BakeryInfoEntity= {
            bakeryName: req.body.bakeryName,
            bakeryType: req.body.bakeryType,
            bakeryImage: req.body.bakeryImage
        };
        const bakeryEntity: BakeryEntity = {
            owner: bakeryOwner,
            address: bakeryAddress,
            info: bakeryInfo
        };
        const otpEntity : OtpEntity = await this.bakeryRepo.signUp(bakeryEntity);
        sendCreated(res, otpEntity.otp, "please verify your phone number using the OTP sent to your phone.");
    });
    verifyOtp = asyncHandler(async (req: any, res: any) => {
        const phone: string = req.body.phone;
        const otp: string = req.body.otp;
        const result = await this.bakeryRepo.verifyOtp(phone, otp);
        sendCreated(res, result, "Bakery account created successfully.");
    });
}
export default BakeryController;