import mongoose, { Schema } from 'mongoose';
import OtpEntity from '../entity/otpEntity.js';

const otpSchema = new Schema<OtpEntity>({
    phone: { type: String, required: [true, 'Phone is required'] },
    otp: { type: String, required: [true, 'OTP is required'] },
    pendingData: { type: Schema.Types.Mixed, required: [true, 'Pending data is required'] },
    createdAt: { type: Date, default: Date.now, expires: 600 },
});

const BakeryWorkerOtpModel = mongoose.model<OtpEntity>('BakeryWorkerOtp', otpSchema);
export default BakeryWorkerOtpModel;
