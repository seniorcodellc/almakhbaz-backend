import OtpEntity from "../entity/otpEntity.js";
import mongoose, { Schema ,Model } from "mongoose";
const otpSchema = new Schema<OtpEntity>({
    phone: { type: String, required: [true, "Phone is required"] },
    otp: { type: String, required: [true, "OTP is required"] },
    pendingData: { type: Schema.Types.Mixed, required: [true, "Pending data is required"] },
    createdAt: { type: Date, default: Date.now, expires: 600 }, // OTP expires after 10 minutes
} );

const OtpModel = mongoose.model<OtpEntity>("Otp", otpSchema);
export default OtpModel;
