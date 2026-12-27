import mongoose, { Schema } from 'mongoose';
import { BakeryWorkerEntity, BakeryWorkerAddressEntity, BakeryWorkerInfoEntity } from '../entity/bakeryWorkerEntity.js';
import schemConfig from '../../../../shared/utils/schemConfig.js';

const bakeryWorkerInfoSchema = new Schema<BakeryWorkerInfoEntity>({
    name: { type: String, required: [true, 'Worker name is required'] },
    phone: { type: String, required: [true, 'Worker phone is required'], match: [/^01[0125][0-9]{8}$/, 'Invalid phone number format'],unique: [true, 'Phone number must be unique'] },
    password: { type: String, required: [true, 'Worker password is required'] },
    image: { type: String },
    nationalIdFront: { type: String, required: [true, 'National ID (Front) is required'] },
    nationalIdBack: { type: String, required: [true, 'National ID (Back) is required'] },
    specialization: [{ type: Schema.Types.ObjectId, ref: 'BakeryWorkerSpeciality' }],
}, schemConfig());

const bakeryWorkerAddressSchema = new Schema<BakeryWorkerAddressEntity>({
    governorate: { type: Schema.Types.ObjectId, ref: 'Governorate', required: [true, 'Governorate is required'] },
    city: { type: Schema.Types.ObjectId, ref: 'City', required: [true, 'City is required'] },
    street: { type: String, required: [true, 'Street is required'] },
}, schemConfig());

const bakeryWorkerSchema = new Schema<BakeryWorkerEntity>({
    info: { type: bakeryWorkerInfoSchema, required: true },
    workerAddress: { type: bakeryWorkerAddressSchema, required: true },
    type: { type: String, default: 'BakeryWorker' },
}, schemConfig({
    transform: (_doc: any, ret: any) => {
        if (ret.info) delete ret.info.password;
        return ret;
    },
}));

const BakeryWorkerModel = mongoose.model<BakeryWorkerEntity>('BakeryWorker', bakeryWorkerSchema);
export default BakeryWorkerModel;
